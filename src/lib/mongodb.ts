import { MongoClient } from "mongodb";

type ClickDoc = { _id: string; count: number };

const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

// 개발 중 핫리로드 때마다 새 연결이 생기지 않도록 연결을 재사용한다.
function getClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다.");

  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(uri).connect().catch((err) => {
      globalForMongo._mongoClientPromise = undefined; // 실패하면 다음 요청에서 다시 시도
      throw err;
    });
  }
  return globalForMongo._mongoClientPromise;
}

// 링크 id별 클릭 수. DB에 접속할 수 없으면 null을 돌려준다.
export async function getClickCounts(): Promise<Record<string, number> | null> {
  try {
    const docs = await (await clicksCollection()).find().toArray();
    return Object.fromEntries(docs.map((d) => [d._id, d.count]));
  } catch (err) {
    console.error("[click] 클릭 수 조회 실패:", err);
    return null;
  }
}

export async function clicksCollection() {
  const client = await getClient();
  return client.db("linknamu").collection<ClickDoc>("clicks");
}
