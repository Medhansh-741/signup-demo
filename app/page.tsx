import SignupForm from "./signup-form";
import Subheadline from "./subheadline";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ variant?: string }>;
}) {
  const params = await searchParams;
  return (
    <main>
      <h1>Create your account</h1>
      <Subheadline preview={params.variant === "try_for_free"} />
      <SignupForm />
    </main>
  );
}
