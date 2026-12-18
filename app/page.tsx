import Link from "next/link";
import Reveal from "./Reveal";
import Sky, { CloudWord, VoxelCloud } from "./Sky";

const steps = [
    { n: "01", title: "Paste", text: "Drop in your resume and the job you want.", tilt: "-rotate-6", string: "h-16" },
    { n: "02", title: "See your score", text: "A match score plus the keywords you're missing.", tilt: "rotate-2", string: "h-28" },
    { n: "03", title: "Get honest rewrites", text: "Stronger bullets based on what you really did.", tilt: "-rotate-3", string: "h-20" },
];

const reasons = [
    { n: "01", t: "Matched to one job", d: "Your resume is checked against the exact job you paste, not a vague checklist." },
    { n: "02", t: "Honest rewrites", d: "We sharpen what you really did. We never add skills you don't have." },
    { n: "03", t: "No login, no fuss", d: "Paste, check, done. Your resume isn't kept on any account." },
];

function Mark({ light = true }: { light?: boolean }) {
    return (
        <span className={`grid h-9 w-9 place-items-center rounded-full border ${light ? "border-white/50 bg-white/20" : "border-sky-200 bg-white"}`}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="8" cy="8" r="3" fill={light ? "white" : "#0a6cff"} />
                <path d="M8 1.2v2.1M8 12.7v2.1M1.2 8h2.1M12.7 8h2.1M3.2 3.2l1.5 1.5M11.3 11.3l1.5 1.5M12.8 3.2l-1.5 1.5M4.7 11.3l-1.5 1.5" stroke={light ? "white" : "#0a6cff"} strokeWidth="1.2" strokeLinecap="round" />
            </svg>
        </span>
    );
}

