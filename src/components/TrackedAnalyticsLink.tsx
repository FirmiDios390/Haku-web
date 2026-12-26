"use client";

import { trackAnalyticsEvent, type HakuAnalyticsEvent } from "@/config/analytics";

type TrackedAnalyticsLinkProps = {
  href: string;
  eventName: Extract<HakuAnalyticsEvent, "whatsapp_click" | "directions_click" | "instagram_click">;
  buttonLocation: string;
  className?: string;
  target?: "_blank" | "_self";
  rel?: string;
  children: React.ReactNode;
};

export function TrackedAnalyticsLink({ href, eventName, buttonLocation, className, target, rel, children }: TrackedAnalyticsLinkProps) {
  return <a href={href} className={className} target={target} rel={rel} onClick={() => trackAnalyticsEvent(eventName, { button_location: buttonLocation })}>{children}</a>;
}
