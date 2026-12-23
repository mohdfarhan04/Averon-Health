// The existing Render service runs npm install in backend/.
if (process.env.RENDER === 'true') {
  const { execFileSync } = require('node:child_process');
  const cwd = require('node:path').resolve(__dirname, '../frontend');
  for (const args of [['ci'], ['run', 'build']]) {
    execFileSync(process.execPath, [process.env.npm_execpath, ...args], { cwd, stdio: 'inherit' });
  }
}
