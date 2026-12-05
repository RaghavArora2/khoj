import { getIronSession, type IronSession } from "iron-session";
import { cookies } from "next/headers";
import { sessionSecret } from "../env";

export type KhojSession = {
  userId?: string;
  email?: string;
  role?: "user" | "admin";
};

export async function getSession(): Promise<IronSession<KhojSession>> {
  const cookieStore = await cookies();
  return getIronSession<KhojSession>(cookieStore, {
    password: sessionSecret(),
    cookieName: "khoj_session",
    cookieOptions: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    },
  });
}

export async function establishSession(user: {
  _id: { toString(): string };
  email: string;
  role?: string;
}): Promise<IronSession<KhojSession>> {
  const session = await getSession();
  session.userId = String(user._id);
  session.email = user.email;
  session.role = user.role === "admin" ? "admin" : "user";
  await session.save();
  return session;
}
