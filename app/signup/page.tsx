
import Link from "next/link";
import AuthForm from "../../components/AuthForm";

export default function SignupPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f5ed] px-5 py-16">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <Link
          href="/"
          className="text-sm font-semibold text-orange-600 hover:underline"
        >
          ← Back to Home
        </Link>

        <div className="mb-8 mt-8 text-center">
          <h1 className="text-3xl font-extrabold text-[#183d2b]">
            Create an Account
          </h1>
          <p className="mt-2 text-gray-600">
            Join our conservation community.
          </p>
        </div>

        <AuthForm mode="signup" />

        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link href="/login" className="font-bold text-orange-600 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}
