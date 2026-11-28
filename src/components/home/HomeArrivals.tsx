import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import ProductCard, { productCardSelect, type CardProduct } from "@/components/ProductCard";
import { supabase } from "@/integrations/supabase/client";

const previews = [{"name":"Avakizungu Tee","image":"signature-tee","category":"avakizungu"},{"name":"Avakirima Tee","image":"roots-tee","category":"avakirima"},{"name":"Avamavi Tee","image":"signature-tee","category":"avamavi"},{"name":"Avasaali Tee","image":"roots-tee","category":"avasaali"}];
export default function HomeArrivals() {
  const [products, setProducts] = useState<CardProduct[]>([]);
  useEffect(() => {
    if (!supabase) return;
    let live = true;
    void supabase.from("products").select(productCardSelect).eq("status", "active").order("created_at", { ascending: false }).limit(4).then(({ data }) => { if (live) setProducts(data ?? []); });
    return () => { live = false; };
  }, []);
  return <section className="hom-arrivals hom-container"><div className="hom-section-title"><p>The House Essentials</p><h2>{products.length ? "New Arrivals" : "Collection Preview"}</h2></div><div className="hom-arrival-grid">{products.length ? products.map(product => <ProductCard key={product.id} product={product} />) : previews.map(item => <Link to="/custom-orders" search={{ house: item.name.replace(" Tee","") as "Avakizungu"|"Avakirima"|"Avamavi"|"Avasaali" }} key={item.name} className="hom-preview"><img src={`/images/products/${item.image}.webp`} alt={`${item.name} design concept`} width="600" height="600" loading="lazy" /><h3>{item.name}</h3><span>KES 1,500 · Customize <ArrowRight size={14} /></span></Link>)}</div>{!products.length && <p className="hom-preview-note">Design concepts. Confirm current styles and availability with us.</p>}<Link to="/shop" className="hom-button hom-button-outline">View all products</Link></section>;
}
