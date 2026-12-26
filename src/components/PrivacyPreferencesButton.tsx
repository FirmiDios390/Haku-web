"use client";

export function PrivacyPreferencesButton({ label }: { label: string }) {
  return (
    <button
      className="privacy-preferences-button"
      type="button"
      onClick={() => window.dispatchEvent(new Event("haku:privacy-open"))}
    >
      {label}
    </button>
  );
}
