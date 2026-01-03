"use client";

import React, { useState } from "react";
import { ChevronDown, MapPin } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const BUREAUS = [
    { id: "global", name: "Global Edition", region: "International" },
    { id: "in-del", name: "New Delhi", region: "India" },
    { id: "in-mum", name: "Mumbai", region: "India" },
    { id: "us-ny", name: "New York", region: "Americas" },
    { id: "uk-lon", name: "London", region: "Europe" },
    { id: "ae-dub", name: "Dubai", region: "Middle East" },
];

export function BureauSelector({ className }: { className?: string }) {
    const [selectedBureau, setSelectedBureau] = useState(BUREAUS[0]);

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button className={cn("flex items-center gap-2 px-3 py-1.5 rounded-sm hover:bg-white/10 transition-colors group outline-none", className)}>
                    <MapPin size={12} className="text-zinc-500 group-hover:text-accent transition-colors" />
                    <div className="flex flex-col items-start leading-none">
                        <span className="text-[8px] font-black uppercase tracking-widest text-zinc-600 group-hover:text-zinc-400">Edition</span>
                        <span className="text-[10px] font-bold text-zinc-400 group-hover:text-white uppercase tracking-wider whitespace-nowrap">
                            {selectedBureau.name}
                        </span>
                    </div>
                    <ChevronDown size={12} className="text-zinc-600 group-hover:text-white ml-1" />
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 bg-zinc-950 border-white/10 text-white p-2">
                <DropdownMenuLabel className="text-[9px] font-black uppercase tracking-widest text-zinc-500">Select Bureau</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-white/10" />
                {BUREAUS.map((bureau) => {
                    const isGlobal = bureau.id === "global";
                    return (
                        <DropdownMenuItem
                            key={bureau.id}
                            disabled={!isGlobal}
                            onClick={() => isGlobal && setSelectedBureau(bureau)}
                            className={cn(
                                "flex flex-col items-start py-2 focus:bg-accent/20 focus:text-accent rounded-sm transition-opacity",
                                !isGlobal && "opacity-40 grayscale cursor-not-allowed"
                            )}
                        >
                            <div className="flex items-center justify-between w-full">
                                <span className={cn(
                                    "text-xs font-bold uppercase tracking-wide",
                                    selectedBureau.id === bureau.id ? "text-accent" : "text-zinc-300"
                                )}>
                                    {bureau.name}
                                </span>
                                {!isGlobal && (
                                    <span className="text-[7px] font-black bg-zinc-800 text-zinc-500 px-1 py-0.5 rounded-sm">OFFLINE</span>
                                )}
                            </div>
                            <span className="text-[9px] font-medium text-zinc-600">{bureau.region}</span>
                        </DropdownMenuItem>
                    );
                })}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
