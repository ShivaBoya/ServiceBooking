import React from "react";
import ResponsiveImage from "./ResponsiveImage";

export default function ProductSection() {
  return (
    <section className="bg-white text-black">
      <div className="mx-auto max-w-[980px] px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
        <div className="order-2 md:order-1 text-center md:text-left">
          <h2 className="text-[34px] leading-tight font-semibold md:text-[48px]">
            iPhone 15
          </h2>
          <p className="mt-3 text-base md:text-xl text-black/70">
            New camera. New design. All-day battery life. Super Retina XDR display.
          </p>
          <div className="mt-6 flex items-center justify-center md:justify-start gap-4">
            <a
              href="#"
              className="text-[#0071e3] hover:underline text-sm md:text-base font-medium"
            >
              Learn more &gt;
            </a>
            <a
              href="#"
              className="text-[#0071e3] hover:underline text-sm md:text-base font-medium"
            >
              Buy &gt;
            </a>
          </div>
        </div>

        <div className="order-1 md:order-2">
          <ResponsiveImage
            src="/assets/iphone15-angle-lg.jpg"
            alt="iPhone 15 angled"
            sources={[
              { srcSet: "/assets/iphone15-angle-sm.jpg", media: "(max-width: 767px)" },
              { srcSet: "/assets/iphone15-angle-md.jpg", media: "(max-width: 1023px)" },
              { srcSet: "/assets/iphone15-angle-lg.jpg", media: "(min-width: 1024px)" },
            ]}
            className="w-full h-auto"
            aspect="aspect-[4/3]"
          />
        </div>
      </div>
    </section>
  );
}
