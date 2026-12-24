"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import Container from "../common/Container";
import Button from "../common/Button";
import {Logo} from "@/app/components/logo";

const links = [
  {
    label: "Collections",
    href: "/collections",
  },
  {
    label: "Craftsmanship",
    href: "/#craftsmanship",
  },
  {
    label: "Process",
    href: "/#process",
  },
  {
    label: "Reviews",
    href: "/stories",
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-[#1A1A2E]/10 bg-[#F9F8F4]/90 backdrop-blur-md">
      <Container>
        <div className="flex h-20 items-center justify-between">

          {/* Logo */}
          <Logo
            variant="dark"
            size="lg"
            href="/"
          />

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs uppercase tracking-[0.15em] text-[#1A1A2E]/65 transition hover:text-[#C9A96E]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Button href="/collections">
              Create Your Book
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="text-[#1A1A2E] md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="border-t border-[#1A1A2E]/10 py-6 md:hidden">

            <nav className="flex flex-col gap-6">

              {links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm uppercase tracking-[0.15em] text-[#1A1A2E]/70 transition hover:text-[#C9A96E]"
                >
                  {link.label}
                </Link>
              ))}

              <Button
                href="/collections"
                onClick={() => setIsOpen(false)}
              >
                Create Your Book
              </Button>

            </nav>

          </div>
        )}
      </Container>
    </header>
  );
}