
import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/Logo.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "About us", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Use Cases", href: "#usecases" },
    { name: "Pricing", href: "#pricing" },
    { name: "Blog", href: "#blog" },
  ];

  return (
    <header className="w-full bg-white">

      <nav className="mx-auto flex max-w-[1240px] items-center justify-between px-6 py-7 lg:px-12">

        {/* Logo */}
        <a href="/" className="flex shrink-0 items-center">
          <img
            src={logo}
            alt="Positivus Logo"
            className="h-auto w-[180px] object-contain"
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">

          {links.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="whitespace-nowrap text-[15px] font-normal text-black transition duration-300 hover:text-gray-500"
            >
              {item.name}
            </a>
          ))}

          {/* Request Quote Button */}
          <a
            href="#contact"
            className="whitespace-nowrap rounded-xl border border-[#191A23] px-6 py-4 text-[15px] transition duration-300 hover:bg-[#191A23] hover:text-white"
          >
            Request a quote
          </a>

        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="text-black lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>

      </nav>

      {/* Mobile Navigation */}
      {open && (
        <div className="flex flex-col gap-5 border-t border-gray-200 px-6 py-6 lg:hidden">

          {links.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-base font-medium text-black hover:text-gray-500"
            >
              {item.name}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="rounded-xl border border-black px-5 py-3 text-center text-sm transition hover:bg-black hover:text-white"
          >
            Request a quote
          </a>

        </div>
      )}

    </header>
  );
}
