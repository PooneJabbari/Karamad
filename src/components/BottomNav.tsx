"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  MessageCircle,
  LayoutGrid,
  LucideIcon,
  Vault,
  Replace,
} from "lucide-react";
import content from "@/content.json";

const Icons: { [key: string]: LucideIcon } = {
  home: Home,
  funds: Vault,
  investments: Replace,
};

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white z-50">
      <div className="flex items-center justify-around px-4 pb-2">
        {content.navigation.map((item) => {
          const isActive = pathname === item.path;
          const Icon = Icons[item.id];

          return (
            <Link
              key={item.id}
              href={item.path}
              className={`flex flex-col items-center justify-center py-2 px-4 relative w-full ${
                isActive && "border-orange-500 border-t-4"
              }`}
            >
              <Icon
                className={`size-6 ${
                  isActive ? "text-orange-500" : "text-gray-400"
                }`}
              />
              <span
                className={
                  "text-xs mt-1 font-medium" +
                  (isActive ? " text-orange-500" : " text-gray-400")
                }
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
