type LinkCardProps = {
  title: string;
  url: string;
};

export default function LinkCard({ title, url }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full rounded-3xl border border-white/70 bg-white/45 px-6 py-4 text-center text-[15px] font-semibold text-stone-800 shadow-[0_10px_30px_-14px_rgb(154_52_18/0.3),inset_0_1px_0_rgb(255_255_255/0.7)] backdrop-blur-xl transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-white/65 hover:shadow-[0_16px_36px_-14px_rgb(154_52_18/0.4),inset_0_1px_0_rgb(255_255_255/0.8)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 active:translate-y-0 active:scale-[0.99] dark:border-white/10 dark:bg-white/[0.06] dark:text-stone-100 dark:shadow-[0_10px_30px_-14px_rgb(0_0_0/0.6),inset_0_1px_0_rgb(255_255_255/0.08)] dark:hover:bg-white/10"
    >
      {title}
    </a>
  );
}
