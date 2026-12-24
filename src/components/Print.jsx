import "./Print.css";

// A photo print, stuck on the page with a piece of tape.
export default function Print({ className = "", children }) {
  return <div className={`print ${className}`}>{children}</div>;
}
