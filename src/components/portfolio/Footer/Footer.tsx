import { portfolio } from "@/data/portfolio";
import { VisitorCount } from "@/components/portfolio/VisitorCount/VisitorCount";
import "./Footer.css";

export function Footer() {
  return (
    <>
      <div className="footer-hills" aria-hidden="true" />
      <footer className="site-footer">
        <div className="wrap site-footer-inner">
          <span>
            © {new Date().getFullYear()} {portfolio.name}. {portfolio.copy.footer.rightsReserved}
          </span>
          <div className="footer-right">
            <VisitorCount />
            <span className="footer-built">
              <span>{portfolio.copy.footer.builtPrefix}</span>
              <svg
                className="footer-heart"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 20.5s-8-4.9-8-10.7A4.6 4.6 0 0 1 12 6.8a4.6 4.6 0 0 1 8 3c0 5.8-8 10.7-8 10.7z" />
              </svg>
              <span>{portfolio.copy.footer.builtSuffix}</span>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
