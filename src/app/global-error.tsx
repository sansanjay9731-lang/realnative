"use client";

export default function GlobalError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#fdfaf5",
          color: "#2a1c0f",
          fontFamily:
            "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
          padding: "2rem",
        }}
      >
        <div style={{ maxWidth: 560, textAlign: "center" }}>
          <p
            style={{
              fontSize: 12,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#b25e1c",
              margin: 0,
            }}
          >
            Real Native · Critical error
          </p>
          <h1
            style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontSize: "clamp(2.25rem, 6vw, 4rem)",
              lineHeight: 1,
              margin: "1rem 0 0",
              fontWeight: 500,
            }}
          >
            The whole farm went quiet.
          </h1>
          <p
            style={{
              fontSize: 18,
              color: "#7a5230",
              lineHeight: 1.6,
              margin: "1.25rem 0 2rem",
            }}
          >
            Something broke at the root. Try refreshing — and if it keeps
            happening, write to us at hello@realnative.in.
          </p>
          {error?.digest && (
            <p
              style={{
                fontFamily: "ui-monospace, monospace",
                fontSize: 12,
                color: "#a67c4d",
                margin: "0 0 1.5rem",
              }}
            >
              Reference · {error.digest}
            </p>
          )}
          <button
            type="button"
            onClick={() => unstable_retry()}
            style={{
              background: "#2a1c0f",
              color: "white",
              border: "none",
              borderRadius: 999,
              padding: "14px 28px",
              fontSize: 14,
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
