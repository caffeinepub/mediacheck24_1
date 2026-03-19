import type { SampleArticle } from "../data/sampleArticles";

interface BreakingTickerProps {
  articles: SampleArticle[];
  onArticleClick?: (id: number) => void;
}

export default function BreakingTicker({
  articles,
  onArticleClick,
}: BreakingTickerProps) {
  if (articles.length === 0) return null;

  const text = articles.map((a) => `● ${a.title}`).join("  \u2003  ");
  const firstId = articles[0]?.id;

  return (
    <div className="bg-maroon text-white flex items-center overflow-hidden">
      <div
        className="flex-shrink-0 bg-news-red px-3 py-2 text-xs font-black tracking-wider uppercase z-10"
        style={{ minWidth: "120px" }}
      >
        🔴 ब्रेकिंग न्यूज़
      </div>
      <div className="flex-1 overflow-hidden py-2 px-2">
        <button
          type="button"
          className="ticker-track text-sm font-medium cursor-pointer bg-transparent border-0 text-white p-0"
          onClick={() => firstId !== undefined && onArticleClick?.(firstId)}
        >
          {text}
        </button>
      </div>
    </div>
  );
}
