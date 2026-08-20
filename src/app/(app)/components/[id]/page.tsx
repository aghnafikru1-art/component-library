"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowLeft,
  Copy,
  Globe,
  Pencil,
  Trash2,
  Monitor,
  Tablet,
  Smartphone,
  RefreshCw,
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

interface Category {
  id: number;
  name: string;
}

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

export default function ComponentDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [component, setComponent] = useState<Component | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [device, setDevice] = useState<"desktop" | "tablet" | "mobile">(
    "desktop"
  );
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [previewOrigin, setPreviewOrigin] = useState("");

  const [form, setForm] = useState({
    name: "",
    slug: "",
    description: "",
    category: "",
    status: "draft",
    html_content: "",
    css_content: "",
    js_content: "",
    height: 400,
    external_url: "",
  });

  useEffect(() => {
    setPreviewOrigin(window.location.origin);
    fetchComponent();
    fetchCategories();
  }, [id]);

  async function fetchComponent() {
    const res = await fetch(`/api/components/${id}`);
    if (!res.ok) return router.push("/");
    const data = await res.json();
    setComponent(data);
    setForm({
      name: data.name,
      slug: data.slug,
      description: data.description || "",
      category: data.category || "",
      status: data.status,
      html_content: data.html_content || "",
      css_content: data.css_content || "",
      js_content: data.js_content || "",
      height: data.height || 400,
      external_url: data.external_url || "",
    });
    setLoading(false);
  }

  async function fetchCategories() {
    const res = await fetch("/api/categories");
    const data = await res.json();
    setCategories(data);
  }

  async function save() {
    const res = await fetch(`/api/components/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      await fetchComponent();
      setEditing(false);
    }
  }

  async function deleteComponent() {
    if (!confirm("Delete this component? This cannot be undone.")) return;
    await fetch(`/api/components/${id}`, { method: "DELETE" });
    router.push("/");
  }

  async function copyToClipboard(text: string, field: string) {
    await navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  }

  const deviceWidths = {
    desktop: "100%",
    tablet: "768px",
    mobile: "375px",
  };
  const publicUrl = previewOrigin
    ? `${previewOrigin}/c/${component?.slug}`
    : `/c/${component?.slug}`;
  const iframeEmbed = `<iframe\n  src="${publicUrl}"\n  width="100%"\n  height="${component?.height || 400}"\n  frameborder="0"\n  style="border-radius: 12px;"\n></iframe>`;

  if (loading || !component) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="flex items-center gap-3 text-sm text-gray-500">
          <RefreshCw className="size-4 animate-spin" />
          Loading component...
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full text-gray-500 hover:text-gray-900"
            onClick={() => router.push("/")}
            aria-label="Back to library"
          >
            <ArrowLeft className="size-4" />
          </Button>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-semibold text-gray-900 sm:text-2xl">
                {component.name}
              </h1>
              <Badge
                variant="outline"
                className="rounded-full border-gray-200 text-[10px] uppercase tracking-wide"
              >
                {component.status}
              </Badge>
            </div>
            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              {component.category && <span>{component.category}</span>}
              {component.category && (
                <span className="mx-1.5 inline-block size-0.5 rounded-full bg-gray-300" />
              )}
              <span>Updated {timeAgo(component.updated_at)}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 pl-10 sm:pl-0">
          <Button
            variant="outline"
            size="sm"
            className="rounded-full border-gray-200"
            onClick={() => setEditing(!editing)}
          >
            <Pencil className="mr-1.5 size-3.5" />
            {editing ? "Cancel" : "Edit"}
          </Button>
          <Link
            href={`/c/${component.slug}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              size="sm"
              className="rounded-full bg-gray-900 text-white hover:bg-gray-800"
            >
              <Globe className="mr-1.5 size-3.5" />
              Open public URL
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_320px] lg:gap-6">
        {/* Left column */}
        <div className="min-w-0 space-y-5 sm:space-y-6">
          {/* Live preview */}
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="flex items-center justify-end gap-1 border-b border-gray-100 px-3 py-2 sm:px-4">
              {(["desktop", "tablet", "mobile"] as const).map((d) => (
                <button
                  key={d}
                  onClick={() => setDevice(d)}
                  className={`rounded-lg p-1.5 transition-colors ${
                    device === d
                      ? "bg-gray-900 text-white"
                      : "text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                  }`}
                  aria-label={`Preview on ${d}`}
                >
                  {d === "desktop" && <Monitor className="size-4" />}
                  {d === "tablet" && <Tablet className="size-4" />}
                  {d === "mobile" && <Smartphone className="size-4" />}
                </button>
              ))}
            </div>
            <div className="flex justify-center bg-gray-50 p-4 sm:p-6">
              <div
                className="overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300"
                style={{ width: deviceWidths[device] }}
              >
                <iframe
                  src={`/c/${component.slug}`}
                  title={`Preview of ${component.name}`}
                  className="w-full border-0"
                  style={{ height: `${component.height || 400}px` }}
                />
              </div>
            </div>
          </div>

          {/* Code tabs */}
          <div className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <Tabs defaultValue="html" className="flex flex-col flex-1">
              <div className="border-b border-gray-100 px-4">
                <TabsList className="h-auto gap-0 bg-transparent p-0">
                  {["html", "css", "js"].map((tab) => (
                    <TabsTrigger
                      key={tab}
                      value={tab}
                      className="rounded-none border-b-2 border-transparent px-4 py-3 text-sm font-medium text-gray-400 data-[state=active]:border-gray-900 data-[state=active]:text-gray-900"
                    >
                      {tab.toUpperCase()}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>
              {["html", "css", "js"].map((tab) => (
                <TabsContent key={tab} value={tab} className="flex-1 m-0 p-0">
                  <div className="relative">
                    <pre className="max-h-72 overflow-auto p-4 font-mono text-xs text-gray-600 sm:max-h-80 sm:text-sm">
                      <code>
                        {tab === "html"
                          ? component.html_content
                          : tab === "css"
                            ? component.css_content
                            : component.js_content}
                      </code>
                    </pre>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute right-2 top-2"
                      onClick={() =>
                        copyToClipboard(
                          tab === "html"
                            ? component.html_content
                            : tab === "css"
                              ? component.css_content
                              : component.js_content,
                          tab
                        )
                      }
                    >
                      <Copy className="mr-1 size-3" />
                      {copiedField === tab ? "Copied!" : "Copy"}
                    </Button>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>

          {/* Edit form */}
          {editing && (
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="mb-5 text-lg font-semibold text-gray-900">
                Edit component
              </h2>
              <div className="space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-700">Name</Label>
                    <Input
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="border-gray-200 focus:border-gray-900 focus:ring-gray-900"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-700">Slug</Label>
                    <Input
                      value={form.slug}
                      onChange={(e) =>
                        setForm({ ...form, slug: e.target.value })
                      }
                      className="border-gray-200 font-mono focus:border-gray-900 focus:ring-gray-900"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm text-gray-700">Description</Label>
                  <Textarea
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    className="min-h-20 border-gray-200 focus:border-gray-900 focus:ring-gray-900"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-700">Category</Label>
                    <Select
                      value={form.category}
                      onValueChange={(val: string | null) =>
                        setForm({ ...form, category: val ?? "" })
                      }
                    >
                      <SelectTrigger className="border-gray-200">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent className="border-gray-200 bg-white shadow-lg">
                        {categories.map((cat) => (
                          <SelectItem key={cat.id} value={cat.name}>
                            {cat.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-700">Status</Label>
                    <div
                      className="flex gap-2"
                      role="group"
                      aria-label="Status"
                    >
                      {["draft", "published"].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setForm({ ...form, status: s })}
                          aria-pressed={form.status === s}
                          className={`flex-1 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                            form.status === s
                              ? "border-gray-900 bg-gray-900 text-white"
                              : "border-gray-200 bg-white text-gray-500 hover:border-gray-400"
                          }`}
                        >
                          {s.charAt(0).toUpperCase() + s.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm text-gray-700">Height (px)</Label>
                  <Input
                    type="number"
                    value={form.height}
                    onChange={(e) =>
                      setForm({ ...form, height: Number(e.target.value) })
                    }
                    className="w-32 border-gray-200 focus:border-gray-900 focus:ring-gray-900"
                  />
                </div>

                <Separator />

                <div className="space-y-2">
                  <Label className="text-sm text-gray-700">HTML</Label>
                  <Textarea
                    value={form.html_content}
                    onChange={(e) =>
                      setForm({ ...form, html_content: e.target.value })
                    }
                    className="min-h-32 border-gray-200 font-mono text-sm focus:border-gray-900 focus:ring-gray-900"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm text-gray-700">CSS</Label>
                  <Textarea
                    value={form.css_content}
                    onChange={(e) =>
                      setForm({ ...form, css_content: e.target.value })
                    }
                    className="min-h-24 border-gray-200 font-mono text-sm focus:border-gray-900 focus:ring-gray-900"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm text-gray-700">JavaScript</Label>
                  <Textarea
                    value={form.js_content}
                    onChange={(e) =>
                      setForm({ ...form, js_content: e.target.value })
                    }
                    className="min-h-24 border-gray-200 font-mono text-sm focus:border-gray-900 focus:ring-gray-900"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <Button
                    variant="outline"
                    className="rounded-full border-gray-200"
                    onClick={() => setEditing(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    className="rounded-full bg-gray-900 text-white hover:bg-gray-800"
                    onClick={save}
                  >
                    Save changes
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right sidebar */}
        <div className="space-y-4 sm:space-y-5">
          {/* Public URL */}
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
            <h3 className="mb-3 text-sm font-semibold text-gray-900">
              Public URL
            </h3>
            <div className="flex items-center gap-2">
              <code className="flex-1 truncate rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 font-mono text-xs text-gray-600">
                /c/{component.slug}
              </code>
              <Button
                variant="outline"
                size="sm"
                className="shrink-0 rounded-full border-gray-200"
                onClick={() => copyToClipboard(publicUrl, "url")}
                aria-label="Copy public URL"
              >
                <Copy className="size-3.5" />
              </Button>
            </div>
            {copiedField === "url" && (
              <p className="mt-2 text-xs text-green-600">
                Copied to clipboard!
              </p>
            )}
          </div>

          {/* Tiptap embed */}
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
            <h3 className="mb-3 text-sm font-semibold text-gray-900">
              Tiptap iframe embed
            </h3>
            <div className="relative">
              <pre className="max-h-32 overflow-auto rounded-lg border border-gray-200 bg-gray-50 p-3 font-mono text-[11px] text-gray-600 sm:text-xs">
                <code>{iframeEmbed}</code>
              </pre>
              <Button
                variant="ghost"
                size="sm"
                className="absolute right-1 top-1"
                onClick={() => copyToClipboard(iframeEmbed, "embed")}
              >
                <Copy className="size-3" />
              </Button>
            </div>
            {copiedField === "embed" && (
              <p className="mt-2 text-xs text-green-600">
                Copied to clipboard!
              </p>
            )}
          </div>

          {/* Metadata */}
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
            <h3 className="mb-3 text-sm font-semibold text-gray-900">
              Metadata
            </h3>
            <dl className="space-y-3">
              {[
                { label: "Slug", value: component.slug },
                { label: "Category", value: component.category || "—" },
                {
                  label: "Status",
                  value: (
                    <Badge
                      variant="outline"
                      className="rounded-full border-gray-200 text-xs"
                    >
                      {component.status}
                    </Badge>
                  ),
                },
                {
                  label: "Description",
                  value: component.description || "—",
                },
                {
                  label: "Created",
                  value: new Date(
                    component.created_at
                  ).toLocaleDateString(),
                },
                { label: "Updated", value: timeAgo(component.updated_at) },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-start justify-between gap-3"
                >
                  <dt className="shrink-0 text-xs text-gray-400">
                    {item.label}
                  </dt>
                  <dd className="text-right text-sm text-gray-900">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Danger zone */}
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 shadow-sm sm:p-5">
            <h3 className="mb-1 text-sm font-semibold text-red-900">
              Danger zone
            </h3>
            <p className="mb-3 text-xs text-red-600">
              Permanently delete this component and its public URL.
            </p>
            <Button
              variant="destructive"
              className="w-full rounded-full"
              onClick={deleteComponent}
            >
              <Trash2 className="mr-1.5 size-3.5" />
              Delete component
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
