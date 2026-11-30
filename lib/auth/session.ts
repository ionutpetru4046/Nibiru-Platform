
import "server-only";

import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const SESSION_COOKIE = "nibiru_organizer_session";
const SESSION_DURATION = 60 * 60 * 8; // 8 hours

function getSessionSecret() {
  const secret = process.env.NIBIRU_SESSION_SECRET;

  if (!secret) {
    throw new Error("NIBIRU_SESSION_SECRET is not configured.");
  }

  return new TextEncoder().encode(secret);
}

export type OrganizerSession = {
  userId: string;
  email: string;
  role: "owner";
};

export async function createSession() {
  const email = process.env.NIBIRU_DEMO_EMAIL;

  if (!email) {
    throw new Error("NIBIRU_DEMO_EMAIL is not configured.");
  }

  const session: OrganizerSession = {
    userId: "demo-organizer",
    email,
    role: "owner",
  };

  const token = await new SignJWT(session)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("8h")
    .setIssuer("nibiru-platform")
    .setAudience("nibiru-organizer")
    .sign(getSessionSecret());

  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DURATION,
  });
}

export async function getSession(): Promise<OrganizerSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (!token) {
    return null;
  }

  try {
    const { payload } = await jwtVerify(token, getSessionSecret(), {
      issuer: "nibiru-platform",
      audience: "nibiru-organizer",
      algorithms: ["HS256"],
    });

    if (
      typeof payload.userId !== "string" ||
      typeof payload.email !== "string" ||
      payload.role !== "owner"
    ) {
      return null;
    }

    return {
      userId: payload.userId,
      email: payload.email,
      role: "owner",
    };
  } catch {
    return null;
  }
}

export async function deleteSession() {
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}
