import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

/** Product photos live in a private bucket; display via short-lived signed URLs. */
export default function ProductImage({
  path,
  alt,
  className = "",
  bucket = "product-images",
}: {
  bucket?: "product-images" | "marketing-assets";
  path?: string | null;
  alt: string;
  className?: string;
}) {
  const [url, setUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    setUrl(null);
    setFailed(false);
    if (!path || path.startsWith("/") || path.includes("..") || !supabase) return;
    let live = true;
    supabase.storage
      .from(bucket)
      .createSignedUrl(path, 3600)
      .then(({ data }) => live && setUrl(data?.signedUrl ?? null));
    return () => {
      live = false;
    };
  }, [path, bucket]);
  return (
    <div className={"overflow-hidden bg-brand-cream " + className}>
      {url && !failed ? (
        <img src={url} alt={alt} loading="lazy" className="h-full w-full object-cover" onError={() => setFailed(true)} />
      ) : (
        <div className="flex h-full min-h-40 items-center justify-center text-5xl text-brand-rose/40" role="img" aria-label={alt}>
          ✦
        </div>
      )}
    </div>
  );
}
