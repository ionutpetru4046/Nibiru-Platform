
export type TrafficType = "normal" | "suspicious" | "blocked";

export type TrafficEvent = {
  id: string;
  type: TrafficType;
  source: string;
  timestamp: string;
};

const STORAGE_KEY = "nibiru-security-events";

export function getSecurityEvents(): TrafficEvent[] {
  if (typeof window === "undefined") return [];

  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) return [];

    const parsed: unknown = JSON.parse(stored);

    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (item): item is TrafficEvent =>
        item !== null &&
        typeof item === "object" &&
        typeof item.id === "string" &&
        (item.type === "normal" ||
          item.type === "suspicious" ||
          item.type === "blocked") &&
        typeof item.source === "string" &&
        typeof item.timestamp === "string",
    );
  } catch {
    return [];
  }
}

export function recordSecurityEvent(
  type: TrafficType,
  source: string,
): TrafficEvent {
  const event: TrafficEvent = {
    id: crypto.randomUUID(),
    type,
    source,
    timestamp: new Date().toISOString(),
  };

  const events = [event, ...getSecurityEvents()].slice(0, 100);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));

  window.dispatchEvent(new Event("nibiru-security-updated"));

  return event;
}
