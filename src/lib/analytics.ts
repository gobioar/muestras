export const GTM_ID = "GTM-MVL7GVSN";

type SampleRequestEvent = {
  paymentMethod: "mp" | "transfer";
  transactionId: string;
  value?: number | null;
};

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/**
 * Empuja al dataLayer de GTM el evento `sample_request_completed` cuando un
 * pedido de muestras queda completo. Se deduplica por transactionId (en
 * sessionStorage) para que recargar /gracias no cuente el pedido dos veces.
 */
export function trackSampleRequestCompleted({ paymentMethod, transactionId, value }: SampleRequestEvent) {
  if (typeof window === "undefined") return;

  const dedupeKey = `gobio.tracked.${transactionId}`;
  try {
    if (sessionStorage.getItem(dedupeKey)) return;
    sessionStorage.setItem(dedupeKey, "1");
  } catch {
    // sessionStorage no disponible: seguimos sin deduplicar
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "sample_request_completed",
    payment_method: paymentMethod,
    transaction_id: transactionId,
    value: typeof value === "number" ? value : undefined,
    currency: "ARS",
  });
}
