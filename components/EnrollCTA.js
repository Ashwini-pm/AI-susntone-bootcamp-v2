// Shared "Enroll now" CTA — the landing's final section, reused above the footer on every page.
// Links point to /#apply (the Cara intake card on the landing) so it works from any page.
// On dark (navy) surfaces the brand inverts buttons: primary = white fill / navy text;
// secondary = white outline on transparent. Flat — no gradients, no grid texture.
export default function EnrollCTA() {
  return (
    <section className="py-24 px-margin-desktop">
      <div className="max-w-container-max mx-auto bg-primary rounded-lg p-12 lg:p-24 text-center text-on-primary">
        <div className="space-y-8">
          <h2 className="font-display-lg text-display-lg-mobile md:text-display-lg text-white">
            Stop watching. <br />Start building.
          </h2>
          <p className="text-body-lg max-w-2xl mx-auto text-white/80">
            Applications close soon for the next cohort. Secure your spot and join the next generation of
            AI-native builders.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
            <a
              href="/#apply"
              className="bg-white text-primary px-6 py-3 font-label-md text-label-md rounded hover:bg-navy-alt transition-colors duration-fast ease-standard inline-flex items-center justify-center"
            >
              Apply to bootcamp
            </a>
            <a
              href="/#apply"
              className="border border-white text-white px-6 py-3 font-label-md text-label-md rounded hover:bg-white/10 transition-colors duration-fast ease-standard inline-flex items-center justify-center"
            >
              Talk to admissions
            </a>
          </div>
          <p className="text-label-sm text-white/60">Onsite · Refundable deposit · Cohort limited to 50 seats</p>
        </div>
      </div>
    </section>
  );
}
