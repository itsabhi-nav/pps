// Re-mounts on every navigation, so the CSS entrance below replays per page. Pure CSS: the page is visible
// as soon as it is painted, it doesn't wait for JavaScript to hydrate.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
