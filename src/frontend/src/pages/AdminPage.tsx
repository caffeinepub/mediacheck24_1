import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, LogOut, Pencil, Plus, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { type ArticleInput, Category } from "../backend";
import { type SampleArticle, getCategoryLabel } from "../data/sampleArticles";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useCreateArticle,
  useDeleteArticle,
  useIsAdmin,
  usePublishedArticles,
  useUpdateArticle,
} from "../hooks/useQueries";

const EMPTY_FORM: ArticleInput = {
  title: "",
  excerpt: "",
  content: "",
  imageUrl: "",
  category: Category.desh,
  isBreaking: false,
  isPublished: true,
};

export default function AdminPage({
  onNavigate,
}: { onNavigate: (p: string) => void }) {
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const { data: isAdmin } = useIsAdmin();
  const { data: articles = [] } = usePublishedArticles();
  const createArticle = useCreateArticle();
  const updateArticle = useUpdateArticle();
  const deleteArticle = useDeleteArticle();

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<ArticleInput>(EMPTY_FORM);

  const isLoggingIn = loginStatus === "logging-in";
  const isLoggedIn = !!identity;

  const handleField = (
    field: keyof ArticleInput,
    value: string | boolean | Category,
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const openCreate = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setShowForm(true);
  };

  const openEdit = (article: SampleArticle) => {
    setForm({
      title: article.title,
      excerpt: article.excerpt,
      content: article.content,
      imageUrl: article.imageUrl,
      category: article.category,
      isBreaking: article.isBreaking,
      isPublished: article.isPublished,
    });
    setEditingId(article.id);
    setShowForm(true);
  };

  const handleSubmit = async () => {
    if (!form.title.trim()) {
      toast.error("शीर्षक आवश्यक है");
      return;
    }
    try {
      if (editingId !== null) {
        await updateArticle.mutateAsync({ id: BigInt(editingId), input: form });
        toast.success("समाचार अपडेट किया गया");
      } else {
        await createArticle.mutateAsync(form);
        toast.success("समाचार प्रकाशित किया गया");
      }
      setShowForm(false);
    } catch {
      toast.error("कुछ गलत हुआ। कृपया पुनः प्रयास करें।");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("क्या आप सच में इस समाचार को हटाना चाहते हैं?")) return;
    try {
      await deleteArticle.mutateAsync(BigInt(id));
      toast.success("समाचार हटा दिया गया");
    } catch {
      toast.error("हटाने में त्रुटि हुई");
    }
  };

  if (!isLoggedIn) {
    return (
      <div
        data-ocid="admin.panel"
        className="min-h-[70vh] flex items-center justify-center px-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-card rounded-sm shadow-card p-8 max-w-md w-full text-center"
        >
          <img
            src="/assets/uploads/20260208_103254-1.png"
            alt="Logo"
            className="h-16 w-16 mx-auto mb-4 object-contain rounded-full"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
          <h1 className="text-2xl font-black mb-2">एडमिन पैनल</h1>
          <p className="text-muted-foreground text-sm mb-6">
            मीडियाचेक24 के एडमिन पैनल में लॉगिन करें
          </p>
          <Button
            data-ocid="admin.primary_button"
            onClick={login}
            disabled={isLoggingIn}
            className="w-full bg-navy hover:bg-navy/90 text-white font-bold"
          >
            {isLoggingIn ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : null}
            {isLoggingIn ? "लॉगिन हो रहा है..." : "Internet Identity से लॉगिन करें"}
          </Button>
          <button
            type="button"
            data-ocid="nav.link"
            onClick={() => onNavigate("/")}
            className="mt-4 text-sm text-muted-foreground hover:text-foreground transition-colors block mx-auto"
          >
            ← मुख्य पृष्ठ पर वापस जाएं
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div data-ocid="admin.panel" className="max-w-[1200px] mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black">एडमिन पैनल</h1>
          <p className="text-muted-foreground text-sm">
            {identity?.getPrincipal().toString().slice(0, 20)}...
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            data-ocid="admin.primary_button"
            onClick={openCreate}
            className="bg-news-red hover:bg-news-red/90 text-white font-bold"
          >
            <Plus className="w-4 h-4 mr-2" />
            नया समाचार
          </Button>
          <Button
            data-ocid="admin.secondary_button"
            variant="outline"
            onClick={clear}
          >
            <LogOut className="w-4 h-4 mr-2" />
            लॉगआउट
          </Button>
        </div>
      </div>

      {!isAdmin && (
        <div
          data-ocid="admin.error_state"
          className="bg-yellow-50 border border-yellow-200 rounded-sm px-4 py-3 text-sm text-yellow-800 mb-4"
        >
          ⚠️ आपके पास एडमिन अधिकार नहीं हैं। संपादन कार्य सीमित हो सकते हैं।
        </div>
      )}

      <div className="bg-card rounded-sm shadow-card overflow-hidden">
        <div className="bg-navy text-white px-5 py-3 flex items-center gap-2">
          <div className="w-1 h-4 bg-news-red rounded-full" />
          <h2 className="font-black">समाचार सूची ({articles.length})</h2>
        </div>
        <div className="overflow-x-auto">
          <table data-ocid="admin.table" className="w-full text-sm">
            <thead className="bg-muted">
              <tr>
                <th className="text-left px-4 py-3 font-bold">शीर्षक</th>
                <th className="text-left px-4 py-3 font-bold hidden md:table-cell">
                  श्रेणी
                </th>
                <th className="text-left px-4 py-3 font-bold hidden sm:table-cell">
                  स्थिति
                </th>
                <th className="text-right px-4 py-3 font-bold">क्रियाएं</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {articles.map((article, idx) => (
                <tr
                  key={article.id}
                  data-ocid={`admin.row.item.${idx + 1}`}
                  className="hover:bg-muted/30 transition-colors"
                >
                  <td className="px-4 py-3">
                    <div className="font-medium line-clamp-1 max-w-xs">
                      {article.title}
                    </div>
                    {article.isBreaking && (
                      <span className="text-xs bg-news-red text-white px-1.5 py-0.5 rounded-sm">
                        ब्रेकिंग
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className="text-muted-foreground">
                      {getCategoryLabel(article.category)}
                    </span>
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell">
                    <span
                      className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                        article.isPublished
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {article.isPublished ? "प्रकाशित" : "अप्रकाशित"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        data-ocid={`admin.edit_button.${idx + 1}`}
                        size="sm"
                        variant="outline"
                        onClick={() => openEdit(article)}
                      >
                        <Pencil className="w-3 h-3" />
                      </Button>
                      <Button
                        data-ocid={`admin.delete_button.${idx + 1}`}
                        size="sm"
                        variant="outline"
                        className="text-destructive hover:bg-destructive hover:text-white border-destructive/30"
                        onClick={() => handleDelete(article.id)}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
              {articles.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="px-4 py-8 text-center text-muted-foreground"
                  >
                    कोई समाचार नहीं है।
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent
          data-ocid="admin.dialog"
          className="max-w-2xl max-h-[90vh] overflow-y-auto"
        >
          <DialogHeader>
            <DialogTitle className="font-black text-lg">
              {editingId !== null ? "समाचार संपादित करें" : "नया समाचार जोड़ें"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div>
              <Label htmlFor="title" className="font-bold">
                शीर्षक *
              </Label>
              <Input
                data-ocid="admin.input"
                id="title"
                value={form.title}
                onChange={(e) => handleField("title", e.target.value)}
                placeholder="समाचार का शीर्षक"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="excerpt" className="font-bold">
                सारांश
              </Label>
              <Textarea
                data-ocid="admin.textarea"
                id="excerpt"
                value={form.excerpt}
                onChange={(e) => handleField("excerpt", e.target.value)}
                placeholder="संक्षिप्त विवरण"
                rows={2}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="content" className="font-bold">
                सामग्री
              </Label>
              <Textarea
                data-ocid="admin.editor"
                id="content"
                value={form.content}
                onChange={(e) => handleField("content", e.target.value)}
                placeholder="पूरी खबर लिखें"
                rows={6}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="imageUrl" className="font-bold">
                छवि URL
              </Label>
              <Input
                data-ocid="admin.input"
                id="imageUrl"
                value={form.imageUrl}
                onChange={(e) => handleField("imageUrl", e.target.value)}
                placeholder="https://example.com/image.jpg"
                className="mt-1"
              />
            </div>
            <div>
              <Label className="font-bold">श्रेणी</Label>
              <Select
                value={form.category}
                onValueChange={(v) => handleField("category", v as Category)}
              >
                <SelectTrigger data-ocid="admin.select" className="mt-1">
                  <SelectValue placeholder="श्रेणी चुनें" />
                </SelectTrigger>
                <SelectContent>
                  {Object.values(Category).map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {getCategoryLabel(cat)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Checkbox
                  data-ocid="admin.checkbox"
                  id="isBreaking"
                  checked={form.isBreaking}
                  onCheckedChange={(v) => handleField("isBreaking", !!v)}
                />
                <Label htmlFor="isBreaking" className="cursor-pointer">
                  ब्रेकिंग न्यूज़
                </Label>
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  data-ocid="admin.switch"
                  checked={form.isPublished}
                  onCheckedChange={(v) => handleField("isPublished", v)}
                  id="isPublished"
                />
                <Label htmlFor="isPublished" className="cursor-pointer">
                  प्रकाशित करें
                </Label>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <Button
                data-ocid="admin.submit_button"
                onClick={handleSubmit}
                disabled={createArticle.isPending || updateArticle.isPending}
                className="flex-1 bg-news-red hover:bg-news-red/90 text-white font-bold"
              >
                {createArticle.isPending || updateArticle.isPending ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : null}
                {editingId !== null ? "अपडेट करें" : "प्रकाशित करें"}
              </Button>
              <Button
                data-ocid="admin.cancel_button"
                variant="outline"
                onClick={() => setShowForm(false)}
                className="flex-1"
              >
                रद्द करें
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
