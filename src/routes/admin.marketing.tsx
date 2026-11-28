import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowDown, ArrowUp, Pencil, Plus, Trash2, Upload, X } from "lucide-react";
import { toast } from "sonner";
import AdminGate, { adminHead } from "@/components/admin/AdminGate";
import ProductImage from "@/components/ProductImage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase as client } from "@/integrations/supabase/client";
import { useIsAdmin } from "@/hooks/useAuth";
import { DYNAMIC_PLACEMENTS, PROMO_PLACEMENTS, isLive, type DynamicPlacement, type PromoPlacement } from "@/lib/marketing";
import type { Tables } from "@/integrations/supabase/types";

function db(){if(!client)throw new Error("Store database is not connected");return client;}
export const Route = createFileRoute("/admin/marketing")({ head: adminHead("Marketing"), component: MarketingAdmin });

const select = "flex h-9 w-full rounded-md border border-input bg-background px-3 text-sm";
const toLocal = (v: string | null) => (v ? new Date(v).toISOString().slice(0, 16) : "");
const fromLocal = (v: string) => (v ? new Date(v).toISOString() : null);

async function uploadAsset(file: File) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) throw new Error("Use a JPG, PNG or WebP image.");
  if (file.size > 5 * 1024 * 1024) throw new Error("Image must be 5 MB or smaller.");
  const path = `${crypto.randomUUID()}.${file.name.split(".").pop()?.toLowerCase() || "jpg"}`;
  const { error } = await db().storage.from("marketing-assets").upload(path, file, { contentType: file.type });
  if (error) throw new Error(error.message);
  return path;
}

function ImageField({ label, value, size, onChange }: { label: string; value: string | null; size: string; onChange: (p: string | null) => void }) {
  const [busy, setBusy] = useState(false);
  return (
    <div className="space-y-2">
      <Label>{label} <span className="text-xs text-muted-foreground">({size})</span></Label>
      {value && <ProductImage bucket="marketing-assets" path={value} alt={label} className="h-24 rounded-md" />}
      <div className="flex gap-2">
        <Button type="button" variant="outline" size="sm" disabled={busy} asChild>
          <label className="cursor-pointer"><Upload />{busy ? "Uploading…" : "Upload"}
            <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={async (e) => {
              const f = e.target.files?.[0]; if (!f) return; setBusy(true);
              try { onChange(await uploadAsset(f)); } catch (err) { toast.error(err instanceof Error ? err.message : "Upload failed"); }
              setBusy(false); e.target.value = "";
            }} />
          </label>
        </Button>
        {value && <Button type="button" variant="ghost" size="sm" onClick={() => onChange(null)}><X />Remove</Button>}
      </div>
    </div>
  );
}

type BannerTable = "hero_banners" | "dynamic_banners";
type Banner = Tables<"hero_banners"> & Partial<Pick<Tables<"dynamic_banners">, "placement" | "animation_type" | "rotation_interval_ms" | "target_device">>;

const blankBanner = (dynamic: boolean): Partial<Banner> => ({
  title: "", subtitle: "", cta_label: "Shop now", link_url: "/shop", desktop_image_path: null, mobile_image_path: null,
  background_color: "#3d5a4a", is_active: false, starts_at: null, ends_at: null,
  ...(dynamic ? { placement: "homepage_full_width", animation_type: "fade", rotation_interval_ms: 5000, target_device: "all" } : { text_color: "#ffffff" }),
});

