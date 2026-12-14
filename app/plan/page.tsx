import type { Metadata } from "next";
import Link from "next/link";
import { ChoiceGroup, CountryField, SelectField } from "@/components/fields";
import { MobileCta } from "@/components/MobileCta";
import { PrintButton } from "@/components/PrintButton";
import { CheckIcon, Container, Cta, Eyebrow, H2 } from "@/components/ui";
import { DESTINATIONS, MENTEE_STAGES, PROFESSIONS } from "@/lib/options";
import {
  BAND_INFO,
  OFFICIAL_BODIES,
  buildPlan,
  matchingCorridor,
  monthYear,
  planQuery,
  planTitle,
  readPlanParams,
  scoreTrack,
  trackQuestions,
  type PlanInput,
} from "@/lib/plan";
import { PLAN_FACTS_CHECKED } from "@/lib/plan-templates";

export const metadata: Metadata = {
  title: "Your free 5-Year Plan",
  description:
    "Get a free, step-by-step plan for your career in medicine, nursing or physiotherapy in the US, Australia or New Zealand. Then check if you are on track. It takes 2 minutes. No sign-up.",
};

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mentamentee.com";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function PlanPage({ searchParams }: Props) {
  const { draft, input, checked, done } = readPlanParams(await searchParams);
  const joinHref = input ? `/join?${planQuery(input)}` : "/join";

  return (
    <>
      <section aria-labelledby="plan-hero" className="bg-gradient-to-b from-teal-50 via-white to-white print:hidden">
        <Container className="pb-8 pt-10 md:pb-12 md:pt-16">
          <Eyebrow>Free · 2 minutes · No sign-up</Eyebrow>
          <h1
            id="plan-hero"
            className="mt-4 max-w-4xl text-4xl font-display font-semibold leading-[1.04] tracking-tight text-slate-950 md:text-6xl"
          >
            Get your free 5-Year Plan now.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-700 md:text-xl">
            Answer 4 questions. See every step from today to your first job abroad, with dates. Then check if you are on
            track.
          </p>

          <form
            id="plan-form"
            action="/plan#plan"
            method="get"
            className="mt-8 scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:p-8"
          >
            <div className="grid gap-6 md:grid-cols-2">
              <CountryField name="from" label="Where are you from?" required defaultValue={draft.from} />
              <SelectField
                name="profession"
                label="What do you want to be?"
                required
                options={PROFESSIONS}
                defaultValue={draft.profession}
              />
              <SelectField
                name="stage"
                label="Where are you today?"
                required
                wide
                options={MENTEE_STAGES}
                defaultValue={draft.stage}
              />
              <ChoiceGroup
                name="to"
                type="radio"
                label="Where do you want to work?"
                required
                columns={3}
                options={DESTINATIONS}
                defaultValues={draft.to ? [draft.to] : []}
              />
            </div>
            <button
              type="submit"
              className="mt-6 inline-flex min-h-[60px] w-full items-center justify-center rounded-full bg-teal-700 px-8 text-xl font-bold text-white hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-600/40 md:w-auto"
            >
              {input ? "Update my plan" : "Show my free plan"}
            </button>
            <p className="mt-3 text-sm text-slate-600">We don&apos;t save these answers. No email needed.</p>
          </form>
        </Container>
      </section>

      {input ? <PlanResult input={input} checked={checked} done={done} joinHref={joinHref} /> : <WhatYouGet />}

      <MobileCta
        primary={input ? { href: joinHref, label: "Find my mentor" } : { href: "#plan-form", label: "Get my free plan" }}
      />
    </>
  );
}

function WhatYouGet() {
  const items = [
    { title: "Every step, with dates", body: "From today to your first job abroad. Exams, English test, papers and money." },
    { title: "Am I on track? score", body: "Tick what you have done. See a green, amber or red score, and what to do next." },
    { title: "Mistakes to avoid", body: "The costly mistakes students like you made, so you can skip them." },
    { title: "Official links", body: "The real licensing bodies for your path, so you can check every rule yourself." },
  ];
  return (
    <section aria-labelledby="get-title">
      <Container className="py-12 md:py-20">
        <H2 id="get-title" className="max-w-3xl">
          What you get, free, right now.
        </H2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((i) => (
            <li key={i.title} className="rounded-3xl border border-slate-200 p-6">
              <CheckIcon className="h-8 w-8 text-teal-600" />
              <h3 className="mt-3 text-xl font-display font-semibold tracking-tight text-slate-950">{i.title}</h3>
              <p className="mt-2 text-lg leading-relaxed text-slate-700">{i.body}</p>
            </li>
          ))}
        </ul>
        <PlanDisclaimer />
      </Container>
    </section>
  );
}

