import { cookies } from "next/headers";
import { getIronSession } from "iron-session";

const sessionOptions = {
  password: process.env.SESSION_PASSWORD,
  cookieName: process.env.SESSION_COOKIE_NAME || "app_session",
  cookieOptions: {
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    httpOnly: true,
    path: "/",
  },
};

export async function getSession() {
  const cookieStore = await cookies();
  return getIronSession(cookieStore, sessionOptions);
}

export async function getSessionUser() {
  const session = await getSession();
  return session.user ?? null;
}

export async function setSessionUser(user) {
  const session = await getSession();
  session.user = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role || "user",
  };
  await session.save();
}

export async function destroySession() {
  const session = await getSession();
  await session.destroy();
}
