import type { MetadataRoute } from "next";
import { href, pageKeys, versions } from "@/data/firestar/content";
import { projects } from "@/data/projects";
import { regiusStories } from "@/data/codexRegius";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://davidw0311.github.io";
  return [
    { url: baseUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${baseUrl}/projects/cocktail-cards/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/nightfall/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/nightfall/one-night/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/werewolf/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/projects/codex-regius/`, changeFrequency: "monthly", priority: 0.8 },
    ...regiusStories.map(story => ({ url: `${baseUrl}/projects/codex-regius/${story.slug}/`, changeFrequency: "yearly" as const, priority: 0.6 })),
    ...regiusStories.map(story => ({ url: `${baseUrl}/projects/codex-regius/${story.slug}/original/`, changeFrequency: "yearly" as const, priority: 0.5 })),
    { url: `${baseUrl}/my-carnivorous-garden/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/projects/chess-practice/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/projects/chess-practice/puzzles/`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/projects/chess-practice/openings/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/projects/chess-practice/rooms/`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/projects/blackjack-trainer/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/projects/language-lab/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/projects/piano-party/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/projects/piano-party/practice/`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/projects/piano-party/lessons/`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/projects/piano-party/lessons/1/`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/projects/piano-party/lessons/2/`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/projects/piano-party/lessons/3/`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/projects/infinite-granite/flyover/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/projects/infinite-granite/showcase/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/projects/infinite-granite/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/projects/trips/`, changeFrequency: "monthly", priority: 0.7 },
    {
      url: `${baseUrl}/projects/trips/new-zealand-2026-11-06-11-15/`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    { url: `${baseUrl}/publications/accelerator-tuning-poster/`, changeFrequency: "yearly", priority: 0.6 },
    ...versions.flatMap(version => pageKeys(version).map(key => ({ url: `${baseUrl}${href(version, key)}`, changeFrequency: "monthly" as const, priority: key === "home" ? 0.8 : 0.5 }))),
    ...projects.map((project) => ({
      url: `${baseUrl}/projects/${project.slug}/`,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
