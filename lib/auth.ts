
import { cookies } from "next/headers";
import { createHash } from "node:crypto";
import { prisma } from "./prisma";

export async function getUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("painted_dog_session")?.value;

  if (!token) return null;

  const tokenHash = createHash("sha256")
    .update(token)
    .digest("hex");

  const session = await prisma.session.findUnique({
    where: { tokenHash },
    include: { user: true },
  });

  if (!session || session.expiresAt <= new Date()) {
    return null;
  }

  return {
    id: session.user.id,
    name: session.user.name,
    email: session.user.email,
    role: session.user.role,
  };
}
