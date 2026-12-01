import AdminHeader from "@/components/admin/AdminHeader";
import SidebarNav, { type SidebarNavItem } from "@/components/ui/SidebarNav";

const adminNavItems: SidebarNavItem[] = [
  { href: "/admin", label: "Dashboard", exact: true },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/products", label: "Products", exact: true },
  { href: "/admin/products/new", label: "Add Product", exact: true },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <AdminHeader />

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6 md:flex-row">
        <aside
          aria-label="Admin navigation"
          className="w-full shrink-0 space-y-4 border-b border-zinc-200 pb-6 md:w-56 md:border-b-0 md:border-r md:pb-0 md:pr-6"
        >
          <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
            Admin Navigation
          </p>
          <SidebarNav items={adminNavItems} ariaLabel="Admin sections" />
        </aside>

        <section className="min-w-0 flex-1">{children}</section>
      </div>
    </div>
  );
}

