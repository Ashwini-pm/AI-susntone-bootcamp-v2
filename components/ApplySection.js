import CaraIntake from "@/components/CaraIntake";
import TaskSubmissionPanel from "@/components/TaskSubmissionPanel";

// The "Apply now" section (AIDA = Action). Lives near the bottom of the landing page.
// - Registrations open  → the Cara intake bot.
// - Registrations closed → the day-wise task/LIP submission panel.
// `layout`: "split" (left copy + right form) or "centered" (copy on top, form below).
export default function ApplySection({ closed = false, days = [], layout = "split" }) {
  const form = closed ? <TaskSubmissionPanel days={days} /> : <CaraIntake />;

  const copy = (
    <div className={layout === "centered" ? "max-w-2xl mx-auto text-center" : "lg:max-w-md"}>
      <p className="font-label-sm text-label-sm text-secondary mb-3">{closed ? "Submit your work" : "Apply now"}</p>
      <h2 className="font-headline-lg text-headline-lg text-on-surface leading-tight">
        {closed ? (
          <>Keep the streak alive.</>
        ) : (
          <>
            Two weeks from now, <span className="text-secondary">this could be your profile.</span>
          </>
        )}
      </h2>
      <p className="font-body-lg text-body-lg text-on-surface-variant mt-4">
        {closed
          ? "Submit your daily task and Learn-in-Public post to stay on track and unlock the next day."
          : "Chat with Cara — about 3 minutes, seven short questions. It's a paid, refundable bootcamp (₹1,000, refunded on completion)."}
      </p>
      {!closed && (
        <ul className={`mt-6 space-y-3 ${layout === "centered" ? "inline-block text-left" : ""}`}>
          {["5 days, onsite — build and ship real AI products", "A verifiable certificate + Claude Pro", "Reviewed within 48 hours"].map(
            (t) => (
              <li key={t} className="flex items-start gap-3 font-body-md text-body-md text-on-surface-variant">
                <i className="fa-solid fa-circle-check text-secondary text-[15px] mt-1" aria-hidden="true" />
                {t}
              </li>
            )
          )}
        </ul>
      )}
    </div>
  );

  return (
    <section id="apply" className="py-24 px-margin-desktop bg-background scroll-mt-24">
      {layout === "centered" ? (
        <div className="max-w-container-max mx-auto">
          <div className="mb-10">{copy}</div>
          <div className="max-w-xl mx-auto">{form}</div>
        </div>
      ) : (
        <div className="max-w-container-max mx-auto grid lg:grid-cols-2 gap-16 items-center">
          {copy}
          <div>{form}</div>
        </div>
      )}
    </section>
  );
}
