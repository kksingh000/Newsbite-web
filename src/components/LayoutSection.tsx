import { cn } from "@/lib/utils";
import React from "react";

interface LayoutSectionProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    background?: "default" | "muted" | "accent";
    fullWidth?: boolean;
}

export function LayoutSection({
    children,
    className,
    background = "default",
    fullWidth = false,
    ...props
}: LayoutSectionProps) {

    const bgClasses = {
        default: "bg-background",
        muted: "bg-muted/10",
        accent: "bg-accent",
    };

    return (
        <section
            className={cn(
                "py-16 md:py-24",
                bgClasses[background],
                className
            )}
            {...props}
        >
            <div className={cn(
                "mx-auto px-4 sm:px-8 lg:px-12",
                fullWidth ? "max-w-none px-0" : "max-w-[1440px]"
            )}>
                {children}
            </div>
        </section>
    );
}
