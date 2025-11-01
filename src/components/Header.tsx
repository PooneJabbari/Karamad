import { Menu, Bell } from "lucide-react";
import content from "@/content.json";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white z-50 border-b border-gray-100">
      <div className="flex items-center justify-between px-4 py-3">
        <h1 className="text-base font-semibold text-gray-900">
          {content.header.title}
        </h1>
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-lg relative border border-gray-200 bg-gray-100">
            <Bell className="size-4 text-gray-700" />
            <span className="absolute top-2 right-2 size-1.5 bg-orange-500 rounded-full" />
          </button>
          <button className="p-2 rounded-lg border border-gray-200 bg-gray-100">
            <Menu className="size-4 text-gray-700" />
          </button>
        </div>
      </div>
    </header>
  );
}
