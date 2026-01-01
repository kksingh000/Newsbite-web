import { Footer } from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { BookmarkProvider } from '@/context/BookmarkContext';
import { categoriesService } from '@/services/categories.service';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'NewsBite',
  description: 'News that matters. Insights that drive action.',
};

async function getCategories() {
  try {
    const categories = await categoriesService.getAllCategories();
    // Return all categories for navbar to handle
    return categories || [];
  } catch (error) {
    console.error("Failed to fetch categories for layout:", error);
    return [];
  }
}

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const categories = await getCategories();

  return (
    <div className="min-h-screen bg-background">
      <BookmarkProvider>
        <main className="pt-16">
          <Navbar categories={categories} />
          {children}
          <Footer />
        </main>
      </BookmarkProvider>
    </div>
  );
}