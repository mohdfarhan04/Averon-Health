'use client';

export default function BlogError({ reset }) {
  return (
    <main className="container section">
      <h1>We couldn’t load this guide.</h1>
      <button className="btn btn-primary" onClick={reset}>Try again</button>
      <a className="link" href="/blog">Return to Blog &amp; Insights</a>
    </main>
  );
}
