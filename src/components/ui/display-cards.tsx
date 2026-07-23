"use client";

import { cn } from "@/lib/utils";
import { Sparkles } from "lucide-react";

interface DisplayCardProps {
  className?: string;
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  date?: string;
  iconClassName?: string;
  titleClassName?: string;
}

function DisplayCard({
  className,
  icon = <Sparkles className="size-4 text-white" />,
  title = "Featured",
  description = "Discover amazing content",
  date = "Just now",
  iconClassName = "text-white",
  titleClassName = "text-white",
}: DisplayCardProps) {
  return (
    <div
      className={cn(
        "relative flex h-40 w-[22rem] select-none flex-col justify-between rounded-3xl border border-white/10 bg-black/40 backdrop-blur-3xl px-6 py-5 transition-all duration-700 hover:border-white/20 hover:bg-black/60 shadow-2xl [&>*]:flex [&>*]:items-center [&>*]:gap-2",
        className
      )}
    >
      <div>
        <span className="relative inline-flex items-center justify-center rounded-xl bg-white/10 border border-white/10 p-2.5 shadow-inner">
          {icon}
        </span>
        <p className={cn("text-[16px] font-semibold text-white", titleClassName)}>{title}</p>
      </div>
      <p className="whitespace-nowrap text-[13px] text-[#ccc]">{description}</p>
      <p className="text-[11px] text-[#888] font-tech uppercase tracking-wider">{date}</p>
    </div>
  );
}

interface DisplayCardsProps {
  cards?: DisplayCardProps[];
}

export default function DisplayCards({ cards }: DisplayCardsProps) {
  const defaultCards = [
    {
      className: "[grid-area:stack] hover:-translate-y-4 hover:scale-105 z-30",
    },
    {
      className: "[grid-area:stack] translate-x-12 translate-y-8 hover:-translate-y-2 hover:scale-105 z-20 opacity-90",
    },
    {
      className: "[grid-area:stack] translate-x-24 translate-y-16 hover:translate-y-12 hover:scale-105 z-10 opacity-80",
    },
  ];

  const displayCards = cards || defaultCards;

  return (
    <div className="grid [grid-template-areas:'stack'] place-items-center opacity-100 animate-in fade-in-0 duration-700">
      {displayCards.map((cardProps, index) => (
        <DisplayCard key={index} {...cardProps} />
      ))}
    </div>
  );
}
