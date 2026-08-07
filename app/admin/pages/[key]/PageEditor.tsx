"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { FieldSpec } from "@/lib/content/registry";
import { savePageContent, resetPageContent } from "../actions";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, ExternalLink, Plus, Trash2, RotateCcw } from "lucide-react";

type Data = Record<string, unknown>;
type Row = Record<string, string>;

export default function PageEditor({
  path,
  label,
  fields,
  initial,
  defaults,
}: {
  path: string;
  label: string;
  fields: FieldSpec[];
  initial: Data;
  defaults: Data;
}) {
  const router = useRouter();
  const [form, setForm] = useState<Data>(initial);
  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function setValue(key: string, value: unknown) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  }

  async function onSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const result = await savePageContent(path, form);
    setSaving(false);
    if (result?.error) {
      setError(result.error);
      return;
    }
    setSaved(true);
    router.refresh();
  }

  async function onReset() {
    if (
      !confirm(
        "Reset this page to the built-in default copy? Your saved edits will be removed."
      )
    )
      return;
    setResetting(true);
    setError(null);
    const result = await resetPageContent(path);
    setResetting(false);
    if (result?.error) {
      setError(result.error);
      return;
    }
    setForm(defaults);
    setSaved(false);
    router.refresh();
  }

  return (
    <form onSubmit={onSave} className="max-w-3xl pb-16">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <Link
            href="/admin/pages"
            className="mb-2 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All pages
          </Link>
          <h1 className="text-2xl font-bold">{label}</h1>
          <Link
            href={path}
            target="_blank"
            className="mt-0.5 inline-flex items-center gap-1 text-xs text-muted-foreground transition hover:text-foreground"
          >
            {path} <ExternalLink className="h-3 w-3" />
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onReset}
            disabled={resetting}
            title="Reset to default copy"
          >
            <RotateCcw className="mr-1 h-3.5 w-3.5" />
            {resetting ? "Resetting…" : "Reset"}
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? "Saving…" : "Save"}
          </Button>
        </div>
      </div>

      {error && (
        <p className="mb-4 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </p>
      )}
      {saved && (
        <p className="mb-4 rounded-lg bg-emerald-500/10 px-4 py-3 text-sm text-emerald-600">
          Saved. Changes are live on the page.
        </p>
      )}

      <div className="space-y-5">
        {fields.map((field) => (
          <div key={field.key} className="space-y-1.5">
            <Label>{field.label}</Label>
            {field.type === "list" ? (
              <ListField
                spec={field}
                rows={asRows(form[field.key])}
                onChange={(rows) => setValue(field.key, rows)}
              />
            ) : field.type === "textarea" ? (
              <Textarea
                rows={3}
                value={asString(form[field.key])}
                onChange={(e) => setValue(field.key, e.target.value)}
              />
            ) : (
              <Input
                value={asString(form[field.key])}
                onChange={(e) => setValue(field.key, e.target.value)}
              />
            )}
            {field.hint && (
              <p className="text-xs text-muted-foreground">{field.hint}</p>
            )}
          </div>
        ))}
      </div>
    </form>
  );
}

function ListField({
  spec,
  rows,
  onChange,
}: {
  spec: Extract<FieldSpec, { type: "list" }>;
  rows: Row[];
  onChange: (rows: Row[]) => void;
}) {
  function emptyRow(): Row {
    return Object.fromEntries(spec.item.map((f) => [f.key, ""]));
  }

  return (
    <div className="space-y-3">
      {rows.map((row, i) => (
        <div
          key={i}
          className="space-y-2 rounded-lg border border-border bg-muted/30 p-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">
              #{i + 1}
            </span>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => onChange(rows.filter((_, j) => j !== i))}
              title="Remove"
            >
              <Trash2 className="h-3.5 w-3.5 text-destructive" />
            </Button>
          </div>
          {spec.item.map((sub) => (
            <div key={sub.key} className="space-y-1">
              <Label className="text-xs">{sub.label}</Label>
              {sub.type === "textarea" ? (
                <Textarea
                  rows={2}
                  value={row[sub.key] ?? ""}
                  onChange={(e) =>
                    onChange(
                      rows.map((r, j) =>
                        j === i ? { ...r, [sub.key]: e.target.value } : r
                      )
                    )
                  }
                />
              ) : (
                <Input
                  value={row[sub.key] ?? ""}
                  onChange={(e) =>
                    onChange(
                      rows.map((r, j) =>
                        j === i ? { ...r, [sub.key]: e.target.value } : r
                      )
                    )
                  }
                />
              )}
            </div>
          ))}
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => onChange([...rows, emptyRow()])}
      >
        <Plus className="mr-1 h-3.5 w-3.5" /> Add item
      </Button>
    </div>
  );
}

function asString(v: unknown): string {
  return typeof v === "string" ? v : "";
}

function asRows(v: unknown): Row[] {
  if (!Array.isArray(v)) return [];
  return v.map((item) => {
    const row: Row = {};
    if (item && typeof item === "object") {
      for (const [k, val] of Object.entries(item as Record<string, unknown>)) {
        row[k] = typeof val === "string" ? val : String(val ?? "");
      }
    }
    return row;
  });
}
