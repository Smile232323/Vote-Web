import { NextResponse } from "next/server";
import { db } from "@/db";
import { submissions, votes } from "@/db/schema";
import { getUserHash } from "@/lib/auth";
import { eq, inArray, sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

function parseJsonSafe<T>(value: string | null, fallback: T): T {
  if (value == null) return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

export async function GET() {
  const userHash = await getUserHash();
  if (!userHash) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }

  const mySubmissions = db
    .select()
    .from(submissions)
    .where(eq(submissions.userHash, userHash))
    .orderBy(sql`${submissions.createdAt} DESC`)
    .all();

  const submissionIds = mySubmissions.map((s) => s.id);

  const voteRows =
    submissionIds.length === 0
      ? []
      : db
          .select({
            submissionId: votes.submissionId,
            vote: votes.vote,
            count: sql<number>`count(*)`,
          })
          .from(votes)
          .where(inArray(votes.submissionId, submissionIds))
          .groupBy(votes.submissionId, votes.vote)
          .all();

  const voteMap = new Map<number, { OQ: number; 刚好: number; 不行: number; total: number }>();
  for (const row of voteRows) {
    if (row.vote === "不知道") continue;
    if (!voteMap.has(row.submissionId)) {
      voteMap.set(row.submissionId, { OQ: 0, 刚好: 0, 不行: 0, total: 0 });
    }

    const voteCounts = voteMap.get(row.submissionId)!;
    const key = row.vote as keyof typeof voteCounts;

    if (key === "OQ" || key === "刚好" || key === "不行") {
      voteCounts[key] = row.count;
      voteCounts.total += row.count;
    }
  }

  const result = mySubmissions.map((s) => {
    const voteCounts = voteMap.get(s.id) ?? { OQ: 0, 刚好: 0, 不行: 0, total: 0 };

    return {
      ...s,
      awards: parseJsonSafe<unknown[]>(s.awards, []),
      research: parseJsonSafe<unknown[]>(s.research, []),
      otherInfo: parseJsonSafe<Record<string, string> | null>(s.otherInfo, null),
      targetSchool: parseJsonSafe<Record<string, unknown> | null>(s.targetSchools, null),
      votes: voteCounts,
    };
  });

  return NextResponse.json(result);
}
