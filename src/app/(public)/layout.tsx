// Minimal layout for public component pages — no nav, no chrome.
// This layout is used for /c/:slug routes so the iframe renders a clean page.
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
