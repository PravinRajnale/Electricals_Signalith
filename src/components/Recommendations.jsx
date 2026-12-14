import React from "react";
/* =====================  TOP HALF: ACTION COLUMNS  ===================== */
const columns = [
    {
        heading: "Product & Quality",
        cards: [
            {
                tag: "Fix",
                title:
                    "Send the BLDC 'stops or slows after voltage fluctuation' cluster to Quality & R&D for root-cause analysis on the affected model series",
                signal:
                    "Signal: 34% of Product Quality mentions; tripled in six weeks; same fault in reviews, service logs and dealer returns",
                owner: "Quality & R&D",
                priority: "Critical",
            },
            {
                tag: "Fix",
                title:
                    "Proactively check or replace units from the affected series sold March-May 2026, starting in high-fluctuation cities",
                signal:
                    "Signal: Cluster concentrated in Patna, Lucknow and Kolkata",
                owner: "Quality / Service",
                priority: "High",
            },
        ],
    },
    {
        heading: "Service & Warranty",
        cards: [
            {
                tag: "Fix",
                title:
                    "Stock fault-specific spare parts in hotspot cities and set a 48-hour repair target",
                signal:
                    "Signal: Median technician wait of about 5 days; spare-part shortages flagged by technicians",
                owner: "Service",
                priority: "High",
            },
            {
                tag: "Fix",
                title:
                    "Launch digital warranty registration with clear rules for online purchases",
                signal:
                    "Signal: Warranty rejections peak after sale events",
                owner: "Service / E-commerce",
                priority: "High",
            },
            {
                tag: "Fix",
                title:
                    "Publish installation charges upfront at checkout and on the invoice",
                signal:
                    "Signal: 'Hidden installation charges' is 34% of installation complaints",
                owner: "Service",
                priority: "Medium",
            },
        ],
    },
    {
        heading: "Marketing & E-commerce",
        cards: [
            {
                tag: "Amplify",
                title:
                    "Turn customer bill-savings stories into a pre-summer BLDC campaign (after the fault is fixed)",
                signal:
                    "Signal: Energy Savings is the most positive lens (+38)",
                owner: "Marketing",
                priority: "Medium",
            },
            {
                tag: "Amplify",
                title:
                    "Feature customer home photos and colour options in product listings",
                signal:
                    "Signal: Design & Aesthetics is 60% positive; home photos are the most liked customer content",
                owner: "E-commerce",
                priority: "High",
            },
            {
                tag: "Fix",
                title:
                    "Add a 30-second 'remote pairing and battery' tip video to listings and in the box",
                signal:
                    "Signal: Remote failures are 28% of Performance mentions and are often a set-up issue",
                owner: "E-commerce / CX",
                priority: "Medium",
            },
        ],
    },
    {
        heading: "Channel & Brand Protection",
        cards: [
            {
                tag: "Fix",
                title:
                    "Run takedowns on fake listings and add 'authorised seller' badges",
                signal:
                    "Signal: Counterfeits are MEDIUM · NEW, rising in the last four weeks",
                owner: "Legal / E-commerce",
                priority: "High",
            },
            {
                tag: "Watch",
                title:
                    "Make dealer and technician feedback a standing early-warning feed for Quality",
                signal:
                    "Signal: Channel partners flagged the BLDC returns before customers went public",
                owner: "Sales / Quality",
                priority: "Medium",
            },
        ],
    },
];
const TAG_STYLES = {
    Amplify: "bg-green-700",
    Fix: "bg-red-700",
    Watch: "bg-orange-600",
};
const PRIORITY_STYLES = {
    High: "bg-slate-700 text-white",
    Medium: "bg-slate-700 text-white",
    Low: "bg-slate-500 text-white",
    Critical: "bg-slate-700 text-white"
};
function ActionCard({ tag, title, signal, owner, priority }) {
    return (
        <article className="rounded-md bg-white px-4 py-3.5 shadow-sm ring-1 ring-black/5">
            <span
                className={`inline-block rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white ${TAG_STYLES[tag]}`}
            >
                {tag}
            </span>
            <h4 className="mt-2 text-[15px] font-semibold leading-snug text-gray-900">
                {title}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-gray-900">{signal}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                    {owner}
                </span>
                <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${PRIORITY_STYLES[priority]}`}
                >
                    {priority}
                </span>
            </div>
        </article>
    );
}
function ActionColumn({ heading, cards }) {
    return (
        <div>
            <h3 className="mb-3 text-base font-bold text-slate-800">{heading}</h3>
            <div className="space-y-3">
                {cards.map((c) => (
                    <ActionCard key={c.title} {...c} />
                ))}
            </div>
        </div>
    );
}
/* =====================  BOTTOM HALF: NEXT 60 DAYS  ===================== */
const weeklyMentions = [18, 19, 20, 21, 22, 23, 24, 25, 30, 34, 38, 42, 43];
const weekLabels = {
    0: "1 Sep",
    2: "15 Sep",
    4: "29 Sep",
    6: "13 Oct",
    8: "27 Oct",
    10: "10 Nov",
    12: "24 Nov",
};
const watchList = [
    {
        when: "Ongoing",
        topic: "Track the BLDC fix:",
        text: "Watch weekly complaints for the affected series. The target is a clear downward trend before summer demand starts.",
    },
    {
        when: "Dec – Jan",
        topic: "Winter water-heater season:",
        text: "Water heater leak, heating and pressure complaints rise. Route any safety mention within the same day.",
    },
    {
        when: "Late Dec – Jan",
        topic: "Year-end and Republic Day sales:",
        text: "Expect spikes in delivery damage, installation delays and warranty confusion for online buyers.",
    },
    {
        when: "Jan – Feb",
        topic: "Pre-summer dealer stocking:",
        text: "The fix must reach dealer stock before the season. Dealer feedback will show first whether it worked.",
    },
    {
        when: "Ongoing",
        topic: "Counterfeit listings ahead of summer:",
        text: "Fake fan listings usually grow before peak season. Keep takedowns running.",
    },
    {
        when: "Feb",
        topic: "Summer campaign planning:",
        text: "Use the strengths (energy savings, design, air delivery) once quality signals are back to normal.",
    },
];
const monitoring = [
    {
        title: "Real-time alerts",
        text: "Product-fault keywords by model and series. Alert when weekly complaints for any model rise more than 50%, and send any safety mention to Quality and Service within 1 hour.",
    },
    {
        title: "Competitor benchmark",
        text: "A weekly net-sentiment view against Peer Brands A, B and C by lens and product category, so leadership can see whether the quality gap is closing.",
    },
    {
        title: "Service and Channel listening",
        text: "Combine service logs, dealer feedback and reviews in one view.This cross-source match is what catches product faultsbefore ratings drop.",
    },
];
function MentionsChart() {
    // Plot area: x 40–510, y 20–260 inside a 520 × 300 viewBox
    const left = 40;
    const top = 20;
    const plotW = 470;
    const plotH = 240;
    const max = 50;
    const slot = plotW / weeklyMentions.length;
    const barW = 24;
    const lastFour = weeklyMentions.length - 4;
    const yFor = (v) => top + plotH - (v / max) * plotH;
    const xFor = (i) => left + slot * i + (slot - barW) / 2;
    const videoIdx = lastFour; // week of 3 Nov
    return (
        <svg
            viewBox="0 0 520 300"
            className="h-auto w-full"
            role="img"
            aria-label="Youth Access Concerns mentions per week, rising from about 10 in early September to 25 in the week of 24 November"
        >
            {[0, 10, 20, 30, 40, 50].map((t) => (
                <g key={t}>
                    <line
                        x1={left}
                        x2={left + plotW}
                        y1={yFor(t)}
                        y2={yFor(t)}
                        className={t === 0 ? "stroke-gray-700" : "stroke-gray-100"}
                    />
                    <text
                        x={left - 8}
                        y={yFor(t) + 3}
                        textAnchor="end"
                        className="fill-gray-400 text-[9px]"
                    >
                        {t}
                    </text>
                </g>
            ))}
            {weeklyMentions.map((v, i) => {
                const recent = i >= lastFour;
                return (
                    <g key={i}>
                        <rect
                            x={xFor(i)}
                            y={yFor(v)}
                            width={barW}
                            height={yFor(0) - yFor(v)}
                            className={recent ? "fill-blue-700" : "fill-blue-200"}
                        />
                        {recent && (
                            <text
                                x={xFor(i) + barW / 2}
                                y={yFor(v) - 5}
                                textAnchor="middle"
                                className="fill-blue-900 text-[10px] font-semibold"
                            >
                                {v}
                            </text>
                        )}
                        {weekLabels[i] && (
                            <text
                                x={xFor(i) + barW / 2}
                                y={yFor(0) + 16}
                                textAnchor="middle"
                                className="fill-gray-500 text-[9px]"
                            >
                                {weekLabels[i]}
                            </text>
                        )}
                    </g>
                );
            })}
            <text
                x={225}
                y={58}
                textAnchor="middle"
                className="fill-gray-500 text-[9px]"
            >
                BLDC fault cluster emerges            </text>
            <line
                x1={262}
                y1={64}
                x2={xFor(videoIdx) + 4}
                y2={yFor(weeklyMentions[videoIdx]) - 4}
                className="stroke-gray-400"
            />
        </svg>
    );
}
function WatchSection() {
    return (
        <section className="mt-8 rounded-lg bg-gray-50 p-5 sm:p-6">
            <h2 className="text-xl font-bold text-gray-900">
                The next 60 days: what to watch{" "}
                <span className="ml-1 text-xs font-normal text-gray-500">
                    Dec 2026 – Jan 2027
                </span>
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
                <figure className="rounded-md bg-white p-5 shadow-sm ring-1 ring-black/5">
                    <figcaption className="mb-2 text-xs italic text-gray-500">
                        Product Quality & Reliability: mentions per week
                    </figcaption>
                    <MentionsChart />
                    <p className="mt-2 text-xs text-gray-500">
                        Mentions more than doubled (18 → 43 a week), driven by BLDC fans stopping
                        or slowing after voltage fluctuations in one model series.
                    </p>
                </figure>
                <ul className="space-y-3 rounded-md bg-white p-5 shadow-sm ring-1 ring-black/5">
                    {watchList.map((w) => (
                        <li
                            key={w.topic}
                            className="flex gap-2 text-sm leading-relaxed text-gray-600"
                        >
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gray-500" />
                            <span>
                                <strong className="font-semibold text-gray-900">
                                    {w.when} · {w.topic}
                                </strong>{" "}
                                {w.text}
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
            <h3 className="mb-3 mt-6 text-base font-bold italic text-gray-900">
                Recommended monitoring set-up
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {monitoring.map((m) => (
                    <article
                        key={m.title}
                        className="overflow-hidden rounded-md bg-white shadow-sm ring-1 ring-black/5"
                    >
                        <div className="bg-teal-700 px-4 py-2 text-sm font-bold italic text-white">
                            {m.title}
                        </div>
                        <p className="px-4 py-3 text-sm leading-relaxed text-gray-600">
                            {m.text}
                        </p>
                    </article>
                ))}
            </div>
        </section>
    );
}
export default function Recommendations() {
    return (
        <section className="w-full">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
                {columns.map((col) => (
                    <ActionColumn key={col.heading} {...col} />
                ))}
            </div>

            <WatchSection />
        </section>
    );
}