export default function Landing() {
    return (
        <main className="overflow-x-hidden bg-[#e9f6ff] text-slate-900">
            <Sky className="min-h-[100svh] text-white" tiles clouds={false}>
                <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
                    <Link href="/" className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
                        <Mark />
                        ResumeFit
                    </Link>
                    <div className="flex items-center gap-6 text-sm">
                        <a href="#steps" className="hidden opacity-90 hover:opacity-100 sm:inline">How it works</a>
                        <a href="#example" className="hidden opacity-90 hover:opacity-100 md:inline">Example</a>
                        <Link href="/check" className="rounded-full border border-white/50 bg-white/15 px-4 py-2 backdrop-blur-md hover:bg-white/25">
                            Check my resume
                        </Link>
                    </div>
                </nav>

                <div className="relative mx-auto max-w-4xl px-6 pb-2 pt-4 text-center md:pt-8">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 px-3 py-1 text-[11px] tracking-[0.2em] backdrop-blur-md">
                        FREE FOR FRESHERS
                    </span>
                    <h1 className="mx-auto mt-6 max-w-4xl font-serif text-5xl leading-[0.98] tracking-tight md:text-7xl">
                        Where your resume meets the <CloudWord /> job <span className="italic block sm:inline">it deserves</span>
                    </h1>
                    <p className="mx-auto mt-6 max-w-lg text-lg text-white/85">
                        See how well you match in seconds, then get honest rewrites that never invent experience.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                        <Link href="/check" className="rounded-full bg-white px-7 py-3 font-semibold text-[#0a6cff] shadow-[0_12px_40px_rgba(8,40,90,0.25)] transition hover:scale-[1.03]">
                            Check my resume
                        </Link>
                        <a href="#example" className="rounded-full border border-white/45 bg-white/10 px-7 py-3 backdrop-blur-md hover:bg-white/20">
                            See an example
                        </a>
                    </div>

                    <div className="mx-auto mt-12 max-w-md">
                        <div className="relative h-px bg-white/50">
                            <span className="absolute left-0 top-1/2 grid h-5 w-5 -translate-y-1/2 place-items-center rounded-full bg-white text-[9px] font-semibold text-[#0a6cff]">1</span>
                            <span className="absolute left-1/2 top-1/2 grid h-5 w-5 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[9px] font-semibold text-[#0a6cff]">2</span>
                            <span className="absolute right-0 top-1/2 grid h-5 w-5 -translate-y-1/2 place-items-center rounded-full bg-white text-[9px] font-semibold text-[#0a6cff]">3</span>
                        </div>
                        <div className="mt-4 flex justify-between text-xs tracking-[0.14em] text-white/80">
                            <span>Paste</span>
                            <span>Score</span>
                            <span>Rewrite</span>
                        </div>
                    </div>
                </div>

                <div className="relative mx-auto h-[250px] max-w-5xl">
                    <div className="pointer-events-none absolute bottom-2 left-1/2 origin-bottom -translate-x-[62%] scale-[0.55] md:bottom-4 md:-translate-x-[70%] md:scale-[0.72]">
                        <VoxelCloud />
                    </div>
                    <div className="absolute bottom-10 left-1/2 w-[min(100%-2rem,300px)] -translate-x-1/2 md:left-auto md:right-[14%] md:translate-x-0">
                        <div className="absolute -inset-8 rounded-full bg-white/35 blur-3xl" />
                        <div className="glass-live relative rounded-[28px] border border-white/70 bg-white/60 p-6 text-slate-900 shadow-[0_30px_80px_rgba(8,60,140,0.28)] backdrop-blur-2xl">
                            <p className="text-xs tracking-[0.16em] text-slate-500">EXAMPLE RESULT</p>
                            <div className="mt-3 flex items-end justify-between">
                                <p className="font-serif text-7xl leading-none text-[#0a6cff]">72%</p>
                                <p className="mb-2 text-sm text-slate-500">match</p>
                            </div>
                            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/70">
                                <div className="h-full w-[72%] rounded-full bg-[#0a6cff]" />
                            </div>
                            <div className="mt-4 flex flex-wrap gap-2">
                                {["Docker", "Testing", "Cloud"].map((w) => (
                                    <span key={w} className="rounded-full border border-white/80 bg-white/70 px-3 py-1 text-sm">
                                        {w}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </Sky>

            <Reveal>
                <section id="steps" className="mx-auto max-w-6xl px-6 py-28">
                    <p className="text-xs tracking-[0.2em] text-[#4d8dff]">HOW IT WORKS</p>
                    <h2 className="mt-3 max-w-xl font-serif text-4xl tracking-tight md:text-6xl">
                        Three steps. <span className="italic text-[#4d8dff]">No login.</span>
                    </h2>

                    <div className="relative mt-16 hidden md:block">
                        <div className="absolute left-[6%] right-[6%] top-3 h-px bg-slate-300" />
                        <div className="grid grid-cols-3 items-start gap-10 pt-3">
                            {steps.map((s) => (
                                <div key={s.n} className={`${s.tilt} origin-top transition duration-500 hover:rotate-0`}>
                                    <div className="relative z-10 mx-auto -mt-1.5 h-3.5 w-3.5 rounded-full border-2 border-slate-300 bg-white shadow" />
                                    <div className={`mx-auto w-px bg-slate-300 ${s.string}`} />
                                    <article className="glass-sheen -mt-px rounded-[28px] border border-white bg-white p-6 shadow-[0_24px_50px_rgba(15,60,120,0.12)]">
                                        <div className="flex items-center justify-between text-[11px] tracking-[0.18em] text-slate-400">
                                            <span>STEP</span>
                                            <span>{s.n}</span>
                                        </div>
                                        <p className="mt-6 font-serif text-6xl leading-none text-[#0a6cff]/25">{s.n}</p>
                                        <h3 className="mt-4 font-serif text-3xl">{s.title}</h3>
                                        <p className="mt-3 text-slate-600">{s.text}</p>
                                    </article>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-12 space-y-4 md:hidden">
                        {steps.map((s) => (
                            <article key={s.n} className="rounded-[24px] border border-white bg-white/80 p-6 shadow-lg">
                                <p className="text-xs tracking-[0.18em] text-[#4d8dff]">{s.n}</p>
                                <h3 className="mt-2 font-serif text-2xl">{s.title}</h3>
                                <p className="mt-2 text-slate-600">{s.text}</p>
                            </article>
                        ))}
                    </div>
                </section>
            </Reveal>

            <Reveal>
                <section id="example" className="px-4 pb-28 md:px-6">
                    <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-b from-[#37c3df] via-[#1499d4] to-[#0b7ec4] px-6 py-16 text-white md:px-12 md:py-20">
                        <div className="sky-grid pointer-events-none absolute inset-0 opacity-80" />
                        <div className="pixel pointer-events-none absolute left-8 top-10 text-[#f2c14e]" />
                        <div className="pixel pointer-events-none absolute bottom-12 left-16 text-[#7ee0ff]" />
                        <div className="pixel pointer-events-none absolute right-10 top-16 text-[#f4d27a]" />
                        <div className="pixel pointer-events-none absolute bottom-10 right-20 text-white/80" />
                        <div className="relative mx-auto mb-8 max-w-xl text-center">
                            <p className="text-xs tracking-[0.2em] text-white/80">ONE JOB, ONE SCORE</p>
                            <h2 className="mt-3 font-serif text-4xl tracking-tight md:text-5xl">What the result looks like</h2>
                        </div>
                    <div className="relative overflow-hidden rounded-[32px] border border-white/80 bg-white/85 p-8 text-slate-900 shadow-[0_30px_80px_rgba(4,40,80,0.25)] backdrop-blur-2xl md:p-12">
                        <div className="grid items-center gap-10 md:grid-cols-[0.8fr_1.2fr]">
                            <div>
                                <p className="text-xs tracking-[0.18em] text-slate-500">EXAMPLE RESULT</p>
                                <p className="mt-3 font-serif text-8xl leading-none text-[#0a6cff]">72%</p>
                                <p className="mt-4 text-slate-600">Missing keywords for this one job.</p>
                                <div className="mt-4 flex flex-wrap gap-2">
                                    {["Docker", "Testing", "Cloud"].map((w) => (
                                        <span key={w} className="rounded-full border border-sky-100 bg-white px-3 py-1 text-sm">
                                            {w}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div className="grid gap-4">
                                <div className="rounded-2xl border border-white bg-white/70 p-5">
                                    <p className="text-xs tracking-[0.16em] text-slate-400">BEFORE</p>
                                    <p className="mt-2 text-slate-700">Worked on the backend and helped the team ship features.</p>
                                </div>
                                <div className="rounded-2xl border border-sky-100 bg-gradient-to-br from-white to-[#e7f3ff] p-5">
                                    <p className="text-xs tracking-[0.16em] text-[#4d8dff]">HONEST REWRITE</p>
                                    <p className="mt-2 text-slate-800">Shipped the checkout API and tracked failed requests so the team could see where orders dropped.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    </div>
                </section>
            </Reveal>

            <Reveal>
                <section id="different" className="mx-auto max-w-6xl px-6 pb-28">
                    <p className="text-xs tracking-[0.2em] text-[#4d8dff]">WHY IT IS DIFFERENT</p>
                    <h2 className="mt-3 max-w-2xl font-serif text-4xl tracking-tight md:text-6xl">
                        Not another <span className="italic text-[#4d8dff]">generic score.</span>
                    </h2>
                    <div className="mt-12 grid gap-5 md:grid-cols-3">
                        {reasons.map((f) => (
                            <article key={f.t} className="glass-sheen rounded-[24px] border border-white bg-gradient-to-br from-white/90 to-[#e7f3ff] p-6 shadow-[0_16px_40px_rgba(15,70,140,0.06)] transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                                <p className="text-xs tracking-[0.18em] text-[#4d8dff]">{f.n}</p>
                                <h3 className="mt-4 font-serif text-2xl">{f.t}</h3>
                                <p className="mt-3 text-slate-600">{f.d}</p>
                            </article>
                        ))}
                    </div>
                </section>
            </Reveal>

            <Reveal>
                <section className="px-4 pb-6 md:px-6">
                    <Sky className="rounded-[32px] text-center text-white" clouds={false}>
                        <div className="relative px-6 pb-8 pt-24 md:pt-28">
                            <h2 className="font-serif text-4xl tracking-tight md:text-6xl">Ready to fit the <CloudWord /> job?</h2>
                            <p className="mt-4 text-white/85">It takes about thirty seconds.</p>
                            <Link href="/check" className="mt-8 inline-block rounded-full bg-white px-8 py-3 font-semibold text-[#0a6cff] shadow-xl transition hover:scale-[1.03]">
                                Check my resume
                            </Link>
                            <div className="pointer-events-none mt-6 flex justify-center opacity-95">
                                <VoxelCloud className="origin-top scale-[0.72]" />
                            </div>
                        </div>
                    </Sky>
                </section>
            </Reveal>

            <footer className="bg-[#e9f6ff] px-6 py-16">
                <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
                    <div>
                        <div className="flex items-center gap-2.5 text-lg font-semibold">
                            <Mark light={false} />
                            ResumeFit
                        </div>
                        <p className="mt-4 max-w-xs text-slate-600">
                            A match score for the job you actually want, plus rewrites that stay true to your experience.
                        </p>
                        <p className="mt-6 text-sm text-slate-500">Built by Harsh in Bhubaneswar</p>
                    </div>
                    <div>
                        <p className="text-sm font-semibold">Product</p>
                        <ul className="mt-4 space-y-2 text-sm text-slate-600">
                            <li><Link href="/check" className="hover:text-slate-900">Check a resume</Link></li>
                            <li><a href="#steps" className="hover:text-slate-900">Three steps</a></li>
                            <li><a href="#example" className="hover:text-slate-900">Example result</a></li>
                        </ul>
                    </div>
                    <div>
                        <p className="text-sm font-semibold">The difference</p>
                        <ul className="mt-4 space-y-2 text-sm text-slate-600">
                            <li><a href="#different" className="hover:text-slate-900">Matched to one job</a></li>
                            <li><a href="#different" className="hover:text-slate-900">Honest rewrites</a></li>
                            <li><a href="#different" className="hover:text-slate-900">No login</a></li>
                        </ul>
                    </div>
                </div>
            </footer>
        </main>
    );
}
