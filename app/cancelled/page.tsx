export default function CancelledPage() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f8fbff_0%,#eff6ff_32%,#fff7ed_70%,#f8fafc_100%)] px-6 py-20 text-slate-900">
      <div className="mx-auto max-w-3xl rounded-[2rem] border border-slate-200 bg-white p-10 shadow-[0_25px_80px_rgba(15,23,42,0.08)]">
        <div className="inline-flex rounded-full bg-slate-200 px-3 py-1 text-sm text-slate-700">Checkout cancelled</div>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight">No payment was completed.</h1>
        <p className="mt-4 max-w-2xl text-slate-600">
          You can go back and finish your website specifications whenever you are ready.
        </p>
        <a
          href="/#pricing"
          className="mt-8 inline-flex rounded-2xl bg-orange-500 px-6 py-3 text-white transition hover:bg-orange-600"
        >
          Return to pricing
        </a>
      </div>
    </main>
  );
}
