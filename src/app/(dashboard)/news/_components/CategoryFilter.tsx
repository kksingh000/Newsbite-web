'use client';

import { useState } from 'react';
import { Calendar } from '@/components/ui/calendar';

import { Button } from '@/components/ui/button';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

import { useCategories } from '@/hooks/use-categories';

interface CategoryFilterProps {
  filters: { date: Date | undefined; category: string };
  onFilterChange: (filters: { date: Date | undefined; category: string }) => void;
}

export default function CategoryFilter({ filters, onFilterChange }: CategoryFilterProps) {
  const { categories } = useCategories();

  const handleDateChange = (newDate: Date | undefined) => {
    onFilterChange({ ...filters, date: newDate });
  };

  const handleCategoryChange = (newCategory: string) => {
    onFilterChange({ ...filters, category: newCategory });
  };

  return (
    <div className="flex flex-wrap gap-6 items-center">
      <div className="flex items-center gap-3">
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground font-mono">Category:</span>
        <Select value={filters.category} onValueChange={handleCategoryChange}>
          <SelectTrigger className="w-[180px] h-11 rounded-xl bg-card/40 border-border/40 backdrop-blur-md luxury-shadow focus:ring-primary/20">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent className="glass-morphism rounded-2xl border-border/40 luxury-shadow">
            <SelectItem value="All" className="focus:bg-primary/5 cursor-pointer font-medium">All</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat.id} value={cat.name} className="focus:bg-primary/5 cursor-pointer font-medium">
                {cat.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground font-mono">Date:</span>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                'w-[180px] h-11 justify-start text-left font-normal rounded-xl bg-card/40 border-border/40 backdrop-blur-md luxury-shadow hover:bg-primary/5 transition-all',
                !filters.date && 'text-muted-foreground'
              )}
            >
              <CalendarIcon className="mr-3 h-4 w-4 text-primary/60" />
              <span className="text-sm font-medium">{filters.date ? format(filters.date, 'MMM d, yyyy') : 'Select Date'}</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0 glass-morphism rounded-2xl border-border/40 luxury-shadow" align="start">
            <Calendar
              mode="single"
              selected={filters.date}
              onSelect={handleDateChange}
              initialFocus
              className="p-3"
            />
          </PopoverContent>
        </Popover>
      </div>
    </div>

  );
} 