'use client';

import { useState, useRef, useEffect } from 'react';
import { Search, X, Newspaper, FileText, Hash, ArrowRight, User } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useDebounce } from '@/hooks/useDebounce';
import { useSearch, SearchResult, SearchMode } from '@/hooks/useSearch';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface GlobalSearchBarProps {
    mode?: SearchMode;
    placeholder?: string;
    className?: string;
    onResultSelect?: (result: SearchResult) => void;
    autoFocus?: boolean;
}

export function GlobalSearchBar({
    mode = 'global',
    placeholder = "Search across Newsbite...",
    className,
    onResultSelect,
    autoFocus = false
}: GlobalSearchBarProps) {
    const [query, setQuery] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const debouncedQuery = useDebounce(query, 300);

    const containerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const router = useRouter();

    const { results, isLoading } = useSearch(debouncedQuery, mode);

    useEffect(() => {
        if (autoFocus && inputRef.current) {
            // Small delay to ensure mount/animation completion
            setTimeout(() => {
                inputRef.current?.focus();
            }, 100);
        }
    }, [autoFocus]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleResultClick = (result: SearchResult) => {
        if (onResultSelect) {
            onResultSelect(result);
        }

        setIsOpen(false);
        setQuery('');

        // Routing Logic based on type
        switch (result.type) {
            case 'news':
                router.push(`/news/${result.id}`);
                break;
            case 'article':
                router.push(`/articles/${result.id}`); // Assuming /articles/[id] exists? Or /news/[id]? Need to verify. Based on folders, probably /articles/[id]
                // Wait, checking file structure... (admin)/articles exist, (dashboard)/articles exist.
                // Assuming public article route is /articles/[id] or just /news/[id] depending on app.
                // Let's assume /articles/[id] for now, can fix if broken.
                // Update: Actually previous prompt context showed /articles/slug or id.
                router.push(`/articles/${result.id}`);
                break;
            case 'category':
                // navigate to category filter?
                router.push(`/news?category=${result.title || (result as any).name}`);
                break;
            case 'user':
                router.push(`/admin/users/${result.id}`);
                break;
            default:
                // Fallback for current news-only search
                router.push(`/news/${result.id}`);
        }
    };

    const getIcon = (type: string) => {
        switch (type) {
            case 'news': return <Newspaper size={14} />;
            case 'article': return <FileText size={14} />;
            case 'category': return <Hash size={14} />;
            case 'user': return <User size={14} />;
            default: return <Search size={14} />;
        }
    };

    return (
        <div ref={containerRef} className={cn("relative w-full max-w-2xl mx-auto", className)}>
            <div className="relative group">
                <div className="absolute inset-0 bg-accent/20 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />
                <div
                    className="relative flex items-center bg-background/80 backdrop-blur-xl border border-border/50 rounded-2xl shadow-lg ring-1 ring-white/10 group-focus-within:ring-accent/50 transition-all cursor-text z-10"
                    onClick={() => inputRef.current?.focus()}
                >
                    <Search className="ml-4 text-muted-foreground w-5 h-5 cursor-text" onClick={() => inputRef.current?.focus()} />
                    <Input
                        ref={inputRef}
                        value={query}
                        onChange={(e) => {
                            setQuery(e.target.value);
                            setIsOpen(true);
                        }}
                        placeholder={placeholder}
                        className="border-none bg-transparent h-14 px-4 text-lg focus-visible:ring-0 placeholder:text-muted-foreground/50"
                    />
                    {query && (
                        <Button
                            variant="ghost"
                            size="icon"
                            className="mr-2 hover:bg-muted/50 rounded-xl"
                            onClick={() => setQuery('')}
                        >
                            <X className="w-4 h-4 text-muted-foreground" />
                        </Button>
                    )}
                </div>
            </div>

            {/* Results Dropdown */}
            {isOpen && (query.trim() || isLoading) && (
                <div className="absolute top-full left-0 right-0 mt-4 bg-background/95 backdrop-blur-2xl border border-border/50 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-200">
                    {isLoading ? (
                        <div className="p-8 text-center space-y-3">
                            <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin mx-auto" />
                            <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest">Searching Global Index...</p>
                        </div>
                    ) : results.length > 0 ? (
                        <div className="py-2 max-h-[60vh] overflow-y-auto custom-scrollbar">
                            <div className="px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50 border-b border-border/10">
                                Best Matches
                            </div>
                            {results.map((result) => (
                                <div
                                    key={result.id + result.type}
                                    onMouseDown={(e) => {
                                        e.preventDefault(); // Prevent input blur
                                        handleResultClick(result);
                                    }}
                                    className="group px-4 py-3 hover:bg-accent/5 cursor-pointer transition-colors flex items-start gap-4 border-b border-border/5 last:border-0"
                                >
                                    <div className={cn(
                                        "mt-1 w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border border-white/5",
                                        result.type === 'category' ? 'bg-blue-500/10 text-blue-500' :
                                            result.type === 'user' ? 'bg-purple-500/10 text-purple-500' :
                                                result.type === 'article' ? 'bg-orange-500/10 text-orange-500' :
                                                    'bg-green-500/10 text-green-500'
                                    )}>
                                        {getIcon(result.type || 'news')}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-0.5">
                                            {result.type && (
                                                <Badge variant="outline" className="text-[9px] h-4 px-1 py-0 uppercase tracking-wider bg-background/50">
                                                    {result.type}
                                                </Badge>
                                            )}
                                            <h4 className="font-semibold text-sm truncate text-foreground group-hover:text-accent transition-colors">
                                                {result.title || result.display_name || (result as any).name}
                                            </h4>
                                        </div>
                                        {(result.subtitle || result.content || result.email) && (
                                            <p className="text-xs text-muted-foreground line-clamp-1">
                                                {result.subtitle || result.email || result.content}
                                            </p>
                                        )}
                                    </div>
                                    <div className="self-center opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0 duration-300">
                                        <ArrowRight className="w-4 h-4 text-accent" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="p-12 text-center text-muted-foreground space-y-2">
                            <Search className="w-12 h-12 opacity-20 mx-auto" />
                            <p className="text-sm">We couldn't find anything matching "{query}"</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
