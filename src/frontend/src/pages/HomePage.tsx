import { motion } from "motion/react";
import BreakingTicker from "../components/BreakingTicker";
import NewsCard from "../components/NewsCard";
import Sidebar from "../components/Sidebar";
import { useBreakingNews, usePublishedArticles } from "../hooks/useQueries";

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const { data: articles = [] } = usePublishedArticles();
  const { data: breaking = [] } = useBreakingNews();

  const handleArticle = (id: number) => onNavigate(`/article/${id}`);

  const hero = articles[0];
  const gridArticles = articles.slice(1, 7);

  return (
    <div>
      <BreakingTicker articles={breaking} onArticleClick={handleArticle} />

      <div className="max-w-[1200px] mx-auto px-4 py-6">
        <div className="flex gap-6 flex-col lg:flex-row">
          {/* Left main column */}
          <main className="flex-1 min-w-0">
            {/* Hero */}
            {hero && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-6"
              >
                <NewsCard
                  article={hero}
                  variant="hero"
                  onClick={handleArticle}
                />
              </motion.div>
            )}

            {/* Section header */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-5 bg-news-red rounded-full" />
              <h2 className="font-black text-base text-foreground">
                ताज़ा समाचार
              </h2>
            </div>

            {/* 2-col grid */}
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.08 } },
              }}
            >
              {gridArticles.map((article) => (
                <motion.div
                  key={article.id}
                  variants={{
                    hidden: { opacity: 0, y: 16 },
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
          </main>

          {/* Sidebar */}
          <div className="w-full lg:w-[320px] flex-shrink-0">
            <Sidebar articles={articles} onArticleClick={handleArticle} />
          </div>
        </div>
      </div>
    </div>
  );
}
