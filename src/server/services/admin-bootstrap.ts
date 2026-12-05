import bcrypt from "bcryptjs";
import { adminEmail, adminPassword } from "../env";
import { User } from "../models/user";

export async function ensureAdminUser(): Promise<void> {
  const email = adminEmail();
  const password = adminPassword();
  if (!email || !password) return;
  const existing = await User.findOne({ email });
  if (existing) {
    let dirty = false;
    if (existing.role !== "admin") {
      existing.role = "admin";
      dirty = true;
    }
    if (!existing.passwordHash) {
      existing.passwordHash = await bcrypt.hash(password, 10);
      dirty = true;
    }
    if (dirty) await existing.save();
    return;
  }
  await User.create({
    email,
    passwordHash: await bcrypt.hash(password, 10),
    creditBalance: 0,
    role: "admin",
  });
}
