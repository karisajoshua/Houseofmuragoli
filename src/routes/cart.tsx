import { createFileRoute, Link } from "@tanstack/react-router";
import { useCart } from "@/components/CartProvider";
import {CartItems,CartSummary} from "@/components/CartContents";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your shopping bag | Leo's" },
      {name:"robots",content:"noindex,follow"},
      { name: "description", content: "Review the items in your Leo's shopping bag." },
      { property: "og:title", content: "Your shopping bag | Leo's" },
      { property: "og:description", content: "Review the items in your Leo's shopping bag." },
    ],
  }),
  component: CartPage,
});

function CartPage(){
 const {items,count}=useCart();
 return <main className="mx-auto max-w-[1240px] px-4 py-10 text-[#172453] md:px-8"><nav className="mb-5 text-xs"><Link to="/">Home</Link> / Shopping bag</nav><h1 className="mb-8 text-3xl font-bold">Your shopping bag ({count})</h1>{!items.length?<div className="bg-[#fff8ef] p-10 text-center"><p>Your bag is empty.</p><Link to="/shop" className="mt-5 inline-block bg-[#172453] px-6 py-3 text-white">Continue shopping</Link></div>:<div className="grid items-start gap-8 lg:grid-cols-[2fr_1fr]"><section><CartItems/><Link to="/shop" className="mt-6 inline-block underline">Continue shopping</Link></section><aside className="bg-[#fff8ef] p-6"><h2 className="mb-6 text-xl font-bold">Order summary</h2><CartSummary/></aside></div>}</main>
}

