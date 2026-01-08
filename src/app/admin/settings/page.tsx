'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Settings,
    Activity,
    Database,
    Zap,
    Server,
    HardDrive,
    Cpu,
    MemoryStick,
    Clock,
    TrendingUp,
    AlertCircle,
    CheckCircle2,
    XCircle,
    RefreshCw,
    Power,
    Trash2,
    Save,
    Globe,
    Shield,
    Bell,
    Smartphone,
    BarChart3,
    FileText,
    Layers
} from 'lucide-react';
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent
} from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { api } from '@/lib/api';

interface SystemStatus {
    services: {
        database: { status: string; latency: number; connections: number };
        redis: { status: string; memory: string; keys: number };
        newRelic: { status: string; reporting: boolean };
        algolia: { status: string };
        s3: { status: string };
        bullmq: { status: string; activeJobs: number; failedJobs: number };
    };
    server: {
        uptime: number;
        memory: { used: number; total: number; percentage: number };
        cpu: { usage: number };
        nodeVersion: string;
        environment: string;
    };
    metrics: {
        requestsPerMinute: number;
        averageResponseTime: number;
        errorRate: number;
        activeConnections: number;
    };
}

interface CacheStats {
    redis: {
        keys: number;
        memory: string;
        hitRate: number;
        missRate: number;
    };
    breakdown: {
        [key: string]: { keys: number; size: string };
    };
}

interface DatabaseStats {
    size: string;
    tables: Array<{ name: string; rows: number; size: string }>;
    connections: { active: number; idle: number; max: number };
    slowQueries: Array<{ query: string; duration: number; timestamp: string }>;
}

type Section = 'overview' | 'services' | 'config' | 'cache' | 'database' | 'jobs';

