import { redirect } from "next/navigation";
import { ForbiddenError } from "../errors";
import { UnauthorizedError } from "./api-key";
import { getSession } from "./session";
import { connectDb } from "../db/connect";
import { User } from "../models/user";

export type AuthedUser = {
  id: string;
  email: string;
  role: "user" | "admin";
  credits: number;
};

export async function currentUser(): Promise<AuthedUser | null> {
  const session = await getSession();
  if (!session.userId) return null;
  await connectDb();
  const user = await User.findById(session.userId).lean();
  if (!user) return null;
  return {
    id: String(user._id),
    email: user.email,
    role: user.role === "admin" ? "admin" : "user",
    credits: user.creditBalance ?? 0,
  };
}

export async function requireUserPage(next = "/dashboard"): Promise<AuthedUser> {
  const user = await currentUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(next)}`);
  return user;
}

export async function requireAdminPage(): Promise<AuthedUser> {
  const user = await requireUserPage("/ops");
  if (user.role !== "admin") redirect("/dashboard");
  return user;
}

export async function requireUserApi(): Promise<AuthedUser> {
  const user = await currentUser();
  if (!user) throw new UnauthorizedError("login required");
  return user;
}

export async function requireAdminApi(): Promise<AuthedUser> {
  const user = await requireUserApi();
  if (user.role !== "admin") throw new ForbiddenError();
  return user;
}
