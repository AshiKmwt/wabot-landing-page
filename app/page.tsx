import Image from "next/image";
import { ArrowRight, CheckCircle2, Shield, Zap } from "lucide-react";

const accent = "bg-[#25D366]";
const accentRing = "ring-[#25D366]/40";
const accentText = "text-[#16a34a]";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <main className="mx-auto flex max-w-6xl flex-col gap-20 px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-14">
        {/* HERO SECTION */}
        <section className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/60 px-3 py-1 text-xs font-medium text-slate-300 shadow-sm shadow-slate-950/40">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                <Zap className="h-3 w-3" />
              </span>
              <span>For creators running WhatsApp communities</span>
            </div>
            <div className="space-y-4">
              <h1 className="text-balance text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl sm:leading-tight lg:text-6xl">
                Turn Your WhatsApp Group Into a Subscription Business
              </h1>
              <p className="max-w-xl text-balance text-base text-slate-300 sm:text-lg">
                Collect payments, manage members, and remove freeloaders — all
                without leaving WhatsApp. WABot turns your existing group into a
                predictable recurring income stream.
              </p>
            </div>
            <div className="grid gap-2 text-sm text-slate-300 sm:grid-cols-3 sm:text-sm">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-400" />
                <span>Setup in under 10 minutes</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-400" />
                <span>Members join directly through WhatsApp</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-400" />
                <span>No monthly fees — WABot only takes 5%</span>
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                className={`group inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_0_1px_rgba(15,23,42,0.9)] shadow-emerald-500/40 transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${accent} ${accentRing}`}
              >
                Start Monetizing Your Group
                <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-0.5" />
              </button>
              <button className="inline-flex items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/60 px-5 py-3 text-sm font-medium text-slate-100 shadow-sm shadow-slate-950/60 transition hover:border-slate-500 hover:bg-slate-900">
                See How It Works
              </button>
            </div>
            <p className="text-xs text-slate-400">
              No monthly fees. WABot only earns when you do.
            </p>
          </div>

          {/* Hero Illustration / Dashboard Mockup */}
          <div className="relative">
            <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-[radial-gradient(circle_at_top,_rgba(34,197,94,0.12),_transparent_60%),linear-gradient(to_bottom,_#020617,_#020617)] opacity-90" />
            <div className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-5 shadow-2xl shadow-black/60 backdrop-blur">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-8 w-8 rounded-xl bg-emerald-500/10 text-xs font-semibold text-emerald-400 ring-1 ring-emerald-500/40 flex items-center justify-center">
                    WA
                  </span>
                  <div>
                    <p className="text-xs font-medium text-slate-200">
                      WABot Dashboard
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Crypto Signals Premium Group
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-medium text-emerald-400 ring-1 ring-emerald-500/40">
                  Recurring subscriptions active
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-slate-900/90 p-3 ring-1 ring-slate-800">
                  <p className="text-[11px] text-slate-400">Paid members</p>
                  <p className="mt-1 text-xl font-semibold text-slate-50">
                    184
                  </p>
                  <p className="mt-1 text-[11px] text-emerald-400">
                    +32 this month
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-900/90 p-3 ring-1 ring-slate-800">
                  <p className="text-[11px] text-slate-400">Pending renewals</p>
                  <p className="mt-1 text-xl font-semibold text-amber-300">
                    27
                  </p>
                  <p className="mt-1 text-[11px] text-amber-400">
                    Auto-reminders via UPI
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-900/90 p-3 ring-1 ring-slate-800">
                  <p className="text-[11px] text-slate-400">Monthly revenue</p>
                  <p className="mt-1 text-xl font-semibold text-slate-50">
                    ₹92,430
                  </p>
                  <p className="mt-1 text-[11px] text-slate-400">
                    After WABot fees
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-2xl bg-slate-900/90 p-3 ring-1 ring-slate-800">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>Members</span>
                  <span>Renewal status</span>
                </div>
                <div className="mt-2 space-y-2">
                  {[
                    {
                      name: "Rahul (NIFTY / BANKNIFTY)",
                      status: "Paid",
                      badge: "green",
                    },
                    {
                      name: "Ananya (Swing Trades)",
                      status: "Warning",
                      badge: "amber",
                    },
                    {
                      name: "Vikram (Options)",
                      status: "Unpaid",
                      badge: "red",
                    },
                  ].map((member) => (
                    <div
                      key={member.name}
                      className="flex items-center justify-between rounded-xl bg-slate-900 px-3 py-2 text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <span className="h-6 w-6 rounded-full bg-slate-800" />
                        <span className="text-slate-200">{member.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${
                            member.badge === "green"
                              ? "bg-emerald-500/10 text-emerald-400"
                              : member.badge === "amber"
                              ? "bg-amber-500/10 text-amber-300"
                              : "bg-rose-500/10 text-rose-300"
                          }`}
                        >
                          {member.status}
                        </span>
                        {member.badge === "red" && (
                          <button className="rounded-full bg-rose-500/15 px-2.5 py-1 text-[10px] font-medium text-rose-300 ring-1 ring-rose-500/40">
                            Remove unpaid
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <button
                    className={`inline-flex items-center justify-center rounded-full px-3 py-1.5 text-[11px] font-semibold text-slate-950 shadow shadow-emerald-500/40 ${accent}`}
                  >
                    Remove unpaid members (1 click)
                  </button>
                  <p className="text-[10px] text-slate-400">
                    WABot tracks paid vs unpaid in real time.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROBLEM SECTION */}
        <section className="space-y-6 rounded-3xl border border-slate-800/80 bg-slate-950/60 p-6 shadow-[0_18px_60px_rgba(0,0,0,0.75)] sm:p-8">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Managing a paid WhatsApp group is chaotic
            </h2>
            <p className="text-sm text-slate-300 sm:text-base">
              If you are running a paid group today, chances are you are stuck
              in DMs, screenshots, and spreadsheets instead of focusing on
              delivering value.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Admins chasing UPI screenshots",
              "Manual payment tracking in spreadsheets",
              "Freeloaders staying inside groups",
              "Unpredictable income every month",
            ].map((problem) => (
              <div
                key={problem}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-sm text-slate-200"
              >
                <p>{problem}</p>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-emerald-600/40 bg-emerald-500/5 px-4 py-3 text-sm text-slate-100">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <p>
              <span className="font-semibold">WABot</span> turns your WhatsApp
              group into a structured subscription system.
            </p>
          </div>
        </section>

        {/* HOW WABOT WORKS */}
        <section className="space-y-8">
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              How WABot works
            </h2>
            <p className="max-w-2xl text-sm text-slate-300 sm:text-base">
              A clear, creator-friendly flow that sits on top of WhatsApp — no
              extra apps, no complicated dashboards.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col gap-3 rounded-3xl border border-slate-800/80 bg-slate-900/80 p-5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/10 text-xs font-semibold text-emerald-400 ring-1 ring-emerald-500/40">
                1
              </span>
              <h3 className="text-sm font-semibold text-slate-50">
                Create your payment page
              </h3>
              <p className="text-xs text-slate-300">
                Example:{" "}
                <span className="rounded-full bg-slate-900 px-2 py-1 font-mono text-[11px] text-slate-100">
                  wabot.com/crypto-signals
                </span>
              </p>
              <p className="text-xs text-slate-300">
                Add your group description, subscription price, and WhatsApp
                invite link in a few clicks.
              </p>
            </div>
            <div className="flex flex-col gap-3 rounded-3xl border border-slate-800/80 bg-slate-900/80 p-5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/10 text-xs font-semibold text-emerald-400 ring-1 ring-emerald-500/40">
                2
              </span>
              <h3 className="text-sm font-semibold text-slate-50">
                Share the payment page
              </h3>
              <p className="text-xs text-slate-300">
                Post it in your WhatsApp broadcast list, Instagram bio, Telegram
                channel, YouTube description — anywhere your audience is.
              </p>
              <p className="text-xs text-slate-400">
                One link for all new members, always up to date.
              </p>
            </div>
            <div className="flex flex-col gap-3 rounded-3xl border border-slate-800/80 bg-slate-900/80 p-5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/10 text-xs font-semibold text-emerald-400 ring-1 ring-emerald-500/40">
                3
              </span>
              <h3 className="text-sm font-semibold text-slate-50">
                Members subscribe
              </h3>
              <p className="text-xs text-slate-300">
                Members pay using UPI Autopay subscriptions via trusted Indian
                payment gateways, then message the WABot WhatsApp bot.
              </p>
              <p className="text-xs text-slate-400">
                No more manual checking of screenshots or bank statements.
              </p>
            </div>
            <div className="flex flex-col gap-3 rounded-3xl border border-slate-800/80 bg-slate-900/80 p-5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/10 text-xs font-semibold text-emerald-400 ring-1 ring-emerald-500/40">
                4
              </span>
              <h3 className="text-sm font-semibold text-slate-50">
                WABot manages access
              </h3>
              <p className="text-xs text-slate-300">
                Members instantly receive a private invite link to your WhatsApp
                group after successful payment.
              </p>
              <p className="text-xs text-slate-400">
                WABot tracks renewals and lets you remove unpaid members with
                one click.
              </p>
            </div>
          </div>
        </section>

        {/* PRODUCT DASHBOARD SECTION */}
        <section className="space-y-6 rounded-3xl border border-slate-800/80 bg-slate-950/70 p-6 sm:p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
                A dashboard built for WhatsApp admins
              </h2>
              <p className="max-w-2xl text-sm text-slate-300 sm:text-base">
                See everything that matters for your paid community at a glance,
                without drowning in spreadsheets.
              </p>
            </div>
            <p className="text-xs text-slate-400">
              Designed for creators, mentors, and signal providers.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.15fr_minmax(0,0.9fr)]">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5 shadow-2xl shadow-black/60">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-200">
                    Group overview
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Last synced via WhatsApp Web · 2 mins ago
                  </p>
                </div>
                <span className="rounded-full bg-slate-900 px-3 py-1 text-[11px] text-slate-300 ring-1 ring-slate-700/80">
                  UPI Autopay subscriptions
                </span>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <MetricCard label="Groups connected" value="3" helper="+1 this week" />
                <MetricCard
                  label="Members paid"
                  value="412"
                  helper="Across all groups"
                />
                <MetricCard
                  label="Monthly revenue"
                  value="₹2,38,900"
                  helper="Before WABot fees"
                />
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <MetricCard
                  label="Members in warning zone"
                  value="34"
                  highlight="amber"
                />
                <MetricCard
                  label="Members to remove"
                  value="9"
                  highlight="red"
                />
                <MetricCard
                  label="Pending renewals"
                  value="51"
                  helper="Within next 7 days"
                />
              </div>
              <div className="mt-5 flex flex-col gap-3 rounded-2xl bg-slate-900 p-4 ring-1 ring-slate-800">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-slate-200">
                    Access control
                  </p>
                  <button
                    className={`inline-flex items-center justify-center rounded-full px-3.5 py-1.5 text-[11px] font-semibold text-slate-950 shadow shadow-emerald-500/40 ${accent}`}
                  >
                    Remove Unpaid Members
                    <ArrowRight className="ml-1.5 h-3 w-3" />
                  </button>
                </div>
                <p className="text-[11px] text-slate-400">
                  WABot highlights members whose subscriptions failed or
                  expired, so you can clean your group in one click.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5">
                <h3 className="text-sm font-semibold text-slate-50">
                  The numbers that matter
                </h3>
                <ul className="mt-3 space-y-2 text-xs text-slate-300">
                  <li>• Groups connected – see all your paid WhatsApp groups.</li>
                  <li>
                    • Members paid – instantly know how many active subscribers
                    you have.
                  </li>
                  <li>
                    • Members in warning zone – upcoming renewals you should
                    monitor.
                  </li>
                  <li>
                    • Members to remove – people whose payments failed or
                    expired.
                  </li>
                  <li>
                    • Monthly revenue – your current recurring income from
                    WhatsApp.
                  </li>
                  <li>• Pending renewals – projected income for next month.</li>
                </ul>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-emerald-600/40 bg-emerald-500/5 px-4 py-3 text-xs text-slate-100">
                <Shield className="h-4 w-4 text-emerald-400" />
                <p>
                  WABot only syncs high-level group and member data —{" "}
                  <span className="font-semibold">never private chat
                  messages.</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* INCOME POTENTIAL SECTION */}
        <section className="space-y-6">
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Your WhatsApp group could become a recurring income stream.
            </h2>
            <p className="max-w-2xl text-sm text-slate-300 sm:text-base">
              See what your existing audience could earn you every month when
              subscriptions are set on autopilot.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <IncomeCard
              members="100"
              price="₹499"
              total="₹49,900"
              note="Perfect for early-stage creators and new signal groups."
            />
            <IncomeCard
              members="300"
              price="₹499"
              total="₹1,49,700"
              note="Ideal for growing educators and coaching communities."
            />
            <IncomeCard
              members="500"
              price="₹999"
              total="₹4,99,500"
              note="Turn a mature WhatsApp community into a serious subscription business."
              featured
            />
          </div>
          <p className="text-xs text-slate-400">
            These are example calculations. Actual results depend on your
            audience, pricing, and churn — WABot simply makes the monetization
            engine reliable.
          </p>
        </section>

        {/* WHO IS THIS FOR */}
        <section className="space-y-6">
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Built for creators already running WhatsApp groups
            </h2>
            <p className="max-w-2xl text-sm text-slate-300 sm:text-base">
              If your community already lives on WhatsApp, WABot is the fastest
              way to turn it into predictable subscription income.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Trading signal groups",
              "Crypto educators",
              "Coaching communities",
              "Job opportunity groups",
              "Private mastermind groups",
              "Premium knowledge communities",
            ].map((item) => (
              <div
                key={item}
                className="flex flex-col justify-between rounded-3xl border border-slate-800 bg-slate-950/70 p-4 text-sm text-slate-100 shadow-sm shadow-slate-950/50"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="font-medium">{item}</p>
                  <span className="rounded-full bg-slate-900 px-2 py-0.5 text-[10px] text-slate-300">
                    WhatsApp-first
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-400">
                  Monetize access, signals, and knowledge while WABot handles
                  payments and membership hygiene.
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* WHY WABOT IS DIFFERENT */}
        <section className="space-y-6 rounded-3xl border border-slate-800 bg-slate-950/70 p-6 sm:p-8">
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Why WABot is different
            </h2>
            <p className="max-w-2xl text-sm text-slate-300 sm:text-base">
              Most community platforms force your members to install new apps,
              remember new logins, and change their habits. WABot stays where
              your people already are.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-3 rounded-2xl bg-slate-900/70 p-5 ring-1 ring-slate-800">
              <h3 className="text-sm font-semibold text-slate-200">
                Other platforms require:
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>• Separate apps and logins</li>
                <li>• Complex onboarding flows your members drop off from</li>
                <li>• Members remembering to log in to yet another platform</li>
                <li>• Moving your entire community away from WhatsApp</li>
              </ul>
            </div>
            <div className="space-y-3 rounded-2xl bg-emerald-500/5 p-5 ring-1 ring-emerald-500/40">
              <h3 className="text-sm font-semibold text-slate-50">
                WABot advantage:
              </h3>
              <ul className="space-y-2 text-sm text-slate-100">
                <li>• Everything stays on WhatsApp — no new apps required</li>
                <li>
                  • Members already use WhatsApp daily, so engagement stays
                  high
                </li>
                <li>• You manage access and payments from a simple dashboard</li>
                <li>• No platform migration or complex setup</li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECURITY SECTION */}
        <section className="space-y-6">
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Your WhatsApp account stays safe
            </h2>
            <p className="max-w-2xl text-sm text-slate-300 sm:text-base">
              WABot is designed to respect WhatsApp&apos;s limits and your
              privacy while still giving you serious subscription tools.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="flex flex-col gap-2 rounded-3xl border border-slate-800 bg-slate-950/70 p-4 text-sm text-slate-100">
              <div className="flex items-center gap-2 text-xs font-semibold">
                <Shield className="h-4 w-4 text-emerald-400" />
                <span>No spam or automation abuse</span>
              </div>
              <p className="text-xs text-slate-300">
                WABot does not send spam or blast automated messages to your
                members. It focuses only on payment and access tracking.
              </p>
            </div>
            <div className="flex flex-col gap-2 rounded-3xl border border-slate-800 bg-slate-950/70 p-4 text-sm text-slate-100">
              <div className="text-xs font-semibold">
                Controlled sync via WhatsApp Web
              </div>
              <p className="text-xs text-slate-300">
                For security, group data sync happens only when you log in via
                WhatsApp Web. You decide when WABot can see group membership.
              </p>
            </div>
            <div className="flex flex-col gap-2 rounded-3xl border border-slate-800 bg-slate-950/70 p-4 text-sm text-slate-100">
              <div className="text-xs font-semibold">
                You stay in full control
              </div>
              <p className="text-xs text-slate-300">
                Admins retain full control over their WhatsApp groups. WABot
                never stores private chat messages — only payment status and
                membership state.
              </p>
            </div>
          </div>
        </section>

        {/* PRICING SECTION */}
        <section className="space-y-6 rounded-3xl border border-slate-800 bg-slate-950/70 p-6 sm:p-8">
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Start free
            </h2>
            <p className="max-w-2xl text-sm text-slate-300 sm:text-base">
              WABot only earns when you do. There are no monthly subscriptions,
              setup charges, or hidden platform fees.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <div className="flex flex-col justify-between rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-emerald-400">
                    Pricing model
                  </p>
                  <p className="mt-2 text-3xl font-semibold text-slate-50">
                    0 monthly fee
                  </p>
                </div>
                <ul className="space-y-2 text-sm text-slate-200">
                  <li>• 5% commission on successful subscriptions</li>
                  <li>• No fixed SaaS charges eating into your margin</li>
                  <li>• Perfect for creators testing new paid groups</li>
                </ul>
              </div>
              <button
                className={`mt-6 inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold text-slate-950 shadow shadow-emerald-500/40 ${accent}`}
              >
                Start Monetizing Your Group
              </button>
            </div>
            <div className="space-y-4 rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
              <p className="text-sm font-medium text-slate-100">Example:</p>
              <div className="space-y-2 rounded-2xl bg-slate-950/80 p-4 text-sm text-slate-200">
                <p>If a member pays ₹1000 / month</p>
                <div className="mt-2 space-y-1 text-xs text-slate-300">
                  <p>• WABot takes 5% = ₹50</p>
                  <p>• You receive 95% = ₹950</p>
                </div>
              </div>
              <p className="text-xs text-slate-400">
                As your group scales, WABot&apos;s small commission stays aligned
                with your growth — you only pay when your subscribers pay.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="space-y-6">
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Frequently asked questions
            </h2>
            <p className="max-w-2xl text-sm text-slate-300 sm:text-base">
              Everything you need to know before turning your WhatsApp group
              into a subscription community.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <FaqItem question="Is my WhatsApp account safe?">
              WABot is built to respect WhatsApp&apos;s policies. It does not
              send spam or mass automated messages. Group data is only synced
              when you log in via WhatsApp Web, and you always keep full control
              of your account and groups.
            </FaqItem>
            <FaqItem question="Do members need to install anything?">
              No. Members continue using WhatsApp exactly as they do today. The
              only extra step is paying via UPI Autopay on your payment page and
              messaging the WABot bot once — everything else stays inside
              WhatsApp.
            </FaqItem>
            <FaqItem question="Can I manage multiple groups?">
              Yes. You can connect multiple WhatsApp groups to WABot, each with
              its own pricing and payment page, and track them all from a single
              dashboard.
            </FaqItem>
            <FaqItem question="What happens if someone stops paying?">
              When a subscriber&apos;s payment fails or is cancelled, WABot marks
              them as unpaid. They move into the &quot;Members to remove&quot;
              list so you can remove them from the group in one click.
            </FaqItem>
            <FaqItem question="How do members join the group?">
              After successful payment, members receive a private invite link to
              your WhatsApp group. The entire onboarding happens through
              WhatsApp and your payment page — no extra tools needed.
            </FaqItem>
            <FaqItem question="Can invite links be shared?">
              WABot is designed to limit freeloaders. Because access is tied to
              active subscriptions and you can regularly clean out unpaid
              members, shared links stop working as soon as the subscription is
              cancelled or expires.
            </FaqItem>
            <FaqItem question="Which payment methods are supported?">
              WABot integrates with Indian payment gateways that support UPI
              Autopay subscriptions and standard UPI payments, giving your
              members a familiar and trusted checkout experience.
            </FaqItem>
          </div>
        </section>

        {/* FINAL CALL TO ACTION */}
        <section className="rounded-3xl border border-slate-800 bg-gradient-to-r from-emerald-500/15 via-slate-900 to-emerald-500/10 p-6 sm:p-8">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
            <h2 className="text-balance text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Start monetizing your WhatsApp community today
            </h2>
            <p className="text-balance text-sm text-slate-200 sm:text-base">
              Create your WABot payment page, connect your WhatsApp group, and
              turn your existing audience into reliable, recurring subscription
              income — without changing where your community lives.
            </p>
            <button
              className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/40 ${accent}`}
            >
              Create Your WABot Page
              <ArrowRight className="ml-2 h-4 w-4" />
            </button>
            <p className="text-xs text-slate-300">
              No monthly fee. Launch your first paid WhatsApp group in under 10
              minutes.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

type MetricCardProps = {
  label: string;
  value: string;
  helper?: string;
  highlight?: "amber" | "red";
};

function MetricCard({ label, value, helper, highlight }: MetricCardProps) {
  const highlightClasses =
    highlight === "amber"
      ? "text-amber-300"
      : highlight === "red"
      ? "text-rose-300"
      : "text-slate-50";

  return (
    <div className="rounded-2xl bg-slate-900 p-4 ring-1 ring-slate-800">
      <p className="text-[11px] text-slate-400">{label}</p>
      <p className={`mt-1 text-lg font-semibold ${highlightClasses}`}>
        {value}
      </p>
      {helper && (
        <p className="mt-1 text-[11px] text-slate-400">
          {helper}
        </p>
      )}
    </div>
  );
}

type IncomeCardProps = {
  members: string;
  price: string;
  total: string;
  note: string;
  featured?: boolean;
};

function IncomeCard({
  members,
  price,
  total,
  note,
  featured,
}: IncomeCardProps) {
  return (
    <div
      className={`flex flex-col justify-between rounded-3xl border p-5 text-sm shadow-sm shadow-black/40 ${
        featured
          ? "border-emerald-500/60 bg-emerald-500/10"
          : "border-slate-800 bg-slate-950/70"
      }`}
    >
      <div className="space-y-2">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-300">
          {members} members · {price}/month
        </p>
        <p className="text-2xl font-semibold text-slate-50">{total}</p>
        <p className="text-[11px] text-slate-300">
          Recurring every month when members stay subscribed.
        </p>
      </div>
      <p className="mt-3 text-xs text-slate-200">{note}</p>
    </div>
  );
}

type FaqItemProps = {
  question: string;
  children: React.ReactNode;
};

function FaqItem({ question, children }: FaqItemProps) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-950/70 p-4 text-sm text-slate-100">
      <p className="font-medium">{question}</p>
      <p className="mt-2 text-xs text-slate-300">{children}</p>
    </div>
  );
}
