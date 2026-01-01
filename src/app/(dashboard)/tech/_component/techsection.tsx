import React from 'react';
import { Button } from "@/components/ui/button";
import Image from 'next/image';

const TechSection: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:py-48 overflow-hidden bg-background">
      {/* Architectural Background Grid */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)', backgroundSize: '4rem 4rem' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 max-w-[1440px]">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="w-full lg:w-3/5 space-y-10 animate-in fade-in slide-in-from-left-12 duration-1000">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.5em] text-primary/60">Technology Division</span>
                <div className="h-[1px] w-12 bg-primary/20"></div>
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tight luxury-gradient-text leading-[0.9]">
                Frontiers of <br />
                <span className="italic">Silicon Intelligence</span>
              </h1>
            </div>

            <p className="text-lg md:text-xl text-muted-foreground/80 max-w-2xl font-inter leading-relaxed">
              Decoding the architectural shifts in global technology. From cognitive systems to quantum frameworks, we document the evolution of human progress through rigorous technical analysis.
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
              <Button size="lg" className="h-16 px-10 rounded-2xl bg-primary text-primary-foreground font-mono font-bold text-[10px] tracking-widest uppercase luxury-shadow hover:scale-[1.02] transition-all">
                Access Deep Files
              </Button>
              <Button variant="outline" size="lg" className="h-16 px-10 rounded-2xl border-border/40 font-mono font-bold text-[10px] tracking-widest uppercase hover:bg-primary/5 transition-all">
                System Schematics
              </Button>
            </div>

            {/* Metric Block */}
            <div className="pt-12 grid grid-cols-3 gap-12 border-t border-border/10">
              <div className="space-y-1">
                <span className="text-[8px] font-mono font-bold uppercase tracking-widest opacity-40">Active Nodes</span>
                <p className="text-2xl font-serif font-bold">14.2k</p>
              </div>
              <div className="space-y-1">
                <span className="text-[8px] font-mono font-bold uppercase tracking-widest opacity-40">Latency</span>
                <p className="text-2xl font-serif font-bold">0.8ms</p>
              </div>
              <div className="space-y-1">
                <span className="text-[8px] font-mono font-bold uppercase tracking-widest opacity-40">Hash Rate</span>
                <p className="text-2xl font-serif font-bold">EXA/s</p>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-2/5 animate-in fade-in zoom-in-95 duration-1000 delay-300 fill-mode-both">
            <div className="relative aspect-square">
              {/* Main hero image with elevation */}
              <div className="absolute inset-0 rounded-[3rem] overflow-hidden luxury-shadow border border-border/40">
                <Image
                  src="https://images.unsplash.com/photo-1581090700227-1e37b1904191?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Industrial High-Tech Interface"
                  fill
                  className="object-cover transition-transform duration-[2000ms] hover:scale-110"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
              </div>

              {/* Floating Data Terminal */}
              <div className="absolute -bottom-8 -left-8 p-8 glass-morphism rounded-[2.5rem] luxury-shadow border-border/40 w-64 animate-bounce-subtle">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                  <span className="text-[9px] font-mono font-bold uppercase tracking-widest opacity-60">Status: Terminal</span>
                </div>
                <p className="font-serif text-sm font-bold leading-tight">Neural core synchronization complete. Ready for dispatch.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


export default TechSection;