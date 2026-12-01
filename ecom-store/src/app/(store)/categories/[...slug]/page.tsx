import Link from "next/link";

export default async function CategorySlugPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const formattedPath = slug
    .map((segment) => decodeURIComponent(segment).replace(/-/g, " "))
    .join(" / ");

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-10 sm:px-6">
      <nav aria-label="Breadcrumb" className="text-sm text-zinc-500">
        <Link href="/categories" className="hover:text-zinc-900">
          Categories
        </Link>
        {slug.map((segment, index) => {
          const href = `/categories/${slug.slice(0, index + 1).join("/")}`;
          const label = decodeURIComponent(segment).replace(/-/g, " ");
          return (
            <span key={href}>
              {" / "}
              <Link href={href} className="capitalize hover:text-zinc-900">
                {label}
              </Link>
            </span>
          );
        })}
      </nav>

      <div className="border-b border-zinc-200 pb-4">
        <h1 className="text-2xl font-semibold capitalize tracking-tight text-zinc-900">
          {formattedPath}
        </h1>
        <p className="mt-1 text-sm text-zinc-600">
          Category products will be fetched and displayed here once the product
          service is connected.
        </p>
      </div>

      <div className="rounded border border-dashed border-zinc-300 p-8 text-center text-sm text-zinc-500">
        Matching category products will appear here.
      </div>
    </div>
  );
}

