export default function Footer() {
  return (
    <footer className="container-page flex flex-col gap-1 py-8 text-base text-sub sm:flex-row sm:justify-between">
      <p>© {new Date().getFullYear()} Omar Shaikh</p>
      <p>Built with Vite, React and Tailwind</p>
    </footer>
  );
}
