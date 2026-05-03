import { Link, useLocation } from "wouter";
import { LayoutDashboard, Car, Calendar, Star, Settings, ArrowRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const navItems = [
  { href: "/dashboard", label: "نظرة عامة", icon: <LayoutDashboard className="h-5 w-5" /> },
  { href: "/dashboard/cars", label: "السيارات", icon: <Car className="h-5 w-5" /> },
  { href: "/dashboard/bookings", label: "الحجوزات", icon: <Calendar className="h-5 w-5" /> },
  { href: "/dashboard/testimonials", label: "التقييمات", icon: <Star className="h-5 w-5" /> },
  { href: "/dashboard/content", label: "المحتوى", icon: <Settings className="h-5 w-5" /> },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex" dir="rtl">
      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 right-0 z-50 w-64 bg-[hsl(222_47%_10%)] text-white flex flex-col transition-transform duration-300",
        "lg:translate-x-0 lg:static lg:flex",
        mobileOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"
      )}>
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <Car className="h-7 w-7 text-[hsl(43_75%_50%)]" />
            <div>
              <div className="font-black text-sm">شركة خالد صقر</div>
              <div className="text-[10px] text-gray-400">لوحة التحكم</div>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors",
                location === item.href
                  ? "bg-[hsl(43_75%_50%)] text-[hsl(222_47%_11%)]"
                  : "text-gray-400 hover:text-white hover:bg-white/8"
              )}
            >
              {item.icon}
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-white/10">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs text-gray-500 hover:text-white transition-colors"
          >
            <ArrowRight className="h-4 w-4" />
            العودة للموقع
          </Link>
        </div>
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between lg:justify-end">
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 text-gray-600"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <div className="text-sm text-gray-500">
            مرحباً في لوحة التحكم
          </div>
        </header>
        <main className="flex-1 p-6 bg-[hsl(36_25%_97%)]">
          {children}
        </main>
      </div>
    </div>
  );
}
