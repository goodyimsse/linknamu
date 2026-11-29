"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import { links, linkIds, type LinkId } from "@/lib/links";

type Counts = Record<LinkId, number>;

const initialCounts = Object.fromEntries(linkIds.map((id) => [id, 0])) as Counts;

function recordClick(id: LinkId) {
  const body = JSON.stringify({ id });
  // 링크를 열면서 페이지가 바뀌어도 요청이 끝까지 전송되도록 sendBeacon을 우선 사용
  const sent =
    typeof navigator.sendBeacon === "function" &&
    navigator.sendBeacon("/api/clicks", new Blob([body], { type: "application/json" }));
  if (!sent) {
    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch((error) => console.error("클릭 수 전송 실패:", error));
  }
}

export default function LinkList() {
  // 데이터를 받기 전에는 모두 0회로 보여 준다
  const [counts, setCounts] = useState<Counts>(initialCounts);

  // 페이지가 열리면 모든 링크의 클릭 수를 한 번에 가져온다
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/clicks", { signal: controller.signal, cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<Counts>;
      })
      .then((data) => {
        // 응답을 기다리는 사이에 누른 클릭이 화면에서 사라지지 않도록 큰 값을 유지
        setCounts((prev) => {
          const next = { ...prev };
          for (const id of linkIds) next[id] = Math.max(prev[id], data[id] ?? 0);
          return next;
        });
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        console.error("클릭 수 조회 실패:", error);
      });
    return () => controller.abort();
  }, []);

  const handleClick = (id: LinkId) => {
    // 서버 응답을 기다리지 않고 화면의 숫자를 바로 올린다
    setCounts((prev) => ({ ...prev, [id]: prev[id] + 1 }));
    recordClick(id);
  };

  return (
    <ul className="mt-10 flex w-full flex-col gap-3.5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            title={link.title}
            url={link.url}
            count={counts[link.id]}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
