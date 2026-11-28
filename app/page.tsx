import SignupForm from "./signup-form";

export default function Home() {
  return (
    <main>
      <h1>Create your account</h1>
      <p className="sub">Start your free trial of Acme.</p>
      <SignupForm />
    </main>
  );
}
