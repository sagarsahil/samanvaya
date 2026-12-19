"use client";

import Link from "next/link";
import { RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";

import {
  perspectiveGraph,
  subgraphAround,
  type GraphData,
  type GraphNode,
  type GraphPerspective,
} from "@/lib/graph";

type KnowledgeGraphProps = {
  data: GraphData;
  title?: string;
  caption?: string;
  showPerspectives?: boolean;
  initialSelected?: string;
};

type SimNode = {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
};

const groupColor: Record<GraphNode["group"], string> = {
  family: "#1e3a5f",
  text: "#c45c26",
  journey: "#0f766e",
};

const perspectives: { id: GraphPerspective; label: string; hint: string }[] = [
  { id: "whole", label: "Whole map", hint: "Writings and journeys together" },
  { id: "writings", label: "Writings", hint: "How the texts speak to each other" },
  { id: "journeys", label: "Journeys", hint: "How the journeys speak to one another. Look from one journey to see its texts" },
];

function hashId(id: string) {
  let hash = 0;
  for (let index = 0; index < id.length; index += 1) {
    hash = (hash * 31 + id.charCodeAt(index)) >>> 0;
  }
  return hash;
}

function seedNodes(nodes: GraphNode[], width: number, height: number): SimNode[] {
  const writings = nodes.filter((node) => node.group !== "journey");
  const journeys = nodes.filter((node) => node.group === "journey");
  const positions = new Map<string, SimNode>();

  const place = (items: GraphNode[], cx: number, cy: number, radius: number) => {
    items.forEach((node, index) => {
      const angle = (index / Math.max(items.length, 1)) * Math.PI * 2 - Math.PI / 2;
      const wobble = ((hashId(node.id) % 13) - 6) * 2;
      positions.set(node.id, {
        id: node.id,
        x: cx + Math.cos(angle) * (radius + wobble),
        y: cy + Math.sin(angle) * (radius + wobble),
        vx: 0,
        vy: 0,
      });
    });
  };

  if (writings.length && journeys.length) {
    place(writings, width * 0.32, height / 2, Math.min(width, height) * 0.28);
    place(journeys, width * 0.7, height / 2, Math.min(width, height) * 0.26);
  } else {
    place(nodes, width / 2, height / 2, Math.min(width, height) * 0.3);
  }

  return nodes.map((node) => positions.get(node.id)!);
}

export function KnowledgeGraph({
  data,
  title,
  caption,
  showPerspectives = false,
  initialSelected,
}: KnowledgeGraphProps) {
  const [perspective, setPerspective] = useState<GraphPerspective>("whole");
  const [selected, setSelected] = useState<string | null>(initialSelected ?? null);
  const [focus, setFocus] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [size, setSize] = useState({ width: 920, height: 560 });

  const source = showPerspectives ? perspectiveGraph(perspective) : data;
  const graph = useMemo(
    () => (focus ? subgraphAround(source, focus) : source),
    [focus, source],
  );

  const width = size.width;
  const height = size.height;
  const compact = width < 640;
  const crowded = width < 860;
  const svgRef = useRef<SVGSVGElement | null>(null);
  const selectedRef = useRef<string | null>(selected);
  const groupRefs = useRef(new Map<string, SVGGElement>());
  const labelRefs = useRef(new Map<string, SVGTextElement>());
  const lineRefs = useRef(new Map<string, SVGLineElement>());
  const simRef = useRef<SimNode[]>([]);
  const dragRef = useRef<{
    id: string | null;
    pointerId: number;
    startX: number;
    startY: number;
    moved: boolean;
    pan: boolean;
    originX: number;
    originY: number;
  } | null>(null);
  const viewRef = useRef({ x: 0, y: 0, scale: 1 });
  const viewGroupRef = useRef<SVGGElement | null>(null);
  const frameRef = useRef<number>(0);
  const visibleRef = useRef(true);

  const applyView = useCallback(() => {
    const view = viewRef.current;
    viewGroupRef.current?.setAttribute(
      "transform",
      `translate(${view.x} ${view.y}) scale(${view.scale})`,
    );
  }, []);

  const zoomAt = useCallback(
    (nextScale: number, originX: number, originY: number) => {
      const view = viewRef.current;
      const scale = Math.min(2.4, Math.max(0.55, nextScale));
      if (scale === view.scale) return;
      const ratio = scale / view.scale;
      view.x = originX - ratio * (originX - view.x);
      view.y = originY - ratio * (originY - view.y);
      view.scale = scale;
      applyView();
    },
    [applyView],
  );

  const zoomBy = (factor: number) => {
    zoomAt(viewRef.current.scale * factor, width / 2, height / 2);
  };

  const resetView = () => {
    viewRef.current = { x: 0, y: 0, scale: 1 };
    applyView();
  };

  const selectedNode = graph.nodes.find((node) => node.id === selected) ?? null;
  const neighbors = useMemo(() => {
    if (!selected) return new Set<string>();
    const ids = new Set<string>([selected]);
    for (const edge of graph.edges) {
      if (edge.from === selected) ids.add(edge.to);
      if (edge.to === selected) ids.add(edge.from);
    }
    return ids;
  }, [graph.edges, selected]);

  useEffect(() => {
    selectedRef.current = selected;
  }, [selected]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const update = () => {
      const rect = svg.getBoundingClientRect();
      const nextWidth = Math.max(280, Math.round(rect.width));
      const nextHeight = Math.max(360, Math.round(rect.height));
      setSize((current) =>
        current.width === nextWidth && current.height === nextHeight
          ? current
          : { width: nextWidth, height: nextHeight },
      );
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    simRef.current = seedNodes(graph.nodes, width, height);
    viewRef.current = { x: 0, y: 0, scale: 1 };
    if (viewGroupRef.current) {
      viewGroupRef.current.setAttribute("transform", "translate(0 0) scale(1)");
    }
  }, [graph.nodes, height, width]);

  useEffect(() => {
    const node = svgRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.08 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const edges = graph.edges;
    const nodesById = new Map(graph.nodes.map((node) => [node.id, node]));
    const splitClusters =
      graph.nodes.some((node) => node.group === "journey") &&
      graph.nodes.some((node) => node.group !== "journey");
    let ticks = 0;

    const paint = () => {
      const placed: { x1: number; y1: number; x2: number; y2: number }[] = [];
      const selectedId = selectedRef.current;
      for (const sim of simRef.current) {
        const group = groupRefs.current.get(sim.id);
        group?.setAttribute("transform", `translate(${sim.x} ${sim.y})`);
        const label = labelRefs.current.get(sim.id);
        if (!label) continue;
        const labelWidth = label.getComputedTextLength();
        const preferLeft = sim.x < width / 2;
        const fitsLeft = sim.x - 14 - labelWidth >= 6;
        const fitsRight = sim.x + 14 + labelWidth <= width - 6;
        const onLeft = preferLeft ? fitsLeft || !fitsRight : !fitsRight && fitsLeft;
        label.setAttribute("x", onLeft ? "-14" : "14");
        label.setAttribute("y", "4");
        label.setAttribute("text-anchor", onLeft ? "end" : "start");

        const showByDefault = compact ? sim.id === selectedId : true;
        if (!showByDefault) {
          label.setAttribute("opacity", "0");
          continue;
        }

        const x1 = onLeft ? sim.x - 14 - labelWidth : sim.x + 14;
        const y1 = sim.y - 8;
        const box = { x1, y1, x2: x1 + labelWidth, y2: sim.y + 8 };
        const overlaps = placed.some(
          (other) =>
            !(box.x2 < other.x1 || box.x1 > other.x2 || box.y2 < other.y1 || box.y1 > other.y2),
        );
        if (overlaps && sim.id !== selectedId) {
          label.setAttribute("opacity", "0");
          continue;
        }
        label.setAttribute("opacity", "1");
        placed.push(box);
      }
      for (const edge of edges) {
        const from = simRef.current.find((node) => node.id === edge.from);
        const to = simRef.current.find((node) => node.id === edge.to);
        const line = lineRefs.current.get(`${edge.from}-${edge.to}`);
        if (!from || !to || !line) continue;
        line.setAttribute("x1", String(from.x));
        line.setAttribute("y1", String(from.y));
        line.setAttribute("x2", String(to.x));
        line.setAttribute("y2", String(to.y));
      }
      applyView();
    };

    const step = (time: number) => {
      frameRef.current = window.requestAnimationFrame(step);
      if (!visibleRef.current) return;

      const sim = simRef.current;
      const dragging = dragRef.current?.id ?? null;
      const settled = reducedMotion && ticks > 90;
      ticks += 1;

      if (!settled) {
        for (let i = 0; i < sim.length; i += 1) {
          for (let j = i + 1; j < sim.length; j += 1) {
            const a = sim[i];
            const b = sim[j];
            let dx = a.x - b.x;
            let dy = a.y - b.y;
            const dist = Math.hypot(dx, dy) || 0.01;
            const minDist = compact ? 64 : crowded ? 124 : 108;
            if (dist < minDist) {
              const push = ((minDist - dist) / dist) * 0.12;
              dx *= push;
              dy *= push;
              if (a.id !== dragging) {
                a.vx += dx;
                a.vy += dy;
              }
              if (b.id !== dragging) {
                b.vx -= dx;
                b.vy -= dy;
              }
            }
            const force = 4200 / (dist * dist);
            dx = (a.x - b.x) / dist;
            dy = (a.y - b.y) / dist;
            if (a.id !== dragging) {
              a.vx += dx * force * 0.018;
              a.vy += dy * force * 0.018;
            }
            if (b.id !== dragging) {
              b.vx -= dx * force * 0.018;
              b.vy -= dy * force * 0.018;
            }
          }
        }

        for (const edge of edges) {
          const a = sim.find((node) => node.id === edge.from);
          const b = sim.find((node) => node.id === edge.to);
          if (!a || !b) continue;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.01;
          const pull = (dist - (compact ? 96 : 168)) * 0.01;
          const fx = (dx / dist) * pull;
          const fy = (dy / dist) * pull;
          if (a.id !== dragging) {
            a.vx += fx;
            a.vy += fy;
          }
          if (b.id !== dragging) {
            b.vx -= fx;
            b.vy -= fy;
          }
        }

        for (const node of sim) {
          if (node.id === dragging) continue;
          const graphNode = nodesById.get(node.id);
          const targetX = splitClusters
            ? graphNode?.group === "journey"
              ? width * 0.68
              : width * 0.32
            : width / 2;
          node.vx += (targetX - node.x) * (splitClusters ? 0.0035 : 0.0018);
          node.vy += (height / 2 - node.y) * 0.0022;
          if (!reducedMotion) {
            const phase = hashId(node.id) / 1000;
            node.vx += Math.sin(time / 1400 + phase) * 0.02;
            node.vy += Math.cos(time / 1600 + phase) * 0.02;
          }
          node.vx *= 0.84;
          node.vy *= 0.84;
          const padX = compact ? 28 : 54;
          const padY = compact ? 28 : 42;
          node.x = Math.min(width - padX, Math.max(padX, node.x + node.vx));
          node.y = Math.min(height - padY, Math.max(padY, node.y + node.vy));
        }
      }

      paint();
    };

    paint();
    frameRef.current = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameRef.current);
  }, [applyView, compact, crowded, graph.edges, graph.nodes, height, reducedMotion, width]);


  function clientToGraph(event: PointerEvent<SVGSVGElement>) {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * width;
    const y = ((event.clientY - rect.top) / rect.height) * height;
    const view = viewRef.current;
    return {
      x: (x - view.x) / view.scale,
      y: (y - view.y) / view.scale,
    };
  }

  function onPointerDown(event: PointerEvent<SVGSVGElement>) {
    const target = (event.target as Element).closest("[data-node-id]");
    const point = clientToGraph(event);
    const id = target?.getAttribute("data-node-id") ?? null;
    dragRef.current = {
      id,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      moved: false,
      pan: !id,
      originX: viewRef.current.x,
      originY: viewRef.current.y,
    };
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Some synthetic or already-released pointers cannot be captured.
    }
    if (id) {
      const sim = simRef.current.find((node) => node.id === id);
      if (sim) {
        sim.x = point.x;
        sim.y = point.y;
        sim.vx = 0;
        sim.vy = 0;
      }
    }
  }

  function onPointerMove(event: PointerEvent<SVGSVGElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (Math.hypot(dx, dy) > 4) drag.moved = true;
    if (drag.pan) {
      const svg = svgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      viewRef.current.x = drag.originX + (dx / rect.width) * width;
      viewRef.current.y = drag.originY + (dy / rect.height) * height;
      return;
    }
    if (!drag.id) return;
    const point = clientToGraph(event);
    const sim = simRef.current.find((node) => node.id === drag.id);
    if (!sim) return;
    sim.x = point.x;
    sim.y = point.y;
    sim.vx = 0;
    sim.vy = 0;
  }

  function onPointerUp(event: PointerEvent<SVGSVGElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    if (!drag.moved && drag.id) {
      setSelected(drag.id);
    } else if (!drag.moved && drag.pan) {
      setSelected(null);
    }
    dragRef.current = null;
  }

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const factor = event.deltaY > 0 ? 0.92 : 1.08;
      zoomAt(viewRef.current.scale * factor, width / 2, height / 2);
    };
    svg.addEventListener("wheel", onWheel, { passive: false });
    return () => svg.removeEventListener("wheel", onWheel);
  }, [height, width, zoomAt]);

  return (
    <section className="card overflow-hidden">
      <div className="border-b border-line px-5 py-4 sm:px-6">
        {title ? <h2 className="font-serif text-2xl text-indigo">{title}</h2> : null}
        {caption ? <p className="mt-1 text-sm text-ink-soft">{caption}</p> : null}
        {showPerspectives ? (
          <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Graph perspectives">
            {perspectives.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={perspective === item.id}
                onClick={() => {
                  setPerspective(item.id);
                  setFocus(null);
                  setSelected(null);
                }}
                className={`rounded-md px-3 py-1.5 text-sm transition ${
                  perspective === item.id
                    ? "bg-indigo text-white"
                    : "border border-line bg-mist text-ink-soft hover:border-indigo hover:text-indigo"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        ) : null}
        {showPerspectives ? (
          <p className="mt-2 text-xs text-ink-soft">
            {perspectives.find((item) => item.id === perspective)?.hint}. Tap a node to inspect it,
            then look from that node’s perspective.
          </p>
        ) : (
          <p className="mt-2 text-xs text-ink-soft">
            Nodes float gently. Drag to rearrange, zoom from the center, and tap a node to inspect
            its connections.
          </p>
        )}
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="relative bg-[radial-gradient(circle_at_top,#f8fafc,white_58%)]">
          <div className="absolute right-3 top-3 z-10 flex flex-col gap-1">
            <button
              type="button"
              onClick={() => zoomBy(1.15)}
              className="rounded-md border border-line bg-white p-2 text-indigo hover:border-indigo"
              aria-label="Zoom in"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => zoomBy(1 / 1.15)}
              className="rounded-md border border-line bg-white p-2 text-indigo hover:border-indigo"
              aria-label="Zoom out"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={resetView}
              className="rounded-md border border-line bg-white p-2 text-indigo hover:border-indigo"
              aria-label="Reset view"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
          <svg
            ref={svgRef}
            viewBox={`0 0 ${width} ${height}`}
            className="h-[480px] w-full touch-none sm:h-[560px]"
            role="img"
            aria-label={title ?? "Knowledge graph"}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            <g ref={viewGroupRef}>
              {graph.edges.map((edge) => {
                const lit = !selected || (neighbors.has(edge.from) && neighbors.has(edge.to));
                return (
                  <line
                    key={`${edge.from}-${edge.to}`}
                    ref={(element) => {
                      if (element) lineRefs.current.set(`${edge.from}-${edge.to}`, element);
                      else lineRefs.current.delete(`${edge.from}-${edge.to}`);
                    }}
                    stroke={lit ? "#94a3b8" : "#e2e8f0"}
                    strokeWidth={lit ? 1.7 : 1}
                  />
                );
              })}
              {graph.nodes.map((node) => {
                const lit = !selected || neighbors.has(node.id);
                const active = selected === node.id;
                return (
                  <g
                    key={node.id}
                    data-node-id={node.id}
                    ref={(element) => {
                      if (element) groupRefs.current.set(node.id, element);
                      else groupRefs.current.delete(node.id);
                    }}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={node.label}
                    onKeyDown={(event: KeyboardEvent<SVGGElement>) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setSelected(node.id);
                      }
                    }}
                  >
                    <circle
                      r={
                        active
                          ? compact
                            ? 14
                            : 13
                          : compact
                            ? node.group === "family"
                              ? 11
                              : 10
                            : node.group === "family"
                              ? 10
                              : 8.5
                      }
                      fill={groupColor[node.group]}
                      opacity={lit ? 1 : 0.22}
                      stroke={active ? "#fff" : "transparent"}
                      strokeWidth={3}
                    />
                    <text
                      ref={(element) => {
                        if (element) labelRefs.current.set(node.id, element);
                        else labelRefs.current.delete(node.id);
                      }}
                      x={16}
                      y={4}
                      textAnchor="start"
                      fill="#1c2430"
                      fontSize={compact ? "12" : "11"}
                      opacity={compact ? (active ? 1 : 0) : lit ? 1 : 0.28}
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>
        </div>

        <aside className="border-t border-line bg-mist/70 p-5 lg:border-l lg:border-t-0">
          {selectedNode ? (
            <div className="space-y-4">
              <p className="kicker">
                {selectedNode.group === "journey"
                  ? "Journey"
                  : selectedNode.group === "family"
                    ? "Family of writings"
                    : "Text"}
              </p>
              <h3 className="font-serif text-2xl text-indigo">{selectedNode.label}</h3>
              {selectedNode.era ? <p className="text-sm text-ink-soft">{selectedNode.era}</p> : null}
              <p className="text-sm leading-6 text-ink-soft">{selectedNode.summary}</p>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setFocus(selectedNode.id);
                    setSelected(selectedNode.id);
                  }}
                  className="btn btn-primary"
                >
                  Look from this perspective
                </button>
                <Link
                  href={selectedNode.href}
                  className="btn btn-ghost"
                >
                  Open this page
                </Link>
                {focus ? (
                  <button
                    type="button"
                    onClick={() => setFocus(null)}
                    className="text-sm text-indigo hover:underline"
                  >
                    Return to the wider map
                  </button>
                ) : null}
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="kicker">Inspector</p>
              <h3 className="font-serif text-2xl text-indigo">Choose a node</h3>
              <p className="text-sm leading-6 text-ink-soft">
                Tap any floating node to see what it is, which writings or journeys it touches, and a
                way to look at the map from that point of view.
              </p>
              {focus ? (
                <button
                  type="button"
                  onClick={() => setFocus(null)}
                  className="text-sm text-indigo hover:underline"
                >
                  Return to the wider map
                </button>
              ) : null}
            </div>
          )}
        </aside>
      </div>

      <div className="flex flex-wrap gap-4 border-t border-line px-5 py-3 text-xs text-ink-soft sm:px-6">
        <span className="inline-flex items-center gap-2">
          <i className="h-2.5 w-2.5 rounded-full bg-[#1e3a5f]" /> Families
        </span>
        <span className="inline-flex items-center gap-2">
          <i className="h-2.5 w-2.5 rounded-full bg-[#c45c26]" /> Texts
        </span>
        <span className="inline-flex items-center gap-2">
          <i className="h-2.5 w-2.5 rounded-full bg-[#0f766e]" /> Journeys
        </span>
        <span>
          {compact
            ? "Tap a node to reveal its name. Drag the background to pan, or use the zoom controls."
            : "Drag the background to pan. Scroll or use the controls to zoom from the center."}
        </span>
      </div>
      <div className="sr-only">
        {graph.nodes.map((node) => (
          <Link key={node.id} href={node.href}>
            {node.label}
          </Link>
        ))}
      </div>
    </section>
  );
}
