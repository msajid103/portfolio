/**
 * Re-mounts on every navigation, so the CSS entrance below plays on each page change.
 * Kept as a server component with CSS only: the page paints without waiting for JavaScript.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
