import Link from "next/link";

const footerLinks = [
  { href: "/products", label: "Products" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/terms", label: "Terms" },
];

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-sm text-zinc-600 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-medium text-zinc-900">Ecom Store</p>
          <p className="text-xs text-zinc-500">
            Simple online store with Cash on Delivery checkout.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-4">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-zinc-900"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <p className="text-xs text-zinc-500">
          &copy; {new Date().getFullYear()} Ecom Store. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

