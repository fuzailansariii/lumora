import Link from "next/link";
import Container from "@/app/components/common/Container";
import { Logo } from "@/app/components/logo";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#111C2C] text-white">
      <Container>

        <div className="grid gap-12 py-16 md:grid-cols-4">

          {/* Brand */}
          <div>
            <Logo
              size="lg"
              href="/"
              className="[&_span:first-child]:text-white"
            />

            <p className="mt-5 max-w-xs text-sm leading-7 text-white/60">
              The modern archive for memories worth preserving.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.15em] text-white/40">
              Explore
            </h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-white/70">
              <Link
                href="/collections"
                className="transition hover:text-[#C9A96E]"
              >
                Collections
              </Link>

              <Link
                href="/stories"
                className="transition hover:text-[#C9A96E]"
              >
                Wall of Stories
              </Link>

              <Link
                href="/track"
                className="transition hover:text-[#C9A96E]"
              >
                Track Your Archive
              </Link>
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.15em] text-white/40">
              Company
            </h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-white/70">

              <Link
                href="/#craftsmanship"
                className="transition hover:text-[#C9A96E]"
              >
                Craftsmanship
              </Link>

              <Link
                href="/#process"
                className="transition hover:text-[#C9A96E]"
              >
                Process
              </Link>

              <Link
                href="/stories"
                className="transition hover:text-[#C9A96E]"
              >
                Reviews
              </Link>

            </div>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.15em] text-white/40">
              Connect
            </h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-white/70">

              <a
                href="#"
                className="transition hover:text-[#C9A96E]"
              >
                Instagram
              </a>

              <a
                href="#"
                className="transition hover:text-[#C9A96E]"
              >
                Pinterest
              </a>

              <a
                href="mailto:hello@lumora.com"
                className="transition hover:text-[#C9A96E]"
              >
                hello@lumora.com
              </a>

            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 py-6">
          <p className="text-center text-[10px] uppercase tracking-[0.08em] text-white/40 md:text-left">
            © {year} Lumora Collective. All rights reserved.
          </p>
        </div>

      </Container>
    </footer>
  );
}