import type { Metadata } from "next";

import { KnowledgeGraph } from "@/components/knowledge-graph";
import { PageHero } from "@/components/page-hero";
import { images } from "@/data/images";
import { overviewGraph } from "@/lib/graph";

export const metadata: Metadata = {
  title: "Knowledge graph",
  description: "A floating map of how Indian writings and journeys connect.",
};

export default function MapPage() {
  return (
    <main>
      <PageHero
        image={images.himalayas}
        kicker="Connections"
        title="Knowledge graph"
        body="This map is meant to be handled. Nodes float, lines show where a question travels, and a tap lets you inspect one point or look at the whole field from that perspective."
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <KnowledgeGraph
          data={overviewGraph()}
          title="Writings and journeys"
          caption="Switch perspectives, tap a node, then open the page if you want to stay longer."
          showPerspectives
        />
      </div>
    </main>
  );
}
