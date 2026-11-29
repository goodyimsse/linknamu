import type { Metadata } from "next";
import localFont from "next/font/local";
import ThemeToggle from "@/components/ThemeToggle";
import "./globals.css";

// 한글 가독성이 좋은 Pretendard 가변 폰트(굵기 45~920)를 직접 호스팅
const pretendard = localFont({
  src: "../../node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2",
  variable: "--font-pretendard",
  weight: "45 920",
  display: "swap",
});

export const metadata: Metadata = {
  title: "임승현 | 링크나무",
  description: "공인회계사 | 요즘에는 AI 개발에 관심이 많아요",
};

// 첫 화면을 그리기 전에 저장된 테마(없으면 OS 설정)를 적용해 깜빡임을 막는다
const themeInitScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      suppressHydrationWarning
      className={`${pretendard.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeToggle />
        {children}
      </body>
    </html>
  );
}
