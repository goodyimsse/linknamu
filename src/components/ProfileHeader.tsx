import Image from "next/image";

type ProfileHeaderProps = {
  name: string;
  bio: string;
  imageSrc: string;
};

export default function ProfileHeader({ name, bio, imageSrc }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 흰 테두리 + 따뜻한 그림자로 살짝 떠 있는 듯한 입체감 */}
      <div className="rounded-full bg-gradient-to-b from-white to-orange-100 p-1 shadow-[0_18px_40px_-12px_rgb(194_65_12/0.35),0_4px_12px_-4px_rgb(120_53_15/0.15)] dark:from-stone-600 dark:to-stone-800 dark:shadow-[0_18px_40px_-12px_rgb(0_0_0/0.7)]">
        <Image
          src={imageSrc}
          alt={`${name} 프로필 사진`}
          width={120}
          height={120}
          priority
          className="h-30 w-30 rounded-full object-cover"
        />
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
        {name}
      </h1>
      <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-stone-600 dark:text-stone-400">
        {bio}
      </p>
    </header>
  );
}
