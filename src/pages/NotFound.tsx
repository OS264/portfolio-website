const NotFound = () => (
  <section className="grid min-h-screen place-content-center gap-6 px-6 text-center">
    <h1 className="section-title">Nothing at this address</h1>
    <p className="text-lg text-sub">
      There is no page at <span className="break-all font-semibold text-ink">{window.location.pathname}</span>.
    </p>
    <a href="/" className="btn justify-self-center bg-ink text-white hover:bg-grape">
      Go to the home page
    </a>
  </section>
);

export default NotFound;