export default function ControlCenterPage() {
    const [activeSection, setActiveSection] = useState<Section>('overview');
    const [systemStatus, setSystemStatus] = useState<SystemStatus | null>(null);
    const [cacheStats, setCacheStats] = useState<CacheStats | null>(null);
    const [dbStats, setDbStats] = useState<DatabaseStats | null>(null);
    const [config, setConfig] = useState<any>(null);
    const [jobsStatus, setJobsStatus] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [autoRefresh, setAutoRefresh] = useState(true);

    const fetchSystemStatus = async () => {
        try {
            const { data } = await api.get('/system/status');
            setSystemStatus(data);
        } catch (error) {
            toast.error('Failed to fetch system status');
        }
    };

    const fetchCacheStats = async () => {
        try {
            const { data } = await api.get('/system/cache/stats');
            setCacheStats(data);
        } catch (error) {
            console.error('Failed to fetch cache stats');
        }
    };

    const fetchDatabaseStats = async () => {
        try {
            const { data } = await api.get('/system/database/stats');
            setDbStats(data);
        } catch (error) {
            console.error('Failed to fetch database stats');
        }
    };

    const fetchConfig = async () => {
        try {
            const { data } = await api.get('/system/config');
            setConfig(data);
        } catch (error) {
            console.error('Failed to fetch config');
        }
    };

    const fetchJobsStatus = async () => {
        try {
            const { data } = await api.get('/system/jobs/status');
            setJobsStatus(data);
        } catch (error) {
            console.error('Failed to fetch jobs status');
        }
    };

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            await Promise.all([
                fetchSystemStatus(),
                fetchCacheStats(),
                fetchDatabaseStats(),
                fetchConfig(),
                fetchJobsStatus()
            ]);
            setLoading(false);
        };

        loadData();
    }, []);

    useEffect(() => {
        if (!autoRefresh) return;

        const interval = setInterval(() => {
            fetchSystemStatus();
            if (activeSection === 'cache') fetchCacheStats();
            if (activeSection === 'database') fetchDatabaseStats();
        }, 10000); // Refresh every 10 seconds

        return () => clearInterval(interval);
    }, [autoRefresh, activeSection]);

    const handleClearCache = async (target: string = 'all') => {
        try {
            await api.post('/system/cache/clear', { target });
            toast.success(`Cache cleared: ${target}`);
            fetchCacheStats();
        } catch (error) {
            toast.error('Failed to clear cache');
        }
    };

    const handleOptimizeDatabase = async (action: string = 'analyze') => {
        try {
            toast.info(`Running database ${action}...`);
            await api.post('/system/database/optimize', { action });
            toast.success(`Database ${action} completed`);
            fetchDatabaseStats();
        } catch (error) {
            toast.error(`Database ${action} failed`);
        }
    };

    const handleUpdateConfig = async (updates: any) => {
        try {
            await api.patch('/system/config', updates);
            toast.success('Configuration updated');
            fetchConfig();
        } catch (error) {
            toast.error('Failed to update configuration');
        }
    };

    const handleToggleMaintenance = async () => {
        if (!config) return;
        const newState = !config.general.maintenanceMode;
        try {
            await api.post('/system/maintenance', {
                enabled: newState,
                message: config.general.maintenanceMessage
            });
            toast.success(`Maintenance mode ${newState ? 'enabled' : 'disabled'}`);
            fetchConfig();
        } catch (error) {
            toast.error('Failed to toggle maintenance mode');
        }
    };

    const handleRetryJobs = async (jobId?: string) => {
        try {
            await api.post('/system/jobs/retry', { jobId });
            toast.success('Retry signal sent');
            fetchJobsStatus();
        } catch (error) {
            toast.error('Failed to retry jobs');
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'healthy':
            case 'operational':
            case 'connected':
            case 'running':
            case 'running':
                return 'text-green-500 bg-green-500/10 border-green-500/20';
            case 'degraded':
                return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
            case 'down':
            case 'error':
            case 'disconnected':
            case 'stopped':
                return 'text-red-500 bg-red-500/10 border-red-500/20';
            default:
                return 'text-muted-foreground bg-muted/10 border-border/20';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'healthy':
            case 'operational':
            case 'connected':
            case 'running':
                return <CheckCircle2 size={16} className="text-green-500" />;
            case 'degraded':
                return <AlertCircle size={16} className="text-yellow-500" />;
            case 'down':
            case 'error':
            case 'disconnected':
            case 'stopped':
                return <XCircle size={16} className="text-red-500" />;
            default:
                return <Activity size={16} className="text-muted-foreground" />;
        }
    };

    const formatUptime = (seconds: number) => {
        const days = Math.floor(seconds / 86400);
        const hours = Math.floor((seconds % 86400) / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        return `${days}d ${hours}h ${minutes}m`;
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="w-16 h-16 rounded-[2rem] border-4 border-accent border-t-transparent animate-spin" />
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-10 pb-20"
        >
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-heading font-black tracking-tighter text-foreground">
                        Mission Control
                    </h1>
                    <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest flex items-center gap-2 mt-2">
                        <Server size={14} className="text-accent" />
                        System Management & Monitoring
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-muted/50 border border-border/50">
                        <RefreshCw size={14} className={autoRefresh ? 'animate-spin' : ''} />
                        <span className="text-xs font-bold">Auto-Refresh</span>
                        <Switch checked={autoRefresh} onCheckedChange={setAutoRefresh} />
                    </div>
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={() => {
                            fetchSystemStatus();
                            fetchCacheStats();
                            fetchDatabaseStats();
                        }}
                        className="h-12 w-12 rounded-xl"
                    >
                        <RefreshCw size={18} />
                    </Button>
                </div>
            </div>

            {/* Navigation */}
            <div className="flex gap-2 overflow-x-auto pb-2">
                {[
                    { id: 'overview' as Section, label: 'Overview', icon: Activity },
                    { id: 'services' as Section, label: 'Services', icon: Server },
                    { id: 'config' as Section, label: 'Configuration', icon: Settings },
                    { id: 'cache' as Section, label: 'Cache', icon: Zap },
                    { id: 'database' as Section, label: 'Database', icon: Database },
                    { id: 'jobs' as Section, label: 'Jobs', icon: BarChart3 },
                ].map((section) => (
                    <Button
                        key={section.id}
                        variant={activeSection === section.id ? 'default' : 'outline'}
                        onClick={() => setActiveSection(section.id)}
                        className={cn(
                            "h-12 px-6 rounded-2xl font-bold gap-2 whitespace-nowrap",
                            activeSection === section.id && "bg-accent text-accent-foreground shadow-xl shadow-accent/20"
                        )}
                    >
                        <section.icon size={18} />
                        {section.label}
                    </Button>
                ))}
            </div>

            {/* Content */}
            <AnimatePresence mode="wait">
                {activeSection === 'overview' && systemStatus && (
                    <OverviewSection
                        status={systemStatus}
                        onClearCache={handleClearCache}
                        onOptimizeDB={handleOptimizeDatabase}
                        onToggleMaintenance={handleToggleMaintenance}
                        onRetryJobs={handleRetryJobs}
                        formatUptime={formatUptime}
                        getStatusColor={getStatusColor}
                        getStatusIcon={getStatusIcon}
                    />
                )}

                {activeSection === 'services' && systemStatus && (
                    <ServicesSection
                        status={systemStatus}
                        getStatusColor={getStatusColor}
                        getStatusIcon={getStatusIcon}
                    />
                )}

                {activeSection === 'cache' && cacheStats && (
                    <CacheSection
                        stats={cacheStats}
                        onClearCache={handleClearCache}
                    />
                )}

                {activeSection === 'database' && dbStats && (
                    <DatabaseSection
                        stats={dbStats}
                        onOptimize={handleOptimizeDatabase}
                    />
                )}

                {activeSection === 'config' && config && (
                    <ConfigurationSection
                        config={config}
                        onUpdate={handleUpdateConfig}
                    />
                )}

                {activeSection === 'jobs' && jobsStatus && (
                    <JobsSection
                        status={jobsStatus}
                        onRetry={handleRetryJobs}
                    />
                )}
            </AnimatePresence>
        </motion.div>
    );
}

