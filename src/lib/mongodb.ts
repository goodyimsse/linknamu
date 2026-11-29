import { MongoClient, type Collection } from "mongodb";

export type ClickDoc = { _id: string; count: number };

const DB_NAME = "linknamu";
const COLLECTION_NAME = "clicks";

// 개발 서버는 코드가 바뀔 때마다 모듈을 다시 불러오므로,
// 연결을 전역에 보관해 요청마다 새 연결이 쌓이지 않게 한다.
const globalForMongo = globalThis as typeof globalThis & {
  _mongoClientPromise?: Promise<MongoClient>;
};

function getClient(): Promise<MongoClient> {
  if (!globalForMongo._mongoClientPromise) {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다 (.env.local 확인).");
    }
    globalForMongo._mongoClientPromise = new MongoClient(uri).connect().catch((error) => {
      // 연결에 실패하면 다음 요청에서 다시 시도할 수 있도록 비워 둔다
      globalForMongo._mongoClientPromise = undefined;
      throw error;
    });
  }
  return globalForMongo._mongoClientPromise;
}

export async function getClicksCollection(): Promise<Collection<ClickDoc>> {
  const client = await getClient();
  return client.db(DB_NAME).collection<ClickDoc>(COLLECTION_NAME);
}
