"use client";

import { useEffect, useState } from "react";
import { cafe } from "@/data/cafe";
import { whatsappLink } from "@/lib/format";

/**
 * Floating WhatsApp order button. It stays hidden while the hero's own WhatsApp
 * button is on screen (or below it), then slides in within thumb reach.
 */
export function OrderButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroButton = document.getElementById("hero-order");
    if (!heroButton) return;
    const io = new IntersectionObserver(([entry]) =>
      setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0),
    );
    io.observe(heroButton);
    return () => io.disconnect();
  }, []);

  return (
    <a
      href={whatsappLink(cafe.contact.whatsapp, cafe.contact.whatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${cafe.orderButton.long} ${cafe.newTab}`}
      // Hidden from keyboard and screen readers until it appears
      aria-hidden={!visible}
      tabIndex={visible ? undefined : -1}
      className={`order-float fixed right-4 bottom-4 z-30 flex items-center gap-2 rounded-full border-2 border-chai bg-haldi px-5 py-3 font-semibold text-chai shadow-[0_6px_20px_-6px_rgb(59_36_22/0.45)] active:scale-[0.97] sm:right-6 sm:bottom-6 ${
        visible ? "" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M9 9.5c.3 2.4 2.3 4.6 5 5.2l1.3-1.3-1.8-.9-.8.7a4 4 0 0 1-2.2-2.2l.7-.8-.9-1.8z" fill="currentColor" />
      </svg>
      <span className="sm:hidden">{cafe.orderButton.short}</span>
      <span className="hidden sm:inline">{cafe.orderButton.long}</span>
    </a>
  );
}
