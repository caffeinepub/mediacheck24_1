import { Category } from "../backend";
import { getCategoryLabel } from "../data/sampleArticles";

const NAV_ITEMS = [
  { label: "मुख्य पृष्ठ", path: "/" },
  { label: getCategoryLabel(Category.rajniti), path: "/category/rajniti" },
  { label: getCategoryLabel(Category.desh), path: "/category/desh" },
  { label: getCategoryLabel(Category.videsh), path: "/category/videsh" },
  { label: getCategoryLabel(Category.khel), path: "/category/khel" },
  {
    label: getCategoryLabel(Category.manoranjan),
    path: "/category/manoranjan",
  },
  { label: getCategoryLabel(Category.vyapar), path: "/category/vyapar" },
  { label: getCategoryLabel(Category.video), path: "/category/video" },
];

interface NavigationProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export default function Navigation({
  currentPath,
  onNavigate,
}: NavigationProps) {
  return (
    <nav className="bg-navy text-white w-full">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="flex items-center overflow-x-auto">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <button
                key={item.path}
                type="button"
                data-ocid="nav.tab"
                onClick={() => onNavigate(item.path)}
                className={`whitespace-nowrap px-4 py-3 text-sm font-bold transition-colors flex-shrink-0 ${
                  isActive
                    ? "bg-news-red text-white"
                    : "text-white/90 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
