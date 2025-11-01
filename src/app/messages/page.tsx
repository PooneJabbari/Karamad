import content from "@/content.json";

export default function MessagesPage() {
  return (
    <div className="container mx-auto px-4 max-w-md">
      <div className="py-8 text-center">
        <h1 className="text-2xl font-bold text-gray-900">
          {content.pages.messages.title}
        </h1>
        <p className="text-gray-600 mt-4">
          {content.pages.messages.description}
        </p>
      </div>
    </div>
  );
}
