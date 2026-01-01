"use client";

import { useState } from "react";
import { Check, Link as LinkIcon, Facebook, Linkedin, Twitter } from "lucide-react";

interface ShareButtonsProps {
    title: string;
    url: string;
}

export function ShareButtons({ title, url }: ShareButtonsProps) {
    const [copied, setCopied] = useState(false);

    const shareLinks = [
        {
            name: "X (Twitter)",
            icon: <Twitter size={18} />,
            url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
            color: "hover:bg-black hover:text-white",
        },
        {
            name: "Facebook",
            icon: <Facebook size={18} />,
            url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
            color: "hover:bg-[#1877F2] hover:text-white",
        },
        {
            name: "LinkedIn",
            icon: <Linkedin size={18} />,
            url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
            color: "hover:bg-[#0A66C2] hover:text-white",
        },
        {
            name: "WhatsApp",
            icon: (
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-circle">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                </svg>
            ),
            url: `https://wa.me/?text=${encodeURIComponent(title + " " + url)}`,
            color: "hover:bg-[#25D366] hover:text-white",
        }
    ];

    const handleCopy = () => {
        navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="flex flex-wrap gap-4">
            {shareLinks.map((link) => (
                <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 rounded-sm border border-border/40 flex items-center justify-center text-muted-foreground transition-all duration-300 shadow-sm ${link.color}`}
                    title={`Share on ${link.name}`}
                >
                    {link.icon}
                </a>
            ))}

            <button
                onClick={handleCopy}
                className="w-12 h-12 rounded-sm border border-border/40 flex items-center justify-center text-muted-foreground hover:bg-zinc-800 hover:text-white transition-all duration-300 shadow-sm relative"
                title="Copy Link"
            >
                {copied ? <Check size={18} className="text-green-500" /> : <LinkIcon size={18} />}
            </button>
        </div>
    );
}
