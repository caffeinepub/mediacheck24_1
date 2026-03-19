import {
  type SampleArticle,
  getCategoryClass,
  getCategoryLabel,
} from "../data/sampleArticles";

interface NewsCardProps {
  article: SampleArticle;
  onClick?: (id: number) => void;
  variant?: "hero" | "grid" | "list";
}

function timeAgo(ts: number): string {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins} मिनट पहले`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} घंटे पहले`;
  return `${Math.floor(hrs / 24)} दिन पहले`;
}

export default function NewsCard({
  article,
  onClick,
  variant = "grid",
}: NewsCardProps) {
  if (variant === "hero") {
    return (
      <button
        type="button"
        data-ocid="hero.card"
        className="relative w-full rounded-sm overflow-hidden cursor-pointer group text-left"
        style={{ aspectRatio: "16/9" }}
        onClick={() => onClick?.(article.id)}
      >
        <img
          src={article.imageUrl}
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
        <div className="absolute top-4 left-4">
          <span
            className={`text-white text-xs font-bold px-3 py-1 rounded-sm ${getCategoryClass(article.category)}`}
          >
            {getCategoryLabel(article.category)}
          </span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h1 className="text-white font-black text-2xl md:text-3xl leading-tight mb-2">
            {article.title}
          </h1>
          <p className="text-white/80 text-sm line-clamp-2">
            {article.excerpt}
          </p>
          <p className="text-white/50 text-xs mt-2">
            {timeAgo(article.timestamp)}
          </p>
        </div>
      </button>
    );
  }

  if (variant === "list") {
    return (
      <button
        type="button"
        data-ocid="news.card"
        className="flex gap-3 cursor-pointer group py-3 border-b border-border last:border-0 w-full text-left"
        onClick={() => onClick?.(article.id)}
      >
        <img
          src={article.imageUrl}
          alt={article.title}
          className="w-20 h-16 object-cover rounded-sm flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <span
            className={`text-white text-[10px] font-bold px-2 py-0.5 rounded-sm ${getCategoryClass(article.category)}`}
          >
            {getCategoryLabel(article.category)}
          </span>
          <h3 className="text-sm font-bold text-foreground mt-1 leading-snug line-clamp-2 group-hover:text-news-red transition-colors">
            {article.title}
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            {timeAgo(article.timestamp)}
          </p>
        </div>
      </button>
    );
  }

  return (
    <button
      type="button"
      data-ocid="news.card"
      className="bg-card rounded-sm overflow-hidden shadow-card cursor-pointer group hover:shadow-md transition-shadow w-full text-left"
      onClick={() => onClick?.(article.id)}
    >
      <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
        <img
          src={article.imageUrl}
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-2 left-2">
          <span
            className={`text-white text-[10px] font-bold px-2 py-0.5 rounded-sm ${getCategoryClass(article.category)}`}
          >
            {getCategoryLabel(article.category)}
          </span>
        </div>
      </div>
      <div className="p-3">
        <h3 className="font-bold text-base leading-snug text-foreground line-clamp-2 group-hover:text-news-red transition-colors">
          {article.title}
        </h3>
        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
          {article.excerpt}
        </p>
        <p className="text-xs text-muted-foreground/70 mt-2">
          {timeAgo(article.timestamp)}
        </p>
      </div>
    </button>
  );
}
