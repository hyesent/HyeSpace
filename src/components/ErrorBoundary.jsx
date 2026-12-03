import React from "react";

/**
 * Catches render/lifecycle errors below this boundary and leaves a visible,
 * actionable diagnostic instead of allowing the whole React tree to go blank.
 */
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null, componentStack: "" };
  }

  static getDerivedStateFromError(error) {
    return { error, componentStack: "" };
  }

  componentDidMount() {
    if (this.props.captureGlobal && typeof window !== "undefined") {
      window.addEventListener("error", this.handleWindowError);
      window.addEventListener("unhandledrejection", this.handleUnhandledRejection);
    }
  }

  componentWillUnmount() {
    if (this.props.captureGlobal && typeof window !== "undefined") {
      window.removeEventListener("error", this.handleWindowError);
      window.removeEventListener("unhandledrejection", this.handleUnhandledRejection);
    }
  }

  isMeetTheDevsRoute = () => {
    if (typeof window === "undefined") return false;
    return window.location.pathname.replace(/\/+$/, "") === "/meet-the-devs";
  };

  handleWindowError = (event) => {
    // Ignore failed images/scripts and errors from unrelated routes.
    if (!this.isMeetTheDevsRoute() || (!event?.error && !event?.message)) return;
    const error = event.error || new Error(event.message);
    const location = event?.filename
      ? `\nSource: ${event.filename}:${event.lineno || 0}:${event.colno || 0}`
      : "";
    console.error("[HyeSpace uncaught browser error]", error, event);
    this.setState((state) => state.error ? null : { error, componentStack: location });
  };

  handleUnhandledRejection = (event) => {
    if (!this.isMeetTheDevsRoute()) return;
    const reason = event?.reason;
    const error = reason instanceof Error ? reason : new Error(String(reason ?? "Unhandled promise rejection"));
    console.error("[HyeSpace unhandled promise rejection]", reason);
    this.setState((state) => state.error ? null : { error, componentStack: "\nSource: unhandled promise rejection" });
  };

  componentDidCatch(error, info) {
    const componentStack = info?.componentStack || "";
    this.setState({ componentStack });
    console.error(`[HyeSpace boundary: ${this.props.name || "unnamed"}]`, error, info);
  }

  render() {
    const { error, componentStack } = this.state;
    if (!error) return this.props.children;

    const title = this.props.name || "This part of HyeSpace";
    const message = error?.message || String(error || "Unknown rendering error");

    return (
      <main
        role="alert"
        style={{
          minHeight: "55vh",
          width: "min(760px, calc(100% - 32px))",
          margin: "48px auto",
          padding: "24px",
          border: "1px solid rgba(239, 68, 68, .35)",
          borderRadius: "16px",
          background: "var(--bg-secondary, #f8fafc)",
          color: "var(--text-primary, #0f172a)",
          overflowWrap: "anywhere",
        }}
      >
        <p style={{ color: "#dc2626", fontWeight: 800, letterSpacing: ".08em", fontSize: ".72rem" }}>
          HYESPACE RUNTIME ERROR
        </p>
        <h1 style={{ margin: "10px 0", fontSize: "1.4rem" }}>{title} could not render</h1>
        <p style={{ lineHeight: 1.6 }}>{message}</p>
        <details style={{ marginTop: 18 }}>
          <summary style={{ cursor: "pointer", fontWeight: 700 }}>Technical details</summary>
          <pre style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere", fontSize: ".75rem", lineHeight: 1.5, marginTop: 12 }}>
            {error?.stack || message}
            {componentStack}
          </pre>
        </details>
        <button
          type="button"
          onClick={() => window.location.reload()}
          style={{ marginTop: 20, padding: "11px 16px", border: 0, borderRadius: 9, background: "#2563eb", color: "white", fontWeight: 700 }}
        >
          Reload HyeSpace
        </button>
      </main>
    );
  }
}
