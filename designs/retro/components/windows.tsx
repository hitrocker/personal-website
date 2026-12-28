import type { ReactNode } from "react";
import { RetroClock } from "./clock";

const BARS = { navy: "r-title", teal: "r-title r-title--teal", olive: "r-title r-title--olive" } as const;

/** A classic window frame: title bar with (decorative) controls, optional menu strip, then the body. */
export function WinFrame({
  id,
  title,
  variant = "navy",
  right,
  menu = false,
  className = "",
  children,
}: {
  wid?: string;
  id?: string;
  title: string;
  variant?: keyof typeof BARS;
  right?: ReactNode;
  menu?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`r-box scroll-mt-14 p-[3px] ${className}`}>
      <div className={BARS[variant]}>
        <span>{title}</span>
        <span className="flex shrink-0 items-center gap-2">
          {right ? <span className="hidden text-[12px] font-bold opacity-90 sm:inline">{right}</span> : null}
          <span className="flex gap-[2px]" aria-hidden="true">
            <span className="r-ctl">_</span>
            <span className="r-ctl">□</span>
            <span className="r-ctl">×</span>
          </span>
        </span>
      </div>
      {menu ? (
        <div className="r-menu r-label font-normal tracking-normal" aria-hidden="true">
          <span>File</span>
          <span>Edit</span>
          <span>View</span>
          <span>Options</span>
          <span>Help</span>
        </div>
      ) : null}
      {children}
    </section>
  );
}

export type Task = { wid: string; href: string; label: string; short: string };

export function Taskbar({ tasks }: { tasks: Task[] }) {
  return (
    <footer className="r-taskbar r-box flex items-center gap-2 px-1.5 py-1 shadow-none">
      <a href="#about" className="r-btn hidden px-2 py-0.5 text-[12px] sm:inline-flex">
        <span className="text-[#008080]">▚</span> Start
      </a>
      <nav className="flex min-w-0 flex-1 gap-1 overflow-x-auto sm:gap-1.5" aria-label="Windows">
        {tasks.map((task) => (
          <a key={task.wid} href={task.href} className="r-btn flex-1 justify-center px-1.5 py-2 text-[12px] normal-case sm:flex-none sm:shrink-0 sm:px-2.5 sm:py-0.5">
            <span className="sm:hidden">{task.short}</span>
            <span className="hidden sm:inline">{task.label}</span>
          </a>
        ))}
      </nav>
      <span className="r-sunken hidden shrink-0 bg-[#c0c0c0] px-2 py-0.5 r-label text-[12px] sm:inline">
        <RetroClock />
      </span>
    </footer>
  );
}
