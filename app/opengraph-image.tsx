import { ImageResponse } from "next/og";
import { OgCard, ogSize } from "@/components/og/OgCard";

export const alt = "GorkhayAI: Front and back office for your hotel, from your phone";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <OgCard
        eyebrow="Hotel software · Darjeeling"
        title="Front and back office for your hotel, from your phone."
        subtitle="Websites, booking bots and lead systems for hotels and homestays."
      />
    ),
    size,
  );
}
