"use client";

import { HomeHero } from "@/components/home/HomeHero";
import { HomeStory } from "@/components/home/HomeStory";

export default function HomeClient() {
  return (
    <main id="top" className="flex-1 overflow-x-clip">
      <HomeHero />
      <HomeStory />
    </main>
  );
}
