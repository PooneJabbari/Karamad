import { Play } from "lucide-react";
import content from "@/content.json";

export default function VideoSection() {
  return (
    <div className="space-y-4">
      <h2 className="text-sm font-semibold text-gray-900">
        {content.videoSection.title}
      </h2>

      <div className="bg-gray-100 rounded-2xl aspect-video flex items-center justify-center">
        <button className="size-8 border-gray-400 border-2 rounded-xl flex items-center justify-center hover:scale-105 transition-transform">
          <Play className="size-4 text-gray-400" />
        </button>
      </div>
    </div>
  );
}
