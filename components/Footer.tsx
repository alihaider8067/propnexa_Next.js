import Link from "next/link";
import Image from "next/image";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import { MdLocationOn, MdPhone, MdEmail, MdAccessTime } from "react-icons/md";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "About Us", href: "/about" },
  { name: "Cart", href: "/cart" },
];

const customerLinks = [
  { name: "Join Now", href: "/join" },
  { name: "Register", href: "/register" },
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Terms & Conditions", href: "/terms" },
];

const socials = [
  { name: "Facebook", href: "https://facebook.com", icon: FaFacebookF },
  { name: "Instagram", href: "https://instagram.com", icon: FaInstagram },
  { name: "Twitter", href: "https://twitter.com", icon: FaTwitter },
  { name: "WhatsApp", href: "https://wa.me/920000000000", icon: FaWhatsapp },
  { name: "YouTube", href: "https://youtube.com", icon: FaYoutube },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* 1. Brand + Social */}
          <div>
       
             <Link href='/' className='flex justify-center items-center'>
        <Image
          src='/logo.svg'
          alt='logo'
          width={118}
          height={18}
          className='object-contain'
        />
      
     
              <span className="text-xl font-bold text-white">PropNexa</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed">
              Behtareen products, achi qeemat. Hum aap ko behtar shopping ka
              tajurba dene ke liye hamesha tayyar hain.
            </p>

            <div className="mt-5 flex gap-3">
              {socials.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-800 text-white transition hover:bg-blue-600"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* 2. Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="transition hover:text-blue-400"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Customer */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Customer</h3>
            <ul className="space-y-2 text-sm">
              {customerLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="transition hover:text-blue-400"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Contact */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MdLocationOn className="mt-0.5 shrink-0 text-blue-400" size={20} />
                <span>
                  123 Main Street, Block A,
                  <br />
                  City, Country
                </span>
              </li>
              <li className="flex items-center gap-3">
                <MdPhone className="shrink-0 text-blue-400" size={20} />
                <a href="tel:+920000000000" className="hover:text-blue-400">
                  +92 000 0000000
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MdEmail className="shrink-0 text-blue-400" size={20} />
                <a
                  href="mailto:info@myshop.com"
                  className="hover:text-blue-400"
                >
                  info@myshop.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MdAccessTime className="shrink-0 text-blue-400" size={20} />
                <span>Mon - Sat: 9:00 AM - 9:00 PM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-4 text-sm text-gray-500 sm:flex-row">
          <p>© 2026 My Shop. All rights reserved.</p>
          <p>Made with Next.js</p>
        </div>
      </div>
    </footer>
  );
}