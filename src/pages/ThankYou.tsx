import { Link } from "react-router-dom";

const ThankYou = () => (
  <main className="flex min-h-screen items-center justify-center bg-background px-5 py-16">
    <section className="w-full max-w-xl rounded-3xl border border-border bg-card px-8 py-12 text-center shadow-sm sm:px-12">
      <p className="mb-4 font-body text-xs font-medium uppercase tracking-[0.3em] text-primary">
        Pureform Movement
      </p>
      <h1 className="mb-4 text-4xl font-light text-foreground sm:text-5xl">
        You’re booked!
      </h1>
      <p className="font-body text-base font-light leading-relaxed text-muted-foreground">
        Your booking has been confirmed. Check your email for your class details.
      </p>
      <Link
        to="/"
        className="mt-8 inline-block rounded-full bg-primary px-6 py-3 font-body text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
      >
        Return to home
      </Link>
    </section>
  </main>
);

export default ThankYou;
