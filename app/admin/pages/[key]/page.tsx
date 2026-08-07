import { notFound } from "next/navigation";
import { pageByKey } from "@/lib/content/registry";
import { getPageContent } from "@/lib/content/page-content.server";
import PageEditor from "./PageEditor";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ key: string }>;
}) {
  const { key } = await params;
  const entry = pageByKey(key);
  return { title: entry ? `${entry.label} | HVACR Admin` : "Pages | HVACR Admin" };
}

export default async function EditPageContent({
  params,
}: {
  params: Promise<{ key: string }>;
}) {
  const { key } = await params;
  const entry = pageByKey(key);
  if (!entry) notFound();

  // Merged defaults + saved override, so the editor opens on the live copy.
  const initial = await getPageContent(
    entry.path,
    entry.defaults as Record<string, unknown>
  );

  return (
    <PageEditor
      path={entry.path}
      label={entry.label}
      fields={entry.fields}
      initial={initial}
      defaults={entry.defaults as Record<string, unknown>}
    />
  );
}
