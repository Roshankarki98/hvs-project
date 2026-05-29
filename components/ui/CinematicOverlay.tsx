export function CinematicOverlay({ grain = true }: { grain?: boolean }) {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-black/50 via-transparent to-black/80" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-black/70 via-black/20 to-black/50" />
      <div className="pointer-events-none absolute inset-0 z-[1] cinematic-vignette" />
      {grain && (
        <div className="pointer-events-none absolute inset-0 z-[2] film-grain opacity-60" />
      )}
    </>
  );
}
