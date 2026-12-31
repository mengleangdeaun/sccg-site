import {
  LetterIcon,
  MapPointIcon,
  PhoneRoundedIcon,
} from "@solar-icons/react/linear"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/page-header"

const socials = [
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    path: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z",
  },
  {
    name: "Telegram",
    href: "https://t.me/SCCHiring",
    path: "M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.94z",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/SCCrecruitment07/",
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
]

const linkClass =
  "inline-flex items-center gap-2 rounded-sm py-1 transition-colors hover:text-primary [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-subtle-foreground"

export default function Footer() {
  return (
    <footer className="bg-card text-sm">
      <Container className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[2fr_1.5fr_1.5fr_auto]">
        <div>
          <p className="text-xl font-semibold">Keep doing. Keep creating.</p>
          <p className="mt-2 max-w-xs text-muted-foreground">
            Combining Singapore strategy with Cambodian infrastructure
            expertise.
          </p>
        </div>

        <div>
          <h2 className="font-semibold">Headquarters</h2>
          <address className="mt-2 text-muted-foreground not-italic">
            SCC Group Cambodia HQ
            <br />
            #80C Street 310, Toul Svay Prey II,
            <br />
            Phnom Penh, Kingdom of Cambodia
          </address>
          <a
            href="https://www.google.com/maps/search/?api=1&query=11.55556768380531,104.90690015252773"
            target="_blank"
            rel="noopener noreferrer"
            className={`${linkClass} mt-1`}
          >
            <MapPointIcon aria-hidden />
            View on map
          </a>
        </div>

        <div>
          <h2 className="font-semibold">Contact us</h2>
          <ul className="mt-1">
            <li>
              <a href="tel:+85589222027" className={linkClass}>
                <PhoneRoundedIcon aria-hidden />
                +855 (0) 89 222 027
              </a>
            </li>
            <li>
              <a href="mailto:sccg.cambodia@gmail.com" className={linkClass}>
                <LetterIcon aria-hidden />
                sccg.cambodia@gmail.com
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-semibold">Our socials</h2>
          <div className="mt-2 flex gap-2">
            {socials.map((social) => (
              <Button key={social.name} asChild variant="secondary" size="icon">
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d={social.path} />
                  </svg>
                </a>
              </Button>
            ))}
          </div>
        </div>
      </Container>

      <Container>
        <div className="flex flex-col justify-between gap-1 border-t py-5 text-xs text-muted-foreground sm:flex-row">
          <p>SCC Group Cambodia, a Singapore collaboration</p>
          <p>
            © {new Date().getFullYear()} All rights reserved.{" "}
            {/* The Solar icons' CC BY 4.0 licence asks for this credit. */}
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:underline"
            >
              Solar icons by 480 Design (CC BY 4.0)
            </a>
          </p>
        </div>
      </Container>
    </footer>
  )
}
