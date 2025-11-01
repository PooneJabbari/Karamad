import { Menu, Bell } from "lucide-react";
import content from "@/content.json";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white z-50 border-b border-gray-100">
      <div className="flex items-center justify-between px-4 py-3">
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <Menu className="w-6 h-6 text-gray-700" />
        </button>

        <h1 className="text-base font-semibold text-gray-900">
          {content.header.title}
        </h1>

        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative">
          <Bell className="w-6 h-6 text-gray-700" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-orange-500 rounded-full"></span>
        </button>
      </div>
    </header>
  );
}
