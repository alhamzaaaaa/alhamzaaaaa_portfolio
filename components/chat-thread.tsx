"use client";
import Image from "next/image";
import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const bubble = "rounded-3xl px-4 py-3 text-[0.9375rem] leading-relaxed shadow-sm sm:px-5 sm:py-3.5 sm:text-base";

// One exchange. It plays when scrolled into view: question, a short typing indicator, then the answer.
// The text is always in the DOM (only hidden visually), so crawlers and screen readers get the full conversation.
function Pair({ q, a }: { q: string; a: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.35, margin: "0px 0px -12% 0px" });
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState(0); // 0 hidden, 1 question, 2 typing, 3 answer

  useEffect(() => {
    if (!seen) return;
    if (reduce) { setPhase(3); return; }
    setPhase(1);
    const t1 = setTimeout(() => setPhase(2), 700), t2 = setTimeout(() => setPhase(3), 700 + 1100);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [seen, reduce]);

  return (
    <li ref={ref} className="space-y-2.5">
      <div className="flex justify-end">
        <p data-show={phase >= 1} className={`chat-msg ${bubble} btn-glass-primary max-w-[88%] origin-bottom-right rounded-br-md hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-lg sm:max-w-[78%]`}>
          <span className="sr-only">Question: </span>{q}
        </p>
      </div>
      <div className="relative flex items-end gap-2.5">
        <span data-show={phase >= 3} className="chat-msg relative hidden size-8 shrink-0 overflow-hidden rounded-full border border-line sm:block">
          <Image src="/portrait.webp" alt="" width={64} height={64} className="size-full object-cover object-top" />
        </span>
        <p data-show={phase >= 3} className={`chat-msg ${bubble} max-w-[92%] origin-bottom-left rounded-bl-md border border-line bg-bg hover:-translate-y-0.5 hover:border-accent-fg hover:shadow-lg sm:max-w-[82%]`}>
          <span className="sr-only">Answer: </span>{a}
        </p>
        {phase === 2 && (
          <span aria-hidden className="absolute bottom-0 left-0 flex gap-1.5 rounded-3xl rounded-bl-md border border-line bg-bg px-4 py-3.5 sm:left-[2.625rem]">
            {[0, 1, 2].map((i) => <span key={i} className="typing-dot block size-2 rounded-full bg-muted" style={{ animationDelay: `${i * 0.15}s` }} />)}
          </span>
        )}
      </div>
    </li>
  );
}

export function ChatThread({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <ol className="space-y-6 p-4 sm:space-y-8 sm:p-6">
      {items.map((f) => <Pair key={f.q} q={f.q} a={f.a} />)}
      <noscript><style>{`.chat-msg[data-show="false"]{opacity:1;translate:none;scale:none}`}</style></noscript>
    </ol>
  );
}
