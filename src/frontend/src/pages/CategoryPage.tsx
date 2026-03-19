import { motion } from "motion/react";
import type { Category } from "../backend";
import NewsCard from "../components/NewsCard";
import Sidebar from "../components/Sidebar";
import { getCategoryLabel } from "../data/sampleArticles";
import { useArticlesByCategory } from "../hooks/useQueries";

interface CategoryPageProps {
  category: string;
  onNavigate: (path: string) => void;
}

export default function CategoryPage({
  category,
  onNavigate,
}: CategoryPageProps) {
  const cat = category as Category;
  const { data: articles = [] } = useArticlesByCategory(cat);
  const handleArticle = (id: number) => onNavigate(`/article/${id}`);

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-6">
      <div className="flex items-center gap-2 mb-4 text-sm">
        <button
          type="button"
          data-ocid="nav.link"
          onClick={() => onNavigate("/")}
          className="text-muted-foreground hover:text-foreground transition-colors"
        >
          मुख्य पृष्ठ
        </button>
        <span className="text-muted-foreground">/</span>
        <span className="font-bold text-news-red">{getCategoryLabel(cat)}</span>
      </div>

      <div className="flex items-center gap-3 mb-6">
        <div className="w-1.5 h-7 bg-news-red rounded-full" />
        <h1 className="text-2xl font-black">{getCategoryLabel(cat)} समाचार</h1>
      </div>

      <div className="flex gap-6 flex-col lg:flex-row">
        <main className="flex-1 min-w-0">
          {articles.length === 0 ? (
            <div
              data-ocid="category.empty_state"
              className="text-center py-16 text-muted-foreground"
            >
              इस श्रेणी में कोई समाचार नहीं मिला।
            </div>
          ) : (
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.07 } },
              }}
            >
              {articles.map((article) => (
                <motion.div
                  key={article.id}
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    visible: { opacity: 1, y: 0 },
                  }}
                >
                  <NewsCard
                    article={article}
                    variant="grid"
                    onClick={handleArticle}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </main>
        <div className="w-full lg:w-[300px] flex-shrink-0">
          <Sidebar articles={articles} onArticleClick={handleArticle} />
        </div>
      </div>
    </div>
  );
}
