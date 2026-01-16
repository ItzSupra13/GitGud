"use server";

import { auth, clerkClient } from "@clerk/nextjs/server";
import { fetchMutation } from "convex/nextjs";
import { api } from "@/convex/_generated/api";

export async function syncUser() {
  const { userId } = await auth();
  if (!userId) throw new Error("Not authenticated");

  const clerk = await clerkClient();
  const user = await clerk.users.getUser(userId);

  await fetchMutation(api.users.syncUser, {
    clerkId: user.id,
    email: user.emailAddresses[0].emailAddress,
    firstName: user.firstName ?? undefined,
    lastName: user.lastName ?? undefined,
    imageUrl: user.imageUrl ?? undefined,
  });
}
