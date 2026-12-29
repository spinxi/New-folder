"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, Search, ShoppingBag } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { t } from "@/lib/i18n";

export function BottomNav() {
  const pathname = usePathname();
  const { lang, cartCount } = useStore();

  const items = [
    {
      href: "/",
      label: t(lang, "navHome"),
      icon: Home,
      active: pathname === "/",
    },
    {
      href: "/categories",
      label: t(lang, "navCategories"),
      icon: LayoutGrid,
      active: pathname.startsWith("/categories") || pathname.startsWith("/category"),
    },
    {
      href: "/search",
      label: t(lang, "navSearch"),
      icon: Search,
      active: pathname.startsWith("/search"),
    },
    {
      href: "/cart",
      label: t(lang, "navCart"),
      icon: ShoppingBag,
      active: pathname.startsWith("/cart") || pathname.startsWith("/checkout"),
      badge: cartCount,
    },
  ];

  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-cream/95 backdrop-blur-md border-t border-border-warm pb-[env(safe-area-inset-bottom)]"
      aria-label="Mobile Navigation"
    >
      <div className="grid grid-cols-4 h-16">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex flex-col items-center justify-center gap-1 min-h-[48px] transition-colors ${
                item.active ? "text-terracotta font-semibold" : "text-muted"
              }`}
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {item.badge && item.badge > 0 ? (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-terracotta text-white text-[10px] font-bold flex items-center justify-center">
                    {item.badge}
                  </span>
                ) : null}
              </div>
              <span className="text-[11px] leading-none">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
