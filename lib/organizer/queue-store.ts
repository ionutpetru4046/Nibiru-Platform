
export type QueueSession = {
    id: string;
    eventId: string;
    eventTitle: string;
    quantity: number;
    position: number;
    initialPosition: number;
    status: "waiting" | "access-granted";
    updatedAt: string;
  };
  
  const STORAGE_KEY = "nibiru-queue-sessions";
  
  export function getQueueSessions(): QueueSession[] {
    if (typeof window === "undefined") {
      return [];
    }
  
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
  
      if (!stored) {
        return [];
      }
  
      const parsed: unknown = JSON.parse(stored);
  
      if (!Array.isArray(parsed)) {
        return [];
      }
  
      return parsed.filter(
        (item): item is QueueSession =>
          item !== null &&
          typeof item === "object" &&
          typeof item.id === "string" &&
          typeof item.eventId === "string" &&
          typeof item.eventTitle === "string" &&
          Number.isInteger(item.quantity) &&
          Number.isInteger(item.position) &&
          Number.isInteger(item.initialPosition) &&
          (item.status === "waiting" ||
            item.status === "access-granted"),
      );
    } catch {
      return [];
    }
  }
  
  export function saveQueueSession(session: QueueSession) {
    const sessions = getQueueSessions();
  
    const updatedSessions = [
      ...sessions.filter((item) => item.id !== session.id),
      session,
    ];
  
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedSessions),
    );
  
    window.dispatchEvent(new Event("nibiru-queue-updated"));
  }
  
  export function removeQueueSession(id: string) {
    const sessions = getQueueSessions();
  
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(sessions.filter((item) => item.id !== id)),
    );
  
    window.dispatchEvent(new Event("nibiru-queue-updated"));
  }
  