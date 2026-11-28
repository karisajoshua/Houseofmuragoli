import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import ProductCard, { productCardSelect, type CardProduct } from "@/components/ProductCard";
import { supabase } from "@/integrations/supabase/client";

const previews = [
  { name: "The Signature Tee", image: "signature-tee", category: "men" },
  { name: "The Heritage Hoodie", image: "heritage-hoodie", category: "unisex" },
  { name: "The Roots Tee", image: "roots-tee", category: "women" },
  { name: "The House Cap", image: "house-cap", category: "accessories" },
];
export default function HomeArrivals() {
  const [products, setProducts] = useState<CardProduct[]>([]);
  useEffect(() => {
    if (!supabase) return;
    let live = true;
    void supabase.from("products").select(productCardSelect).eq("status", "active").order("created_at", { ascending: false }).limit(4).then(({ data }) => { if (live) setProducts(data ?? []); });
    return () => { live = false; };
  }, []);
  return <section className="hom-arrivals hom-container"><div className="hom-section-title"><p>The House Essentials</p><h2>{products.length ? "New Arrivals" : "Collection Preview"}</h2></div><div className="hom-arrival-grid">{products.length ? products.map(product => <ProductCard key={product.id} product={product} />) : previews.map(item => <Link to="/shop" search={{ category: item.category }} key={item.name} className="hom-preview"><img src={`/images/products/${item.image}.webp`} alt={`${item.name} design concept`} width="600" height="600" loading="lazy" /><h3>{item.name}</h3><span>Explore collection <ArrowRight size={14} /></span></Link>)}</div>{!products.length && <p className="hom-preview-note">Design concepts. Confirm current styles and availability with us.</p>}<Link to="/shop" className="hom-button hom-button-outline">View all products</Link></section>;
}