function BannerManager({ table }: { table: BannerTable }) {
  const dynamic = table === "dynamic_banners";
  const [rows, setRows] = useState<Banner[]>([]);
  const [form, setForm] = useState<Partial<Banner> | null>(null);
  const refresh = async () => {
    const { data, error } = await db().from(table).select("*").order("display_order");
    if (error) toast.error(error.message); else setRows((data ?? []) as Banner[]);
  };
  useEffect(() => { void refresh(); }, []);
  const up = <K extends keyof Banner>(k: K, v: Banner[K] | null) => setForm((f) => ({ ...f, [k]: v }));

  async function save(e: FormEvent) {
    e.preventDefault(); if (!form) return;
    if (!form.link_url?.startsWith("/") || form.link_url.startsWith("//")) return void toast.error("Link must be a page on this shop, starting with /");
    if (form.starts_at && form.ends_at && form.ends_at <= form.starts_at) return void toast.error("End date must be after start date");
    const { id, created_at: _c, ...payload } = form as Banner;
    const { error } = id
      ? await db().from(table).update(payload as never).eq("id", id)
      : await db().from(table).insert({ ...payload, display_order: rows.length } as never);
    if (error) return void toast.error(error.message);
    toast.success("Banner saved"); setForm(null); await refresh();
  }
  async function remove(id: string) {
    if (!confirm("Delete this banner?")) return;
    const { error } = await db().from(table).delete().eq("id", id);
    if (error) toast.error(error.message); else await refresh();
  }
  async function move(i: number, dir: -1 | 1) {
    const a = rows[i], b = rows[i + dir]; if (!a || !b) return;
    await db().from(table).update({ display_order: b.display_order } as never).eq("id", a.id);
    await db().from(table).update({ display_order: a.display_order } as never).eq("id", b.id);
    await refresh();
  }
  async function toggle(r: Banner) {
    const { error } = await db().from(table).update({ is_active: !r.is_active } as never).eq("id", r.id);
    if (error) toast.error(error.message); else await refresh();
  }
  const dims = dynamic ? DYNAMIC_PLACEMENTS[(form?.placement ?? "homepage_full_width") as DynamicPlacement] : { w: 1920, h: 600 };

  return (
    <div className="space-y-6">
      {!form ? <Button onClick={() => setForm(blankBanner(dynamic))}><Plus />New {dynamic ? "dynamic banner" : "hero banner"}</Button> : (
        <form onSubmit={save} className="grid gap-6 rounded-lg border p-5 lg:grid-cols-2">
          <div className="space-y-4">
            {dynamic && <div className="space-y-1.5"><Label>Placement</Label><select className={select} value={form.placement ?? ""} onChange={(e) => up("placement", e.target.value)}>{Object.entries(DYNAMIC_PLACEMENTS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</select></div>}
            <div className="space-y-1.5"><Label>Headline</Label><Input required maxLength={120} value={form.title ?? ""} onChange={(e) => up("title", e.target.value)} /></div>
            <div className="space-y-1.5"><Label>Subtitle</Label><Textarea maxLength={240} value={form.subtitle ?? ""} onChange={(e) => up("subtitle", e.target.value)} /></div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5"><Label>Button text</Label><Input maxLength={40} value={form.cta_label ?? ""} onChange={(e) => up("cta_label", e.target.value)} /></div>
              <div className="space-y-1.5"><Label>Link (e.g. /shop?category=girls)</Label><Input required value={form.link_url ?? ""} onChange={(e) => up("link_url", e.target.value)} /></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5"><Label>Background colour</Label><Input type="color" value={form.background_color ?? "#3d5a4a"} onChange={(e) => up("background_color", e.target.value)} /></div>
              {!dynamic && <div className="space-y-1.5"><Label>Text colour</Label><Input type="color" value={form.text_color ?? "#ffffff"} onChange={(e) => up("text_color", e.target.value)} /></div>}
              {dynamic && <div className="space-y-1.5"><Label>Show on</Label><select className={select} value={form.target_device ?? "all"} onChange={(e) => up("target_device", e.target.value)}><option value="all">All devices</option><option value="desktop">Desktop only</option><option value="mobile">Mobile only</option></select></div>}
            </div>
            {dynamic && <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5"><Label>Animation</Label><select className={select} value={form.animation_type ?? "fade"} onChange={(e) => up("animation_type", e.target.value)}><option value="fade">Fade</option><option value="slide">Slide</option><option value="none">None</option></select></div>
              <div className="space-y-1.5"><Label>Rotate every (seconds)</Label><Input type="number" min={2} max={30} value={(form.rotation_interval_ms ?? 5000) / 1000} onChange={(e) => up("rotation_interval_ms", Math.round(Number(e.target.value) * 1000))} /></div>
            </div>}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5"><Label>Starts</Label><Input type="datetime-local" value={toLocal(form.starts_at ?? null)} onChange={(e) => up("starts_at", fromLocal(e.target.value))} /></div>
              <div className="space-y-1.5"><Label>Ends</Label><Input type="datetime-local" value={toLocal(form.ends_at ?? null)} onChange={(e) => up("ends_at", fromLocal(e.target.value))} /></div>
            </div>
            <div className="flex items-center gap-3"><Switch checked={!!form.is_active} onCheckedChange={(v) => up("is_active", v)} /><span className="text-sm">{form.is_active ? "Active" : "Inactive"}</span></div>
          </div>
          <div className="space-y-4">
            <ImageField label="Desktop image" size={`${dims.w}×${dims.h}px`} value={form.desktop_image_path ?? null} onChange={(p) => up("desktop_image_path", p)} />
            <ImageField label="Mobile image" size="750×900px" value={form.mobile_image_path ?? null} onChange={(p) => up("mobile_image_path", p)} />
            <Label>Preview</Label>
            <div className="relative flex min-h-40 flex-col justify-center overflow-hidden rounded-lg p-6" style={{ backgroundColor: form.background_color ?? undefined, color: form.text_color ?? "#ffffff" }}>
              {form.desktop_image_path && <ProductImage bucket="marketing-assets" path={form.desktop_image_path} alt="" className="absolute inset-0 opacity-60" />}
              <div className="relative"><p className="text-2xl font-bold">{form.title || "Your headline"}</p><p className="text-sm">{form.subtitle}</p>{form.cta_label && <span className="mt-3 inline-block rounded-full bg-background px-4 py-1.5 text-sm text-foreground">{form.cta_label}</span>}</div>
            </div>
            <div className="flex gap-2"><Button type="submit">Save banner</Button><Button type="button" variant="ghost" onClick={() => setForm(null)}>Cancel</Button></div>
          </div>
        </form>
      )}
      <div className="overflow-x-auto"><table className="w-full text-sm">
        <thead><tr className="border-b text-left text-muted-foreground"><th className="p-2">Banner</th>{dynamic && <th className="p-2">Placement</th>}<th className="p-2">Status</th><th className="p-2">Schedule</th><th className="p-2 text-right">Actions</th></tr></thead>
        <tbody>{rows.length === 0 ? <tr><td colSpan={5} className="p-6 text-center text-muted-foreground">No banners yet.</td></tr> : rows.map((r, i) => (
          <tr key={r.id} className="border-b">
            <td className="p-2 font-medium">{r.title || "Untitled"}</td>
            {dynamic && <td className="p-2">{DYNAMIC_PLACEMENTS[r.placement as DynamicPlacement]?.label}</td>}
            <td className="p-2"><button className="flex items-center gap-2" onClick={() => void toggle(r)}><Switch checked={r.is_active} />{isLive(r) ? "Live" : r.is_active ? "Scheduled" : "Off"}</button></td>
            <td className="p-2 text-xs text-muted-foreground">{r.starts_at ? new Date(r.starts_at).toLocaleDateString() : "Now"} → {r.ends_at ? new Date(r.ends_at).toLocaleDateString() : "No end"}</td>
            <td className="p-2"><div className="flex justify-end gap-1">
              <Button size="icon" variant="ghost" title="Move up" disabled={i === 0} onClick={() => void move(i, -1)}><ArrowUp /></Button>
              <Button size="icon" variant="ghost" title="Move down" disabled={i === rows.length - 1} onClick={() => void move(i, 1)}><ArrowDown /></Button>
              <Button size="icon" variant="ghost" title="Edit" onClick={() => setForm(r)}><Pencil /></Button>
              <Button size="icon" variant="ghost" title="Delete" onClick={() => void remove(r.id)}><Trash2 /></Button>
            </div></td>
          </tr>))}</tbody>
      </table></div>
    </div>
  );
}

type Promo = Tables<"promotions">;
function PromotionManager() {
  const [rows, setRows] = useState<Promo[]>([]);
  const [products, setProducts] = useState<{ id: string; name: string; slug: string }[]>([]);
  const [form, setForm] = useState<Partial<Promo> | null>(null);
  const refresh = async () => {
    const [{ data, error }, { data: p }] = await Promise.all([
      db().from("promotions").select("*").order("placement").order("display_order"),
      db().from("products").select("id,name,slug").eq("status", "active").order("name"),
    ]);
    if (error) toast.error(error.message); else setRows(data ?? []);
    setProducts(p ?? []);
  };
  useEffect(() => { void refresh(); }, []);
  async function save(e: FormEvent) {
    e.preventDefault(); if (!form) return;
    if (form.placement === "featured_products" && !form.product_id) return void toast.error("Pick a product");
    const product = products.find((p) => p.id === form.product_id);
    const link = form.placement === "featured_products" && product ? `/product/${product.slug}` : form.link_url || "/shop";
    if (!link.startsWith("/") || link.startsWith("//")) return void toast.error("Link must start with /");
    const { id, created_at: _c, ...payload } = { ...form, link_url: link } as Promo;
    const peers = rows.filter((r) => r.placement === payload.placement).length;
    const { error } = id ? await db().from("promotions").update(payload).eq("id", id) : await db().from("promotions").insert({ ...payload, display_order: peers });
    if (error) return void toast.error(error.message);
    toast.success("Promotion saved"); setForm(null); await refresh();
  }
  async function remove(id: string) {
    if (!confirm("Delete this promotion?")) return;
    const { error } = await db().from("promotions").delete().eq("id", id);
    if (error) toast.error(error.message); else await refresh();
  }
  async function toggle(r: Promo) { await db().from("promotions").update({ is_active: !r.is_active }).eq("id", r.id); await refresh(); }
  const meta = PROMO_PLACEMENTS[(form?.placement ?? "featured_brands") as PromoPlacement];
  return (
    <div className="space-y-6">
      {form ? (
        <form onSubmit={save} className="grid gap-4 rounded-lg border p-5 md:grid-cols-2">
          <div className="space-y-1.5"><Label>Display section</Label><select className={select} value={form.placement} onChange={(e) => setForm({ ...form, placement: e.target.value })}>{Object.entries(PROMO_PLACEMENTS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</select><p className="text-xs text-muted-foreground">{meta.description}</p></div>
          {form.placement === "featured_products" ? (
            <div className="space-y-1.5"><Label>Product</Label><select className={select} value={form.product_id ?? ""} onChange={(e) => setForm({ ...form, product_id: e.target.value || null })}><option value="">Choose a published product</option>{products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
          ) : (
            <div className="space-y-1.5"><Label>Link</Label><Input value={form.link_url ?? ""} placeholder="/shop?category=girls" onChange={(e) => setForm({ ...form, link_url: e.target.value })} /></div>
          )}
          <div className="space-y-1.5"><Label>Title</Label><Input maxLength={80} value={form.title ?? ""} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
          <div className="space-y-1.5"><Label>Subtitle</Label><Input maxLength={140} value={form.subtitle ?? ""} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} /></div>
          <ImageField label="Image" size={`${meta.w}×${meta.h}px`} value={form.image_path ?? null} onChange={(p) => setForm({ ...form, image_path: p })} />
          <div className="flex items-center gap-3"><Switch checked={!!form.is_active} onCheckedChange={(v) => setForm({ ...form, is_active: v })} /><span className="text-sm">{form.is_active ? "Active" : "Inactive"}</span></div>
          <div className="flex gap-2"><Button type="submit">Save promotion</Button><Button type="button" variant="ghost" onClick={() => setForm(null)}>Cancel</Button></div>
        </form>
      ) : <Button onClick={() => setForm({ placement: "featured_brands", is_active: false, link_url: "/shop" })}><Plus />New promotion</Button>}
      {Object.entries(PROMO_PLACEMENTS).map(([key, m]) => (
        <section key={key}><h3 className="mb-2 font-semibold">{m.label}</h3>
          {rows.filter((r) => r.placement === key).length === 0 ? <p className="border-t py-4 text-sm text-muted-foreground">None yet.</p> : rows.filter((r) => r.placement === key).map((r) => (
            <div key={r.id} className="flex items-center gap-3 border-t py-3">
              <ProductImage bucket="marketing-assets" path={r.image_path} alt="" className="size-12 shrink-0 rounded" />
              <div className="min-w-0 flex-1"><p className="truncate font-medium">{r.title || products.find((p) => p.id === r.product_id)?.name || "Untitled"}</p><p className="truncate text-xs text-muted-foreground">{r.link_url}</p></div>
              <Switch checked={r.is_active} onCheckedChange={() => void toggle(r)} aria-label="Active" />
              <Button size="icon" variant="ghost" title="Edit" onClick={() => setForm(r)}><Pencil /></Button>
              <Button size="icon" variant="ghost" title="Delete" onClick={() => void remove(r.id)}><Trash2 /></Button>
            </div>))}
        </section>))}
    </div>
  );
}

function MarketingAdmin() {
  const allowed = useIsAdmin() === "allowed";
  return (
    <AdminGate title="Marketing">
      {allowed && (
        <Tabs defaultValue="banners">
          <TabsList className="mb-6"><TabsTrigger value="banners">Hero banners</TabsTrigger><TabsTrigger value="promotions">Promotions</TabsTrigger><TabsTrigger value="dynamic">Dynamic banners</TabsTrigger></TabsList>
          <TabsContent value="banners"><BannerManager table="hero_banners" /></TabsContent>
          <TabsContent value="promotions"><PromotionManager /></TabsContent>
          <TabsContent value="dynamic"><BannerManager table="dynamic_banners" /></TabsContent>
        </Tabs>
      )}
    </AdminGate>
  );
}
