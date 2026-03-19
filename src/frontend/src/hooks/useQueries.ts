import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Article, ArticleInput, Category } from "../backend";
import { type SampleArticle, sampleArticles } from "../data/sampleArticles";
import { useActor } from "./useActor";

function toSample(a: Article): SampleArticle {
  return {
    id: Number(a.id),
    title: a.title,
    excerpt: a.excerpt,
    content: a.content,
    category: a.category,
    imageUrl: a.imageUrl,
    isBreaking: a.isBreaking,
    isPublished: a.isPublished,
    timestamp: Number(a.timestamp) / 1_000_000,
  };
}

export function usePublishedArticles() {
  const { actor, isFetching } = useActor();
  return useQuery<SampleArticle[]>({
    queryKey: ["published-articles"],
    queryFn: async () => {
      if (!actor) return sampleArticles;
      const res = await actor.getLatestArticles(BigInt(20));
      const mapped = res.map(toSample);
      return mapped.length > 0 ? mapped : sampleArticles;
    },
    enabled: !isFetching,
    initialData: sampleArticles,
  });
}

export function useArticlesByCategory(category: Category) {
  const { actor, isFetching } = useActor();
  return useQuery<SampleArticle[]>({
    queryKey: ["articles-category", category],
    queryFn: async () => {
      if (!actor) return sampleArticles.filter((a) => a.category === category);
      const res = await actor.getArticlesByCategory(category);
      const mapped = res.map(toSample);
      return mapped.length > 0
        ? mapped
        : sampleArticles.filter((a) => a.category === category);
    },
    enabled: !isFetching,
    initialData: sampleArticles.filter((a) => a.category === category),
  });
}

export function useBreakingNews() {
  const { actor, isFetching } = useActor();
  return useQuery<SampleArticle[]>({
    queryKey: ["breaking-news"],
    queryFn: async () => {
      if (!actor) return sampleArticles.filter((a) => a.isBreaking);
      const res = await actor.getBreakingNews();
      const mapped = res.map(toSample);
      return mapped.length > 0
        ? mapped
        : sampleArticles.filter((a) => a.isBreaking);
    },
    enabled: !isFetching,
    initialData: sampleArticles.filter((a) => a.isBreaking),
  });
}

export function useArticle(id: number) {
  const { actor, isFetching } = useActor();
  return useQuery<SampleArticle | null>({
    queryKey: ["article", id],
    queryFn: async () => {
      if (!actor) return sampleArticles.find((a) => a.id === id) ?? null;
      const res = await actor.getArticle(BigInt(id));
      if (!res) return sampleArticles.find((a) => a.id === id) ?? null;
      return toSample(res);
    },
    enabled: !isFetching && id > 0,
  });
}

export function useCreateArticle() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: ArticleInput) => {
      if (!actor) throw new Error("Not connected");
      return actor.createArticle(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["published-articles"] });
    },
  });
}

export function useUpdateArticle() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, input }: { id: bigint; input: ArticleInput }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateArticle(id, input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["published-articles"] });
    },
  });
}

export function useDeleteArticle() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteArticle(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["published-articles"] });
    },
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["is-admin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
    initialData: false,
  });
}
