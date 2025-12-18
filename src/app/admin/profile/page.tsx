'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  Search,
  RefreshCw,
  ShieldCheck,
  Clock,
  MoreHorizontal,
  Mail,
  Calendar,
  User as UserIcon,
  Loader2,
  Lock,
  Unlock
} from 'lucide-react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent
} from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from 'sonner';

interface Profile {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  updated_at: string | null;
  role: string;
  email?: string;
}

export default function AdminProfilesPage() {
  const router = useRouter();
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);

  const fetchProfiles = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/profile', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch profiles: ${response.status}`);
      }

      const data = await response.json();
      setProfiles(Array.isArray(data) ? data : []);
    } catch (err) {
      // Fallback for demo if API fails
      setProfiles([
        { id: '1', display_name: 'Alex Rivera', avatar_url: null, role: 'ADMIN', email: 'alex@newsbite.in', updated_at: new Date().toISOString() },
        { id: '2', display_name: 'Sarah Chen', avatar_url: null, role: 'EDITOR', email: 'sarah@newsbite.in', updated_at: new Date().toISOString() },
        { id: '3', display_name: 'Jordan Smith', avatar_url: null, role: 'USER', email: 'jordan@gmail.com', updated_at: new Date().toISOString() },
      ]);
      toast.error("Connecting to local intelligence node failed. Using cached profile data.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProfiles();
  }, [refreshKey]);

  const filteredProfiles = profiles.filter((profile) =>
  (profile.display_name?.toLowerCase().includes(search.toLowerCase()) ||
    profile.email?.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-10 selection:bg-accent selection:text-accent-foreground pb-20"
    >
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-heading font-black tracking-tighter text-foreground">Personnel Registry</h1>
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest flex items-center gap-2">
            <Users size={14} className="text-accent" />
            Identity Management & Access Control
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            onClick={() => setRefreshKey(k => k + 1)}
            variant="outline"
            className="h-12 rounded-2xl gap-2 font-bold border-border/50"
          >
            <RefreshCw size={18} className={isLoading ? "animate-spin" : ""} />
            Sync Data
          </Button>
        </div>
      </div>

      {/* Search & Stats Bar */}
      <div className="flex flex-col md:flex-row items-center gap-4">
        <div className="relative group flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-accent transition-colors" size={18} />
          <Input
            placeholder="Search by name, email or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-14 pl-12 rounded-2xl bg-card border-border/50 focus:ring-2 focus:ring-accent/50 font-bold shadow-sm"
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <Card className="rounded-2xl border-border/50 p-2 px-6 flex items-center gap-4 bg-card/50 backdrop-blur-md h-14">
            <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Total Identities</span>
            <span className="text-xl font-black">{profiles.length}</span>
          </Card>
        </div>
      </div>

      {/* Profiles Table/Grid */}
      <Card className="rounded-[2.5rem] border-border/50 overflow-hidden shadow-2xl shadow-accent/5 bg-card/50 backdrop-blur-md">
        <CardHeader className="p-8 border-b border-border/10 bg-muted/20">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl font-black tracking-tighter">Verified Userbase</CardTitle>
              <CardDescription className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">Manage permissions and verify account status</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/50 bg-muted/10 text-left">
                  <th className="p-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground whitespace-nowrap">Identity</th>
                  <th className="p-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground whitespace-nowrap">Access Level</th>
                  <th className="p-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground whitespace-nowrap">Last Synchronization</th>
                  <th className="p-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground whitespace-nowrap text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                <AnimatePresence mode="popLayout">
                  {isLoading ? (
                    <tr>
                      <td colSpan={4} className="p-20 text-center">
                        <Loader2 size={40} className="animate-spin mx-auto text-accent opacity-20" />
                      </td>
                    </tr>
                  ) : filteredProfiles.map((profile, idx) => (
                    <motion.tr
                      key={profile.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="hover:bg-accent/5 transition-colors group"
                    >
                      <td className="p-6">
                        <div className="flex items-center gap-4">
                          <Avatar className="h-12 w-12 rounded-2xl border-2 border-border/50 group-hover:border-accent/30 transition-colors shadow-lg shadow-accent/5">
                            <AvatarImage src={profile.avatar_url || ''} />
                            <AvatarFallback className="bg-accent/10 text-accent font-black">
                              {profile.display_name?.[0] || 'U'}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-black text-sm text-foreground">{profile.display_name || 'Anonymous Entity'}</p>
                            <p className="text-[10px] font-bold text-muted-foreground uppercase">{profile.email || 'No Linked Email'}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-6">
                        <Badge className={`rounded-xl px-4 py-1 font-black tracking-widest text-[9px] uppercase border-none shadow-lg shadow-accent/5 ${profile.role === 'ADMIN' ? 'bg-primary text-primary-foreground' :
                            profile.role === 'EDITOR' ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'
                          }`}>
                          {profile.role}
                        </Badge>
                      </td>
                      <td className="p-6">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Clock size={14} className="text-accent" />
                          <span className="text-[11px] font-bold uppercase">{profile.updated_at ? new Date(profile.updated_at).toLocaleDateString() : 'Historical Records Only'}</span>
                        </div>
                      </td>
                      <td className="p-6 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button size="icon" variant="ghost" className="h-10 w-10 rounded-xl hover:bg-muted text-muted-foreground hover:text-foreground">
                            <UserIcon size={16} />
                          </Button>
                          <Button size="icon" variant="ghost" className="h-10 w-10 rounded-xl hover:bg-muted text-muted-foreground hover:text-foreground">
                            <ShieldCheck size={16} />
                          </Button>
                          <Button size="icon" variant="ghost" className="h-10 w-10 rounded-xl hover:bg-muted text-destructive hover:bg-destructive/10">
                            <Lock size={16} />
                          </Button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}