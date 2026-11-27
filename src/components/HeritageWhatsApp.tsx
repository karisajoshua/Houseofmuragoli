import { WHATSAPP } from "../lib/heritage";
import { MessageCircle } from "lucide-react";
export default function HeritageWhatsApp(){return <a href={"https://wa.me/"+WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="Contact House of Mulogoli on WhatsApp" className="fixed bottom-20 right-5 z-50 flex items-center gap-2 rounded-full bg-[#304737] px-4 py-3 text-white shadow-lg md:bottom-6"><MessageCircle size={22}/> <span>WhatsApp</span></a>}
