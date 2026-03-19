import { ArrowLeft, Clock } from "lucide-react";
import { motion } from "motion/react";
import NewsCard from "../components/NewsCard";
import { getCategoryClass, getCategoryLabel } from "../data/sampleArticles";
import { useArticle, usePublishedArticles } from "../hooks/useQueries";

interface ArticlePageProps {
  id: number;
  onNavigate: (path: string) => void;
}

export default function ArticlePage({ id, onNavigate }: ArticlePageProps) {
  const { data: article, isLoading } = useArticle(id);
  const { data: allArticles = [] } = usePublishedArticles();
  const related = allArticles
    .filter((a) => a.id !== id && a.category === article?.category)
    .slice(0, 4);

  if (isLoading) {
    return (
      <div
        data-ocid="article.loading_state"
        className="max-w-[1200px] mx-auto px-4 py-12 text-center"
      >
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-3/4 mx-auto" />
          <div className="h-64 bg-muted rounded" />
          <div className="h-4 bg-muted rounded" />
          <div className="h-4 bg-muted rounded w-5/6" />
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div
        data-ocid="article.error_state"
        className="max-w-[1200px] mx-auto px-4 py-12 text-center"
      >
        <p className="text-muted-foreground text-lg">समाचार नहीं मिला।</p>
        <button
          type="button"
          data-ocid="nav.link"
          onClick={() => onNavigate("/")}
          className="mt-4 text-navy underline"
        >
          मुख्य पृष्ठ पर जाएं
        </button>
      </div>
    );
  }

  const dateStr = new Date(article.timestamp).toLocaleDateString("hi-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const paragraphs = article.content.split("\n");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-[1200px] mx-auto px-4 py-6"
    >
      <button
        type="button"
        data-ocid="nav.link"
        onClick={() => onNavigate("/")}
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4 text-sm"
      >
        <ArrowLeft className="w-4 h-4" />
        वापस जाएं
      </button>

      <div className="flex gap-8 flex-col lg:flex-row">
        <article className="flex-1 min-w-0 bg-card rounded-sm shadow-card overflow-hidden">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full object-cover"
            style={{ maxHeight: "420px" }}
          />
          <div className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <span
                className={`text-white text-xs font-bold px-3 py-1 rounded-sm ${getCategoryClass(article.category)}`}
              >
                {getCategoryLabel(article.category)}
              </span>
              <span className="flex items-center gap-1 text-muted-foreground text-xs">
                <Clock className="w-3 h-3" />
                {dateStr}
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black leading-tight text-foreground mb-4">
              {article.title}
            </h1>
            <p className="text-muted-foreground text-base leading-relaxed mb-6 border-l-4 border-news-red pl-4 italic">
              {article.excerpt}
            </p>
            <div className="prose prose-sm max-w-none text-foreground leading-relaxed">
              {paragraphs.map((para, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: static content paragraphs
                <p key={i} className="mb-4">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </article>

        <div className="w-full lg:w-[300px] flex-shrink-0">
          {related.length > 0 && (
            <div className="bg-card rounded-sm shadow-card">
              <div className="bg-navy text-white px-4 py-2.5 flex items-center gap-2">
                <div className="w-1 h-4 bg-news-red rounded-full" />
                <h2 className="font-black text-sm">संबंधित समाचार</h2>
              </div>
              <div className="p-3">
                {related.map((a) => (
                  <NewsCard
                    key={a.id}
                    article={a}
                    variant="list"
                    onClick={(rid) => onNavigate(`/article/${rid}`)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
