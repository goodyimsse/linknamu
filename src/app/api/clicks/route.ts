import { connection } from "next/server";
import { isLinkId, linkIds, type LinkId } from "@/lib/links";
import { getClicksCollection } from "@/lib/mongodb";

// 모든 링크의 현재 클릭 수를 한 번에 돌려준다. 예: { "github": 42, "blog": 7, "email": 0 }
export async function GET() {
  // 빌드 때 미리 만들어 두지 않고, 요청이 올 때마다 최신 값을 읽는다
  await connection();

  try {
    const clicks = await getClicksCollection();
    const docs = await clicks.find({ _id: { $in: [...linkIds] } }).toArray();

    const counts = Object.fromEntries(linkIds.map((id) => [id, 0])) as Record<LinkId, number>;
    for (const doc of docs) {
      if (isLinkId(doc._id)) counts[doc._id] = doc.count;
    }

    return Response.json(counts, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return Response.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}

// 링크 하나의 클릭 수를 1 올린다. 요청 본문: { "id": "github" }
export async function POST(request: Request) {
  let id: unknown;
  try {
    ({ id } = await request.json());
  } catch {
    return Response.json({ error: "잘못된 요청 형식입니다." }, { status: 400 });
  }

  // 목록에 있는 링크만 허용해, 아무 값이나 DB에 쌓이지 않게 한다
  if (!isLinkId(id)) {
    return Response.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const clicks = await getClicksCollection();
    // 문서가 없으면 새로 만들고(upsert), 있으면 count를 1 올린다
    const result = await clicks.findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return Response.json({ id, count: result?.count ?? 1 });
  } catch (error) {
    console.error("클릭 수 증가 실패:", error);
    return Response.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}
