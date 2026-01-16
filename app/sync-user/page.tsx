import { redirect } from "next/navigation";
import { syncUser } from "./actions";

export default async function SyncUserPage() {
  await syncUser();
  return redirect("/dashboard");
} 