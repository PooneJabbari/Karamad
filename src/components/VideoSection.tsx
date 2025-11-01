import { Play } from "lucide-react";
import content from "@/content.json";

export default function VideoSection() {
  return (
    <div className="space-y-4">
      <h2 className="text-sm font-semibold text-gray-900 text-center">
        {content.videoSection.title}
      </h2>

      <div className="bg-gray-50 rounded-2xl h-32 flex items-center justify-center">
        <button className="w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center hover:scale-105 transition-transform">
          <Play className="w-6 h-6 text-gray-700 fill-gray-700 ml-1" />
        </button>
      </div>
    </div>
  );
}
