import { SessionPayload, verifySession } from '../auth/session';

export function processCheckout(session: SessionPayload | null, totalUsd: number) {
  if (!verifySession(session)) {
    throw new Error('HTTP 401: Checkout failed after login due to expired session');
  }
  return { ok: true, chargedUsd: totalUsd };
}
