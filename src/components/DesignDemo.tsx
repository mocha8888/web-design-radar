import type { DesignDemoType } from '../types'

interface DesignDemoProps {
  type: DesignDemoType
}

export function DesignDemo({ type }: DesignDemoProps) {
  switch (type) {
    case 'bento':
      return (
        <div
          className="h-44 w-full rounded-xl bg-zinc-100 dark:bg-zinc-900/90 p-3 border border-[var(--border-color)]"
          aria-label="Bento Grid 纯 CSS 视觉演示"
        >
          <div className="grid h-full grid-cols-4 grid-rows-2 gap-2">
            <div className="col-span-2 row-span-2 rounded-lg bg-zinc-900 dark:bg-zinc-800 p-3 text-white flex flex-col justify-between">
              <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-400">
                FEATURED
              </span>
              <div>
                <div className="text-sm font-semibold leading-tight">Modular Grid</div>
                <div className="mt-1 flex gap-1">
                  <span className="h-1.5 w-8 rounded-full bg-orange-400" />
                  <span className="h-1.5 w-4 rounded-full bg-zinc-600" />
                </div>
              </div>
            </div>
            <div className="col-span-2 rounded-lg bg-white dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 p-2.5 flex items-center justify-between">
              <div>
                <div className="font-mono text-[9px] text-zinc-400">FPS</div>
                <div className="text-base font-bold text-zinc-900 dark:text-zinc-100">60.0</div>
              </div>
              <div className="flex items-end gap-1 h-7">
                <span className="w-1.5 h-3 rounded-sm bg-zinc-300 dark:bg-zinc-600" />
                <span className="w-1.5 h-5 rounded-sm bg-zinc-400 dark:bg-zinc-500" />
                <span className="w-1.5 h-7 rounded-sm bg-orange-500" />
                <span className="w-1.5 h-4 rounded-sm bg-zinc-300 dark:bg-zinc-600" />
              </div>
            </div>
            <div className="rounded-lg bg-orange-500/15 border border-orange-500/30 p-2 flex flex-col justify-between">
              <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
              <span className="font-mono text-[9px] font-semibold text-orange-700 dark:text-orange-300">
                1×1
              </span>
            </div>
            <div className="rounded-lg bg-white dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 p-2 flex flex-col justify-between">
              <span className="h-1.5 w-6 rounded bg-zinc-300 dark:bg-zinc-600" />
              <span className="font-mono text-[9px] text-zinc-500">GRID</span>
            </div>
          </div>
        </div>
      )

    case 'glassmorphism':
      return (
        <div
          className="demo-glass-bg h-44 w-full rounded-xl p-4 flex items-center justify-center relative overflow-hidden"
          aria-label="Glassmorphism 纯 CSS 视觉演示"
        >
          <div className="demo-glass-card w-full max-w-[230px] rounded-xl p-3.5 text-white">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] tracking-widest uppercase text-white/80">
                FROSTED LAYER
              </span>
              <span className="h-2 w-2 rounded-full bg-cyan-300" />
            </div>
            <div className="mt-2.5 text-sm font-semibold tracking-tight">
              backdrop-filter: blur(12px)
            </div>
            <div className="mt-2 flex items-center gap-2">
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px]">1px Highlight</span>
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px]">Translucent</span>
            </div>
          </div>
        </div>
      )

    case 'brutalism':
      return (
        <div
          className="h-44 w-full rounded-xl bg-[#FFFDF5] p-3.5 border-2 border-[#111] flex flex-col justify-between text-[#111]"
          aria-label="Neo-Brutalism 纯 CSS 视觉演示"
        >
          <div className="flex items-center justify-between">
            <span className="demo-brutal-box bg-[#FFE500] px-2 py-0.5 font-mono text-[10px] font-bold uppercase">
              RAW / BOLD
            </span>
            <span className="h-4 w-4 rounded-full border-2 border-[#111] bg-[#FF6B6B]" />
          </div>
          <div className="text-lg font-black uppercase tracking-tight leading-none">
            NO SOFT SHADOWS.
          </div>
          <div className="flex items-center gap-2">
            <span className="demo-brutal-box bg-[#A3E635] px-2.5 py-1 text-[11px] font-extrabold">
              CLICK ME →
            </span>
            <span className="font-mono text-[10px] font-bold">2px SOLID</span>
          </div>
        </div>
      )

    case 'editorial':
      return (
        <div
          className="h-44 w-full rounded-xl bg-[#FAF8F3] text-[#18181B] p-4 border border-[#E3DFD6] flex flex-col justify-between"
          aria-label="Editorial Minimalism 纯 CSS 视觉演示"
        >
          <div className="flex items-center justify-between border-b border-[#18181B]/15 pb-1.5">
            <span className="font-mono text-[9px] tracking-[0.18em] uppercase text-[#71717A]">
              ISSUE NO. 42
            </span>
            <span className="font-mono text-[9px] text-[#C84B31]">PRINT ARCHIVE</span>
          </div>
          <div className="grid grid-cols-5 gap-3 items-end">
            <div className="col-span-3">
              <div className="font-editorial text-xl leading-tight font-normal">
                Quiet Type &amp; Hairline Rules
              </div>
            </div>
            <div className="col-span-2 border-l border-[#18181B]/15 pl-2.5 space-y-1">
              <div className="h-1.5 w-full rounded-full bg-[#18181B]/20" />
              <div className="h-1.5 w-4/5 rounded-full bg-[#18181B]/15" />
              <div className="h-1.5 w-3/5 rounded-full bg-[#18181B]/10" />
            </div>
          </div>
          <div className="flex justify-between font-mono text-[9px] text-[#71717A] border-t border-[#18181B]/10 pt-1.5">
            <span>COLUMN GRID</span>
            <span>READABILITY FIRST</span>
          </div>
        </div>
      )

    case 'swiss':
      return (
        <div
          className="h-44 w-full rounded-xl bg-white text-black border border-zinc-300 overflow-hidden grid grid-cols-12"
          aria-label="Swiss Grid 纯 CSS 视觉演示"
        >
          <div className="col-span-5 bg-[#E11D2E] text-white p-3 flex flex-col justify-between">
            <span className="font-mono text-[10px] font-bold">01</span>
            <div className="text-2xl font-black tracking-tighter leading-none">
              GRID
              <br />
              SYS.
            </div>
          </div>
          <div className="col-span-7 grid grid-rows-3 divide-y divide-zinc-200">
            <div className="px-3 flex items-center justify-between">
              <span className="font-mono text-[9px] text-zinc-500">12-COL</span>
              <span className="font-mono text-[9px] font-bold">ASYMMETRY</span>
            </div>
            <div className="px-3 flex items-center">
              <span className="text-xs font-extrabold tracking-tight uppercase">
                Helvetica / Clarity
              </span>
            </div>
            <div className="px-3 flex items-center justify-between bg-zinc-50">
              <span className="h-2 w-2 bg-black" />
              <span className="font-mono text-[9px] text-zinc-600">ZÜRICH 1957</span>
            </div>
          </div>
        </div>
      )

    case 'aurora':
      return (
        <div
          className="demo-aurora-bg h-44 w-full rounded-xl p-4 border border-white/10 text-zinc-100 flex flex-col justify-between"
          aria-label="Dark Spatial / Aurora 纯 CSS 视觉演示"
        >
          <div className="flex items-center justify-between">
            <span className="rounded-full border border-indigo-400/30 bg-indigo-500/15 px-2 py-0.5 font-mono text-[9px] text-indigo-200">
              AMBIENT GLOW
            </span>
            <span className="font-mono text-[9px] text-zinc-400">0.5px RING</span>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
            <div className="text-xs font-medium text-white">Spatial Surface Depth</div>
            <div className="mt-1 text-[10px] text-zinc-400">
              深炭黑画布 + 柔和径向极光 + 高对比文字
            </div>
          </div>
          <div className="flex items-center gap-2 font-mono text-[9px] text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
            <span>LOW GLARE DARK UI</span>
          </div>
        </div>
      )
  }
}
