export const slugify = (value: string) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export function paidTotals(orders: { currency: string; total_cents: number; payment_status: string; status: string }[]) {
  return orders.filter((o) => o.payment_status === "paid" && o.status !== "cancelled" && o.status !== "refunded").reduce<Record<string, { cents: number; orders: number }>>((totals, o) => {
    const prior = totals[o.currency] ?? { cents: 0, orders: 0 };
    totals[o.currency] = { cents: prior.cents + o.total_cents, orders: prior.orders + 1 };
    return totals;
  }, {});
}

export function csvText(rows: Record<string, unknown>[]) {
  const keys = Object.keys(rows[0] ?? {});
  const escape = (v: unknown) => { const text = String(v ?? ""); return '"' + (/^[=+@\-\t\r]/.test(text) ? "'" : "") + text.replace(/"/g, '""') + '"'; };
  return [keys.map(escape).join(","), ...rows.map((row) => keys.map((key) => escape(row[key])).join(","))].join("\r\n");
}
export function downloadCsv(name: string, rows: Record<string, unknown>[]) {
  const url = URL.createObjectURL(new Blob([csvText(rows)], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a"); link.href = url; link.download = name; link.click(); URL.revokeObjectURL(url);
}

/** A category cannot be moved under itself or any of its descendants. */
export function canUseCategoryParent(categories:{id:string;parent_id:string|null}[],id:string,parent:string|null):boolean{
  const seen=new Set<string>();
  let current=parent;
  while(current){
    if(current===id||seen.has(current))return false;
    seen.add(current);
    const node=categories.find(c=>c.id===current);
    if(!node)return false;
    current=node.parent_id;
  }
  return true;
}
