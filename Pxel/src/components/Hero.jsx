import React from "react";
import ResponsiveImage from "./ResponsiveImage";

export default function Hero() {
  return (
    <section className="bg-black text-white">
      {/* Copy block */}
      <div className="mx-auto max-w-[980px] px-4 pt-16 md:pt-20 text-center">
        <h1 className="text-[40px] leading-[1.05] font-semibold md:text-[56px]">
          iPhone 15 Pro
        </h1>
        <p className="mt-3 md:mt-4 text-lg md:text-2xl text-white/80">
          Titanium. So strong. So light. So Pro.
        </p>
        <div className="mt-6 flex items-center justify-center gap-4">
          <a
            href="#"
            className="inline-flex h-10 px-5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] transition-colors text-sm font-medium"
          >
            Learn more
          </a>
          <a
            href="#"
            className="inline-flex h-10 px-5 rounded-full ring-1 ring-white/60 hover:bg-white hover:text-black transition-colors text-sm font-medium"
          >
            Buy
          </a>
        </div>
      </div>

      {/* Hero image (replace with your actual asset) */}
      <div className="mx-auto max-w-[1400px] px-4">
        <ResponsiveImage
          src="/assets/iphone15pro-hero-lg.jpg"
          alt="iPhone 15 Pro hero"
          sources={[
            { srcSet: "/assets/iphone15pro-hero-sm.jpg", media: "(max-width: 767px)" },
            { srcSet: "/assets/iphone15pro-hero-md.jpg", media: "(max-width: 1023px)" },
            { srcSet: "/assets/iphone15pro-hero-lg.jpg", media: "(min-width: 1024px)" },
          ]}
          className="w-full h-auto select-none mt-10 md:mt-12"
          aspect="aspect-[16/9]"
        />
      </div>

      {/* Fine print / CTA underline spacer */}
      <div className="h-8 md:h-12" />
    </section>
  );
}
