"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Search,
  Plus,
  MoreHorizontal,
  Copy,
  Trash2,
  Pencil,
  FolderOpen,
  Globe,
} from "lucide-react";

interface Component {
  id: number;
  name: string;
  slug: string;
  description: string;
  category: string;
  status: string;
  html_content: string;
  css_content: string;
  js_content: string;
  height: number;
  created_at: string;
  updated_at: string;
}

const categories = [
  "All",
  "Marketing",
  "UI Elements",
  "Navigation",
  "Data Display",
  "Layout",
];

function timeAgo(dateStr: string) {
  const seconds = Math.floor(
    (Date.now() - new Date(dateStr).getTime()) / 1000
  );
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function DashboardPage() {
  const router = useRouter();
  const [components, setComponents] = useState<Component[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [statusFilter, setStatusFilter] = useState("all");
  const [copiedId, setCopiedId] = useState<number | null>(null);

  useEffect(() => {
    fetchComponents();
  }, []);

  async function fetchComponents() {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (activeCategory !== "All") params.set("category", activeCategory);
    if (statusFilter !== "all") params.set("status", statusFilter);

    const res = await fetch(`/api/components?${params}`);
    const data = await res.json();
    setComponents(data);
    setLoading(false);
  }

  useEffect(() => {
    const timer = setTimeout(fetchComponents, 300);
    return () => clearTimeout(timer);
  }, [search, activeCategory, statusFilter]);

  async function copyUrl(slug: string, id: number) {
    await navigator.clipboard.writeText(
      `${window.location.origin}/c/${slug}`
    );
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  }

  async function deleteComponent(id: number) {
    if (!confirm("Delete this component?")) return;
    await fetch(`/api/components/${id}`, { method: "DELETE" });
    fetchComponents();
  }

  const publishedCount = components.filter(
    (c) => c.status === "published"
  ).length;
  const draftCount = components.filter((c) => c.status === "draft").length;

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Page header */}
      <div className="mb-8 sm:mb-10">
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
          Component Library
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Manage and preview your reusable UI components.
        </p>
      </div>

      {/* Search and filters */}
      <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-center sm:gap-4">
        <div className="relative flex-1">
          <label htmlFor="search" className="sr-only">
            Search components
          </label>
          <Search
            className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400"
            aria-hidden="true"
          />
          <Input
            id="search"
            placeholder="Search components..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-10 rounded-full border-gray-200 bg-white pl-10 text-sm placeholder:text-gray-400 focus:border-gray-900 focus:ring-gray-900"
          />
        </div>

        <Tabs value={statusFilter} onValueChange={setStatusFilter}>
          <TabsList className="rounded-full bg-gray-100 p-1">
            <TabsTrigger value="all" className="rounded-full px-4 text-xs sm:text-sm data-[state=active]:bg-white data-[state=active]:shadow-sm">
              All
            </TabsTrigger>
            <TabsTrigger value="published" className="rounded-full px-4 text-xs sm:text-sm data-[state=active]:bg-white data-[state=active]:shadow-sm">
              Published
            </TabsTrigger>
            <TabsTrigger value="draft" className="rounded-full px-4 text-xs sm:text-sm data-[state=active]:bg-white data-[state=active]:shadow-sm">
              Drafts
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Category pills */}
      <div
        className="mb-6 flex flex-wrap gap-2 sm:mb-8"
        role="group"
        aria-label="Filter by category"
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            aria-pressed={activeCategory === cat}
            className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
              activeCategory === cat
                ? "border-gray-900 bg-gray-900 text-white"
                : "border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:text-gray-900"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Stats */}
      <div className="mb-5 flex items-center gap-4 text-xs text-gray-400 sm:mb-6 sm:gap-6">
        <span>{components.length} components</span>
        <span className="size-0.5 rounded-full bg-gray-300" />
        <span>{publishedCount} published</span>
        <span className="size-0.5 rounded-full bg-gray-300" />
        <span>{draftCount} drafts</span>
      </div>

      <Separator className="mb-6 sm:mb-8" />

      {/* Loading state */}
      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="overflow-hidden rounded-xl border border-gray-200 bg-white">
              <Skeleton className="h-40 w-full rounded-none bg-gray-100" />
              <div className="space-y-3 p-4 sm:p-5">
                <Skeleton className="h-5 w-3/4 bg-gray-100" />
                <Skeleton className="h-4 w-full bg-gray-100" />
                <Skeleton className="h-4 w-1/2 bg-gray-100" />
              </div>
            </div>
          ))}
        </div>
      ) : components.length === 0 ? (
        /* Empty state */
        <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 py-20 sm:py-24">
          <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-gray-100 sm:size-14">
            <FolderOpen className="size-6 text-gray-400" />
          </div>
          <h3 className="mb-1 text-lg font-semibold text-gray-900">
            No components yet
          </h3>
          <p className="mb-6 text-sm text-gray-500">
            Create your first component to get started.
          </p>
          <Link href="/components/new">
            <Button className="rounded-full bg-gray-900 text-white hover:bg-gray-800">
              <Plus className="mr-1.5 size-4" />
              New Component
            </Button>
          </Link>
        </div>
      ) : (
        /* Component grid */
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {components.map((comp) => (
            <div
              key={comp.id}
              className="group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all hover:shadow-md"
            >
              {/* Preview */}
              <Link
                href={`/components/${comp.id}`}
                className="relative block h-36 overflow-hidden bg-gray-50 sm:h-40"
                aria-label={`Preview ${comp.name}`}
              >
                <iframe
                  src={`/c/${comp.slug}`}
                  title=""
                  className="pointer-events-none h-full w-full scale-[0.4] origin-top-left border-0"
                  style={{ width: "250%", height: "250%" }}
                  loading="lazy"
                  aria-hidden="true"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              </Link>

              {/* Content */}
              <div className="p-4 sm:p-5">
                <div className="mb-2 flex items-start justify-between gap-2 sm:mb-3">
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-semibold text-gray-900">
                      {comp.name}
                    </h3>
                    {comp.description && (
                      <p className="mt-0.5 line-clamp-2 text-xs text-gray-500">
                        {comp.description}
                      </p>
                    )}
                  </div>
                  <Badge
                    role="status"
                    variant="outline"
                    className={`shrink-0 rounded-full text-[10px] uppercase tracking-wide ${
                      comp.status === "published"
                        ? "border-gray-900 text-gray-900"
                        : "border-gray-300 text-gray-400"
                    }`}
                  >
                    {comp.status}
                  </Badge>
                </div>

                {/* Meta */}
                <div className="mb-3 flex items-center gap-1.5 text-xs text-gray-400 sm:mb-4">
                  {comp.category && (
                    <>
                      <span>{comp.category}</span>
                      <span className="size-0.5 rounded-full bg-gray-300" />
                    </>
                  )}
                  <span>{timeAgo(comp.updated_at)}</span>
                </div>

                <Separator className="mb-3 sm:mb-4" />

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <Link
                    href={`/c/${comp.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-full border-gray-200 text-xs"
                    >
                      Open
                    </Button>
                  </Link>

                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full border-gray-200 text-xs"
                    onClick={() => copyUrl(comp.slug, comp.id)}
                    aria-label={`Copy URL for ${comp.name}`}
                  >
                    <Copy className="mr-1 size-3" />
                    {copiedId === comp.id ? "Copied!" : "Copy URL"}
                  </Button>

                  <Link href={`/components/${comp.id}`}>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="rounded-full text-xs text-gray-500 hover:text-gray-900"
                    >
                      Edit
                    </Button>
                  </Link>

                  <DropdownMenu>
                    <DropdownMenuTrigger
                      className="ml-auto inline-flex size-7 items-center justify-center rounded-md text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                      aria-label={`More actions for ${comp.name}`}
                    >
                      <MoreHorizontal className="size-4" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="end"
                      className="w-48 rounded-xl border border-gray-200 bg-white p-1.5 shadow-lg"
                    >
                      <DropdownMenuItem
                        className="rounded-lg px-3 py-2 text-sm text-gray-700 focus:bg-gray-100 focus:text-gray-900"
                        onClick={() => router.push(`/components/${comp.id}`)}
                      >
                        <Pencil className="mr-2 size-4" />
                        Edit details
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="rounded-lg px-3 py-2 text-sm text-gray-700 focus:bg-gray-100 focus:text-gray-900"
                        onClick={() =>
                          window.open(`/c/${comp.slug}`, "_blank")
                        }
                      >
                        <Globe className="mr-2 size-4" />
                        Open public URL
                      </DropdownMenuItem>
                      <Separator className="my-1" />
                      <DropdownMenuItem
                        className="rounded-lg px-3 py-2 text-sm text-red-600 focus:bg-red-50 focus:text-red-700"
                        onClick={() => deleteComponent(comp.id)}
                      >
                        <Trash2 className="mr-2 size-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
