
"use client";

import { useEffect, useState } from "react";
import { reportsService } from "@/services/reports.service";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Flag, AlertTriangle, ExternalLink, Calendar, User } from "lucide-react";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";

export default function ReportsPage() {
    const [reports, setReports] = useState<any[]>([]);
    const [stats, setStats] = useState<any>({ total: 0, recent: 0, topReasons: [] });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        setLoading(true);
        try {
            const [reportsData, statsData] = await Promise.all([
                reportsService.getAll(),
                reportsService.getStats()
            ]);
            setReports(reportsData);
            setStats(statsData);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="p-8">Loading reports...</div>;
    }

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-black tracking-tight">Reports Dashboard</h2>
                    <p className="text-muted-foreground">Monitor and manage reported content.</p>
                </div>
                <Button onClick={loadData} variant="outline" size="sm">
                    Refresh Data
                </Button>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Reports</CardTitle>
                        <Flag className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.total}</div>
                        <p className="text-xs text-muted-foreground">All time reports</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Recent Activity</CardTitle>
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.recent}</div>
                        <p className="text-xs text-muted-foreground">Reports in last 7 days</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Top Reason</CardTitle>
                        <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.topReasons[0]?.name || "N/A"}</div>
                        <p className="text-xs text-muted-foreground">
                            {stats.topReasons[0]?.value || 0} occurrences
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Reports List */}
            <Card className="col-span-4">
                <CardHeader>
                    <CardTitle>Recent Reports</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-8">
                        {reports.map((report) => (
                            <div key={report.id} className="flex items-start justify-between border-b pb-6 last:border-0 last:pb-0">
                                <div className="flex gap-4">
                                    <Avatar className="h-10 w-10">
                                        <AvatarImage src={report.user?.avatar_url || ""} />
                                        <AvatarFallback>{report.user?.display_name?.charAt(0) || "U"}</AvatarFallback>
                                    </Avatar>
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2">
                                            <p className="text-sm font-medium leading-none">
                                                {report.user?.display_name || report.user?.email || "Anonymous User"}
                                            </p>
                                            <Badge variant="outline" className="text-xs">
                                                {report.reason || "No Reason"}
                                            </Badge>
                                        </div>
                                        <div className="flex flex-col gap-1 text-sm text-muted-foreground">
                                            <p>
                                                Reported <span className="font-semibold text-foreground">
                                                    {report.article ? "Article: " + report.article.title :
                                                        report.news ? "News: " + report.news.title :
                                                            report.title || "Content"}
                                                </span>
                                            </p>
                                            <p className="text-xs">
                                                {formatDistanceToNow(new Date(report.created_at), { addSuffix: true })}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                {(report.news_id || report.article_id) && (
                                    <Button variant="ghost" size="icon" asChild>
                                        <Link href={report.news_id ? `/news/${report.news_id}` : `/article/${report.article_id}`} target="_blank">
                                            <ExternalLink className="h-4 w-4" />
                                        </Link>
                                    </Button>
                                )}
                            </div>
                        ))}
                        {reports.length === 0 && (
                            <div className="text-center text-muted-foreground py-8">
                                No reports found. Excellent!
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
