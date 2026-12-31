import SectionWrapper from "./SectionWrapper";

const stages = [
  {
    when: "Live now",
    title: "Find a court. Check in.",
    body: "Court finding, GPS check-in, free player stats, and a runs page where anyone can start a run.",
    live: true,
  },
  {
    when: "March 2027",
    title: "First hosted runs",
    body: "3v3 and 5v5 runs in Greensboro, starting at NC A&T. Claim a spot and see who's in before you leave your room.",
    live: false,
  },
  {
    when: "Coming soon",
    title: "Rankings",
    body: "#1 at A&T. #1 in Greensboro. #1 at your school. Built from games and hours on the court.",
    live: false,
  },
];

export default function WhatsNext() {
  return (
    <SectionWrapper id="i-got-next">
      <div className="rounded-2xl bg-[var(--color-accent-dark)] text-white p-8 md:p-12 lg:p-16 overflow-hidden relative">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/70!">
              Building now · I Got Next
            </p>
            <h2 className="editorial-heading text-white! text-4xl md:text-5xl lg:text-6xl mt-4 leading-[1.05]">
              Who&apos;s got next?
            </h2>
            <p className="text-white/80! max-w-xl text-base leading-[1.75] mt-5">
              I&apos;m building a pickup runs network for Greensboro, starting
              at NC A&amp;T. The group chat says &ldquo;who hooping?&rdquo; and
              four people show up. I Got Next shows who&apos;s in before you
              walk to the court.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://igotnextapp.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full bg-white text-[var(--color-accent-dark)] px-6 py-3 text-sm font-semibold hover:bg-white/90 transition-colors"
            >
              Open the app
            </a>
            <a
              href="https://www.instagram.com/igotnext.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border border-white/40 px-6 py-3 text-sm font-semibold hover:border-white transition-colors"
            >
              @igotnext.app
            </a>
          </div>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {stages.map((stage) => (
            <li
              key={stage.when}
              className="rounded-xl border border-white/15 bg-white/5 p-6"
            >
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/70! flex items-center gap-2">
                {stage.live && (
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
                )}
                {stage.when}
              </p>
              <h3 className="text-xl font-semibold mt-3 text-white!">{stage.title}</h3>
              <p className="text-white/75! text-sm leading-[1.7] mt-2">{stage.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </SectionWrapper>
  );
}
