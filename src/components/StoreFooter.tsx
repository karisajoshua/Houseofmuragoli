import { useEffect, useState } from "react";
import { HOME_DEFAULTS, loadHomeContent } from "@/lib/homeContent";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, Instagram, Facebook, Mail } from "lucide-react";
import Brand from "@/components/Brand";
const groups = [{ title: "Shop", links: [["Men", "/shop?category=men"], ["Women", "/shop?category=women"], ["Unisex", "/shop?category=unisex"], ["Accessories", "/shop?category=accessories"], ["Collections", "/shop"]] }, { title: "About", links: [["Our Heritage", "/our-roots"], ["Our Story", "/about"], ["Custom Orders", "/custom-orders"]] }, { title: "Customer Care", links: [["Contact Us", "/contact"], ["Delivery & Returns", "/help/delivery"], ["Size Guide", "/help/size"], ["FAQs", "/help/faq"], ["My Account", "/account"], ["My Orders", "/account/orders"], ["Shopping Bag", "/cart"]] }];
export default function StoreFooter() {
  const path = useRouterState({ select: s => s.location.pathname });
  const [footer, setFooter] = useState(HOME_DEFAULTS.footer);
  useEffect(() => { void loadHomeContent().then(c => setFooter(c.footer)); }, [path]);
  if (path.startsWith("/admin")) return null;
  return <footer className="hom-footer"><div className="hom-footer-main hom-container"><div className="hom-footer-brand"><Brand dark /><div className="hom-socials"><a href={footer.instagram || "https://www.instagram.com/houseofmulogoli.ke/"} aria-label="Instagram" target="_blank" rel="noopener noreferrer"><Instagram size={19} /></a><a href={footer.facebook || "/contact"} aria-label="Facebook"><Facebook size={19} /></a><a href="mailto:houseofmulogoli@gmail.com" aria-label="Email"><Mail size={19} /></a>{(["tiktok", "pinterest"] as const).filter(key => /^https:\/\//i.test(footer[key])).map(key => <a key={key} href={footer[key]} target="_blank" rel="noopener noreferrer">{key}</a>)}</div></div>{groups.map(group => <section key={group.title}><h2>{group.title}</h2><ul>{group.links.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul></section>)}<section className="hom-footer-invite"><h2>{footer.heading}</h2><p>{footer.description}</p><Link to="/contact" className="hom-footer-cta">{footer.button.trim() || "Get in touch"}<ArrowRight size={19} /></Link></section></div><div className="hom-footer-bottom hom-container"><p>© {new Date().getFullYear()} House of Mulagoli. All Rights Reserved.</p><div><a href="/help/privacy">Privacy Policy</a><a href="/help/terms">Terms of Service</a></div></div></footer>;
}
