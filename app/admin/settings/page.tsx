import { createAdminClient } from "@/lib/supabase/admin";
import SettingsClient from "./SettingsClient";

export const metadata = { title: "Settings | HVACR Admin" };

const SETTING_FIELDS: {
  key: string;
  label: string;
  placeholder?: string;
  group: string;
  type?: "text" | "textarea" | "links";
  hint?: string;
}[] = [
  { key: "site_name",       label: "Site Name",     placeholder: "HVACR Group",                       group: "General" },
  { key: "site_tagline",    label: "Tagline",        placeholder: "Your trusted HVACR partner",        group: "General" },
  { key: "contact_email",   label: "Contact Email",  placeholder: "info@example.com.au",               group: "Contact" },
  { key: "contact_phone",   label: "Contact Phone",  placeholder: "+61 2 0000 0000",                   group: "Contact" },
  { key: "contact_address", label: "Address",        placeholder: "123 Example St, Sydney NSW 2000",   group: "Contact" },
  { key: "social_facebook",  label: "Facebook URL",  placeholder: "https://facebook.com/…",            group: "Social" },
  { key: "social_instagram", label: "Instagram URL", placeholder: "https://instagram.com/…",           group: "Social" },
  { key: "social_linkedin",  label: "LinkedIn URL",  placeholder: "https://linkedin.com/company/…",    group: "Social" },

  { key: "footer_description",    label: "Footer Description", placeholder: "Short blurb shown under the footer logo.", group: "Footer", type: "textarea" },
  { key: "footer_abn",            label: "ABN",                placeholder: "43 672 578 264",                          group: "Footer", hint: "Shown in the footer contact column." },
  { key: "footer_copyright_name", label: "Copyright Name",     placeholder: "HVACR Group Pty Ltd",                     group: "Footer", hint: "Company name in the © line." },
  { key: "footer_credentials",    label: "Credential Badges",  placeholder: "ARCtick Licensed | QBCC Certified | Veteran-Owned", group: "Footer", hint: "Separate each badge with a | (pipe)." },
  { key: "footer_quick_links",    label: "Quick Links",        group: "Footer", type: "links", hint: "The Quick Links column. The Contact column is built from the Contact fields above." },
  { key: "footer_brands_heading", label: "Brands Column — Heading", placeholder: "Our Brands",       group: "Footer" },
  { key: "footer_brands_links",   label: "Brands Column — Links",  group: "Footer", type: "links", hint: "Backlinks to other websites (e.g. sister brands). Use full https:// URLs — they open in a new tab. Leave empty to hide this column." },
];

export { SETTING_FIELDS };

export default async function SettingsPage() {
  const { data } = await createAdminClient()
    .from("site_settings")
    .select("key, value");

  const values: Record<string, string> = {};
  for (const row of data ?? []) values[row.key] = row.value;

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground text-sm mt-1">Site-wide configuration</p>
      </div>
      <SettingsClient fields={SETTING_FIELDS} values={values} />
    </div>
  );
}
