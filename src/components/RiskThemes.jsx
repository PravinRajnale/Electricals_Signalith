import React from "react";
const TONES = {
    red: "bg-[#B5121B]",
    orange: "bg-[#D9731A]",
    amber: "bg-[#B8860B]",
};
const themes = [
    {
        tag: "High · Rising",
        tone: "red",
        title: "Product Quality & Reliability",
        points: [
            "Mentions more than doubled, from 18 a week in September to 43 a week in November. The BLDC 'stops or slows after voltage fluctuation' theme roughly tripled",
            "The fault clusters in one model series sold March–May 2026 and in cities with unstable supply. It shows up in reviews, service logs and dealer returns alike",
            "It became visible across sources weeks before it showed up in the product's star rating"
        ],
    },
    {
        tag: "High · Sustained",
        tone: "red",
        title: "After-Sales Service & Repairs",
        points: [
            "336 mentions (15%), 78% negative and steady across the period.",
            "Median technician wait of about 5 days. Spare-part shortages overlap with the BLDC cluster"
        ],
    },
    {
        tag: "High · Episodic",
        tone: "red",
        title: "Warranty & Replacement",
        points: [
            "Rejected claims and replacement delays peak after each sale event.",
            "Fast replacements often turn detractors into public promoters."
        ],
    },
    {
        tag: "High · Watch",
        tone: "red",
        title: "Safety Concerns",
        points: [
            "Only 75 mentions, but each carries high reputational and legal risk: overheating, shocks and sparking.",
            "Water heater mentions are starting to appear with the onset of winter.",
        ],
    },
    {
        tag: "Medium · New",
        tone: "orange",
        title: "Counterfeits & Dealer Practices",
        points: [
            "Fake-product listings rose sharply in the last four weeks.",
            "Buyers discover fakes when their warranty is rejected, and then blame the brand"
           
        ],
    },
    {
        tag: "Structural",
        tone: "amber",
        title: "Employee & Channel Partner Voice",
        points: [
            "Technicians and dealers flagged BLDC returns and missing spare parts first.",
            "Training gaps on BLDC products lead to misdiagnosis and repeat visits.",
        ],
    },
];
function ThemeCard({ tag, tone, title, points }) {
    return (
        <article className="flex flex-col overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm">
            {/* Severity Tag */}
            <div
                className={`${TONES[tone]} px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-white`}
            >
                {tag}
            </div>
            {/* Theme Content */}
            <div className="flex-1 px-4 pb-5 pt-4">
                <h3 className="mb-3 text-sm font-semibold text-gray-900">
                    {title}
                </h3>
                <ul className="space-y-2.5">
                    {points.map((p, i) => (
                        <li
                            key={i}
                            className="flex gap-2 text-[13px] leading-[1.55] text-gray-600"
                        >
                            <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-gray-500" />
                            <span>{p}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </article>
    );
}
export default function RiskThemes() {
    return (
        <section className="w-full rounded-lg bg-gray-50 p-4 sm:p-6">
            {/* Section Heading */}
            <h2 className="text-[22px] font-semibold text-gray-900">
                Six risk themes, ranked by severity and momentum
            </h2>
            {/* Description */}
            <p className="mt-1 text-[13px] leading-[1.55] text-gray-500">
                Severity reflects volume, negativity, reach and how directly the brand
                is at fault. Momentum reflects the direction of weekly volume in the
                final four weeks of the period.
            </p>
            {/* Theme Cards */}
            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {themes.map((t) => (
                    <ThemeCard key={t.title} {...t} />
                ))}
            </div>
            {/* Strength Banner */}
            <div className="mt-5 flex flex-wrap items-center gap-3 rounded-md bg-lime-50 px-4 py-3 text-[13px] leading-[1.55] text-gray-700">
                <span className="rounded bg-green-800 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    Strength
                </span>
                <span>
                    <strong className="font-semibold">
                        Strengths to amplify:
                    </strong>{" "}
                    Product Performance & Features . Energy Savings & Sustainability . Design & Aesthetics  → see Recommendations
                </span>
            </div>
        </section>
    );
}