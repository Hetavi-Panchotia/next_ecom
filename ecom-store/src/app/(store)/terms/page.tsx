export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6">
      <div className="border-b border-zinc-200 pb-4">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Terms and Conditions
        </h1>
        <p className="mt-1 text-sm text-zinc-600">
          Please read these terms carefully before placing an order on Ecom
          Store.
        </p>
      </div>

      <div className="space-y-5 text-sm leading-relaxed text-zinc-700">
        <section className="space-y-1.5">
          <h2 className="text-base font-semibold text-zinc-900">
            1. Orders &amp; Payment
          </h2>
          <p>
            All orders placed on Ecom Store are currently processed via Cash on
            Delivery (COD). Order acceptance is subject to product availability
            and stock confirmation.
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="text-base font-semibold text-zinc-900">
            2. Order Cancellation
          </h2>
          <p>
            You may cancel an eligible order while its status is Pending or
            Confirmed. Once an order has been shipped, it can no longer be
            cancelled.
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="text-base font-semibold text-zinc-900">
            3. Returns Policy
          </h2>
          <p>
            Delivered orders are eligible for a return request within 7 days of
            delivery, subject to review and approval.
          </p>
        </section>
      </div>
    </div>
  );
}

