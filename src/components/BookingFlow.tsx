"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, X } from "lucide-react";
import { ArrowIcon } from "@/components/Icons";
import { BookingFlowContext } from "@/components/BookingFlowContext";
import { StayPolicies, StayRates, StaySchedule } from "@/components/StayDetails";
import { getHostelInformation } from "@/config/hostelInfo";
import { trackBookingInteraction } from "@/config/analytics";
import { homePath, site, type Locale } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries";

type BookingFlowProps = {
  children: React.ReactNode;
  locale: Locale;
  dict: Dictionary;
};

type BookingStep = "conditions" | "dates";

export function BookingFlow({ children, locale, dict }: BookingFlowProps) {
  const hostelInfo = getHostelInformation(locale);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const checkDatesRef = useRef<HTMLButtonElement>(null);
  const backToConditionsRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const restoreFocusRef = useRef(true);
  const afterCloseRef = useRef<(() => void) | undefined>(undefined);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const widgetTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [session, setSession] = useState(0);
  const [bookingStep, setBookingStep] = useState<BookingStep>("conditions");
  const [widgetLoaded, setWidgetLoaded] = useState(false);
  const [widgetTimedOut, setWidgetTimedOut] = useState(false);
  const [widgetAttempt, setWidgetAttempt] = useState(0);
  const [compactWidgetViewport, setCompactWidgetViewport] = useState(false);
  const widgetContainerRef = useRef<HTMLDivElement>(null);
  const previousStepRef = useRef<BookingStep>("conditions");

  const openBooking = useCallback((trigger: HTMLElement) => {
    if (dialogRef.current?.open || isOpen) return;
    triggerRef.current = trigger;
    restoreFocusRef.current = true;
    afterCloseRef.current = undefined;
    setBookingStep("conditions");
    setWidgetLoaded(false);
    setWidgetTimedOut(false);
    setWidgetAttempt(0);
    setSession((current) => current + 1);
    setIsOpen(true);
  }, [isOpen]);

  useEffect(() => {
    const previousStep = previousStepRef.current;
    previousStepRef.current = bookingStep;
    if (!isOpen || previousStep === bookingStep) return;
    if (bookingStep === "dates") backToConditionsRef.current?.focus();
    else checkDatesRef.current?.focus();
  }, [bookingStep, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const dialog = dialogRef.current;
    if (!dialog) return;

    const scrollPosition = window.scrollY;
    const body = document.body;
    const root = document.documentElement;
    const previous = {
      overflow: body.style.overflow,
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
      paddingRight: body.style.paddingRight,
    };
    const scrollbarWidth = Math.max(0, window.innerWidth - root.clientWidth);

    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollPosition}px`;
    body.style.width = "100%";
    if (scrollbarWidth) body.style.paddingRight = `${scrollbarWidth}px`;

    dialog.showModal();
    trackBookingInteraction("booking_modal_open");
    requestAnimationFrame(() => closeRef.current?.focus());

    return () => {
      body.style.overflow = previous.overflow;
      body.style.position = previous.position;
      body.style.top = previous.top;
      body.style.width = previous.width;
      body.style.paddingRight = previous.paddingRight;
      const previousScrollBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      window.scrollTo(0, scrollPosition);
      root.style.scrollBehavior = previousScrollBehavior;
      requestAnimationFrame(() => {
        if (restoreFocusRef.current) triggerRef.current?.focus({ preventScroll: true });
        const afterClose = afterCloseRef.current;
        afterCloseRef.current = undefined;
        if (afterClose) requestAnimationFrame(afterClose);
      });
    };
  }, [isOpen]);

  useEffect(() => () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    if (widgetTimeoutRef.current) clearTimeout(widgetTimeoutRef.current);
  }, []);

  useEffect(() => {
    const compactViewport = window.matchMedia("(max-width: 349px)");
    const updateCompactViewport = () => setCompactWidgetViewport(compactViewport.matches);
    updateCompactViewport();
    compactViewport.addEventListener("change", updateCompactViewport);
    return () => compactViewport.removeEventListener("change", updateCompactViewport);
  }, []);

  useEffect(() => {
    if (!isOpen || bookingStep !== "dates" || compactWidgetViewport) return;
    const container = widgetContainerRef.current;
    if (!container || typeof ResizeObserver === "undefined") return;

    let lastWidth = Math.round(container.getBoundingClientRect().width);
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    const observer = new ResizeObserver(([entry]) => {
      const nextWidth = Math.round(entry.contentRect.width);
      if (Math.abs(nextWidth - lastWidth) < 2) return;
      lastWidth = nextWidth;
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        setWidgetLoaded(false);
        setWidgetTimedOut(false);
        setWidgetAttempt((attempt) => attempt + 1);
      }, 220);
    });
    observer.observe(container);

    return () => {
      observer.disconnect();
      if (resizeTimer) clearTimeout(resizeTimer);
    };
  }, [bookingStep, compactWidgetViewport, isOpen]);

  useEffect(() => {
    if (widgetTimeoutRef.current) clearTimeout(widgetTimeoutRef.current);
    if (!isOpen || bookingStep !== "dates" || widgetLoaded || compactWidgetViewport) return;

    // A missing iframe load event can indicate a stalled request. The load event
    // itself is not treated as proof that the cross-origin booking flow works.
    widgetTimeoutRef.current = setTimeout(() => setWidgetTimedOut(true), 12000);
    return () => {
      if (widgetTimeoutRef.current) clearTimeout(widgetTimeoutRef.current);
      widgetTimeoutRef.current = null;
    };
  }, [bookingStep, compactWidgetViewport, isOpen, widgetAttempt, widgetLoaded]);

  const finishClose = useCallback(() => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    dialogRef.current?.close();
    setIsClosing(false);
    setIsOpen(false);
    setBookingStep("conditions");
    setWidgetLoaded(false);
    setWidgetTimedOut(false);
    setWidgetAttempt(0);
  }, []);

  const closeBooking = useCallback((options?: { restoreFocus?: boolean; afterClose?: () => void }) => {
    if (!dialogRef.current?.open || isClosing) return;
    const restoreFocus = options?.restoreFocus ?? true;
    const afterClose = options?.afterClose;
    restoreFocusRef.current = restoreFocus;
    afterCloseRef.current = afterClose;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finishClose();
      return;
    }
    setIsClosing(true);
    closeTimerRef.current = setTimeout(finishClose, 160);
  }, [finishClose, isClosing]);

  const conditionsHref = `${homePath(locale)}#stay-info`;
  const showAllConditions = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    closeBooking({
      restoreFocus: false,
      afterClose: () => {
        if (window.location.pathname === homePath(locale)) {
          window.history.pushState(null, "", conditionsHref);
          document.getElementById("stay-info")?.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
            block: "start",
          });
          return;
        }
        window.location.assign(conditionsHref);
      },
    });
  };

  const contextValue = useMemo(() => ({ openBooking }), [openBooking]);

  const showDateSelector = () => {
    trackBookingInteraction("booking_engine_open");
    setWidgetLoaded(false);
    setWidgetTimedOut(false);
    setWidgetAttempt(0);
    setBookingStep("dates");
  };

  const retryWidget = () => {
    setWidgetLoaded(false);
    setWidgetTimedOut(false);
    setWidgetAttempt((attempt) => attempt + 1);
  };

  const showConditions = () => {
    setBookingStep("conditions");
  };

  const isDateStep = bookingStep === "dates";

  return <BookingFlowContext.Provider value={contextValue}>
    {children}
    <dialog
      ref={dialogRef}
      id="booking-modal"
      className={isDateStep ? "booking-dialog booking-dialog-dates" : "booking-dialog"}
      data-closing={isClosing ? "true" : undefined}
      aria-labelledby="booking-modal-title"
      aria-describedby="booking-modal-subtitle"
      onCancel={(event) => { event.preventDefault(); closeBooking(); }}
      onClick={(event) => { if (event.target === event.currentTarget) closeBooking(); }}
    >
      <section className={`booking-sheet${isDateStep ? " booking-sheet-dates" : ""}`}>
        <header className="booking-modal-header">
          <div>
            {isDateStep && <button
              ref={backToConditionsRef}
              type="button"
              className="booking-modal-back"
              aria-label={dict.bookingModal.backToConditions}
              onClick={showConditions}
            >
              <ArrowLeft aria-hidden="true" />
              <span>{dict.bookingModal.backToConditions}</span>
            </button>}
            <span>HAKU HOSTEL / LIMA</span>
            <h2 id="booking-modal-title">{isDateStep ? dict.bookingModal.chooseDatesTitle : dict.bookingModal.title}</h2>
            <p id="booking-modal-subtitle">{isDateStep ? dict.bookingModal.chooseDatesSubtitle : dict.bookingModal.subtitle}</p>
          </div>
          <button ref={closeRef} type="button" className="booking-modal-close" aria-label={dict.bookingModal.close} onClick={() => closeBooking()}><X aria-hidden="true" /></button>
        </header>
        {isDateStep ? <div ref={widgetContainerRef} className="booking-modal-widget" data-loaded={widgetLoaded ? "true" : undefined}>
          {compactWidgetViewport ? <div className="booking-widget-compact">
            <p>{dict.bookingModal.compactWidgetNotice}</p>
            <a className="button button-blue" href={site.bookingEngineEmbedUrl} target="_blank" rel="noopener noreferrer">{dict.bookingModal.compactWidgetOpen}<ArrowIcon diagonal /></a>
          </div> : <>
          {!widgetLoaded && <p className="booking-widget-loading" role="status">{dict.bookingModal.widgetLoading}</p>}
          {/* BananaDesk's widget currently logs a SyntaxError from its own classic inline import; the provider owns that source. */}
          <iframe
            key={widgetAttempt}
            className="booking-widget-frame"
            src={site.bookingEngineEmbedUrl}
            title={dict.bookingModal.widgetTitle}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            sandbox="allow-scripts allow-forms allow-same-origin allow-top-navigation-by-user-activation"
            allow="payment"
            onLoad={() => setWidgetLoaded(true)}
          />
          {widgetTimedOut && <div className="booking-widget-recovery" role="status">
            <p>{dict.bookingModal.widgetSlow}</p>
            <div>
              <button type="button" className="booking-widget-retry" onClick={retryWidget}>{dict.bookingModal.retryWidget}</button>
              <button type="button" className="booking-widget-wait" onClick={() => setWidgetTimedOut(false)}>{dict.bookingModal.keepWaiting}</button>
            </div>
          </div>}
          </>}
        </div> : <div className="booking-modal-scroll">
          <StaySchedule info={hostelInfo.stay} labels={dict.stay} variant="modal" />
          <StayRates info={hostelInfo.stay} labels={dict.stay} variant="modal" />
          <StayPolicies key={session} info={hostelInfo.stay} labels={dict.stay} variant="modal" />
          <a className="booking-conditions-link" href={conditionsHref} onClick={showAllConditions}>{dict.bookingModal.viewAll}<ArrowIcon diagonal /></a>
        </div>}
        <footer className={`booking-modal-footer${isDateStep ? " booking-modal-footer-dates" : ""}`}>
          {!isDateStep && <button ref={checkDatesRef} type="button" className="button button-blue booking-check-dates" onClick={showDateSelector}>{dict.bookingModal.checkDates}<ArrowIcon diagonal /></button>}
          <p>{isDateStep ? dict.bookingModal.redirectNotice : dict.bookingModal.helper}</p>
          {isDateStep && <div className="booking-widget-fallback">
            <span>{dict.bookingModal.fallbackHelp}</span>
            <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer">{dict.bookingModal.openBookingExternally}</a>
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer">{dict.bookingModal.contactReception}</a>
          </div>}
        </footer>
      </section>
    </dialog>
  </BookingFlowContext.Provider>;
}
