"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, MessageCircle, LayoutGrid } from "lucide-react";
import content from "@/content.json";

const icons = {
  home: (active: boolean) => (
    <Home
      className={`w-6 h-6 ${active ? "text-orange-500" : "text-gray-400"}`}
      fill={active ? "currentColor" : "none"}
    />
  ),
  messages: (active: boolean) => (
    <MessageCircle
      className={`w-6 h-6 ${active ? "text-orange-500" : "text-gray-400"}`}
    />
  ),
  services: (active: boolean) => (
    <LayoutGrid
      className={`w-6 h-6 ${active ? "text-orange-500" : "text-gray-400"}`}
    />
  ),
};

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="flex items-center justify-around px-4 py-2">
        {content.navigation.map((item) => {
          const isActive = pathname === item.path;
          const Icon = icons[item.id as keyof typeof icons];

          return (
            <Link
              key={item.id}
              href={item.path}
              className="flex flex-col items-center justify-center py-2 px-4 relative"
            >
              {Icon(isActive)}
              <span
                className={`text-xs mt-1 ${
                  isActive ? "text-orange-500 font-medium" : "text-gray-400"
                }`}
              >
                {item.label}
              </span>
              {isActive && (
                <span className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-12 h-1 bg-orange-500 rounded-full"></span>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
