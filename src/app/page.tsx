import LinkList from "@/components/LinkList";
import ProfileHeader from "@/components/ProfileHeader";

const profile = {
  name: "임승현",
  bio: "공인회계사 | 요즘에는 AI 개발에 관심이 많아요",
  imageSrc: "/profile_syim.jpg",
};

export default function Home() {
  return (
    <div className="flex flex-1 justify-center px-5 pb-16 pt-20 sm:pt-28">
      <main className="flex w-full max-w-md flex-col items-center">
        <ProfileHeader {...profile} />
        {/* 링크 목록은 src/lib/links.ts에서 관리 */}
        <LinkList />
      </main>
    </div>
  );
}
