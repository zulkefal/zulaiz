/*
  A moving band of what every client gets, under the hero. Each item is
  stated elsewhere on the site. The list is drawn twice and the track moves
  by half its width, so the loop is seamless; the copy is hidden from screen
  readers. Pauses on hover and stops under prefers-reduced-motion.
*/
const items = [
  "Sent by hand",
  "From your own LinkedIn profile",
  "Approved by you",
  "No bots",
  "No cold calling",
  "Weekly report",
  "$7 per hour",
  "5 free leads to start",
];

function Row({ copy = false }: { copy?: boolean }) {
  return (
    <ul aria-hidden={copy || undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center gap-8 whitespace-nowrap pr-8 text-xl font-semibold tracking-tight sm:gap-10 sm:pr-10 sm:text-3xl"
        >
          {item}
          <span aria-hidden className="size-2 rotate-45 rounded-[2px] bg-current opacity-50 sm:size-2.5" />
        </li>
      ))}
    </ul>
  );
}

export function ProofTicker() {
  return (
    <div className="overflow-hidden border-b border-line bg-accent py-4 text-accent-contrast sm:py-5">
      <div className="animate-track flex w-max hover:[animation-play-state:paused]">
        <Row />
        <Row copy />
      </div>
    </div>
  );
}
