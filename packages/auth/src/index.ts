import { auth } from "./auth";

export { auth };

export type SessionPayload = typeof auth.$Infer.Session;
export type User = SessionPayload["user"];
