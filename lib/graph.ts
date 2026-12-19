import { ideas } from "@/data/ideas";
import { texts } from "@/data/texts";
import { journeyHref, textHref } from "@/lib/routes";

export type GraphGroup = "family" | "text" | "journey";

export type GraphNode = {
  id: string;
  label: string;
  href: string;
  group: GraphGroup;
  summary: string;
  era?: string;
};

export type GraphEdge = {
  from: string;
  to: string;
};

export type GraphData = {
  nodes: GraphNode[];
  edges: GraphEdge[];
};

export type GraphPerspective = "whole" | "writings" | "journeys";

const overviewTextSlugs = [
  "four-vedas",
  "upanishads",
  "itihasa",
  "bhagavad-gita",
  "mahapuranas",
  "six-darshanas",
  "buddhism",
  "jainism",
];

function uniqueEdges(edges: GraphEdge[]) {
  const seen = new Set<string>();
  return edges.filter((edge) => {
    const key = [edge.from, edge.to].sort().join("::");
    if (seen.has(key) || edge.from === edge.to) return false;
    seen.add(key);
    return true;
  });
}

function textNode(slug: string): GraphNode | null {
  const text = texts.find((item) => item.slug === slug);
  if (!text) return null;
  return {
    id: `text:${text.slug}`,
    label: text.title,
    href: textHref(text.slug),
    group: text.kind === "family" ? "family" : "text",
    summary: text.summary,
    era: text.era,
  };
}

function journeyNode(slug: string): GraphNode | null {
  const idea = ideas.find((item) => item.slug === slug);
  if (!idea) return null;
  return {
    id: `journey:${idea.slug}`,
    label: idea.title,
    href: journeyHref(idea.slug),
    group: "journey",
    summary: idea.summary,
  };
}

function journeyTextSlugs() {
  const slugs = new Set<string>();
  for (const idea of ideas) {
    for (const slug of idea.relatedTexts) slugs.add(slug);
    for (const step of idea.acrossTime) slugs.add(step.textSlug);
  }
  return [...slugs];
}

function filterGraph(nodes: GraphNode[], edges: GraphEdge[]): GraphData {
  const ids = new Set(nodes.map((node) => node.id));
  return {
    nodes,
    edges: uniqueEdges(edges).filter((edge) => ids.has(edge.from) && ids.has(edge.to)),
  };
}

export function writingsGraph(): GraphData {
  const slugs = [...new Set([...overviewTextSlugs, ...journeyTextSlugs()])];
  const nodes = slugs.map(textNode).filter((node): node is GraphNode => Boolean(node));
  const edges: GraphEdge[] = [];

  for (const text of texts.filter((item) => slugs.includes(item.slug))) {
    for (const related of text.relatedTexts) {
      if (slugs.includes(related)) {
        edges.push({ from: `text:${text.slug}`, to: `text:${related}` });
      }
    }
  }

  return filterGraph(nodes, edges);
}

export function journeysGraph(): GraphData {
  const nodes = ideas
    .map((idea) => journeyNode(idea.slug))
    .filter((node): node is GraphNode => Boolean(node));
  const edges: GraphEdge[] = [];

  for (const idea of ideas) {
    for (const related of idea.relatedIdeas) {
      edges.push({ from: `journey:${idea.slug}`, to: `journey:${related}` });
    }
  }

  return filterGraph(nodes, edges);
}

export function overviewGraph(): GraphData {
  const textNodes = overviewTextSlugs
    .map(textNode)
    .filter((node): node is GraphNode => Boolean(node));
  const journeyNodes = ideas
    .map((idea) => journeyNode(idea.slug))
    .filter((node): node is GraphNode => Boolean(node));
  const nodeIds = new Set([...textNodes, ...journeyNodes].map((node) => node.id));
  const edges: GraphEdge[] = [];

  for (const text of texts.filter((item) => overviewTextSlugs.includes(item.slug))) {
    for (const related of text.relatedTexts) {
      if (overviewTextSlugs.includes(related)) {
        edges.push({ from: `text:${text.slug}`, to: `text:${related}` });
      }
    }
    for (const idea of text.relatedIdeas) {
      edges.push({ from: `text:${text.slug}`, to: `journey:${idea}` });
    }
  }

  for (const idea of ideas) {
    for (const related of idea.relatedIdeas) {
      edges.push({ from: `journey:${idea.slug}`, to: `journey:${related}` });
    }
    for (const slug of idea.relatedTexts) {
      if (overviewTextSlugs.includes(slug)) {
        edges.push({ from: `journey:${idea.slug}`, to: `text:${slug}` });
      }
    }
  }

  return {
    nodes: [...textNodes, ...journeyNodes],
    edges: uniqueEdges(edges).filter(
      (edge) => nodeIds.has(edge.from) && nodeIds.has(edge.to),
    ),
  };
}

export function perspectiveGraph(perspective: GraphPerspective): GraphData {
  if (perspective === "writings") return writingsGraph();
  if (perspective === "journeys") return journeysGraph();
  return overviewGraph();
}

export function egoGraph(
  center:
    | { type: "text"; slug: string }
    | { type: "idea"; slug: string },
): GraphData {
  if (center.type === "text") {
    const text = texts.find((item) => item.slug === center.slug);
    if (!text) return { nodes: [], edges: [] };
    const nodes: GraphNode[] = [];
    const centerNode = textNode(text.slug);
    if (centerNode) nodes.push(centerNode);
    const edges: GraphEdge[] = [];
    for (const slug of text.relatedTexts) {
      const related = textNode(slug);
      if (!related) continue;
      nodes.push(related);
      edges.push({ from: `text:${text.slug}`, to: related.id });
    }
    for (const slug of text.relatedIdeas) {
      const related = journeyNode(slug);
      if (!related) continue;
      nodes.push(related);
      edges.push({ from: `text:${text.slug}`, to: `journey:${slug}` });
    }
    return filterGraph(nodes, edges);
  }

  const idea = ideas.find((item) => item.slug === center.slug);
  if (!idea) return { nodes: [], edges: [] };
  const nodes: GraphNode[] = [];
  const centerNode = journeyNode(idea.slug);
  if (centerNode) nodes.push(centerNode);
  const edges: GraphEdge[] = [];
  const linkedTexts = [...new Set([...idea.relatedTexts, ...idea.acrossTime.map((step) => step.textSlug)])];
  for (const slug of linkedTexts) {
    const related = textNode(slug);
    if (!related) continue;
    nodes.push(related);
    edges.push({ from: `journey:${idea.slug}`, to: `text:${slug}` });
  }
  for (const slug of idea.relatedIdeas) {
    const related = journeyNode(slug);
    if (!related) continue;
    nodes.push(related);
    edges.push({ from: `journey:${idea.slug}`, to: `journey:${slug}` });
  }
  return filterGraph(nodes, edges);
}

export function subgraphAround(data: GraphData, nodeId: string): GraphData {
  const ids = new Set<string>([nodeId]);
  for (const edge of data.edges) {
    if (edge.from === nodeId) ids.add(edge.to);
    if (edge.to === nodeId) ids.add(edge.from);
  }
  return {
    nodes: data.nodes.filter((node) => ids.has(node.id)),
    edges: data.edges.filter((edge) => ids.has(edge.from) && ids.has(edge.to)),
  };
}
