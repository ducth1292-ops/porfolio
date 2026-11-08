import Link from "next/link"
import { nav, site, socials } from "@/lib/content"

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="footer-logo">
              B<span className="footer-logo-dot">.</span>
            </span>
            <p>
              Horumariye websayt oo ka shaqeeya Muqdisho, Soomaaliya — websaytiyo casri ah oo
              dadka xusuusta ku sii haya.
            </p>
          </div>

          <div className="footer-cols">
            <div>
              <span className="mono footer-h">BOGGA</span>
              <nav aria-label="Footer">
                {nav.map((n) => (
                  <Link key={n.href} href={n.href}>
                    {n.label}
                  </Link>
                ))}
              </nav>
            </div>
            <div>
              <span className="mono footer-h">XIRIIR</span>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <p>{site.location}</p>
              <div className="footer-socials">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="footer-word" aria-hidden="true">
          Bile Developer
        </div>

        <div className="footer-bottom">
          <span className="mono">
            © {site.year} {site.fullName}
          </span>
          <span className="mono">LA DHISAY NEXT.JS · MOTION · SOOMAALI</span>
          <Link href="#top" className="to-top">
            Dib u kac <span aria-hidden="true">↑</span>
          </Link>
        </div>
      </div>
    </footer>
  )
}