// Overview Section Component
function OverviewSection({ status, onClearCache, onOptimizeDB, onToggleMaintenance, onRetryJobs, formatUptime, getStatusColor, getStatusIcon }: any) {
    return (
        <motion.div
            key="overview"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8"
        >
            {/* System Health Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="rounded-[2rem] border-border/50 bg-card/50 backdrop-blur-md">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500">
                                <Server size={20} />
                            </div>
                            <Badge className={cn("text-[10px] font-black uppercase", getStatusColor(status.server.environment))}>
                                {status.server.environment}
                            </Badge>
                        </div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Server</p>
                        <h3 className="text-2xl font-black tracking-tighter">Uptime</h3>
                        <p className="text-sm font-bold text-accent mt-1">{formatUptime(status.server.uptime)}</p>
                    </CardContent>
                </Card>

                <Card className="rounded-[2rem] border-border/50 bg-card/50 backdrop-blur-md">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-3 rounded-xl bg-green-500/10 text-green-500">
                                <Database size={20} />
                            </div>
                            <div className="flex items-center gap-1">
                                {getStatusIcon(status.services.database.status)}
                            </div>
                        </div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Database</p>
                        <h3 className="text-2xl font-black tracking-tighter">{status.services.database.latency}ms</h3>
                        <p className="text-sm font-bold text-accent mt-1">{status.services.database.connections} connections</p>
                    </CardContent>
                </Card>

                <Card className="rounded-[2rem] border-border/50 bg-card/50 backdrop-blur-md">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-3 rounded-xl bg-purple-500/10 text-purple-500">
                                <Zap size={20} />
                            </div>
                            <div className="flex items-center gap-1">
                                {getStatusIcon(status.services.redis.status)}
                            </div>
                        </div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Redis Cache</p>
                        <h3 className="text-2xl font-black tracking-tighter">{status.services.redis.keys}</h3>
                        <p className="text-sm font-bold text-accent mt-1">{status.services.redis.memory}</p>
                    </CardContent>
                </Card>

                <Card className="rounded-[2rem] border-border/50 bg-card/50 backdrop-blur-md">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500">
                                <MemoryStick size={20} />
                            </div>
                            <Badge className="text-[10px] font-black uppercase bg-amber-500/10 text-amber-500 border-amber-500/20">
                                {status.server.memory.percentage}%
                            </Badge>
                        </div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Memory</p>
                        <h3 className="text-2xl font-black tracking-tighter">{status.server.memory.used}MB</h3>
                        <p className="text-sm font-bold text-accent mt-1">of {status.server.memory.total}MB</p>
                    </CardContent>
                </Card>
            </div>

            {/* Quick Actions */}
            <Card className="rounded-[2.5rem] border-border/50 bg-card/50 backdrop-blur-md">
                <CardHeader className="p-8 border-b border-border/50">
                    <CardTitle className="text-2xl font-black tracking-tighter">Quick Actions</CardTitle>
                    <CardDescription className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">
                        Common maintenance tasks
                    </CardDescription>
                </CardHeader>
                <CardContent className="p-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <Button
                            onClick={() => onClearCache('all')}
                            variant="outline"
                            className="h-20 rounded-2xl flex-col gap-2 hover:border-accent/50"
                        >
                            <Trash2 size={20} />
                            <span className="text-xs font-bold">Clear All Caches</span>
                        </Button>
                        <Button
                            onClick={() => onOptimizeDB('analyze')}
                            variant="outline"
                            className="h-20 rounded-2xl flex-col gap-2 hover:border-accent/50"
                        >
                            <Database size={20} />
                            <span className="text-xs font-bold">Optimize Database</span>
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() => onRetryJobs()}
                            className="h-20 rounded-2xl flex-col gap-2 hover:border-accent/50"
                        >
                            <RefreshCw size={20} />
                            <span className="text-xs font-bold">Retry Failed Jobs</span>
                        </Button>
                        <Button
                            variant="outline"
                            onClick={onToggleMaintenance}
                            className="h-20 rounded-2xl flex-col gap-2 hover:border-destructive/50 text-destructive"
                        >
                            <Power size={20} />
                            <span className="text-xs font-bold">Maintenance Mode</span>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
}

