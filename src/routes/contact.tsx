import { createFileRoute } from "@tanstack/react-router";
import { WHATSAPP, CONTACT_EMAIL } from "../lib/heritage";
export const Route = createFileRoute("/contact")({component: Contact});
function Contact(){return <main className="mx-auto max-w-3xl px-5 py-16"><h1 className="font-serif text-5xl text-[#304737]">Contact</h1><div className="mt-8 grid gap-5"><a href={"https://wa.me/"+WHATSAPP}>WhatsApp: 0708 104 701</a><a href={"mailto:"+CONTACT_EMAIL}>{CONTACT_EMAIL}</a><a href="https://www.instagram.com/houseofmulogoli.ke/">Instagram: @houseofmulogoli.ke</a><a href="https://www.tiktok.com/@houseofmulogoli">TikTok: @houseofmulogoli</a><p>Facebook: House of Mulogoli</p></div></main>}
