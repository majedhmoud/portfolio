'use client';

// Runs during the server-rendered page load only. On the client React renders it as
// inert text, which avoids React's warning about script tags in rendered components.
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