function PlanResult({
  input,
  checked,
  done,
  joinHref,
}: {
  input: PlanInput;
  checked: boolean;
  done: Set<string>;
  joinHref: string;
}) {
  const plan = buildPlan(input);
  const questions = trackQuestions(input);
  const result = checked ? scoreTrack(input, done) : null;
  const corridor = matchingCorridor(input);
  const bodies = OFFICIAL_BODIES[input.profession][input.to];
  const shareUrl = `${SITE_URL}/plan?${planQuery(input)}`;
  const whatsapp = `https://wa.me/?text=${encodeURIComponent(`My free 5-Year Plan to work abroad: ${shareUrl}`)}`;
  const finish = plan.at(-1)!;
  const finishDate = finish.milestones.at(-1)?.due ?? finish.start;

  return (
    <section id="plan" aria-labelledby="plan-title" className="scroll-mt-20">
      <Container className="py-10 md:py-16">
        <Eyebrow>Your free 5-Year Plan</Eyebrow>
        <h2
          id="plan-title"
          className="mt-3 text-3xl font-display font-semibold leading-[1.08] tracking-tight text-slate-950 md:text-5xl"
        >
          {planTitle(input)}
        </h2>
        <p className="mt-3 text-lg text-slate-700">
          Your plan starts in <strong>{monthYear(plan[0].start)}</strong>. If you keep to it, you could be ready around{" "}
          <strong>{monthYear(finishDate)}</strong>.
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px] lg:items-start">
          {/* ── Timeline ── */}
          <div className="order-2 space-y-8 lg:order-1">
            {plan.map((b) => (
              <article key={b.band} className="rounded-3xl border border-slate-200 p-5 md:p-8 print:break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-2xl font-display font-semibold tracking-tight text-teal-700 md:text-3xl">
                    {BAND_INFO[b.band].label}
                  </h3>
                  <p className="text-[15px] font-semibold text-slate-600">From {monthYear(b.start)}</p>
                </div>
                <p className="mt-1 text-[15px] text-slate-600">
                  <span className="font-bold text-slate-900">Best mentor for this stage: </span>
                  {BAND_INFO[b.band].mentor}.
                </p>
                <ol className="mt-5 space-y-4">
                  {b.milestones.map((m) => {
                    const isDone = checked && done.has(m.key);
                    return (
                      <li key={m.key} className="grid grid-cols-[88px_1fr] gap-3 sm:grid-cols-[104px_1fr]">
                        <span
                          className={`h-fit rounded-full px-2 py-1 text-center text-sm font-bold ${
                            isDone ? "bg-teal-700 text-white" : "bg-slate-100 text-slate-800"
                          }`}
                        >
                          {isDone ? "✓ Done" : monthYear(m.due)}
                        </span>
                        <div>
                          <p className="text-lg font-bold leading-snug text-slate-950">
                            {m.title}
                            {m.outcome && (
                              <span className="ml-2 inline-block rounded-full bg-amber-100 px-2 py-0.5 align-middle text-xs font-bold uppercase tracking-wide text-amber-900">
                                Big result
                              </span>
                            )}
                          </p>
                          <p className="mt-1 text-[16px] leading-relaxed text-slate-700">{m.what}</p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </article>
            ))}

            {corridor && (
              <div className="rounded-3xl bg-slate-950 p-6 text-white md:p-8 print:break-inside-avoid">
                <h3 className="text-2xl font-display font-semibold tracking-tight">Mistakes others made. Skip them.</h3>
                <ul className="mt-4 space-y-3">
                  {corridor.mistakes.map((m) => (
                    <li key={m} className="flex gap-3 text-lg leading-relaxed text-slate-200">
                      <span aria-hidden="true" className="font-bold text-amber-300">
                        ✕
                      </span>
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="print:break-inside-avoid">
              <h3 className="text-xl font-display font-semibold tracking-tight text-slate-950">
                Check every rule with the official body
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {bodies.map((b) => (
                  <li key={b.url}>
                    <a
                      href={b.url}
                      rel="noopener noreferrer"
                      target="_blank"
                      className="inline-flex min-h-[44px] items-center rounded-full border border-slate-300 px-4 font-semibold text-slate-800 hover:border-teal-600"
                    >
                      {b.name} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <PlanDisclaimer />
          </div>

          {/* ── On-track check + next step (first on phones) ── */}
          <aside className="order-1 space-y-6 lg:sticky lg:top-24 lg:order-2">
            <div id="track" className="scroll-mt-24 rounded-3xl bg-teal-50 p-5 ring-1 ring-teal-200 md:p-6">
              {result ? (
                <TrackScore result={result} changeHref={`/plan?${planQuery(input)}#track`} />
              ) : (
                <form action="/plan#track" method="get">
                  <h3 className="text-2xl font-display font-semibold tracking-tight text-slate-950">Am I on track?</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-slate-700">
                    Tick everything you have already done. Be honest. Nobody else sees it.
                  </p>
                  {Object.entries(input).map(([k, v]) => (
                    <input key={k} type="hidden" name={k} value={v} />
                  ))}
                  <input type="hidden" name="checked" value="1" />
                  <div className="mt-4 grid gap-2">
                    {questions.map((q) => (
                      <label key={q.key} className="choice">
                        <input type="checkbox" name="done" value={q.key} />
                        <span>{q.title}</span>
                      </label>
                    ))}
                  </div>
                  <button
                    type="submit"
                    className="mt-4 inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-slate-950 px-6 text-lg font-bold text-white hover:bg-slate-800"
                  >
                    Check my score
                  </button>
                </form>
              )}
            </div>

            <div className="rounded-3xl bg-teal-700 p-5 text-white md:p-6 print:hidden">
              <h3 className="text-2xl font-display font-semibold tracking-tight">Want someone to check this plan?</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-teal-50">
                Tell us a bit more. We will match you with a verified mentor who just walked this path.
              </p>
              <Cta href={joinHref} variant="light" className="mt-4 w-full">
                Find my mentor
              </Cta>
              <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                <a
                  href={whatsapp}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full border-2 border-white/70 px-4 font-bold text-white hover:bg-white/10"
                >
                  Share on WhatsApp
                </a>
                <PrintButton className="inline-flex min-h-[48px] items-center justify-center rounded-full border-2 border-white/70 px-4 font-bold text-white hover:bg-white/10" />
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}

function TrackScore({ result, changeHref }: { result: ReturnType<typeof scoreTrack>; changeHref: string }) {
  const look = {
    green: { ring: "bg-teal-700", word: "You're on track!", body: "Great work. Keep going with the next steps in your plan." },
    amber: {
      ring: "bg-amber-500",
      word: "Almost on track",
      body: "You have a good start. Do the steps below soon, before they slow you down.",
    },
    red: {
      ring: "bg-red-600",
      word: "Time to catch up",
      body: "Don't worry. You still have time. Start with the steps below this month.",
    },
  }[result.level];
  return (
    <div role="status">
      <h3 className="text-2xl font-display font-semibold tracking-tight text-slate-950">Your on-track score</h3>
      <div className="mt-4 flex items-center gap-4">
        <span
          className={`flex h-20 w-20 flex-none items-center justify-center rounded-full text-2xl font-bold text-white ${look.ring}`}
        >
          {result.score}%
        </span>
        <div>
          <p className="text-xl font-bold text-slate-950">{look.word}</p>
          <p className="mt-1 text-[15px] leading-relaxed text-slate-700">{look.body}</p>
        </div>
      </div>
      {result.missing.length > 0 && (
        <>
          <p className="mt-5 font-bold text-slate-950">Do these next:</p>
          <ol className="mt-2 space-y-3">
            {result.missing.map((m) => (
              <li key={m.key} className="rounded-2xl bg-white p-3 ring-1 ring-slate-200">
                <p className="font-bold text-slate-950">{m.title}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-slate-700">{m.what}</p>
              </li>
            ))}
          </ol>
        </>
      )}
      <Link
        href={changeHref}
        className="mt-4 inline-flex min-h-[44px] items-center font-bold text-teal-800 underline underline-offset-4 print:hidden"
      >
        Change my answers
      </Link>
    </div>
  );
}

function PlanDisclaimer() {
  return (
    <p className="mt-8 rounded-2xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-600 ring-1 ring-slate-200">
      <strong className="text-slate-900">Please read: </strong>
      This plan is free, general peer guidance. It is not legal, immigration, financial or medical advice. Dates are
      examples, not promises. Rules and fees change often. Always check each step with the official body for your path.
      We last checked these steps on {PLAN_FACTS_CHECKED}. Ment-a-Mentee is not part of any licensing or registration
      body.
    </p>
  );
}
