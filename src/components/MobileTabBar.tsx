import { Link, useRouterState } from "@tanstack/react-router";
import { useCart } from "@/components/CartProvider";

export default function MobileTabBar() {
  const { count } = useCart();
  const path = useRouterState({ select: (s) => s.location.pathname });
  if (path.startsWith("/admin")) return null;
  const tab = (to: string, icon: string, label: string, active: boolean, extra?: React.ReactNode) => (
    <Link to={to} className={"hom-tab" + (active ? " is-active" : "")} aria-current={active ? "page" : undefined}>
      <span className="hom-tab-icon" aria-hidden="true">{icon}{extra}</span>
      <span className="hom-tab-label">{label}</span>
    </Link>
  );
  return (
    <nav className="hom-tabbar" aria-label="App navigation">
      {tab("/", "⌂", "Home", path === "/")}
      {tab("/shop", "▦", "Shop", path.startsWith("/shop") || path.startsWith("/product"))}
      {tab("/search", "⌕", "Search", path.startsWith("/search"))}
      {tab("/cart", "♧", "Bag", path.startsWith("/cart") || path.startsWith("/checkout"),
        count > 0 ? <span className="hom-tab-badge">{count}</span> : null)}
      {tab("/custom-orders", "✎", "Custom", path.startsWith("/custom-orders"))}
    </nav>
  );
}
