import { createFileRoute, Link } from "@tanstack/react-router";
import { useCart } from "@/components/CartProvider";
import {cartDiscount} from "@/lib/cartDiscount";
import {money} from "@/lib/money";
import { CartItems } from "@/components/CartContents";
import { cartWhatsappOrder } from "@/lib/cartWhatsapp";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Arrange your order | House of Mulogoli" }, { name: "robots", content: "noindex,follow" }] }),
  component: Checkout,
});

function Checkout() {
  const { items } = useCart();
  return <main className="mx-auto max-w-3xl px-5 py-14">
    <h1 className="mb-6 font-serif text-4xl">Arrange your order</h1>
    {items.length ? <>
      <CartItems />
      {cartDiscount(items)>0&&<p className="my-4 font-semibold">5% tee discount: − {money(cartDiscount(items),"KES")}</p>}
      <p className="my-6 leading-relaxed">Send your bag to us on WhatsApp to confirm stock, discounts, delivery and the final price. Payment is arranged directly after confirmation.</p>
      <a className="hom-button" href={cartWhatsappOrder(items)}>Continue on WhatsApp</a>
      <Link to="/cart" className="ml-5 inline-block py-3 underline">Back to your bag</Link>
    </> : <div className="space-y-5"><p>Your bag is empty.</p><Link to="/shop" className="hom-button">Explore the collection</Link></div>}
  </main>;
}
