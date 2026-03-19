import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Search, X } from "lucide-react";
import { useState } from "react";

const CATEGORIES = [
  { label: "मुख्य पृष्ठ", path: "/" },
  { label: "राजनीति", path: "/category/राजनीति" },
  { label: "देश", path: "/category/देश" },
  { label: "विदेश", path: "/category/विदेश" },
  { label: "खेल", path: "/category/खेल" },
  { label: "मनोरंजन", path: "/category/मनोरंजन" },
  { label: "व्यापार", path: "/category/व्यापार" },
  { label: "वीडियो", path: "/category/वीडियो" },
];

interface HeaderProps {
  onSearch?: (q: string) => void;
  onNavigate?: (path: string) => void;
}

export default function Header({ onNavigate }: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNav = (path: string) => {
    setDrawerOpen(false);
    onNavigate?.(path);
  };

  return (
    <header
      style={{ backgroundColor: "oklch(0.22 0.065 243)" }}
      className="shadow-md"
    >
      <div className="max-w-[1200px] mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Hamburger + Logo + Name */}
        <div className="flex items-center gap-3">
          {/* Side Drawer */}
          <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                data-ocid="header.button"
                aria-label="Open menu"
                className="p-2 rounded hover:bg-white/10 transition-colors"
              >
                <Menu className="w-6 h-6 text-white" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="left"
              style={{
                backgroundColor: "oklch(0.22 0.065 243)",
                borderRight: "1px solid rgba(255,255,255,0.1)",
              }}
              className="w-64 p-0"
            >
              <div className="flex items-center gap-3 px-5 py-5 border-b border-white/10">
                <img
                  src="/assets/uploads/20260208_103254-1.png"
                  alt="MediaCheck24 Logo"
                  className="h-10 w-10 object-contain rounded-full"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
                <span className="text-white font-bold text-lg">
                  Mediacheck24
                </span>
              </div>
              <nav className="flex flex-col py-3">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.path}
                    type="button"
                    data-ocid="nav.link"
                    onClick={() => handleNav(cat.path)}
                    className="text-left px-5 py-3 text-white text-base font-medium hover:bg-white/10 transition-colors border-b border-white/5 last:border-0"
                  >
                    {cat.label}
                  </button>
                ))}
              </nav>
            </SheetContent>
          </Sheet>

          {/* Logo + Brand name */}
          <button
            type="button"
            data-ocid="header.link"
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => onNavigate?.("/")}
          >
            <img
              src="/assets/uploads/20260208_103254-1.png"
              alt="MediaCheck24 Logo"
              className="h-11 w-11 object-contain rounded-full"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
            <span className="text-white text-2xl font-bold tracking-wide">
              Mediacheck24
            </span>
          </button>
        </div>

        {/* Search + Admin */}
        <div className="flex items-center gap-2">
          {searchOpen ? (
            <div className="flex items-center gap-2">
              <input
                data-ocid="header.search_input"
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="खोजें..."
                className="border border-white/30 bg-white/10 text-white placeholder:text-white/60 rounded px-3 py-1.5 text-sm w-48 focus:outline-none focus:ring-1 focus:ring-white/50"
              />
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setSearchValue("");
                }}
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              data-ocid="header.search_input"
              onClick={() => setSearchOpen(true)}
              className="p-2 rounded-full hover:bg-white/10 transition-colors"
            >
              <Search className="w-5 h-5 text-white" />
            </button>
          )}

          <button
            type="button"
            data-ocid="admin.link"
            onClick={() => onNavigate?.("/admin")}
            className="hidden sm:block text-xs px-3 py-1.5 rounded border border-white/40 text-white hover:bg-white/10 transition-colors font-medium"
          >
            एडमिन
          </button>
        </div>
      </div>
    </header>
  );
}
