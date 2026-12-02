/** Renders text; anything starting with "TODO" is shown as a highlighted placeholder. */
export function Copy({ children }: { children: string }) {
  if (children.trim().startsWith("TODO")) return <span className="todo">{children}</span>;
  return <>{children}</>;
}
