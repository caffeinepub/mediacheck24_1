import {
  type SampleArticle,
  getCategoryClass,
  getCategoryLabel,
} from "../data/sampleArticles";

interface SidebarProps {
  articles: SampleArticle[];
  onArticleClick?: (id: number) => void;
}

function timeAgo(ts: number): string {
  const diff = Date.now() - ts;
  const hrs = Math.floor(diff / 3600000);
  if (hrs < 1) return "अभी";
  if (hrs < 24) return `${hrs}h पहले`;
  return `${Math.floor(hrs / 24)}d पहले`;
}

export default function Sidebar({ articles, onArticleClick }: SidebarProps) {
  const top5 = articles.slice(0, 5);
  const next5 = articles.slice(5, 10);

  const NumberedList = ({
    items,
    title,
  }: { items: SampleArticle[]; title: string }) => (
    <div className="bg-card rounded-sm shadow-card mb-4">
      <div className="bg-navy text-white px-4 py-2.5 flex items-center gap-2">
        <div className="w-1 h-4 bg-news-red rounded-full" />
        <h2 className="font-black text-sm tracking-wide">{title}</h2>
      </div>
      <div className="divide-y divide-border">
        {items.map((article, i) => (
          <button
            key={article.id}
            type="button"
            className="flex gap-3 p-3 cursor-pointer hover:bg-muted/40 transition-colors group w-full text-left"
            onClick={() => onArticleClick?.(article.id)}
          >
            <div
              className={`flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-sm text-white font-black text-sm ${
                i === 0
                  ? "bg-news-red"
                  : i === 1
                    ? "bg-navy"
                    : "bg-muted-foreground/60"
              }`}
            >
              {i + 1}
            </div>
            <div className="flex-1 min-w-0">
              <div className="mb-0.5">
                <span
                  className={`text-white text-[9px] font-bold px-1.5 py-0.5 rounded-sm ${getCategoryClass(article.category)}`}
                >
                  {getCategoryLabel(article.category)}
                </span>
              </div>
              <h3 className="text-xs font-bold leading-snug line-clamp-2 text-foreground group-hover:text-news-red transition-colors">
                {article.title}
              </h3>
              <p className="text-[10px] text-muted-foreground mt-0.5">
                {timeAgo(article.timestamp)}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <aside className="w-full">
      {top5.length > 0 && <NumberedList items={top5} title="टॉप समाचार" />}
      {next5.length > 0 && <NumberedList items={next5} title="और समाचार" />}
    </aside>
  );
}
