export default function Footer() {
  return (
    <footer className="border-t border-border/50 py-12 px-6 text-center">
      <p className="text-xs text-muted">
        © {new Date().getFullYear()} Omar Shaikh. Built with Vite, React, Tailwind.
      </p>
    </footer>
  );
}
