type LinkCardProps = {
  title: string;
  url: string;
  count: number;
  onClick?: () => void;
};

export default function LinkCard({ title, url, count, onClick }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="relative block w-full rounded-3xl border border-white/70 bg-white/45 px-16 py-4 text-center text-[15px] font-semibold text-stone-800 shadow-[0_10px_30px_-14px_rgb(154_52_18/0.3),inset_0_1px_0_rgb(255_255_255/0.7)] backdrop-blur-xl transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-white/65 hover:shadow-[0_16px_36px_-14px_rgb(154_52_18/0.4),inset_0_1px_0_rgb(255_255_255/0.8)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 active:translate-y-0 active:scale-[0.99] dark:border-white/10 dark:bg-white/[0.06] dark:text-stone-100 dark:shadow-[0_10px_30px_-14px_rgb(0_0_0/0.6),inset_0_1px_0_rgb(255_255_255/0.08)] dark:hover:bg-white/10"
    >
      {title}
      {/* 제목은 가운데에 두고, 클릭 수는 오른쪽 끝에 작게 */}
      <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xs font-medium tabular-nums text-stone-500 dark:text-stone-400">
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
