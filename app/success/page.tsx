export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f8fbff_0%,#eff6ff_32%,#fff7ed_70%,#f8fafc_100%)] px-6 py-20 text-slate-900">
      <div className="mx-auto max-w-3xl rounded-[2rem] border border-slate-200 bg-white p-10 shadow-[0_25px_80px_rgba(15,23,42,0.08)]">
        <div className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-sm text-emerald-700">Payment received</div>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight">Thanks — your website build is confirmed.</h1>
        <p className="mt-4 max-w-2xl text-slate-600">
          We received your payment. We will stay in contact with you for any additional specifications and examples before transferring ownership.
        </p>
        <a
          href="/"
          className="mt-8 inline-flex rounded-2xl bg-orange-500 px-6 py-3 text-white transition hover:bg-orange-600"
        >
          Return home
        </a>
      </div>
    </main>
  );
}
