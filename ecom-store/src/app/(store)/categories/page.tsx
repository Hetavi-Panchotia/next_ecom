import Link from "next/link";

const categories = [
  {
    name: "Electronics",
    slug: "electronics",
    subcategories: ["Audio", "Laptops", "Accessories"],
  },
  {
    name: "Clothing",
    slug: "clothing",
    subcategories: ["Men", "Women", "Footwear"],
  },
  {
    name: "Home & Kitchen",
    slug: "home-kitchen",
    subcategories: ["Appliances", "Cookware", "Decor"],
  },
  {
    name: "Accessories",
    slug: "accessories",
    subcategories: ["Bags", "Watches", "Sunglasses"],
  },
];

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-10 sm:px-6">
      <div className="border-b border-zinc-200 pb-4">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Categories
        </h1>
        <p className="mt-1 text-sm text-zinc-600">
          Browse products by category or subcategory.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <div
            key={category.slug}
            className="rounded border border-zinc-200 bg-white p-5"
          >
            <Link
              href={`/categories/${category.slug}`}
              className="text-base font-semibold text-zinc-900 hover:underline"
            >
              {category.name}
            </Link>
            <ul className="mt-3 space-y-1.5 text-sm text-zinc-600">
              {category.subcategories.map((sub) => (
                <li key={sub}>
                  <Link
                    href={`/categories/${category.slug}/${sub.toLowerCase()}`}
                    className="hover:text-zinc-900"
                  >
                    {sub}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

