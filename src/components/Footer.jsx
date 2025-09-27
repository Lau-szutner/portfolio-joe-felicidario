export default function Footer() {
  const year = new Date().getFullYear();

  const scrollUp = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-bottom">
          <p className="footer-small">
            © {year} Joe Felicidario. All rights reserved.
          </p>
          <button className="back-to-top" onClick={scrollUp}>
            ↑ back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
