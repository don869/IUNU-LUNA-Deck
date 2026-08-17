const STATS = [
  {
    value: "25%",
    label: "production increase",
    detail: "Faster-recovering compartments returned to full pruning 2 weeks earlier.",
  },
  {
    value: "€78k",
    label: "additional revenue",
    detail: "From improved recovery speed vs. uniform pruning.",
  },
  {
    value: "25x",
    label: "more plant data",
    detail: "Compartments needing recovery time protected from over-intervention.",
  },
];

export default function CaseStudySlide() {
  return (
    <div className="case-study flex h-screen w-screen items-center justify-center px-10">
      <div className="mx-auto flex max-w-4xl flex-col gap-8 text-left">
        <div className="flex flex-col gap-3">
          <span className="w-fit rounded-full border kicker-border kicker-bg px-4 py-1 text-sm font-medium tracking-wide kicker-text">
            Case Study
          </span>
          <h1 className="text-4xl font-semibold leading-tight title-text">
            Heatwave Recovery at Compartment Level
          </h1>
          <p className="max-w-2xl text-lg lead-text">
            A mid-summer heatwave caused uneven compartment recovery. A uniform 25%
            pruning cut was applied across the whole house, without data to
            differentiate faster-recovering sections from slower ones.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {STATS.map((stat) => (
            <div key={stat.label} className="tile-border tile-bg rounded-xl border px-5 py-4">
              <div className="stat-value text-4xl font-semibold">{stat.value}</div>
              <div className="stat-label mt-1 text-sm font-medium">{stat.label}</div>
              <div className="stat-detail mt-2 text-sm">{stat.detail}</div>
            </div>
          ))}
        </div>

        <p className="footer-text text-sm">IUNU &nbsp;|&nbsp; www.IUNU.com</p>
      </div>

      <style>{`
        .case-study {
          color-scheme: light;
          background: #f9f9f7;
          --title-text:  #0b0b0b;
          --lead-text:   #52514e;
          --kicker-border: rgba(11,11,11,0.10);
          --kicker-bg:   #cde2fb;
          --kicker-text: #184f95;
          --tile-bg:     #fcfcfb;
          --tile-border: rgba(11,11,11,0.10);
          --stat-value:  #0b0b0b;
          --stat-label:  #52514e;
          --stat-detail: #898781;
          --footer-text: #898781;
          --good:        #006300;
        }
        @media (prefers-color-scheme: dark) {
          :root:not([data-theme="light"]) .case-study {
            color-scheme: dark;
            background: #0d0d0d;
            --title-text:  #ffffff;
            --lead-text:   #c3c2b7;
            --kicker-border: rgba(255,255,255,0.10);
            --kicker-bg:   #184f95;
            --kicker-text: #cde2fb;
            --tile-bg:     #1a1a19;
            --tile-border: rgba(255,255,255,0.10);
            --stat-value:  #ffffff;
            --stat-label:  #c3c2b7;
            --stat-detail: #898781;
            --footer-text: #898781;
            --good:        #0ca30c;
          }
        }
        :root[data-theme="dark"] .case-study {
          color-scheme: dark;
          background: #0d0d0d;
          --title-text:  #ffffff;
          --lead-text:   #c3c2b7;
          --kicker-border: rgba(255,255,255,0.10);
          --kicker-bg:   #184f95;
          --kicker-text: #cde2fb;
          --tile-bg:     #1a1a19;
          --tile-border: rgba(255,255,255,0.10);
          --stat-value:  #ffffff;
          --stat-label:  #c3c2b7;
          --stat-detail: #898781;
          --footer-text: #898781;
          --good:        #0ca30c;
        }
        .case-study .title-text { color: var(--title-text); }
        .case-study .lead-text { color: var(--lead-text); }
        .case-study .kicker-border { border-color: var(--kicker-border); }
        .case-study .kicker-bg { background: var(--kicker-bg); }
        .case-study .kicker-text { color: var(--kicker-text); }
        .case-study .tile-bg { background: var(--tile-bg); }
        .case-study .tile-border { border-color: var(--tile-border); }
        .case-study .stat-value { color: var(--good); font-variant-numeric: proportional-nums; }
        .case-study .stat-label { color: var(--stat-label); }
        .case-study .stat-detail { color: var(--stat-detail); }
        .case-study .footer-text { color: var(--footer-text); }
      `}</style>
    </div>
  );
}
