"use client";

import { defineConfig } from "sanity";
import { presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";

import { dataset, projectId } from "./sanity/env";
import { game } from "./sanity/schemas/game";
import { graveyard } from "./sanity/schemas/graveyard";

export default defineConfig({
  title: "Abandoned by Mithila",
  basePath: "/studio",
  projectId,
  dataset,
  plugins: [
    structureTool(),
    presentationTool({
      previewUrl: { initial: "/", previewMode: { enable: "/api/draft-mode/enable" } },
    }),
  ],
  schema: { types: [graveyard, game] },
  document: { singletons: ["graveyard"] },
});