// Services Section Component
function ServicesSection({ status, getStatusColor, getStatusIcon }: any) {
    const services = [
        { name: 'PostgreSQL Database', key: 'database', icon: Database, color: 'text-green-500' },
        { name: 'Redis Cache', key: 'redis', icon: Zap, color: 'text-purple-500' },
        { name: 'New Relic APM', key: 'newRelic', icon: Activity, color: 'text-blue-500' },
        { name: 'Algolia Search', key: 'algolia', icon: Globe, color: 'text-amber-500' },
        { name: 'AWS S3 Storage', key: 's3', icon: HardDrive, color: 'text-orange-500' },
        { name: 'BullMQ Jobs', key: 'bullmq', icon: BarChart3, color: 'text-pink-500' },
    ];

    return (
        <motion.div
            key="services"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
            {services.map((service) => {
                const serviceData = status.services[service.key];
                return (
                    <Card key={service.key} className="rounded-[2rem] border-border/50 bg-card/50 backdrop-blur-md">
                        <CardContent className="p-8">
                            <div className="flex items-start justify-between mb-6">
                                <div className={cn("p-3 rounded-xl bg-muted", service.color)}>
                                    <service.icon size={24} />
                                </div>
                                <Badge className={cn("text-[10px] font-black uppercase flex items-center gap-1", getStatusColor(serviceData.status))}>
                                    {getStatusIcon(serviceData.status)}
                                    {serviceData.status}
                                </Badge>
                            </div>
                            <h3 className="text-lg font-black tracking-tighter mb-4">{service.name}</h3>
                            <div className="space-y-2 text-sm">
                                {Object.entries(serviceData).map(([key, value]) => {
                                    if (key === 'status') return null;
                                    return (
                                        <div key={key} className="flex justify-between">
                                            <span className="text-muted-foreground capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}:</span>
                                            <span className="font-bold">{String(value)}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </CardContent>
                    </Card>
                );
            })}
        </motion.div>
    );
}

// Cache Section Component
function CacheSection({ stats, onClearCache }: any) {
    return (
        <motion.div
            key="cache"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
        >
            <Card className="rounded-[2.5rem] border-border/50 bg-card/50 backdrop-blur-md">
                <CardHeader className="p-8 border-b border-border/50">
                    <CardTitle className="text-2xl font-black tracking-tighter">Cache Statistics</CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="text-center">
                            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2">Total Keys</p>
                            <p className="text-4xl font-black">{stats.redis.keys.toLocaleString()}</p>
                        </div>
                        <div className="text-center">
                            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2">Memory Used</p>
                            <p className="text-4xl font-black">{stats.redis.memory}</p>
                        </div>
                        <div className="text-center">
                            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2">Hit Rate</p>
                            <p className="text-4xl font-black">{stats.redis.hitRate}%</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-sm font-black uppercase tracking-widest text-muted-foreground">Cache Breakdown</h4>
                        {Object.entries(stats.breakdown).map(([namespace, data]: [string, any]) => (
                            <div key={namespace} className="flex items-center justify-between p-4 rounded-2xl bg-muted/30 border border-border/20">
                                <div>
                                    <p className="font-bold capitalize">{namespace}</p>
                                    <p className="text-xs text-muted-foreground">{data.keys} keys • {data.size}</p>
                                </div>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => onClearCache(namespace)}
                                    className="rounded-xl"
                                >
                                    <Trash2 size={14} className="mr-2" />
                                    Clear
                                </Button>
                            </div>
                        ))}
                    </div>

                    <Button
                        onClick={() => onClearCache('all')}
                        variant="destructive"
                        className="w-full mt-6 h-12 rounded-2xl font-bold"
                    >
                        <Trash2 size={18} className="mr-2" />
                        Clear All Caches
                    </Button>
                </CardContent>
            </Card>
        </motion.div>
    );
}

// Database Section Component
function DatabaseSection({ stats, onOptimize }: any) {
    return (
        <motion.div
            key="database"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
        >
            <Card className="rounded-[2.5rem] border-border/50 bg-card/50 backdrop-blur-md">
                <CardHeader className="p-8 border-b border-border/50">
                    <CardTitle className="text-2xl font-black tracking-tighter">Database Statistics</CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="text-center">
                            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2">Database Size</p>
                            <p className="text-4xl font-black">{stats.size}</p>
                        </div>
                        <div className="text-center">
                            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2">Active Connections</p>
                            <p className="text-4xl font-black">{stats.connections.active}</p>
                        </div>
                        <div className="text-center">
                            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2">Idle Connections</p>
                            <p className="text-4xl font-black">{stats.connections.idle}</p>
                        </div>
                    </div>

                    <div className="space-y-4 mb-8">
                        <h4 className="text-sm font-black uppercase tracking-widest text-muted-foreground">Largest Tables</h4>
                        {stats.tables.slice(0, 5).map((table: any) => (
                            <div key={table.name} className="flex items-center justify-between p-4 rounded-2xl bg-muted/30 border border-border/20">
                                <div>
                                    <p className="font-bold">{table.name}</p>
                                    <p className="text-xs text-muted-foreground">{table.rows?.toLocaleString()} rows</p>
                                </div>
                                <Badge variant="outline" className="font-bold">{table.size}</Badge>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Button
                            onClick={() => onOptimize('vacuum')}
                            variant="outline"
                            className="h-12 rounded-2xl font-bold"
                        >
                            VACUUM
                        </Button>
                        <Button
                            onClick={() => onOptimize('analyze')}
                            variant="outline"
                            className="h-12 rounded-2xl font-bold"
                        >
                            ANALYZE
                        </Button>
                        <Button
                            onClick={() => onOptimize('reindex')}
                            variant="outline"
                            className="h-12 rounded-2xl font-bold"
                        >
                            REINDEX
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
}

function cn(...classes: any[]) {
    return classes.filter(Boolean).join(' ');
}

function ConfigurationSection({ config, onUpdate }: any) {
    const [localConfig, setLocalConfig] = useState(config);

    const handleChange = (path: string, value: any) => {
        const keys = path.split('.');
        const newConfig = { ...localConfig };
        let obj = newConfig;
        for (let i = 0; i < keys.length - 1; i++) {
            obj = obj[keys[i]];
        }
        obj[keys[keys.length - 1]] = value;
        setLocalConfig(newConfig);
    };

    const handleSave = () => {
        onUpdate(localConfig);
    };

    return (
        <motion.div
            key="config"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
        >
            <Card className="rounded-[2.5rem] border-border/50 bg-card/50 backdrop-blur-md">
                <CardHeader className="p-8 border-b border-border/50 flex flex-row items-center justify-between">
                    <div>
                        <CardTitle className="text-2xl font-black tracking-tighter">System Configuration</CardTitle>
                        <CardDescription>Manage global system settings and features</CardDescription>
                    </div>
                    <Button onClick={handleSave} className="rounded-xl font-bold gap-2">
                        <Save size={18} />
                        Save Changes
                    </Button>
                </CardHeader>
                <CardContent className="p-8 space-y-8">
                    {/* General Settings */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-black tracking-tighter flex items-center gap-2">
                            <Settings size={20} className="text-accent" />
                            General Settings
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Site Name</Label>
                                <Input
                                    value={localConfig.general.siteName}
                                    onChange={(e) => handleChange('general.siteName', e.target.value)}
                                    className="rounded-xl"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Site URL</Label>
                                <Input
                                    value={localConfig.general.siteUrl}
                                    onChange={(e) => handleChange('general.siteUrl', e.target.value)}
                                    className="rounded-xl"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Features */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-black tracking-tighter flex items-center gap-2">
                            <Zap size={20} className="text-accent" />
                            Feature Toggles
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30 border border-border/20">
                                <Label>Guest Polls</Label>
                                <Switch
                                    checked={localConfig.features.guestPolls}
                                    onCheckedChange={(c) => handleChange('features.guestPolls', c)}
                                />
                            </div>
                            <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30 border border-border/20">
                                <Label>Auto Archive</Label>
                                <Switch
                                    checked={localConfig.features.autoArchive}
                                    onCheckedChange={(c) => handleChange('features.autoArchive', c)}
                                />
                            </div>
                            <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30 border border-border/20">
                                <Label>Push Notifications</Label>
                                <Switch
                                    checked={localConfig.features.pushNotifications}
                                    onCheckedChange={(c) => handleChange('features.pushNotifications', c)}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Services Kill Switches */}
                    {localConfig.features.services && (
                        <div className="space-y-4">
                            <h3 className="text-lg font-black tracking-tighter flex items-center gap-2 text-destructive">
                                <Power size={20} />
                                Service Kill Switches
                            </h3>
                            <CardDescription className="text-destructive">
                                WARNING: Disabling these services will stop them instantly.
                            </CardDescription>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {Object.entries(localConfig.features.services).map(([service, enabled]: [string, any]) => (
                                    <div key={service} className="flex items-center justify-between p-4 rounded-xl bg-destructive/10 border border-destructive/20">
                                        <Label className="uppercase">{service}</Label>
                                        <Switch
                                            checked={enabled}
                                            onCheckedChange={(c) => handleChange(`features.services.${service}`, c)}
                                            className="data-[state=checked]:bg-destructive"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Maintenance */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-black tracking-tighter flex items-center gap-2 text-destructive">
                            <AlertCircle size={20} />
                            Maintenance Mode
                        </h3>
                        <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 space-y-4">
                            <div className="flex items-center justify-between">
                                <Label className="text-destructive font-bold">Maintenance Mode Enabled</Label>
                                <Switch
                                    checked={localConfig.general.maintenanceMode}
                                    onCheckedChange={(c) => handleChange('general.maintenanceMode', c)}
                                    className="data-[state=checked]:bg-destructive"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Maintenance Message</Label>
                                <Input
                                    value={localConfig.general.maintenanceMessage || ''}
                                    onChange={(e) => handleChange('general.maintenanceMessage', e.target.value)}
                                    className="rounded-xl border-destructive/20"
                                    placeholder="System is under maintenance..."
                                />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label className="text-destructive/80 font-bold text-xs uppercase tracking-wider">Scheduled Start (Local Time)</Label>
                                    <Input
                                        type="datetime-local"
                                        value={localConfig.general.maintenanceScheduledStart ? new Date(localConfig.general.maintenanceScheduledStart).toISOString().slice(0, 16) : ''}
                                        onChange={(e) => handleChange('general.maintenanceScheduledStart', new Date(e.target.value).toISOString())}
                                        className="rounded-xl border-destructive/20"
                                    />
                                    <p className="text-[10px] text-muted-foreground">Must be at least 10 hours in the future</p>
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-destructive/80 font-bold text-xs uppercase tracking-wider">Scheduled End (Local Time)</Label>
                                    <Input
                                        type="datetime-local"
                                        value={localConfig.general.maintenanceScheduledEnd ? new Date(localConfig.general.maintenanceScheduledEnd).toISOString().slice(0, 16) : ''}
                                        onChange={(e) => handleChange('general.maintenanceScheduledEnd', new Date(e.target.value).toISOString())}
                                        className="rounded-xl border-destructive/20"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
}

function JobsSection({ status, onRetry }: any) {
    return (
        <motion.div
            key="jobs"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
        >
            <Card className="rounded-[2.5rem] border-border/50 bg-card/50 backdrop-blur-md">
                <CardHeader className="p-8 border-b border-border/50 flex flex-row items-center justify-between">
                    <div>
                        <CardTitle className="text-2xl font-black tracking-tighter">Background Jobs</CardTitle>
                        <CardDescription>Monitor and manage BullMQ queues</CardDescription>
                    </div>
                    <Button onClick={() => onRetry()} className="rounded-xl font-bold gap-2" variant="outline">
                        <RefreshCw size={18} />
                        Retry All Failed
                    </Button>
                </CardHeader>
                <CardContent className="p-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {status.queues && Object.entries(status.queues).map(([name, queue]: [string, any]) => (
                            <div key={name} className="p-6 rounded-2xl bg-muted/30 border border-border/20">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="font-black text-lg capitalize">{name} Queue</h3>
                                    <Badge variant={queue.failed > 0 ? "destructive" : "outline"} className="font-bold">
                                        {queue.failed} Failed
                                    </Badge>
                                </div>
                                <div className="grid grid-cols-3 gap-2 text-center">
                                    <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500">
                                        <div className="text-2xl font-black">{queue.active}</div>
                                        <div className="text-[10px] font-bold uppercase">Active</div>
                                    </div>
                                    <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500">
                                        <div className="text-2xl font-black">{queue.waiting}</div>
                                        <div className="text-[10px] font-bold uppercase">Waiting</div>
                                    </div>
                                    <div className="p-3 rounded-xl bg-red-500/10 text-red-500">
                                        <div className="text-2xl font-black">{queue.failed}</div>
                                        <div className="text-[10px] font-bold uppercase">Failed</div>
                                    </div>
                                </div>
                                {queue.failed > 0 && (
                                    <Button
                                        size="sm"
                                        variant="ghost"
                                        className="w-full mt-4 text-xs font-bold"
                                        onClick={() => onRetry(name)}
                                    >
                                        Retry {name} Jobs
                                    </Button>
                                )}
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
}
