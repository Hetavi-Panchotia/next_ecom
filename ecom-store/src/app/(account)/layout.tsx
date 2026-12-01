import SidebarNav, { type SidebarNavItem } from "@/components/ui/SidebarNav";

const accountNavItems: SidebarNavItem[] = [
  { href: "/orders", label: "My Orders" },
  { href: "/wishlist", label: "Wishlist", exact: true },
  { href: "/checkout", label: "Checkout", exact: true },
];

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6 md:flex-row">
      <aside
        aria-label="Account navigation"
        className="w-full shrink-0 space-y-4 border-b border-zinc-200 pb-6 md:w-56 md:border-b-0 md:border-r md:pb-0 md:pr-6"
      >
        <div className="border-b border-zinc-200 pb-3">
          <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
            Customer Account
          </p>
          <p className="mt-1 text-sm font-semibold text-zinc-900">
            Account Menu
          </p>
        </div>

        <SidebarNav items={accountNavItems} ariaLabel="Account sections" />
      </aside>

      <section className="min-w-0 flex-1">{children}</section>
    </div>
  );
}

