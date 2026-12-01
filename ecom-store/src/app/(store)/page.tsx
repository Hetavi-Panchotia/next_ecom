export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-6 py-16">
      <section className="space-y-4">
        <p className="text-sm font-medium uppercase tracking-wide text-zinc-500">
          Ecom Store
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900">
          Welcome to Ecom Store
        </h1>
        <p className="max-w-xl text-base text-zinc-600">
          Next.js App Router e-commerce application. Storefront, product
          catalog, authentication, cart, checkout, and admin features will be
          added incrementally.
        </p>
      </section>
    </main>
  );
}

