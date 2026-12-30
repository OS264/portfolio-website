const NotFound = () => (
  <section className="grid min-h-screen place-content-center gap-6 px-6 text-center">
    <h1 className="display text-balance text-[clamp(4rem,12vw,9rem)]">Nothing at this address</h1>
    <p className="text-lg text-haze">
      There is no page at <span className="break-all font-semibold text-frost">{window.location.pathname}</span>.
    </p>
    <a href="/" className="btn justify-self-center">
      Go to the home page
    </a>
  </section>
);

export default NotFound;
