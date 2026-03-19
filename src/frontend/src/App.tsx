import { Toaster } from "@/components/ui/sonner";
import { useEffect, useState } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import AdminPage from "./pages/AdminPage";
import ArticlePage from "./pages/ArticlePage";
import CategoryPage from "./pages/CategoryPage";
import HomePage from "./pages/HomePage";

type Route =
  | { type: "home" }
  | { type: "category"; category: string }
  | { type: "article"; id: number }
  | { type: "admin" };

function parsePath(path: string): Route {
  if (path === "/" || path === "") return { type: "home" };
  if (path === "/admin") return { type: "admin" };
  const catMatch = path.match(/^\/category\/(.+)$/);
  if (catMatch) return { type: "category", category: catMatch[1] };
  const articleMatch = path.match(/^\/article\/(\d+)$/);
  if (articleMatch)
    return { type: "article", id: Number.parseInt(articleMatch[1], 10) };
  return { type: "home" };
}

export default function App() {
  const [path, setPath] = useState(() => {
    const hash = window.location.hash.replace("#", "") || "/";
    return hash;
  });

  useEffect(() => {
    const handler = () => {
      const hash = window.location.hash.replace("#", "") || "/";
      setPath(hash);
    };
    window.addEventListener("hashchange", handler);
    return () => window.removeEventListener("hashchange", handler);
  }, []);

  const navigate = (newPath: string) => {
    window.location.hash = newPath;
    setPath(newPath);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const route = parsePath(path);

  return (
    <div className="min-h-screen flex flex-col bg-background font-devanagari">
      <Header onNavigate={navigate} />

      <div className="flex-1">
        {route.type === "home" && <HomePage onNavigate={navigate} />}
        {route.type === "category" && (
          <CategoryPage category={route.category} onNavigate={navigate} />
        )}
        {route.type === "article" && (
          <ArticlePage id={route.id} onNavigate={navigate} />
        )}
        {route.type === "admin" && <AdminPage onNavigate={navigate} />}
      </div>

      <Footer onNavigate={navigate} />
      <Toaster />
    </div>
  );
}
