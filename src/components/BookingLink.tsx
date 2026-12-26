"use client";

import { useContext, type MouseEvent } from "react";
import { site } from "@/config/site";
import { ArrowIcon } from "@/components/Icons";
import { trackAnalyticsEvent } from "@/config/analytics";
import { BookingFlowContext } from "@/components/BookingFlowContext";

type BookingLinkProps = {
  children: React.ReactNode;
  className?: string;
  onOpen?: () => void;
  buttonLocation?: string;
  roomType?: "shared" | "private";
};

export function BookingLink({ children, className = "", onOpen, buttonLocation = "other", roomType }: BookingLinkProps) {
  const bookingFlow = useContext(BookingFlowContext);
  const openModal = (event: MouseEvent<HTMLAnchorElement>) => {
    trackAnalyticsEvent("booking_click", { button_location: buttonLocation });
    if (roomType) trackAnalyticsEvent("room_click", { room_type: roomType, button_location: buttonLocation });
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !bookingFlow) {
      trackAnalyticsEvent("booking_external_click", { button_location: buttonLocation });
      return;
    }
    event.preventDefault();
    onOpen?.();
    bookingFlow.openBooking(event.currentTarget);
  };

  return <a className={className} data-booking-location={buttonLocation} href={site.bookingUrl} target="_blank" rel="noopener noreferrer" aria-haspopup="dialog" aria-controls="booking-modal" onClick={openModal}>{children}<ArrowIcon diagonal /></a>;
}
