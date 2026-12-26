"use client";

import { useEffect, useRef } from "react";
import { trackAnalyticsEvent } from "@/config/analytics";

export function RoomViewTracking() {
  const sent = useRef(false);

  useEffect(() => {
    const sendIfAllowed = () => {
      if (!sent.current) sent.current = trackAnalyticsEvent("room_view");
    };

    sendIfAllowed();
    window.addEventListener("haku:consent-change", sendIfAllowed);
    return () => window.removeEventListener("haku:consent-change", sendIfAllowed);
  }, []);

  return null;
}
