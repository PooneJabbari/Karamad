import content from "@/content.json";

export default function ServicesPage() {
  return (
    <div className="container mx-auto px-4 max-w-md">
      <div className="py-8 text-center">
        <h1 className="text-2xl font-bold text-gray-900">
          {content.pages.investments.title}
        </h1>
        <p className="text-gray-600 mt-4">
          {content.pages.investments.description}
        </p>
      </div>
    </div>
  );
}
