// 메인 화면에 보여 줄 링크 목록.
// id는 클릭 수를 저장하는 키이므로, 한 번 정하면 바꾸지 않는다(바꾸면 기존 클릭 수와 연결이 끊김).
export const links = [
  { id: "github", title: "💻 깃허브", url: "https://www.github.com/goodyimsse" },
  { id: "blog", title: "📝 블로그", url: "https://blog.naver.com/goodyimsse" },
  { id: "email", title: "✉️ 이메일", url: "mailto:goodyimsse@gmail.com" },
] as const;

export type LinkId = (typeof links)[number]["id"];

export const linkIds: readonly LinkId[] = links.map((link) => link.id);

export function isLinkId(value: unknown): value is LinkId {
  return typeof value === "string" && (linkIds as readonly string[]).includes(value);
}
