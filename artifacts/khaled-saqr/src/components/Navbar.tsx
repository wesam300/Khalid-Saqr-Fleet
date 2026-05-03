import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Car, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  const links = [
    { href: "/", label: "الرئيسية" },
    { href: "/cars", label: "أسطول السيارات" },
    { href: "/booking", label: "احجز الآن" },
    { href: "/contact", label: "تواصل معنا" },
  ];

  return (
    <nav className="fixed top-0 right-0 left-0 z-50 bg-[hsl(222_47%_11%)] shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 text-white font-bold text-lg">
            <Car className="h-6 w-6 text-[hsl(43_75%_50%)]" />
            <span className="text-[hsl(43_75%_50%)]">شركة</span>
            <span>خالد صقر</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                  location === link.href
                    ? "bg-[hsl(43_75%_50%)] text-[hsl(222_47%_11%)]"
                    : "text-gray-300 hover:text-white hover:bg-white/10"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/dashboard">
              <Button size="sm" className="mr-2 bg-[hsl(43_75%_50%)] hover:bg-[hsl(43_75%_42%)] text-[hsl(222_47%_11%)] font-bold">
                لوحة التحكم
              </Button>
            </Link>
          </div>

          <button
            className="md:hidden text-white"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-[hsl(222_47%_8%)] border-t border-white/10 px-4 pb-4 pt-2 space-y-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={cn(
                "block px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                location === link.href
                  ? "bg-[hsl(43_75%_50%)] text-[hsl(222_47%_11%)]"
                  : "text-gray-300 hover:text-white hover:bg-white/10"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/dashboard"
            onClick={() => setOpen(false)}
            className="block px-4 py-2 rounded-lg text-sm font-bold bg-[hsl(43_75%_50%)] text-[hsl(222_47%_11%)] text-center mt-2"
          >
            لوحة التحكم
          </Link>
        </div>
      )}
    </nav>
  );
}
