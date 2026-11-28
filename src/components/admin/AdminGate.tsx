import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { useIsAdmin } from "@/hooks/useAuth";
import { FolderTree, PanelsTopLeft, Image, Megaphone, LayoutDashboard, Boxes, ShoppingBag, Users, Store, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarHeader, SidebarMenu,
  SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger,
} from "@/components/ui/sidebar";

const items = [
 {title:'Products',url:'/admin/products',icon:Boxes},
 {title:'Reviews',url:'/admin/reviews',icon:ShoppingBag},
  {title:'Houses & subclans',url:'/admin/categories',icon:FolderTree},
  {title:'Website CMS',url:'/admin/content',icon:PanelsTopLeft},
  {title:'Media library',url:'/admin/media',icon:Image},
  {title:'Marketing',url:'/admin/marketing',icon:Megaphone},
  { title: "Overview", url: "/admin", icon: LayoutDashboard },
  { title: "Inventory", url: "/admin/inventory", icon: Boxes },
  { title: "Orders", url: "/admin/orders", icon: ShoppingBag },
  { title: "Customers", url: "/admin/customers", icon: Users },
] as const;

function AdminSidebar() {
  const path = useRouterState({ select: (r) => r.location.pathname });
  const active = (url: string) => (url === "/admin" ? path === "/admin" || path === "/admin/" : path.startsWith(url));
  return (
    <Sidebar collapsible="icon" className="absolute h-full">
      <SidebarHeader>
        <div className="flex items-center gap-2 px-2 py-3 text-base font-extrabold tracking-tight"><Store className="size-5 shrink-0 text-primary" /><span className="truncate group-data-[collapsible=icon]:hidden">House of Mulogoli admin</span></div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup><SidebarGroupContent><SidebarMenu>
          {items.map((i) => (
            <SidebarMenuItem key={i.url}>
              <SidebarMenuButton asChild isActive={active(i.url)} tooltip={i.title}>
                <Link to={i.url}><i.icon /><span>{i.title}</span></Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu></SidebarGroupContent></SidebarGroup>
      </SidebarContent>
      <SidebarFooter><SidebarMenu><SidebarMenuItem>
        <SidebarMenuButton asChild tooltip="Back to shop"><Link to="/"><ArrowLeft /><span>Back to shop</span></Link></SidebarMenuButton>
      </SidebarMenuItem></SidebarMenu></SidebarFooter>
    </Sidebar>
  );
}

export default function AdminGate({ title, children }: { title: string; back?: boolean; children: ReactNode }) {
  const state = useIsAdmin();
  return (
    <SidebarProvider className="admin-theme relative min-h-[calc(100svh-4rem)] border-t bg-background text-foreground">
      <AdminSidebar />
      <div className="flex w-full min-w-0 flex-col">
        <div className="flex h-14 items-center gap-3 border-b bg-card px-4 md:px-8"><SidebarTrigger title="Toggle admin menu" /><span className="text-sm font-semibold text-muted-foreground">Store administration</span></div>
        <main className="min-w-0 px-4 py-6 md:px-8">
          <h1 className="mb-7 text-2xl font-extrabold tracking-tight text-foreground md:text-3xl">{title}</h1>
          {state === "loading" ? <p role="status">Checking access…</p> : state === "denied" ? (
            <div className="border-t py-8"><p>Administrator access required.</p><Button asChild className="mt-4"><Link to="/account">Sign in</Link></Button></div>
          ) : children}
        </main>
      </div>
    </SidebarProvider>
  );
}

export const adminHead = (title: string) => () => ({
  meta: [
    { title: `${title} | House of Mulogoli admin` },
    { name: "description", content: `House of Mulogoli admin: ${title.toLowerCase()}.` },
    { property: "og:title", content: `${title} | House of Mulogoli admin` },
    { property: "og:description", content: `House of Mulogoli admin: ${title.toLowerCase()}.` },
    { name: "robots", content: "noindex" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ],
});
