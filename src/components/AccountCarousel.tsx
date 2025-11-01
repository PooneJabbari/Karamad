"use client";

import useEmblaCarousel from "embla-carousel-react";
import AccountCard from "./AccountCard";
import content from "@/content.json";
import { useCallback, useEffect, useState } from "react";

export default function AccountCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: false,
    dragFree: false,
    direction: "rtl",
  });

  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div className="w-full" dir="rtl">
      {content.accountCards.length > 1 && (
        <div className="flex justify-center gap-2 mb-4">
          {content.accountCards.map((_, index) => (
            <button
              key={index}
              onClick={() => emblaApi?.scrollTo(index)}
              className={`h-2 rounded-full transition-all ${
                index === selectedIndex
                  ? "w-6 bg-orange-500"
                  : "w-2 bg-gray-300"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      <div className="overflow-hidden -mx-4 px-4" ref={emblaRef}>
        <div className="flex gap-4">
          {content.accountCards.map((card) => (
            <div key={card.id} className="flex-[0_0_85%] min-w-0">
              <AccountCard {...card} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
