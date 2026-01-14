export type Role = "admin" | "restricted";

export interface ApiUser {
  username: string;
  role: Role;
  market: string;
  region: string;
}

export const users: Record<string, ApiUser> = {
  admin:    { username: "admin", role: "admin",     market: "*",        region: "*" },
  laurence: { username: "laurence", role: "restricted", market: "Nashville", region: "Central" },
  alex:     { username: "alex", role: "restricted", market: "Austin",    region: "South" }
};

import { Request } from "express";

export function requireUser(req: Request): ApiUser {
  return req.user!;
}