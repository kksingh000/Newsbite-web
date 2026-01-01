'use client';

import { useState } from 'react';
import { Calendar } from '@/components/ui/calendar';

import { Button } from '@/components/ui/button';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

const categories = [
  'All',
  'Technology',
  'Business',
  'Science',
  'Health',
  'Entertainment',
  'Sports',
  'Politics',
];

interface CategoryFilterProps {
  onFilterChange: (filters: { date: Date | undefined; category: string }) => void;
}

export default function CategoryFilter({ onFilterChange }: CategoryFilterProps) {
  const [date, setDate] = useState<Date>();
  const [category, setCategory] = useState('All');

  const handleDateChange = (newDate: Date | undefined) => {
    setDate(newDate);
    onFilterChange({ date: newDate, category });
  };

  const handleCategoryChange = (newCategory: string) => {
    setCategory(newCategory);
    onFilterChange({ date, category: newCategory });
  };

  return (
    <div className="flex flex-wrap gap-6 items-center">
      <div className="flex items-center gap-3">
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground font-mono">Archive Block:</span>
        <Select value={category} onValueChange={handleCategoryChange}>
          <SelectTrigger className="w-[180px] h-11 rounded-xl bg-card/40 border-border/40 backdrop-blur-md luxury-shadow focus:ring-primary/20">
            <SelectValue placeholder="All Sectors" />
          </SelectTrigger>
          <SelectContent className="glass-morphism rounded-2xl border-border/40 luxury-shadow">
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat} className="focus:bg-primary/5 cursor-pointer font-medium">
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground font-mono">Temporal:</span>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                'w-[180px] h-11 justify-start text-left font-normal rounded-xl bg-card/40 border-border/40 backdrop-blur-md luxury-shadow hover:bg-primary/5 transition-all',
                !date && 'text-muted-foreground'
              )}
            >
              <CalendarIcon className="mr-3 h-4 w-4 text-primary/60" />
              <span className="text-sm font-medium">{date ? format(date, 'MMM d, yyyy') : 'Intelligence Date'}</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0 glass-morphism rounded-2xl border-border/40 luxury-shadow" align="start">
            <Calendar
              mode="single"
              selected={date}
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