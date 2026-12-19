"use client";

export const CAL_NAMESPACE = "20-min-meeting";
export const CAL_LINK = "nawfal-irfan/20-min-meeting";
export const CAL_FALLBACK_URL = `https://cal.com/${CAL_LINK}`;

/**
 * Programmatically initializes and opens the Cal.com booking modal.
 * Works reliably from any button or dynamically mounted dialog, with automatic
 * fallback to opening Cal.com in a new tab if embed scripts are blocked.
 */
export async function openCalMeeting(): Promise<void> {
  if (typeof window === "undefined") return;

  const isDark = document.documentElement.classList.contains("dark");
  const theme = isDark ? "dark" : "light";

  try {
    const { getCalApi } = await import("@calcom/embed-react");
    const cal = await getCalApi({ namespace: CAL_NAMESPACE });

    cal("ui", {
      theme,
      hideEventTypeDetails: false,
      layout: "month_view",
    });

    cal("modal", {
      calLink: CAL_LINK,
      config: {
        layout: "month_view",
        theme,
      },
    });
  } catch {
    window.open(CAL_FALLBACK_URL, "_blank", "noopener,noreferrer");
  }
}
