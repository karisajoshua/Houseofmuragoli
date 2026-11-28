import { useState } from "react";
import { HOUSES, teeTotal, whatsappOrder } from "../lib/heritage";
export default function HeritageOrder({ initialHouse = HOUSES[0] }: {initialHouse?: typeof HOUSES[number]}) {
 const [house,setHouse]=useState(initialHouse);
 const [subclan,setSubclan]=useState(""); const [town,setTown]=useState(""); const [colour,setColour]=useState(""); const [size,setSize]=useState(""); const [quantity,setQuantity]=useState(1);
 const [name,setName]=useState(""); const [phone,setPhone]=useState(""); const [notes,setNotes]=useState("");
 const total=teeTotal(quantity);
 const field="w-full border border-[#b69755]/50 bg-white p-3 text-[#181815]";
 return <form className="grid gap-4 bg-[#f5f0e6] p-6 text-[#181815]" onSubmit={e=>{e.preventDefault(); window.location.assign(whatsappOrder({house,subclan,town,colour,size,quantity,notes:[`Customer: ${name}`,`Phone: ${phone}`,notes].filter(Boolean).join("\n")}));}}>
 <h2 className="font-serif text-3xl">Wear your name.</h2>
 <label>Your name<input required autoComplete="name" className={field} value={name} onChange={e=>setName(e.target.value)}/></label><label>Phone number<input required type="tel" autoComplete="tel" className={field} value={phone} onChange={e=>setPhone(e.target.value)}/></label><label>House<select className={field} value={house} onChange={e=>setHouse(e.target.value as typeof HOUSES[number])}>{HOUSES.map(h=><option key={h}>{h}</option>)}</select></label>
 <label>Subclan<input className={field} value={subclan} onChange={e=>setSubclan(e.target.value)}/></label>
 <label>Custom name or home town<input className={field} value={town} onChange={e=>setTown(e.target.value)}/></label>
 <label>Preferred colour<input required className={field} value={colour} onChange={e=>setColour(e.target.value)} placeholder="Any colour"/></label>
 <label>Size requested<input required className={field} value={size} onChange={e=>setSize(e.target.value)} placeholder="Confirm fit with us"/></label>
 <label>Quantity<input required type="number" min={1} max={10000} step={1} className={field} value={quantity} onChange={e=>setQuantity(Math.max(1,Math.min(10000,Math.floor(Number(e.target.value)||1))))}/></label>
 <label>Extra notes<textarea className={field} value={notes} onChange={e=>setNotes(e.target.value)}/></label><a href="/help/size" className="underline">Size guide</a><p>Subtotal: KES {total.subtotal.toLocaleString("en-KE")}</p><p>Discount: KES {total.discount.toLocaleString("en-KE")}</p><strong>Estimated total: KES {total.total.toLocaleString("en-KE")}</strong>
 <p className="text-sm">Delivery, availability, fit and rare-colour pricing are confirmed before payment.</p>
 <button className="bg-[#304737] p-4 text-white" type="submit">Order on WhatsApp</button></form>;
}
