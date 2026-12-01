import RegisterForm from "@/components/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <div className="mx-auto flex max-w-md flex-col justify-center px-4 py-12 sm:px-6">
      <div className="rounded border border-zinc-200 bg-white p-6 sm:p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
            Create an account
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            Register to track your orders, save wishlist items, and review
            purchases.
          </p>
        </div>

        <RegisterForm />
      </div>
    </div>
  );
}

