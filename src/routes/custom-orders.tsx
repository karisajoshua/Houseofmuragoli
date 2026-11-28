import { createFileRoute } from "@tanstack/react-router";
import { HOUSES } from "../lib/heritage";
import HeritageOrder from "../components/HeritageOrder";
export const Route = createFileRoute("/custom-orders")({validateSearch: (s: Record<string,unknown>) => ({house: HOUSES.find(h=>h===s["house"])}), component: CustomOrders});
function CustomOrders(){const {house}=Route.useSearch();return <main className="mx-auto max-w-3xl px-5 py-16"><h1 className="font-serif text-5xl text-[#304737]">Your clan. Your colour.</h1><p className="my-6">Your clan, your colour, your home town. We print what you want. For weddings, funerals, reunions and church groups.</p><HeritageOrder key={house ?? "default"} initialHouse={house ?? HOUSES[0]}/></main>}
