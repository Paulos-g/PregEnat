import { useEffect, useRef } from "react";

// ─── Types ─────────────────────────────────────────────────────────────────────
interface BabyProgressRingProps {
    name: string;
    /** The `month` field from the /api/auth/child response (string or number) */
    ageInMonths: string | number;
    sex?: string;
}

// ─── Age-appropriate milestone messages ────────────────────────────────────────
function getMilestoneMessage(months: number, sex: string): string {
    const pronoun = sex?.toLowerCase() === "female" ? "She" : "He";
    if (months <= 1) return `${pronoun}'s just arrived — the world is brand new! 🌟`;
    if (months <= 3) return `${pronoun}'s smiling and discovering sounds! 😊`;
    if (months <= 6) return `${pronoun}'s rolling over and exploring textures! 🎈`;
    if (months <= 9) return `${pronoun}'s crawling and babbling up a storm! 🐣`;
    if (months <= 11) return `${pronoun}'s pulling up and almost walking! 👣`;
    if (months === 12) return `${pronoun} made it to one year — Happy Birthday! 🎂`;
    return `${pronoun}'s growing strong every single day! 💪`;
}

// ─── Component ─────────────────────────────────────────────────────────────────
function BabyProgressRing({ name, ageInMonths, sex = "male" }: BabyProgressRingProps) {
    const months = Math.min(Math.max(Number(ageInMonths) || 0, 0), 12);
    const percent = Math.round((months / 12) * 100);

    // SVG ring math
    const size = 200;
    const strokeWidth = 14;
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percent / 100) * circumference;

    const ringRef = useRef<SVGCircleElement>(null);

    // Animate stroke on mount
    useEffect(() => {
        const ring = ringRef.current;
        if (!ring) return;

        // Start from 0, animate to target offset
        ring.style.strokeDashoffset = String(circumference);
        ring.style.transition = "none";

        const id = requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                ring.style.transition = "stroke-dashoffset 1.4s cubic-bezier(0.34, 1.1, 0.64, 1)";
                ring.style.strokeDashoffset = String(offset);
            });
        });

        return () => cancelAnimationFrame(id);
    }, [circumference, offset]);

    const message = getMilestoneMessage(months, sex);

    return (
        <div className="flex flex-col items-center gap-6 py-8 px-4">
            {/* ── Ring ── */}
            <div className="relative flex items-center justify-center">
                {/* Soft glow backdrop */}
                <div
                    className="absolute rounded-full"
                    style={{
                        width: size + 32,
                        height: size + 32,
                        background:
                            "radial-gradient(circle, rgba(238,67,137,0.12) 0%, rgba(147,197,253,0.10) 60%, transparent 80%)",
                    }}
                />

                <svg
                    width={size}
                    height={size}
                    viewBox={`0 0 ${size} ${size}`}
                    className="relative z-10 drop-shadow-[0_8px_24px_rgba(238,67,137,0.22)]"
                    role="img"
                    aria-label={`${months} months old, ${percent}% toward first birthday`}
                >
                    {/* Gradient definition */}
                    <defs>
                        <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#f9a8d4" />
                            <stop offset="50%" stopColor="#ee4389" />
                            <stop offset="100%" stopColor="#93c5fd" />
                        </linearGradient>
                        <filter id="ringGlow">
                            <feGaussianBlur stdDeviation="3" result="blur" />
                            <feMerge>
                                <feMergeNode in="blur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                    </defs>

                    {/* Track ring */}
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        fill="none"
                        stroke="#fce7f3"
                        strokeWidth={strokeWidth}
                    />

                    {/* Progress ring */}
                    <circle
                        ref={ringRef}
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        fill="none"
                        stroke="url(#ringGradient)"
                        strokeWidth={strokeWidth}
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={circumference} /* JS animates this */
                        transform={`rotate(-90 ${size / 2} ${size / 2})`}
                        filter="url(#ringGlow)"
                    />

                    {/* Center content */}
                    <text
                        x="50%"
                        y="44%"
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="font-bold"
                        style={{ fontFamily: "serif", fontSize: "2.6rem", fill: "#be185d" }}
                    >
                        {months}
                    </text>
                    <text
                        x="50%"
                        y="62%"
                        textAnchor="middle"
                        dominantBaseline="middle"
                        style={{
                            fontSize: "0.85rem",
                            fill: "#9d174d",
                            fontWeight: 600,
                            letterSpacing: "0.05em",
                            textTransform: "uppercase",
                        }}
                    >
                        {months === 1 ? "Month" : "Months"}
                    </text>
                </svg>

                {/* Floating badge */}
                <div
                    className="absolute -bottom-3 -right-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border-2 border-white shadow-md text-xl"
                    style={{ background: "linear-gradient(135deg, #fbcfe8, #bfdbfe)" }}
                    aria-hidden="true"
                >
                    {months >= 12 ? "🎂" : months >= 6 ? "🐣" : "👶"}
                </div>
            </div>

            {/* ── Labels ── */}
            <div className="text-center space-y-1.5">
                <h2
                    className="text-2xl font-bold tracking-tight"
                    style={{ color: "#be185d", fontFamily: "serif" }}
                >
                    {name}
                </h2>

                {/* Progress bar label */}
                <p className="text-sm font-semibold text-pink-400 uppercase tracking-widest">
                    {percent}% toward first birthday
                </p>

                {/* Milestone message */}
                <p className="max-w-xs text-[0.92rem] leading-relaxed text-slate-500">
                    {message}
                </p>
            </div>

            {/* ── Mini progress bar ── */}
            <div className="w-full max-w-[220px]">
                <div className="flex justify-between text-xs text-pink-300 font-medium mb-1">
                    <span>Birth</span>
                    <span>1 Year 🎂</span>
                </div>
                <div className="h-2 w-full rounded-full overflow-hidden bg-pink-100">
                    <div
                        className="h-full rounded-full transition-all duration-[1400ms] ease-out"
                        style={{
                            width: `${percent}%`,
                            background: "linear-gradient(to right, #f9a8d4, #ee4389, #93c5fd)",
                        }}
                    />
                </div>
                <p className="mt-1 text-center text-xs text-pink-300">
                    {12 - months > 0
                        ? `${12 - months} month${12 - months === 1 ? "" : "s"} to go!`
                        : "First birthday reached! 🎉"}
                </p>
            </div>
        </div>
    );
}

export default BabyProgressRing;
