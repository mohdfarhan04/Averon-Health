const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const compression = require('compression');
const storage = require('./sheets');

const app = express();
const PORT = process.env.PORT || 3000;

// Request logging middleware
app.use((req, res, next) => {
  const startTime = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.path} - ${res.statusCode} (${duration}ms)`);
  });
  next();
});

// Compression middleware
app.use(compression());

// Middleware
// If ALLOWED_ORIGINS is set in .env (comma-separated), restrict to those origins.
// Otherwise allow all origins so the form works out-of-the-box on any domain.
const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(',').map(o => o.trim())
  : null;

const corsOptions = {
  origin: allowedOrigins
    ? (origin, cb) => {
        // Allow requests with no origin (mobile apps, curl, etc.)
        if (!origin) return cb(null, true);
        if (allowedOrigins.includes(origin)) return cb(null, true);
        console.warn(`CORS blocked origin: ${origin}`);
        cb(new Error('Not allowed by CORS'));
      }
    : true,
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: false,
  optionsSuccessStatus: 200,
  maxAge: 86400 // 24 hours
};

app.use(cors(corsOptions));
app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ extended: true, limit: '16kb' }));

// Security headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  next();
});

// Simple rate limiting (in-memory)
const requestCounts = new Map();
const RATE_LIMIT_WINDOW = 60000; // 1 minute
const MAX_REQUESTS = 10;

function rateLimitMiddleware(req, res, next) {
  const ip = req.ip || req.connection.remoteAddress;
  const now = Date.now();

  if (!requestCounts.has(ip)) {
    requestCounts.set(ip, []);
  }

  const timestamps = requestCounts.get(ip).filter(t => now - t < RATE_LIMIT_WINDOW);

  if (timestamps.length >= MAX_REQUESTS) {
    return res.status(429).json({
      success: false,
      message: 'Too many requests. Please try again later.'
    });
  }

  timestamps.push(now);
  requestCounts.set(ip, timestamps);
  next();
}

// Clean up rate limit data every 5 minutes
setInterval(() => {
  const now = Date.now();
  for (const [ip, timestamps] of requestCounts.entries()) {
    const validTimestamps = timestamps.filter(t => now - t < RATE_LIMIT_WINDOW);
    if (validTimestamps.length === 0) {
      requestCounts.delete(ip);
    } else {
      requestCounts.set(ip, validTimestamps);
    }
  }
}, 300000).unref();

// The public site is served by Next.js. Never expose its source as static files.
const frontend = new URL(process.env.FRONTEND_URL || 'http://localhost:3001');
app.get(['/', '/index.html', '/averon-main.html', '/frontend', '/frontend/averon-main.html',
  '/robots.txt', '/sitemap.xml', '/about', '/services', '/contact', '/specialities',
  '/specialties', '/payers', '/resources', '/blog', '/blog/:slug'], (req, res) => {
  if (req.get('host') === frontend.host) return res.sendStatus(503);
  const target = new URL(req.originalUrl, frontend);
  if (target.origin !== frontend.origin) return res.sendStatus(400);
  if (target.pathname.endsWith('.html') || target.pathname.startsWith('/frontend')) target.pathname = '/';
  res.redirect(302, target.href);
});

// Input validation helpers
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function validatePhone(phone) {
  if (!phone) return true; // Phone is optional
  const phoneRegex = /^[\d\s\-\+\(\)]+$/;
  return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

function sanitizeInput(input) {
  if (typeof input !== 'string') return '';
  return input.trim().substring(0, 500); // Limit length to prevent abuse
}

// Health check — visit /api/health to confirm the backend is running
app.get('/api/health', (req, res) => {
  const healthy = storage.configured();
  res.status(healthy ? 200 : 503).json({ status: healthy ? 'ok' : 'degraded' });
});

// POST /api/contact
app.post('/api/contact', rateLimitMiddleware, async (req, res) => {
  const startTime = Date.now();

  try {
    const { firstName, lastName, email, phone, practice, specialty, size, service, message } = req.body;

    // Validate required fields
    if (![firstName, email, practice, service].every(value => typeof value === 'string' && value.trim()) ||
        Object.values(req.body).some(value => typeof value !== 'string' || value.length > 500)) {
      console.warn(`[${new Date().toISOString()}] Validation failed: Missing required fields`);
      return res.status(400).json({
        success: false,
        message: 'First name, email, practice and service are required.',
      });
    }

    // Validate email format
    if (!validateEmail(email)) {
      console.warn(`[${new Date().toISOString()}] Validation failed: Invalid email format`);
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.',
      });
    }

    // Validate phone if provided
    if (phone && !validatePhone(phone)) {
      console.warn(`[${new Date().toISOString()}] Validation failed: Invalid phone format`);
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid phone number.',
      });
    }

    // Sanitize inputs
    const sanitizedData = {
      firstName: sanitizeInput(firstName),
      lastName: sanitizeInput(lastName),
      email: sanitizeInput(email),
      phone: sanitizeInput(phone),
      practice: sanitizeInput(practice),
      specialty: sanitizeInput(specialty),
      size: sanitizeInput(size),
      service: sanitizeInput(service),
      message: sanitizeInput(message),
    };

    const sheets = storage.sheets();
    const spreadsheetId = process.env.SPREADSHEET_ID;
    const sheetName = process.env.SHEET_NAME || 'Contacts';

    if (!spreadsheetId) {
      throw new Error('SPREADSHEET_ID not configured in .env file');
    }

    // Ensure header row exists
    const headerCheck = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${sheetName}!A1:K1`,
    });

    if (!headerCheck.data.values?.length) {
      console.log(`[${new Date().toISOString()}] Creating header row in sheet: ${sheetName}`);
      await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: `${sheetName}!A1:K1`,
        valueInputOption: 'RAW',
        requestBody: {
          values: [['Timestamp', 'First Name', 'Last Name', 'Email', 'Phone', 'Practice Name', 'Specialty', 'Practice Size', 'Service Interest', 'Message', 'Source']],
        },
      });
    }

    // Append data row
    const timestamp = new Date().toISOString();
    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: `${sheetName}!A:K`,
      valueInputOption: 'RAW',
      insertDataOption: 'INSERT_ROWS',
      requestBody: {
        values: [[
          timestamp,
          sanitizedData.firstName,
          sanitizedData.lastName,
          sanitizedData.email,
          sanitizedData.phone,
          sanitizedData.practice,
          sanitizedData.specialty,
          sanitizedData.size,
          sanitizedData.service,
          sanitizedData.message,
          'website',
        ]],
      },
    });

    const duration = Date.now() - startTime;
    console.log(`[${new Date().toISOString()}] ✓ Contact submission saved successfully (${duration}ms)`);

    res.json({
      success: true,
      message: "Thank you! We'll be in touch shortly."
    });
  } catch (err) {
    const duration = Date.now() - startTime;
    console.error('Contact write failed', err.code || 'unknown', duration);
    res.status(502).json({ success: false, message: 'Unable to save request.' });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint not found',
    path: req.path
  });
});

// Global error handler
app.use((err, req, res, next) => {
  const status = [400, 413].includes(err.status) ? err.status : 500;
  res.status(status).json({
    success: false,
    message: 'Internal server error'
  });
});

if (require.main === module) {
  if (process.env.RENDER === 'true') {
    require('./render-server')(app, Number(PORT)).catch(error => {
      console.error('Website startup failed', error);
      process.exit(1);
    });
  } else {
    app.listen(PORT, () => console.log('Averon contact service listening on port ' + PORT));
  }
}

module.exports = app;
