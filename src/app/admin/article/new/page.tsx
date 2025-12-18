'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import ArticleForm from '../components/ArticleForm';
import { Button } from "@/components/ui/button";

export default function AdminArticlesNewPage() {
  const router = useRouter();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Create New Article</h1>
          <p className="text-muted-foreground mt-1">Add a new article to the platform</p>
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