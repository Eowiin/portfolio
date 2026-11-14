import Image, { type StaticImageData } from "next/image";
import cinemapList from "@/assets/cinemap/list.webp";
import cinemapMap from "@/assets/cinemap/map.webp";
import songspotPlaylists from "@/assets/songspot/playlists.webp";
import songspotStats from "@/assets/songspot/stats.webp";

type Capture = { src: StaticImageData; alt: string };

// Captures compressées en amont, affichées sur l’accueil.
const captures: Record<string, [back: Capture, front: Capture]> = {
  songspot: [
    { src: songspotPlaylists, alt: "Songspot, sélection d’une playlist musicale" },
    { src: songspotStats, alt: "Songspot, écran d’accueil avec le suivi de progression" },
  ],
  cinemap: [
    { src: cinemapMap, alt: "Cinemap, carte des cinémas d’Île-de-France" },
    { src: cinemapList, alt: "Cinemap, films à l’affiche autour de Paris" },
  ],
};

export function hasCaptures(slug: string) {
  return slug in captures;
}

function Phone({ capture, className, preload }: { capture: Capture; className: string; preload: boolean }) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone__screen">
        <Image
          className="phone__capture"
          src={capture.src}
          alt={capture.alt}
          preload={preload}
          placeholder="blur"
          sizes="(max-width: 760px) 46vw, 300px"
          unoptimized
        />
      </div>
    </div>
  );
}

export function PhoneComposition({ slug, preload = false }: { slug: string; preload?: boolean }) {
  const pair = captures[slug];
  if (!pair) return null;
  return (
    <div className="phone-composition">
      <Phone className="phone--back" capture={pair[0]} preload={preload} />
      <Phone className="phone--front" capture={pair[1]} preload={preload} />
    </div>
  );
}
