import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";

const profile = {
  name: "임승현",
  bio: "공인회계사 | 요즘에는 AI 개발에 관심이 많아요",
  imageSrc: "/profile_syim.jpg",
};

const links = [
  { title: "💻 깃허브", url: "https://www.github.com/goodyimsse" },
  { title: "📝 블로그", url: "https://blog.naver.com/goodyimsse" },
  { title: "✉️ 이메일", url: "mailto:goodyimsse@gmail.com" },
];

export default function Home() {
  return (
    <div className="flex flex-1 justify-center px-5 pb-16 pt-20 sm:pt-28">
      <main className="flex w-full max-w-md flex-col items-center">
        <ProfileHeader {...profile} />
        <ul className="mt-10 flex w-full flex-col gap-3.5">
          {links.map((link) => (
            <li key={link.title}>
              <LinkCard {...link} />
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
