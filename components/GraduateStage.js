// Hero "stage" — the Awareness moment: what a Sunstone graduate's profile looks like.
// Brand-styled version of the stage mockup (placeholder photo block + live project + verified creds).
export default function GraduateStage() {
  const skills = ["Claude API", "RAG", "Agents", "Next.js", "Vercel"];
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
        {/* Photo block with name overlay */}
        <div className="sm:col-span-2 relative rounded-lg overflow-hidden bg-primary min-h-[200px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="Sunstone AI Bootcamp graduate"
            src="/assets/student.jpg"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-black/45">
            <div className="font-label-md text-label-md text-white">Ananya Sharma</div>
            <div className="font-label-sm text-label-sm text-white/80">Sunstone AI Bootcamp</div>
          </div>
        </div>

        {/* Cards: live project + verified creds */}
        <div className="sm:col-span-3 space-y-4">
          <div className="bg-white rounded-lg shadow-sm p-5">
            <span className="inline-flex items-center gap-2 font-label-sm text-label-sm text-secondary uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              Live · Featured project
            </span>
            <h3 className="font-headline-md text-[20px] leading-tight text-on-surface mt-2">ResolveAI</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">AI customer support agent for Indian SMBs</p>
            <p className="font-label-sm text-label-sm text-primary mt-1">resolveai.ananya.dev</p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 font-label-sm text-label-sm text-on-surface-variant">
              <span><b className="text-on-surface">4</b> paying customers</span>
              <span><b className="text-on-surface">1.4k</b> tickets/mo</span>
              <span><span className="text-secondary">★</span> <b className="text-on-surface">480</b> on GitHub</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-5">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-secondary/15 text-secondary flex items-center justify-center shrink-0">
                <i className="fa-solid fa-certificate text-[16px]" aria-hidden="true" />
              </span>
              <div>
                <div className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Verified graduate</div>
                <div className="font-label-md text-label-md text-on-surface">Sunstone AI Bootcamp</div>
              </div>
            </div>
            <div className="mt-4">
              <div className="font-label-sm text-label-sm text-on-surface-variant mb-2">Skills shipped</div>
              <div className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span key={s} className="px-3 py-1 rounded-chip bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="text-center font-label-md text-label-md text-on-surface mt-5">
        The profile recruiters in 2026 actually screen for.
      </p>
    </div>
  );
}
