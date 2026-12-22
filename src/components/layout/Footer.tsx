export default function Footer() {
  return (
    <footer className="border-t border-line/[0.08]">
      <div className="container-page flex flex-col gap-2 py-8 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Omar Shaikh</p>
        <p className="font-mono text-xs">Built with Vite, React and Tailwind</p>
      </div>
    </footer>
  );
}
