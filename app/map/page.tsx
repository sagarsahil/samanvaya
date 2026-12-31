import type { Metadata } from "next";
import Link from "next/link";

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
        <p className="mb-6 max-w-2xl text-ink-soft">
          The map is most useful once a few of the names are familiar. If they aren’t yet,{" "}
          <Link href="/start/" className="text-teal underline underline-offset-4">
            begin with the short guide
          </Link>
          .
        </p>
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
