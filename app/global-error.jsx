"use client";

export default function GlobalError({
  error,
  reset,
}) {
  return (
    <html lang="en" className="dark">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#000319",
          color: "#E4ECFF",
          fontFamily: "system-ui, sans-serif",
          padding: "24px",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "420px" }}>
          <h1 style={{ fontSize: "28px", marginBottom: "12px" }}>
            Something went wrong
          </h1>
          <p style={{ opacity: 0.75, lineHeight: 1.6, marginBottom: "24px" }}>
            An unexpected error occurred while loading the page. Please try
            again.
          </p>
          {error?.digest && (
            <p style={{ opacity: 0.5, fontSize: "12px", marginBottom: "24px" }}>
              Error ID: {error.digest}
            </p>
          )}
          <button
            type="button"
            onClick={() => reset()}
            style={{
              cursor: "pointer",
              border: "none",
              borderRadius: "8px",
              background: "#CBACF9",
              color: "#000319",
              fontWeight: 600,
              padding: "12px 24px",
            }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
