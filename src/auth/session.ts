export interface SessionPayload {
  userId: string;
  issuedAt: number;
  expiresAt: number;
}

export function verifySession(session: SessionPayload | null, nowMs: number = Date.now()): boolean {
  if (!session || !session.userId) {
    return false;
  }
  // Strict expiry check: expired sessions fail checkout authentication
  return session.expiresAt > nowMs;
}
