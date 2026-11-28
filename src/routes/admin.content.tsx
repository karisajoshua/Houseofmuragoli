import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import AdminGate, { adminHead } from "@/components/admin/AdminGate";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useIsAdmin } from "@/hooks/useAuth";
import { HOME_DEFAULTS, HOME_LABELS, loadHomeContent, useImageUrl, type HomeContent, type HomeKey } from "@/lib/homeContent";
import type { Json } from "@/integrations/supabase/types";

export const Route = createFileRoute("/admin/content")({ head: adminHead("Storefront content"), component: ContentPage });

const input = "mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm";
const pretty = (k: string) => k.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase());

function ImagePicker({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const url = useImageUrl(value);
  const [busy, setBusy] = useState(false);
  async function upload(file: File): Promise<void> {
    if (!/^image\/(jpeg|png|webp)$/.test(file.type)) { toast.error("Use a JPG, PNG or WebP image."); return; }
    if (file.size > 8 * 1024 * 1024) { toast.error("Image must be 8 MB or smaller."); return; }
    if(!supabase)return;
    setBusy(true);
    const path = `home/${crypto.randomUUID()}.${file.name.split(".").pop()?.toLowerCase() || "jpg"}`;
    const { error } = await supabase.storage.from("marketing-assets").upload(path, file, { contentType: file.type });
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    onChange(path);
  }
  return (
    <div className="mt-1 flex items-center gap-3">
      <div className="h-16 w-24 shrink-0 overflow-hidden rounded border bg-muted">{url && <img src={url} alt="" className="h-full w-full object-cover" />}</div>
      <label className="cursor-pointer text-sm font-medium text-primary underline">{busy ? "Uploading…" : "Change picture"}
        <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" disabled={busy} onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
      </label>
      {value && <button type="button" className="text-xs text-muted-foreground underline" onClick={() => onChange("")}>Remove</button>}
    </div>
  );
}

function Editor({ name, value, onChange }: { name: string; value: unknown; onChange: (v: unknown) => void }) {
  if (typeof value === "boolean") return <label className="flex items-center gap-3 text-sm"><input type="checkbox" checked={value} onChange={e=>onChange(e.target.checked)}/>{pretty(name)}</label>;
  if (typeof value === "string") {
    const isImg = /image/.test(name);
    return <label className="block text-sm font-medium">{pretty(name)}{isImg ? <ImagePicker value={value} onChange={onChange} /> : value.length > 60 ? <textarea className={input} rows={3} value={value} onChange={(e) => onChange(e.target.value)} /> : <input className={input} value={value} onChange={(e) => onChange(e.target.value)} />}</label>;
  }
  if (Array.isArray(value) && name === "section_order") { const move=(i:number,j:number)=>{if(j<0||j>=value.length)return;const next=[...value];[next[i],next[j]]=[next[j],next[i]];onChange(next)};return <div className="space-y-2"><p className="font-semibold">Homepage section order</p>{value.map((v,i)=><div key={String(v)} draggable onDragStart={e=>e.dataTransfer.setData("text/plain",String(i))} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();const from=Number(e.dataTransfer.getData("text/plain"));if(Number.isInteger(from)&&from>=0&&from<value.length)move(from,i)}} className="flex items-center gap-3 rounded border p-3"><span className="flex-1">{pretty(String(v))}</span><Button type="button" variant="outline" size="sm" aria-label={`Move ${pretty(String(v))} up`} disabled={i===0} onClick={()=>move(i,i-1)}>↑</Button><Button type="button" variant="outline" size="sm" aria-label={`Move ${pretty(String(v))} down`} disabled={i===value.length-1} onClick={()=>move(i,i+1)}>↓</Button></div>)}</div>; }
  if (Array.isArray(value)) {
    const strings = typeof value[0] === "string" || /images$/.test(name);
    return (
      <div className="space-y-3"><p className="text-sm font-semibold">{pretty(name)}</p>
        <div className={strings ? "grid gap-3 sm:grid-cols-2" : "grid gap-3 md:grid-cols-2"}>
          {value.map((item, i) => (
            <div key={i} className="space-y-2 rounded-lg border bg-card p-3">
              {strings ? <><p className="text-xs text-muted-foreground">Picture {i + 1}</p><ImagePicker value={item as string} onChange={(v) => onChange(value.map((x, j) => (j === i ? v : x)))} /><button type="button" className="text-xs underline" onClick={() => onChange(value.filter((_, j) => j !== i))}>Delete slide</button></>
                : <Editor name={`Item ${i + 1}`} value={item} onChange={(v) => onChange(value.map((x, j) => (j === i ? v : x)))} />}
            </div>
          ))}
        </div>
        {strings && <Button type="button" variant="outline" size="sm" onClick={() => onChange([...value, ""])}>Add slide picture</Button>}
      </div>
    );
  }
  if (value && typeof value === "object") {
    return <div className="space-y-3">{Object.entries(value).map(([k, v]) => <Editor key={k} name={k} value={v} onChange={(nv) => onChange({ ...(value as object), [k]: nv })} />)}</div>;
  }
  return null;
}

function ContentPage() {
  const allowed = useIsAdmin() === "allowed";
  const [content, setContent] = useState<HomeContent | null>(null);
  const [key, setKey] = useState<HomeKey>("hero");
  const [saving, setSaving] = useState(false);
  const [loadError,setLoadError]=useState("");
  useEffect(() => { if (!allowed)return;let live=true;loadHomeContent({strict:true}).then(c=>{if(live)setContent(c)}).catch(e=>{if(live)setLoadError(String(e.message))});return()=>{live=false}; }, [allowed]);
  async function save() {
    if (!content || !supabase || !allowed) return;
    setSaving(true);
    const { error } = await supabase.from("home_content").upsert({ key, data: content[key] as unknown as Json, updated_at: new Date().toISOString() });
    setSaving(false);
    error ? toast.error(error.message) : toast.success("Saved — storefront content is updated.");
  }
  return (
    <AdminGate title="Website content">
      <p className="mb-4 text-sm text-muted-foreground">Change the words and pictures on the homepage. Pick a section, edit, then save.</p>
      <div className="mb-6 flex flex-wrap gap-2">{(Object.keys(HOME_DEFAULTS) as HomeKey[]).filter(k=>!["ages","featured","promos","collections","help"].includes(k)).map((k) => <Button key={k} size="sm" variant={k === key ? "default" : "outline"} onClick={() => setKey(k)}>{HOME_LABELS[k]}</Button>)}</div>
      {loadError ? <p role="alert">{loadError}</p> : !content ? <p>Loading…</p> : (
        <div className="space-y-5">
          <Editor name={HOME_LABELS[key]} value={content[key]} onChange={(v) => setContent({ ...content, [key]: v } as HomeContent)} />
          <div className="sticky bottom-0 flex gap-2 border-t bg-background py-3">
            <Button onClick={save} disabled={saving}>{saving ? "Saving…" : "Save section"}</Button>
            <Button variant="outline" onClick={() => setContent({ ...content, [key]: HOME_DEFAULTS[key] } as HomeContent)}>Reset to original</Button>
          </div>
        </div>
      )}
    </AdminGate>
  );
}

