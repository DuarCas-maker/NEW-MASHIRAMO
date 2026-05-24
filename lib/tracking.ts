type TrackingEventPayload = Record<string, string | number | boolean | undefined>;

function sendTrackingEvent(eventName: string, payload?: TrackingEventPayload) {
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent("mashiramo:tracking", {
      detail: { eventName, payload },
    }),
  );
}

export function trackPageView(path: string) {
  sendTrackingEvent("PageView", { path });
}

export function trackViewContent(contentName: string) {
  sendTrackingEvent("ViewContent", { contentName });
}

export function trackLead(source: string) {
  sendTrackingEvent("Lead", { source });
}

export function trackWhatsAppClick(context: string) {
  sendTrackingEvent("WhatsAppClick", { context });
}

export function trackFormSubmit(formType: string) {
  sendTrackingEvent("FormSubmit", { formType });
}
