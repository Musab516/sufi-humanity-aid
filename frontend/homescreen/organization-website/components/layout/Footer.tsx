
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#073d29] text-white">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-8 py-12 sm:px-12 md:px-16 lg:px-20 xl:px-24">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Logo / About */}
          <div>
            <Link href="/" className="relative block h-20 w-52 bg-white">
              <Image
                src="/images/logo.jpeg"
                alt="Sufi Humanity Aid International"
                fill
                className="object-contain"
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-6 text-white/80">
              Supporting communities, creating opportunities, and helping
              build a better future.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-lg font-semibold text-[#d8c27a]">
              EXPLORE
            </h3>

            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link href="/" className="transition hover:text-[#d8c27a]">
                  Home
                </Link>
              </li>

              <li>
                <Link
                  href="/our-work"
                  className="transition hover:text-[#d8c27a]"
                >
                  Our Work
                </Link>
              </li>

              <li>
                <Link
                  href="/#featured-campaigns"
                  className="transition hover:text-[#d8c27a]"
                >
                  Campaigns
                </Link>
              </li>

              <li>
                <Link
                  href="/our-work#projects"
                  className="transition hover:text-[#d8c27a]"
                >
                  Projects
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-lg font-semibold text-[#d8c27a]">
              ABOUT
            </h3>

            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link
                  href="/about"
                  className="transition hover:text-[#d8c27a]"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="transition hover:text-[#d8c27a]"
                >
                  Get Involved
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="transition hover:text-[#d8c27a]"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-[#d8c27a]">
              CONTACT
            </h3>

            <div className="mt-5 space-y-3 text-sm text-white/80">
              <p>Email: info@example.com</p>
              <p>Phone: +00 000 000 000</p>
              <p>Address: Your Address Here</p>
            </div>

            {/* Social Links */}
            <div className="mt-5 flex gap-4 text-sm">
              <span>Facebook</span>
              <span>Instagram</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-8 py-5 text-sm text-white/70 sm:px-12 md:px-16 lg:flex-row lg:items-center lg:justify-between lg:px-20 xl:px-24">
          <p>
            © 2026 Sufi Humanity Aid International. All rights reserved.
          </p>

          <div className="flex gap-5">
            <span>Privacy Policy</span>
            <span>Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
