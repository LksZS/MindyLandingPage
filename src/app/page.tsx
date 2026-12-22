import { db } from "@/db";
import { sql } from "drizzle-orm";
import MindlyExperience from "@/components/mindly/mindly-experience";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  await db.execute(sql`select 1`);

  return <MindlyExperience />;
}
