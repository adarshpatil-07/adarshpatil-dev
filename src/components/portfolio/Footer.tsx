import { portfolio } from "@/data/portfolio";

export function Footer({ embedded = false }: { embedded?: boolean }) {
  const content = (
    <>
      <span>
        © {new Date().getFullYear()} {portfolio.name}. {portfolio.copy.footer.rightsReserved}
      </span>
      <span lang="ja">{portfolio.copy.footer.signOff}</span>
    </>
  );

  return embedded ? (
    <footer className="contact-footer">{content}</footer>
  ) : (
    <footer className="site-footer">
      <div>{content}</div>
    </footer>
  );
}
