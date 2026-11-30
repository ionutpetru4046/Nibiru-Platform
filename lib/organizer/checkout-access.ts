
type CheckoutAccess = {
    eventId: string;
    quantity: number;
    grantedAt: number;
    expiresAt: number;
  };
  
  const ACCESS_DURATION = 5 * 60 * 1000;
  
  function getAccessKey(eventId: string, quantity: number) {
    return `nibiru-checkout-access-${eventId}-${quantity}`;
  }
  
  export function grantCheckoutAccess(
    eventId: string,
    quantity: number,
  ): void {
    const access: CheckoutAccess = {
      eventId,
      quantity,
      grantedAt: Date.now(),
      expiresAt: Date.now() + ACCESS_DURATION,
    };
  
    sessionStorage.setItem(
      getAccessKey(eventId, quantity),
      JSON.stringify(access),
    );
  }
  
  export function hasCheckoutAccess(
    eventId: string,
    quantity: number,
  ): boolean {
    try {
      const stored = sessionStorage.getItem(
        getAccessKey(eventId, quantity),
      );
  
      if (!stored) return false;
  
      const access = JSON.parse(stored) as CheckoutAccess;
  
      const isValid =
        access.eventId === eventId &&
        access.quantity === quantity &&
        Number.isFinite(access.expiresAt) &&
        access.expiresAt > Date.now() &&
        Number.isFinite(access.grantedAt);
  
      if (!isValid) {
        sessionStorage.removeItem(getAccessKey(eventId, quantity));
        return false;
      }
  
      return true;
    } catch {
      sessionStorage.removeItem(getAccessKey(eventId, quantity));
      return false;
    }
  }
  
  export function clearCheckoutAccess(
    eventId: string,
    quantity: number,
  ): void {
    sessionStorage.removeItem(getAccessKey(eventId, quantity));
  }
  