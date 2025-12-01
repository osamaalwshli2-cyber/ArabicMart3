import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/storefront/Header";
import { Footer } from "@/components/storefront/Footer";
import { CategoryCard } from "@/components/storefront/CategoryCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import type { Category } from "@shared/schema";

function CategorySkeleton() {
  return <Skeleton className="h-40 rounded-md" />;
}

export default function AllCategories() {
  const { data: categories, isLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2" data-testid="text-categories-page-title">جميع الفئات</h1>
          <p className="text-muted-foreground">
            {categories?.length || 0} فئة
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {isLoading
            ? Array.from({ length: 8 }).map((_, i) => <CategorySkeleton key={i} />)
            : categories?.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
        </div>

        {!isLoading && (!categories || categories.length === 0) && (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg mb-4" data-testid="text-no-categories">
              لم يتم العثور على فئات
            </p>
            <Link href="/">
              <Button variant="outline">العودة للرئيسية</Button>
            </Link>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
