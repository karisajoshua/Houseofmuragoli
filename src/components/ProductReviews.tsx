import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth, useIsAdmin } from "@/hooks/useAuth";
import { ratingSummary } from "@/lib/reviews";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

type Review = { id: string; author_name: string; rating: number; body: string; source: string; country: string | null; is_hidden: boolean; user_id: string | null; created_at: string };

function Stars({ value, size = 16 }: { value: number; size?: number }) {
  return <span className="inline-flex text-brand-gold" aria-label={`${value} out of 5 stars`}>{[1, 2, 3, 4, 5].map((n) => <Star key={n} width={size} height={size} className={n <= Math.round(value) ? "fill-current" : "opacity-30"} />)}</span>;
}

export default function ProductReviews({ productId }: { productId: string }) {
  const { user } = useAuth();
  const isAdmin = useIsAdmin() === "allowed";
  const [reviews, setReviews] = useState<Review[]>([]);
  const [canReview, setCanReview] = useState(false);
  const [rating, setRating] = useState(5);
  const [body, setBody] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);

  const load = async () => {
    if (!supabase) return;
    const { data } = await supabase.from("product_reviews").select("*").eq("product_id", productId).order("created_at", { ascending: false });
    setReviews((data ?? []) as Review[]);
  };
  useEffect(() => { void load(); }, [productId]);
  useEffect(() => {
    if (!user || !supabase) { setCanReview(false); return; }
    void supabase.rpc("has_purchased", { _user_id: user.id, _product_id: productId }).then(({ data }) => setCanReview(!!data));
  }, [user?.id, productId]);

  const visible = reviews.filter((r) => !r.is_hidden);
  const { average, count } = ratingSummary(visible);
  const mine = user && reviews.find((r) => r.user_id === user.id);

  const submit = async () => {
    if (!supabase || !user) return;
    if (!body.trim()) return void toast.error("Please write a few words.");
    setBusy(true);
    const { error } = await supabase.from("product_reviews").insert({ product_id: productId, user_id: user!.id, rating, body: body.trim().slice(0, 2000), author_name: (name.trim() || user!.email?.split("@")[0] || "Customer").slice(0, 60) });
    setBusy(false);
    if (error) return void toast.error("Could not post your review.");
    setBody(""); toast.success("Thanks for your review!"); void load();
  };
  const toggleHide = async (r: Review) => { if (!supabase) return; await supabase.from("product_reviews").update({ is_hidden: !r.is_hidden }).eq("id", r.id); void load(); };
  const remove = async (r: Review) => { if (!supabase) return; await supabase.from("product_reviews").delete().eq("id", r.id); void load(); };

  return (
    <section className="mx-auto max-w-6xl px-5 pb-16" aria-labelledby="reviews-h">
      <div className="mb-6 flex flex-wrap items-center gap-3 border-t pt-10">
        <h2 id="reviews-h" className="font-serif text-2xl text-brand-forest">Reviews</h2>
        {count > 0 && <><Stars value={average} /><span className="text-sm text-muted-foreground">{average} · {count} review{count === 1 ? "" : "s"}</span></>}
      </div>

      {user && canReview && !mine && (
        <div className="mb-8 space-y-3 rounded-lg border p-4">
          <p className="font-semibold">Write a review</p>
          <div className="flex gap-1">{[1, 2, 3, 4, 5].map((n) => <button key={n} type="button" aria-label={`${n} stars`} onClick={() => setRating(n)} className="p-1 text-brand-gold"><Star width={24} height={24} className={n <= rating ? "fill-current" : "opacity-30"} /></button>)}</div>
          <Input placeholder="Your name (optional)" maxLength={60} value={name} onChange={(e) => setName(e.target.value)} />
          <Textarea placeholder="How did it fit? How's the quality?" maxLength={2000} value={body} onChange={(e) => setBody(e.target.value)} />
          <Button disabled={busy} onClick={submit}>{busy ? "Posting…" : "Post review"}</Button>
        </div>
      )}
      {!user && <p className="mb-6 text-sm text-muted-foreground">Bought this? Sign in to leave a review.</p>}
      {user && !canReview && !mine && <p className="mb-6 text-sm text-muted-foreground">Only customers who bought this item can review it.</p>}

      {reviews.length === 0 ? <p className="text-muted-foreground">No reviews yet.</p> : (
        <ul className="space-y-5">
          {reviews.filter((r) => !r.is_hidden || isAdmin).map((r) => (
            <li key={r.id} className={`border-b pb-5 ${r.is_hidden ? "opacity-50" : ""}`}>
              <div className="flex flex-wrap items-center gap-2"><Stars value={r.rating} size={14} /><span className="font-semibold">{r.author_name}</span>{r.country && <span className="text-xs text-muted-foreground">{r.country}</span>}<span className="rounded bg-muted px-2 py-0.5 text-xs">{r.source==="imported"?"Imported review":"Customer review"}</span><span className="text-xs text-muted-foreground">{new Date(r.created_at).toLocaleDateString()}</span></div>
              <p className="mt-2 leading-7">{r.body}</p>
              {isAdmin && <div className="mt-2 flex gap-2"><Button size="sm" variant="outline" onClick={() => toggleHide(r)}>{r.is_hidden ? "Show" : "Hide"}</Button><Button size="sm" variant="outline" onClick={() => remove(r)}>Delete</Button></div>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

