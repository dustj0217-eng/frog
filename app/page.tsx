"use client";

import { useMemo, useState } from "react";

const frogTypes = [
  {
    id: "perfect",
    emoji: "✨",
    label: "완벽주의",
    title: "완벽주의 개구리",
    bugName: "완벽해야 시작되는 버그",
    code: "BUG 01",
    summary: "잘하고 싶어서\n아예 시작을 못 해요",
    description:
      "첫 결과부터 마음에 들어야 한다는 생각 때문에 준비만 길어져요. 시작하기도 전에 이미 지쳐버리는 오류예요.",
    symptom: "시작 전부터 에너지를 전부 소모함",
    patch: "10분짜리 엉성한 초안부터 만들기",
    image: "/images/백점.png",
    memo: "← 아직 준비 중임",
    bg: "#BFD9FF",
  },
  {
    id: "eyes",
    emoji: "👀",
    label: "눈치",
    title: "눈치 보는 개구리",
    bugName: "남의 반응 먼저 읽는 버그",
    code: "BUG 02",
    summary: "내 마음보다\n남의 표정을 먼저 봐요",
    description:
      "내가 뭘 원하는지보다 다른 사람이 어떻게 볼지를 먼저 계산해요. 선택할수록 내 답보다 남의 정답을 찾게 돼요.",
    symptom: "내 선택인데도 만족감이 남지 않음",
    patch: "오늘 한 번은 이유 없이 내 취향 고르기",
    image: "/images/눈치.png",
    memo: "괜찮게 보였나...?",
    bg: "#FFE18A",
  },
  {
    id: "style",
    emoji: "😎",
    label: "겉멋",
    title: "겉멋 개구리",
    bugName: "완성본부터 상상하는 버그",
    code: "BUG 03",
    summary: "과정보다 멋진\n완성본부터 상상해요",
    description:
      "계획, 장비, 브랜딩은 재밌지만 반복되는 기본기는 금방 지루해져요. 보여줄 만한 장면만 기다리는 오류예요.",
    symptom: "준비한 건 많은데 쌓인 실력은 적음",
    patch: "아무에게도 안 보여줄 연습 1회 하기",
    image: "/images/부자.png",
    memo: "일단 장비부터",
    bg: "#FFBEA4",
  },
  {
    id: "lazy",
    emoji: "🛌",
    label: "귀찮음",
    title: "귀찮음 개구리",
    bugName: "시작 버튼이 안 눌리는 버그",
    code: "BUG 04",
    summary: "해야 하는 건 아는데\n몸이 먼저 누워요",
    description:
      "할 일 전체를 떠올리는 순간 피곤해져요. 잠깐만 쉬자는 선택이 반복되면서 머릿속 부담만 커져요.",
    symptom: "작은 미룸이 하루 종일 죄책감이 됨",
    patch: "딱 2분만 첫 동작 실행하기",
    image: "/images/귀찮.png",
    memo: "내일부터 진짜 함",
    bg: "#BFE7A9",
  },
  {
    id: "priority",
    emoji: "🧭",
    label: "우선순위",
    title: "우선순위 개구리",
    bugName: "모든 게 중요해 보이는 버그",
    code: "BUG 05",
    summary: "다 중요해 보여서\n아무것도 못 골라요",
    description:
      "하고 싶은 것도, 해야 할 것도 많아서 선택을 미뤄요. 결국 급한 일만 처리하고 중요한 일은 그대로 남아요.",
    symptom: "분명 바빴는데 남는 것이 없음",
    patch: "오늘 마음을 가장 편하게 할 일 하나 고르기",
    image: "/images/할일많음.png",
    memo: "일단 다 중요함",
    bg: "#CFC3FF",
  },
];

