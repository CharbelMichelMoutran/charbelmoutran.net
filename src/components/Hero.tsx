import Image from "next/image";
import { site } from "@/content/site";

const RING_TEXT = "ZAHLÉ 33.85°N 35.90°E  ·  STANFORD 37.43°N 122.17°W  ·  ";

/** Avatar wrapped in a slowly turning ring of home → here coordinates. */
function Avatar() {
  return (
    <div className="relative size-[9.5rem] sm:size-[17rem]">
      <svg
        viewBox="0 0 200 200"
        aria-hidden="true"
        className="animate-spin-slow absolute inset-0 size-full text-ink"
      >
        <defs>
          <path id="ring" d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" />
        </defs>
        <circle cx="100" cy="100" r="99" className="fill-card" />
        <text className="fill-current font-mono text-[9.2px] tracking-[0.14em]">
          <textPath href="#ring" textLength="548" lengthAdjust="spacing">
            {RING_TEXT}
          </textPath>
        </text>
      </svg>
      <Image
        src="/images/avatar.webp"
        alt="Portrait of Charbel Moutran"
        width={800}
        height={800}
        preload
        sizes="(min-width: 640px) 220px, 120px"
        className="absolute inset-[12.5%] size-[75%] rounded-full object-cover"
      />
    </div>
  );
}

export function Hero() {
  return (
    <div className="relative">
      <div className="relative h-[15.5rem] overflow-hidden rounded-3xl bg-[#0c1512] sm:h-[21rem]">
        <Image
          src="/images/banner.webp"
          alt=""
          fill
          preload
          sizes="(min-width: 1152px) 1152px, 100vw"
          className="object-cover object-[60%_50%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c1512]/90 via-[#0c1512]/45 to-transparent" />
        <div className="relative flex h-full flex-col justify-center px-5 pb-6 sm:px-16 sm:pb-4">
          <h1 className="font-serif text-[3.1rem] leading-[0.95] tracking-tight text-white sm:text-[5.5rem]">
            {site.name}
          </h1>
          <p className="mt-3 font-mono text-[0.8rem] leading-relaxed text-white/85 sm:mt-4 sm:text-lg">
            {site.tagline.split(" • ").map((part, i) => (
              <span key={part}>
                {i > 0 && <span className="hidden sm:inline"> • </span>}
                <span className="block sm:inline">{part}</span>
              </span>
            ))}
          </p>
        </div>
        <p className="absolute top-3 right-3 rounded-md bg-black/45 px-1.5 py-0.5 font-mono text-[0.6rem] text-white/75 backdrop-blur-sm sm:top-4 sm:right-4 sm:px-2 sm:py-1 sm:text-[0.7rem]">
          every building in Zahlé · © OpenStreetMap contributors
        </p>
      </div>
      <div className="absolute top-[11.5rem] right-3 z-10 sm:top-[12.5rem] sm:right-12">
        <Avatar />
      </div>
    </div>
  );
}
