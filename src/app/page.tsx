import AccountCarousel from "@/components/AccountCarousel";
import ActionButton from "@/components/ActionButton";
import VideoSection from "@/components/VideoSection";
import content from "@/content.json";

export default function Home() {
  return (
    <div className="container mx-auto px-4 max-w-md">
      <div className="space-y-12 py-4">
        <AccountCarousel />

        <div className="grid grid-cols-3 gap-4 justify-items-center">
          {content.actions.map((action) => (
            <ActionButton key={action.id} id={action.id} label={action.label} />
          ))}
        </div>
        <VideoSection />
      </div>
    </div>
  );
}
