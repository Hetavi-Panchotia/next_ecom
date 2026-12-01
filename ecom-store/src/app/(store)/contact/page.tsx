export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6">
      <div className="border-b border-zinc-200 pb-4">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Contact Us
        </h1>
        <p className="mt-1 text-sm text-zinc-600">
          Have questions about an order, delivery, or return? Reach out to our
          support team.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="rounded border border-zinc-200 p-5">
          <h2 className="text-base font-semibold text-zinc-900">
            Customer Support
          </h2>
          <dl className="mt-3 space-y-2 text-sm text-zinc-600">
            <div>
              <dt className="font-medium text-zinc-900">Email</dt>
              <dd>support@ecomstore.local</dd>
            </div>
            <div>
              <dt className="font-medium text-zinc-900">Phone</dt>
              <dd>+91 98765 43210</dd>
            </div>
            <div>
              <dt className="font-medium text-zinc-900">Hours</dt>
              <dd>Monday – Saturday, 9:00 AM – 6:00 PM</dd>
            </div>
          </dl>
        </div>

        <div className="rounded border border-zinc-200 p-5">
          <h2 className="text-base font-semibold text-zinc-900">
            Store Address
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600">
            Ecom Store Fulfilment Center
            <br />
            123 Commerce Street
            <br />
            Bengaluru, Karnataka 560001
          </p>
        </div>
      </div>
    </div>
  );
}

