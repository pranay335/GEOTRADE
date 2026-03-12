import { Link } from "react-router";
import { AlertTriangle } from "lucide-react";

export function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 p-8">
      <AlertTriangle size={40} color="#3B82F6" />
      <h1 style={{ fontFamily: "Poppins, sans-serif", fontSize: 24, color: "#E2E8F0", fontWeight: 700 }}>
        404 — Page Not Found
      </h1>
      <p style={{ fontFamily: "Roboto, sans-serif", fontSize: 14, color: "#475569" }}>
        This intelligence module doesn't exist yet.
      </p>
      <Link
        to="/"
        style={{
          background: "rgba(59,130,246,0.2)",
          border: "1px solid rgba(59,130,246,0.4)",
          color: "#60A5FA",
          padding: "8px 20px",
          borderRadius: 8,
          fontFamily: "Roboto, sans-serif",
          fontSize: 13,
          textDecoration: "none",
        }}
      >
        Return to Dashboard
      </Link>
    </div>
  );
}
