export default function Footer() {
  return (
    <footer className="text-base text-haze">
      <div className="container-page flex flex-col gap-1 pb-8 pr-20 pt-4 sm:flex-row sm:gap-8 md:pr-20">
        <p>© {new Date().getFullYear()} Omar Shaikh</p>
        <p>Built with Vite, React and Tailwind</p>
      </div>
    </footer>
  );
}
