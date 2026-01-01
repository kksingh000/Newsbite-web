import React from 'react'

const EntertainmentPage = () => {
  return (
    <div className="pt-32 px-6 max-w-[1440px] mx-auto min-h-screen">
      <div className="space-y-4 mb-16 animate-in fade-in slide-in-from-left-8 duration-1000">
        <div className="flex items-center gap-4">
          <span className="text-[10px] font-mono font-bold uppercase tracking-[0.5em] text-primary/60">Cultural Intelligence Division</span>
          <div className="h-[1px] w-12 bg-primary/20"></div>
        </div>
        <h1 className="text-5xl md:text-7xl font-serif font-bold tracking-tight luxury-gradient-text">Arts & <span className="italic">Cinema</span></h1>
        <p className="text-lg text-muted-foreground/80 max-w-2xl font-inter leading-relaxed">
          Decoding the global cultural narrative. From cinematic masterpieces to high-art movements, we document the aesthetic zeitgeist.
        </p>
      </div>

      <div className="mt-20 flex flex-col items-center justify-center py-40 rounded-[3rem] border border-dashed border-border/40 bg-primary/[0.02] animate-in fade-in zoom-in-95 duration-1000 delay-300 fill-mode-both">
        <div className="relative mb-8">
          <div className="w-16 h-16 rounded-full border border-primary/10 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full border-2 border-primary border-t-transparent animate-spin" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          </div>
        </div>
        <p className="font-mono font-bold text-muted-foreground uppercase tracking-[0.4em] text-[10px]">Synchronizing Cultural Data...</p>
      </div>
    </div>
  )
}


export default EntertainmentPage