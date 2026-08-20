"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Plus, Play, X } from "lucide-react";

interface Category {
  id: number;
  name: string;
}

export default function NewComponentPage() {
  const router = useRouter();
  const previewRef = useRef<HTMLIFrameElement>(null);

  const [categories, setCategories] = useState<Category[]>([]);
  const [showNewCategory, setShowNewCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [saving, setSaving] = useState(false);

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
    fetchCategories();
  }, []);

  useEffect(() => {
    updatePreview();
  }, [form.html_content, form.css_content, form.js_content]);

  async function fetchCategories() {
    const res = await fetch("/api/categories");
    const data = await res.json();
    setCategories(data);
  }

  function updatePreview() {
    if (!previewRef.current) return;
    const doc = previewRef.current.contentDocument;
    if (!doc) return;

    doc.open();
    doc.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: 'Inter', system-ui, sans-serif; }
          ${form.css_content}
        </style>
      </head>
      <body>
        ${form.html_content}
        <script>${form.js_content}<\/script>
      </body>
      </html>
    `);
    doc.close();
  }

  function generateSlug(name: string) {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function handleNameChange(name: string) {
    setForm({
      ...form,
      name,
      slug: form.slug || generateSlug(name),
    });
  }

  async function addCategory() {
    if (!newCategoryName.trim()) return;
    const res = await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newCategoryName.trim() }),
    });
    if (res.ok) {
      const cat = await res.json();
      setCategories([...categories, cat]);
      setForm({ ...form, category: cat.name });
      setNewCategoryName("");
      setShowNewCategory(false);
    }
  }

  async function handleSubmit() {
    if (!form.name.trim()) return;
    setSaving(true);

    const res = await fetch("/api/components", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      const comp = await res.json();
      router.push(`/components/${comp.id}`);
    }
    setSaving(false);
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
            <h1 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              New component
            </h1>
            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              Create a new reusable component for your library.
            </p>
          </div>
        </div>

        <Button
          className="rounded-full bg-gray-900 text-white hover:bg-gray-800"
          onClick={handleSubmit}
          disabled={saving || !form.name.trim()}
        >
          {saving ? "Creating..." : "Create component"}
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
        {/* Left — Metadata */}
        <div className="space-y-5 sm:space-y-6">
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="mb-5 text-lg font-semibold text-gray-900">
              Component details
            </h2>
            <div className="space-y-5">
              {/* Name */}
              <div className="space-y-2">
                <Label className="text-sm text-gray-700">Name</Label>
                <Input
                  placeholder="e.g. Pricing Card"
                  value={form.name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  className="border-gray-200 placeholder:text-gray-400 focus:border-gray-900 focus:ring-gray-900"
                />
              </div>

              {/* Slug */}
              <div className="space-y-2">
                <Label className="text-sm text-gray-700">Slug</Label>
                <div className="flex">
                  <span className="inline-flex items-center rounded-l-lg border border-r-0 border-gray-200 bg-gray-50 px-3 text-sm text-gray-500">
                    /c/
                  </span>
                  <Input
                    value={form.slug}
                    onChange={(e) =>
                      setForm({ ...form, slug: e.target.value })
                    }
                    className="rounded-l-none border-gray-200 font-mono focus:border-gray-900 focus:ring-gray-900"
                  />
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label className="text-sm text-gray-700">Description</Label>
                <Textarea
                  placeholder="What does this component do?"
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="min-h-20 border-gray-200 placeholder:text-gray-400 focus:border-gray-900 focus:ring-gray-900"
                />
              </div>

              {/* Category */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-sm text-gray-700">Category</Label>
                  <button
                    type="button"
                    onClick={() => setShowNewCategory(!showNewCategory)}
                    className="flex items-center gap-1 text-xs text-gray-500 transition-colors hover:text-gray-900"
                  >
                    <Plus className="size-3" />
                    New category
                  </button>
                </div>

                {showNewCategory && (
                  <div className="flex items-center gap-2">
                    <Input
                      placeholder="Category name"
                      value={newCategoryName}
                      onChange={(e) => setNewCategoryName(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && addCategory()}
                      className="border-gray-200 placeholder:text-gray-400 focus:border-gray-900 focus:ring-gray-900"
                      autoFocus
                    />
                    <Button
                      size="sm"
                      className="rounded-full bg-gray-900 text-white hover:bg-gray-800"
                      onClick={addCategory}
                    >
                      Add
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-gray-400 hover:text-gray-900"
                      onClick={() => {
                        setShowNewCategory(false);
                        setNewCategoryName("");
                      }}
                    >
                      <X className="size-4" />
                    </Button>
                  </div>
                )}

                <Select
                  value={form.category}
                  onValueChange={(val: string | null) =>
                    setForm({ ...form, category: val ?? "" })
                  }
                >
                  <SelectTrigger className="border-gray-200 bg-white">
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

              {/* Status */}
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

              {/* Height */}
              <div className="space-y-2">
                <Label className="text-sm text-gray-700">
                  Preview height (px)
                </Label>
                <Input
                  type="number"
                  value={form.height}
                  onChange={(e) =>
                    setForm({ ...form, height: Number(e.target.value) })
                  }
                  className="w-32 border-gray-200 focus:border-gray-900 focus:ring-gray-900"
                />
              </div>

              {/* External URL */}
              <div className="space-y-2">
                <Label className="text-sm text-gray-700">
                  External runtime URL
                  <span className="ml-1 font-normal text-gray-400">
                    (optional)
                  </span>
                </Label>
                <Input
                  placeholder="https://..."
                  value={form.external_url}
                  onChange={(e) =>
                    setForm({ ...form, external_url: e.target.value })
                  }
                  className="border-gray-200 placeholder:text-gray-400 focus:border-gray-900 focus:ring-gray-900"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right — Code + Preview */}
        <div className="space-y-5 sm:space-y-6">
          {/* Code editor */}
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
              {[
                { key: "html", field: "html_content" },
                { key: "css", field: "css_content" },
                { key: "js", field: "js_content" },
              ].map(({ key, field }) => (
                <TabsContent key={key} value={key} className="flex-1 m-0 p-0">
                  <Textarea
                    value={form[field as keyof typeof form] as string}
                    onChange={(e) =>
                      setForm({ ...form, [field]: e.target.value })
                    }
                    placeholder={`Enter ${key.toUpperCase()}...`}
                    className="min-h-64 flex-1 rounded-none border-0 bg-gray-50 p-4 font-mono text-sm placeholder:text-gray-400 focus:ring-0"
                    spellCheck={false}
                  />
                </TabsContent>
              ))}
            </Tabs>
          </div>

          {/* Live preview */}
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-100 px-4 py-2.5">
              <h3 className="text-sm font-semibold text-gray-900">
                Live sandbox preview
              </h3>
              <Button
                variant="ghost"
                size="sm"
                className="text-gray-500 hover:text-gray-900"
                onClick={updatePreview}
              >
                <Play className="mr-1 size-3" />
                Refresh
              </Button>
            </div>
            <div className="bg-gray-50 p-4">
              <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                <iframe
                  ref={previewRef}
                  title="Component preview"
                  className="w-full border-0"
                  style={{ height: `${form.height || 400}px` }}
                  sandbox="allow-scripts"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
