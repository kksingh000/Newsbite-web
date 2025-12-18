import React from 'react'

const PoliticsPage = () => {
  return (
    <div className="pt-20 px-6 max-w-7xl mx-auto min-h-screen">
      <h1 className="text-4xl font-black tracking-tighter mb-8">Politics & Governance</h1>
      <p className="text-muted-foreground font-medium">Monitoring legislative movements and executive decisions globally.</p>
      <div className="mt-12 p-12 rounded-[2rem] border-2 border-dashed border-border/50 flex flex-col items-center justify-center text-center space-y-4">
        <div className="p-4 rounded-2xl bg-accent/5 text-accent animate-pulse">
          <div className="w-12 h-12 rounded-full border-4 border-accent border-t-transparent animate-spin" />
        </div>
        <p className="font-bold text-muted-foreground uppercase tracking-widest text-xs">Aggregating political intelligence...</p>
      </div>
    </div>
  )
}

export default PoliticsPage