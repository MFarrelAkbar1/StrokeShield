import Link from "next/link";

const ROLES = [
  {
    href: "/pasien",
    title: "Patient",
    lang: "id",
    sub: "Aplikasi pasien · Bahasa Indonesia",
    body: "Ibu Sri, 64, two hours from her cardiologist. One-minute daily check-in: doses, bleeding, stroke signs, new drugs, diet, INR.",
    cls: "bg-em text-night",
  },
  {
    href: "/dokter",
    title: "Clinician",
    lang: "en",
    sub: "Anticoagulation dashboard · English",
    body: "Risk-ranked patient board with INR trends, TTR, CHA₂DS₂-VASc, HAS-BLED, alert review and a DOAC-switch flag.",
    cls: "bg-pink text-ink",
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-[max(4vw,16px)] py-10">
      <div>
        <h1 className="text-[clamp(32px,5vw,52px)] font-extrabold">Predict, monitor, prevent.</h1>
        <p className="mt-3 max-w-[60ch] text-mute">
          Pick a demo role. For the full loop, open both in two windows side by side: a check-in on the patient app
          re-ranks the clinician board live, with no refresh.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {ROLES.map((r) => (
          <Link key={r.href} href={r.href} className={`group flex flex-col gap-3 rounded-3xl border-2 border-ink p-6 ${r.cls}`}>
            <span className="text-sm font-semibold opacity-80" lang={r.lang}>{r.sub}</span>
            <h2 className="text-3xl font-extrabold">{r.title} →</h2>
            <p className="text-[15px] font-medium">{r.body}</p>
          </Link>
        ))}
      </div>
      <p className="text-sm text-mute">
        No sign-in: the role switch in the header stands in for authentication. All patients are fictional; thresholds are
        illustrative placeholders until a cardiologist validates them.
      </p>
    </main>
  );
}
