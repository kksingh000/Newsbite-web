"use client"

import { useState, useEffect } from "react"
import CategoryForm from "./_components/CategoryForm"
import CategoryList from "./_components/CategoryList"
import { motion } from 'framer-motion';
import { cn } from "@/lib/utils"
import {
  Layers,
  Database,
  Clock,
  Activity,
  Plus,
  RefreshCw,
  Hash
} from "lucide-react"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface CategoryMetrics {
  totalCategories: number
  lastUpdated: string
  activeCategories: number
}

export default function CategoriesPage() {
  const [refreshKey, setRefreshKey] = useState(0)
  const [metrics, setMetrics] = useState<CategoryMetrics>({
    totalCategories: 0,
    lastUpdated: "",
    activeCategories: 0,
  })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchMetrics = async () => {
    try {
      const response = await fetch("/api/categories")
      if (!response.ok) throw new Error("Synchronization failure")

      const categories = await response.json()

      // Real Data metrics calculation
      const activeCount = categories.filter((c: any) => c._count?.news > 0).length
      const latestUpdate = categories.length > 0
        ? new Date(Math.max(...categories.map((c: any) => new Date(c.updated_at || c.created_at).getTime())))
        : null

      setMetrics({
        totalCategories: categories.length,
        lastUpdated: latestUpdate
          ? latestUpdate.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
          : "Never",
        activeCategories: activeCount,
      })
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to fetch metrics")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchMetrics()
  }, [refreshKey])

  const handleCategoryAdded = () => {
    setRefreshKey((prev) => prev + 1)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-10 selection:bg-accent selection:text-accent-foreground pb-20"
    >
      {/* Header Area */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-heading font-black tracking-tighter text-foreground text-foreground">Taxonomy Lab</h1>
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest flex items-center gap-2">
            <Layers size={14} className="text-accent" />
            Category Architecture & Classification
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => setRefreshKey(k => k + 1)} className="h-12 w-12 rounded-2xl border border-border/50">
            <RefreshCw size={18} className={isLoading ? "animate-spin" : ""} />
          </Button>
          <Button className="h-12 px-6 rounded-2xl bg-accent text-accent-foreground hover:bg-accent/90 font-black uppercase tracking-widest text-xs gap-3 shadow-xl shadow-accent/20">
            <Plus size={18} />
            New Category
          </Button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Index', value: metrics.totalCategories, icon: Hash, desc: 'Root classifications', color: 'text-primary' },
          { label: 'Last Sync', value: metrics.lastUpdated, icon: Clock, desc: 'Last structure change', color: 'text-accent' },
          { label: 'Operational', value: metrics.activeCategories, icon: Activity, desc: 'Live in news stream', color: 'text-green-600 dark:text-green-400' }
        ].map((m, i) => (
          <Card key={i} className="rounded-[2rem] border-border/50 bg-card/50 backdrop-blur-md overflow-hidden relative group hover:border-accent/30 transition-all duration-500 shadow-sm">
            <CardContent className="p-8 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">{m.label}</p>
                <h3 className="text-3xl font-black tracking-tighter text-foreground">
                  {isLoading ? <span className="inline-block w-12 h-8 bg-muted animate-pulse rounded-lg" /> : m.value}
                </h3>
                <p className="text-[10px] font-bold text-muted-foreground italic uppercase tracking-wider opacity-60">{m.desc}</p>
              </div>
              <div className={cn("p-4 rounded-2xl bg-muted/50 transition-colors group-hover:bg-accent/10 group-hover:text-accent", m.color)}>
                <m.icon size={24} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-destructive/10 border border-destructive/20 text-destructive flex items-center gap-3 font-bold text-sm">
          {error}
        </div>
      )}

      {/* Main Structural Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-10 items-start">
        <div className="xl:col-span-1">
          <Card className="rounded-[2.5rem] border-border/50 overflow-hidden shadow-2xl shadow-accent/5 bg-card/50 backdrop-blur-md sticky top-24">
            <CardHeader className="p-8 border-b border-border/50 bg-muted/20">
              <CardTitle className="text-2xl font-black tracking-tighter">Define Category</CardTitle>
              <CardDescription className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">
                Expand the global news taxonomy
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <CategoryForm onCategoryAdded={handleCategoryAdded} />
            </CardContent>
          </Card>
        </div>

        <div className="xl:col-span-2">
          <Card className="rounded-[2.5rem] border-border/50 overflow-hidden shadow-2xl shadow-accent/5 bg-card/50 backdrop-blur-md">
            <CardHeader className="p-8 border-b border-border/10">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl font-black tracking-tighter">Classified Categories</CardTitle>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60 mt-1">Global Taxonomy Records</p>
                </div>
                <Badge className="bg-accent/10 text-accent font-black uppercase tracking-[0.1em] px-4 py-1.5 rounded-full border border-accent/20">Verified</Badge>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <CategoryList key={refreshKey} />
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  )
}