export default function Home() {
  const [activeId, setActiveId] = useState(frogTypes[0].id);

  const active = useMemo(
    () => frogTypes.find((item) => item.id === activeId) ?? frogTypes[0],
    [activeId],
  );

  return (
    <main className="min-h-dvh bg-[#D9D7CE] text-[#20231F]">
      <div className="mx-auto min-h-dvh w-full max-w-[430px] overflow-hidden bg-[#F5F1E7]">
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b-2 border-[#20231F] bg-[#F5F1E7]/95 px-5 backdrop-blur">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rotate-[-2deg] overflow-hidden rounded-[11px] border-2 border-[#20231F] bg-[#31C928] shadow-[3px_3px_0_#20231F]">
              <img
                src="/images/로고.png"
                alt="딸깍 로고"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="text-[18px] font-black tracking-[-0.06em]">딸깍</p>
              <p className="-mt-0.5 text-[9px] font-black tracking-[0.16em] text-black/45">
                LIFE DEBUGGER
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label="메뉴"
            className="grid h-10 w-10 rotate-[1deg] place-items-center rounded-[12px] border-2 border-[#20231F] bg-white shadow-[3px_3px_0_#20231F] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            <span className="text-lg font-black leading-none">•••</span>
          </button>
        </header>

        <div className="px-5 pb-28 pt-6">
          <section>
            <div className="inline-block rotate-[-1deg] border-2 border-[#20231F] bg-[#FFD95A] px-3 py-1 shadow-[3px_3px_0_#20231F]">
              <p className="text-[11px] font-black">오늘도 뭔가 살짝 꼬였지?</p>
            </div>

            <h1 className="mt-4 text-[34px] font-black leading-[1.03] tracking-[-0.07em]">
              너도 모르게 반복되는
              <br />
              인생 버그 있지 않아?
            </h1>

            <div className="relative mt-5 overflow-hidden rounded-[26px] border-[3px] border-[#20231F] bg-[#AFC9FF] shadow-[6px_7px_0_#20231F]">
              <div className="absolute left-4 top-4 z-10 rotate-[-3deg] border-2 border-[#20231F] bg-white px-2.5 py-1 text-[10px] font-black">
                SYSTEM ERROR?
              </div>

              <div className="relative h-[245px]">
                <img
                  src="/images/놀람.png"
                  alt="놀란 개구리"
                  className="h-full w-full object-contain p-5 pt-10"
                />
                <span className="absolute bottom-4 right-5 rotate-[4deg] text-[13px] font-black">
                  뭐가 또 문제임?
                </span>
              </div>

              <div className="border-t-[3px] border-[#20231F] bg-[#31C928] p-4">
                <button
                  type="button"
                  className="flex w-full items-center justify-between rounded-[14px] border-2 border-[#20231F] bg-white px-4 py-4 shadow-[4px_5px_0_#20231F] transition active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
                >
                  <div className="text-left">
                    <p className="text-[11px] font-black text-black/45">1분 버그 스캔</p>
                    <p className="mt-0.5 text-[18px] font-black tracking-[-0.04em]">
                      내 안의 개구리 찾기
                    </p>
                  </div>
                  <span className="text-2xl font-black">→</span>
                </button>
              </div>
            </div>
          </section>

          <section className="mt-10">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[11px] font-black tracking-[0.14em] text-[#159D17]">
                  FOUND BUGS
                </p>
                <h2 className="mt-1 text-[24px] font-black tracking-[-0.055em]">
                  발견된 버그 5종
                </h2>
              </div>
              <span className="rotate-[3deg] text-[11px] font-black text-black/45">
                옆으로 넘겨봐 →
              </span>
            </div>

            <div className="-mx-5 mt-4 flex gap-2.5 overflow-x-auto px-5 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {frogTypes.map((type, index) => {
                const selected = type.id === activeId;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setActiveId(type.id)}
                    className={`shrink-0 rounded-[13px] border-2 border-[#20231F] px-4 py-2.5 text-[13px] font-black shadow-[3px_3px_0_#20231F] transition active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
                      selected ? "bg-[#20231F] text-white" : "bg-white text-[#20231F]"
                    } ${index % 2 === 0 ? "rotate-[-1deg]" : "rotate-[1deg]"}`}
                  >
                    <span className="mr-1.5">{type.emoji}</span>
                    {type.label}
                  </button>
                );
              })}
            </div>

            <article className="mt-3 overflow-hidden rounded-[25px] border-[3px] border-[#20231F] bg-white shadow-[6px_7px_0_#20231F]">
              <div
                className="relative h-[350px] overflow-hidden border-b-[3px] border-[#20231F]"
                style={{ backgroundColor: active.bg }}
              >
                <div className="absolute left-4 top-4 z-10 rotate-[-2deg] border-2 border-[#20231F] bg-white px-3 py-1.5 shadow-[2px_2px_0_#20231F]">
                  <p className="text-[9px] font-black tracking-[0.12em] text-black/45">
                    {active.code}
                  </p>
                  <p className="text-[12px] font-black">{active.title}</p>
                </div>

                <img
                  key={active.id}
                  src={active.image}
                  alt={active.title}
                  className="h-full w-full object-contain p-7 pt-16"
                />

                <span className="absolute right-4 top-24 rotate-[4deg] text-[12px] font-black">
                  {active.memo}
                </span>

                <div className="absolute inset-x-4 bottom-4 rotate-[-1deg] border-2 border-[#20231F] bg-[#F5F1E7] p-4 shadow-[4px_4px_0_#20231F]">
                  <p className="text-[10px] font-black tracking-[0.1em] text-[#159D17]">
                    {active.bugName}
                  </p>
                  <p className="mt-1 whitespace-pre-line text-[24px] font-black leading-[1.04] tracking-[-0.06em]">
                    {active.summary}
                  </p>
                </div>
              </div>

              <div className="p-5">
                <div className="border-b-2 border-dashed border-black/25 pb-5">
                  <p className="text-[10px] font-black tracking-[0.15em] text-black/40">
                    BUG REPORT
                  </p>
                  <p className="mt-2 text-[14px] font-bold leading-6 text-black/65">
                    {active.description}
                  </p>
                </div>

                <div className="mt-5 grid gap-3">
                  <div className="rotate-[-0.5deg] rounded-[15px] border-2 border-[#20231F] bg-[#FFEEE5] p-4 shadow-[3px_3px_0_#20231F]">
                    <p className="text-[10px] font-black tracking-[0.1em] text-[#F26B3A]">
                      ERROR SYMPTOM
                    </p>
                    <p className="mt-1.5 text-[14px] font-black leading-5">
                      {active.symptom}
                    </p>
                  </div>

                  <div className="rotate-[0.5deg] rounded-[15px] border-2 border-[#20231F] bg-[#EAF6DE] p-4 shadow-[3px_3px_0_#20231F]">
                    <p className="text-[10px] font-black tracking-[0.1em] text-[#159D17]">
                      QUICK PATCH
                    </p>
                    <p className="mt-1.5 text-[14px] font-black leading-5">
                      {active.patch}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </section>

          <section className="mt-9 rotate-[0.5deg] overflow-hidden rounded-[22px] border-[3px] border-[#20231F] bg-[#FFD95A] shadow-[6px_7px_0_#20231F]">
            <div className="grid grid-cols-[1fr_120px] items-center">
              <div className="p-5">
                <p className="text-[10px] font-black tracking-[0.14em] text-black/45">
                  STARTING ERROR
                </p>
                <h3 className="mt-2 text-[20px] font-black leading-tight tracking-[-0.05em]">
                  시작이 막막할 땐
                  <br />
                  정상입니다
                </h3>
                <p className="mt-2 text-[12px] font-bold leading-5 text-black/55">
                  산 전체를 보지 말고
                  <br />
                  첫 발만 디버깅해요.
                </p>
              </div>
              <img
                src="/images/등산.png"
                alt="등산을 앞둔 개구리"
                className="h-[150px] w-full object-contain p-2"
              />
            </div>
          </section>
        </div>

        <nav className="fixed inset-x-0 bottom-0 z-50 mx-auto w-full max-w-[430px] border-t-[3px] border-[#20231F] bg-[#F5F1E7] px-6 pb-[max(12px,env(safe-area-inset-bottom))] pt-3">
          <div className="grid grid-cols-3">
            <button type="button" className="flex flex-col items-center gap-1 text-[#159D17]">
              <span className="text-[20px] font-black">⌂</span>
              <span className="text-[10px] font-black">홈</span>
            </button>
            <button type="button" className="flex flex-col items-center gap-1 text-black/35">
              <span className="text-[19px]">◫</span>
              <span className="text-[10px] font-black">버그</span>
            </button>
            <button type="button" className="flex flex-col items-center gap-1 text-black/35">
              <span className="text-[18px]">●</span>
              <span className="text-[10px] font-black">마이</span>
            </button>
          </div>
        </nav>
      </div>
    </main>
  );
}