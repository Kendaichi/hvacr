"use client";

import { useState } from "react";
import { saveSettings } from "./actions";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2 } from "lucide-react";

type Field = {
  key: string;
  label: string;
  placeholder?: string;
  group: string;
  type?: "text" | "textarea" | "links";
  hint?: string;
};

type QuickLink = { label: string; href: string };

function parseLinks(value: string | undefined): QuickLink[] {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value);
    if (Array.isArray(parsed)) {
      return parsed
        .filter((l) => l && typeof l === "object")
        .map((l) => ({ label: String(l.label ?? ""), href: String(l.href ?? "") }));
    }
    return [];
  } catch {
    return [];
  }
}

function LinksField({
  value,
  onChange,
}: {
  value: string;
  onChange: (next: string) => void;
}) {
  const links = parseLinks(value);

  function update(next: QuickLink[]) {
    onChange(JSON.stringify(next));
  }

  return (
    <div className="space-y-2">
      {links.map((link, i) => (
        <div key={i} className="flex items-center gap-2">
          <Input
            value={link.label}
            placeholder="Label"
            onChange={(e) =>
              update(links.map((l, j) => (j === i ? { ...l, label: e.target.value } : l)))
            }
          />
          <Input
            value={link.href}
            placeholder="/path or https://…"
            onChange={(e) =>
              update(links.map((l, j) => (j === i ? { ...l, href: e.target.value } : l)))
            }
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => update(links.filter((_, j) => j !== i))}
            title="Remove link"
          >
            <Trash2 className="w-3.5 h-3.5 text-destructive" />
          </Button>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => update([...links, { label: "", href: "" }])}
      >
        <Plus className="w-3.5 h-3.5 mr-1" /> Add Link
      </Button>
    </div>
  );
}

export default function SettingsClient({
  fields,
  values: initial,
}: {
  fields: Field[];
  values: Record<string, string>;
}) {
  const [values, setValues] = useState<Record<string, string>>(initial);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSaved(false);

    const result = await saveSettings(values);

    setSaving(false);
    if (result.error) {
      setError(result.error);
    } else {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
  }

  const groups = Array.from(new Set(fields.map((f) => f.group)));

  function setValue(key: string, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-10 max-w-2xl pb-16">
      {groups.map((group) => (
        <section key={group} className="space-y-5">
          <h2 className="text-base font-semibold border-b border-border pb-2">{group}</h2>
          <div className="space-y-4">
            {fields
              .filter((f) => f.group === group)
              .map((field) => (
                <div key={field.key} className="space-y-1.5">
                  <Label>{field.label}</Label>
                  {field.type === "textarea" ? (
                    <Textarea
                      rows={3}
                      value={values[field.key] ?? ""}
                      onChange={(e) => setValue(field.key, e.target.value)}
                      placeholder={field.placeholder}
                    />
                  ) : field.type === "links" ? (
                    <LinksField
                      value={values[field.key] ?? ""}
                      onChange={(next) => setValue(field.key, next)}
                    />
                  ) : (
                    <Input
                      type="text"
                      value={values[field.key] ?? ""}
                      onChange={(e) => setValue(field.key, e.target.value)}
                      placeholder={field.placeholder}
                    />
                  )}
                  {field.hint && (
                    <p className="text-xs text-muted-foreground">{field.hint}</p>
                  )}
                </div>
              ))}
          </div>
        </section>
      ))}

      {error && (
        <p className="text-sm text-destructive bg-destructive/10 px-4 py-3 rounded-lg">
          {error}
        </p>
      )}

      <div className="flex items-center gap-4">
        <Button type="submit" disabled={saving}>
          {saving ? "Saving…" : "Save Settings"}
        </Button>
        {saved && (
          <span className="text-sm text-emerald-500">Saved successfully.</span>
        )}
      </div>
    </form>
  );
}
