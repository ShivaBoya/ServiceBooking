import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#f5f5f7] text-[#6e6e73] text-xs leading-relaxed">
      <div className="mx-auto max-w-[980px] px-4 py-8 space-y-4">
        <p>
          © {new Date().getFullYear()} Apple Inc. All rights reserved.
        </p>
        <p>
          Apple, iPhone, and the Apple logo are trademarks of Apple Inc., registered in the U.S. and other countries.
        </p>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          <a href="#" className="hover:underline">Privacy Policy</a>
          <span>·</span>
          <a href="#" className="hover:underline">Terms of Use</a>
          <span>·</span>
          <a href="#" className="hover:underline">Sales and Refunds</a>
          <span>·</span>
          <a href="#" className="hover:underline">Legal</a>
          <span>·</span>
          <a href="#" className="hover:underline">Site Map</a>
        </div>
      </div>
    </footer>
  );
}
