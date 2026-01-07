'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import ArticleForm from '../components/ArticleForm';
import { Button } from "@/components/ui/button";
import { Suspense } from 'react';

function EditArticleContent() {
    const router = useRouter();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Edit Article</h1>
                    <p className="text-muted-foreground mt-1">Refine and update article content</p>
                </div>
                <Button
                    variant="outline"
                    onClick={() => router.push('/admin/article')}
                    className="flex items-center gap-2"
                >
                    <ArrowLeft size={16} /> Back to Articles
                </Button>
            </div>

            <div className="bg-card text-card-foreground rounded-lg shadow border border-border p-6">
                <ArticleForm />
            </div>
        </div>
    );
}

export default function AdminArticleEditPage() {
    return (
        <Suspense fallback={<div>Loading editor...</div>}>
            <EditArticleContent />
        </Suspense>
    );
}
