import { WHATSAPP } from "../lib/heritage";
import { MessageCircle } from "lucide-react";
export default function HeritageWhatsApp(){return <a href={"https://wa.me/"+WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="Contact House of Mulogoli on WhatsApp" className="hom-whatsapp"><MessageCircle size={22}/> <span>WhatsApp</span></a>}
