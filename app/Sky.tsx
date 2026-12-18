const columns = [
    { h: 1, y: 8 },
    { h: 2, y: 4 },
    { h: 3, y: 0 },
    { h: 4, y: -2 },
    { h: 4, y: -4 },
    { h: 5, y: -6 },
    { h: 5, y: -8 },
    { h: 5, y: -8 },
    { h: 5, y: -6 },
    { h: 4, y: -4 },
    { h: 4, y: -2 },
    { h: 3, y: 0 },
    { h: 2, y: 4 },
    { h: 1, y: 8 },
];

function Cube({ tone }: { tone: number }) {
    const left = ["#d5e3f2", "#c9d9ec", "#deebf7"][tone % 3];
    const right = ["#f7fbff", "#ffffff", "#eef5fc"][tone % 3];
    return (
        <svg width="34" height="40" viewBox="0 0 34 40" className="-mb-3.5 block" aria-hidden="true">
            <polygon points="17,1 33,9 17,17 1,9" fill="#ffffff" />
            <polygon points="1,9 17,17 17,35 1,27" fill={left} />
            <polygon points="33,9 17,17 17,35 33,27" fill={right} />
        </svg>
    );
}

export function VoxelCloud({ className = "" }: { className?: string }) {
    return (
        <div className={`float-slow flex items-end justify-center ${className}`} aria-hidden="true">
            {columns.map((col, i) => (
                <div key={i} className="-mx-1.5 flex flex-col-reverse" style={{ transform: `translateY(${col.y}px)` }}>
                    {Array.from({ length: col.h }).map((_, j) => (
                        <Cube key={j} tone={i + j} />
                    ))}
                </div>
            ))}
        </div>
    );
}

export function CloudWord() {
    return (
        <svg viewBox="0 0 64 40" className="mx-1 inline-block h-[0.62em] w-[1.05em] -translate-y-[0.08em] align-middle" aria-hidden="true">
            <ellipse cx="24" cy="24" rx="14" ry="10" fill="white" />
            <ellipse cx="38" cy="22" rx="16" ry="12" fill="white" />
            <ellipse cx="30" cy="16" rx="12" ry="10" fill="white" />
            <rect x="12" y="22" width="40" height="12" fill="white" />
        </svg>
    );
}

export default function Sky({
    children,
    className = "",
    clouds = true,
    tiles = false,
}: {
    children: React.ReactNode;
    className?: string;
    clouds?: boolean;
    tiles?: boolean;
}) {
    return (
        <div className={`relative overflow-hidden ${className}`}>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1a62f0] via-[#49a6ff] to-[#c5ecff]" />
            <div className="pointer-events-none absolute left-1/2 top-1/3 h-[140%] w-[140%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15" />
            <div className="pointer-events-none absolute left-1/2 top-1/3 h-[100%] w-[100%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
            <div className="sky-grid pointer-events-none absolute inset-0" />
            <div className="pointer-events-none absolute -left-8 bottom-[12%] h-20 w-20 rounded-full bg-[#ffe29a] opacity-90 blur-[1px] shadow-[0_0_80px_36px_rgba(255,210,120,0.45)]" />
            <div className="flare pointer-events-none absolute bottom-[20%] left-[4%] w-64 -rotate-[16deg] opacity-80" />
            <div className="flare flare-pink pointer-events-none absolute bottom-[16%] left-[8%] w-40 rotate-[12deg] opacity-70" />

            {tiles && (
                <div className="pointer-events-none absolute right-[7%] top-28 hidden gap-3 lg:grid">
                    <div className="flex gap-3">
                        <div className="glass-tile float-slow h-16 w-16" />
                        <div className="glass-tile float-slow h-10 w-10 translate-y-7" style={{ animationDelay: "0.6s" }} />
                    </div>
                    <div className="flex gap-3 pl-8">
                        <div className="glass-tile float-slow h-8 w-16" style={{ animationDelay: "1.1s" }} />
                        <div className="glass-tile float-slow h-12 w-12" style={{ animationDelay: "0.3s" }} />
                    </div>
                </div>
            )}

            {clouds && (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44">
                    <div className="cloud-drift absolute -left-16 bottom-0 h-40 w-80 rounded-full bg-white/95 blur-2xl" />
                    <div className="cloud-drift-rev absolute left-[22%] -bottom-10 h-52 w-[34rem] rounded-full bg-white blur-2xl" />
                    <div className="cloud-drift absolute -right-10 bottom-0 h-44 w-96 rounded-full bg-white/95 blur-2xl" style={{ animationDelay: "1s" }} />
                </div>
            )}

            <div className="relative z-10">{children}</div>
        </div>
    );
}
