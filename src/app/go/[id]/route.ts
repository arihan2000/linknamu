import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { clicksCollection } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

// /go/[id] 로 들어오면 클릭 수를 1 올리고 실제 링크로 이동시킨다.
export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const link = links.find((l) => l.id === params.id);
  if (!link) {
    return NextResponse.json({ error: "존재하지 않는 링크입니다." }, { status: 404 });
  }

  try {
    const clicks = await clicksCollection();
    await clicks.updateOne({ _id: link.id }, { $inc: { count: 1 } }, { upsert: true });
  } catch (err) {
    // DB에 문제가 있어도 방문자는 링크로 이동할 수 있어야 한다.
    console.error("[click] 클릭 수 저장 실패:", err);
  }

  return NextResponse.redirect(link.url, 302);
}
