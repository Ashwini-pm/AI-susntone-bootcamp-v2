import Script from "next/script";
import Nav from "@/components/Nav";
import GraduateStage from "@/components/GraduateStage";
import ApplySection from "@/components/ApplySection";
import CurriculumSection from "@/components/CurriculumSection";
import EnrollCTA from "@/components/EnrollCTA";
import Footer from "@/components/Footer";
import { registrationsClosed, daysWithStatus } from "@/lib/schedule";

// Apply-section layout: "split" (left copy + right form) or "centered" (form centered). Flip to compare.
const APPLY_LAYOUT = "split";

// Re-evaluate (ISR ~10 min) so the intake → submission swap flips on the registration-close date.
export const revalidate = 600;

export default function LandingPage() {
  const closed = registrationsClosed();
  const days = daysWithStatus();
  return (
    <div className="bg-background text-on-surface min-h-screen">
      <Nav />

      <main className="pt-20">
        {/* Hero Section — flat off-white, signature gold caption above a navy headline */}
        <section className="relative bg-background">
          <div className="px-margin-desktop py-24 max-w-container-max mx-auto">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-1/2 space-y-8">
                <p className="font-label-sm text-label-sm text-secondary flex items-center gap-2">
                  <i className="fa-solid fa-circle-check text-[12px]" aria-hidden="true" />
                  Admissions now open
                </p>
                <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg lg:text-[64px] lg:leading-[68px] text-on-surface">
                  Sunstone&apos;s first <span className="text-secondary">AI bootcamp</span> is now open.
                </h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
                  Five days, onsite. Build and ship real AI products with Claude — a guided build plus your own capstone.
                  Walk into placements as the candidate companies actually want.
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <a
                    href="#apply"
                    className="bg-primary text-on-primary px-6 py-3 font-label-md text-label-md rounded hover:bg-navy-hover active:bg-navy-pressed transition-colors duration-fast ease-standard inline-flex items-center"
                  >
                    Apply now
                  </a>
                  <a
                    href="#detailed-curriculum"
                    className="border border-primary text-primary px-6 py-3 font-label-md text-label-md rounded hover:bg-navy-alt transition-colors duration-fast ease-standard inline-flex items-center"
                  >
                    See curriculum
                  </a>
                </div>
                <div className="flex items-center gap-4 text-on-surface-variant font-body-md text-body-md">
                  <div className="flex -space-x-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img alt="Alumni" className="w-10 h-10 rounded-full border-2 border-background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1ejAa3cLeSktUrmltC-VhedNSTzAxDJX5UwYnAIK09FbiDYiSEI8IYzHmdh5fFMzHZ4fqjqYAg884KUUNMjI7tdrCNQwMlI6d46YCMrGrpHTZG9EVP5VPd6LnVMtBDYBVcmWxvgBs6-zQb8SCq55sY1N-i15lvga-P6vjW6ieGDgUCe6A-simAGiYdD9yBaR_JDzCdDRZwZfvLtUAJszsP3wKhqrqFLO5iKafigDgYOIpxw_MgYg2Vwn0O2lDtrleebgXuOfYQp0" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img alt="Alumni" className="w-10 h-10 rounded-full border-2 border-background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrKPdagQxuO8VoHjflSrJMenISuNyN6ySuisgmNJqPIHHL_Ygi9KfCTfS0Ka1NRSFwE5-sqZhl18GP13IRsiBmfl4AU8bnp1TQMiEuNw_dYxnnRSH9wJv6wnzYbT8M_De0z_8l38NmbVIz8JCSZgvBTim69ZgYj2LXwyYDds0-cltx9KF7Ni78-aDZOyAtURSDyhlASO8NS188d1iuw2iJSH2t6WBvbuDhbdD5IUakRnD9rToRAhbcG7s0ebJN-ImJyFvhobAIE8w" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img alt="Alumni" className="w-10 h-10 rounded-full border-2 border-background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAudrjehj9qgHx0esUTwd69FSFVk6AmNtjz2-4IXEBzTT9bw6rcBgdI2y5CbAqkBZ7IvjkwfgfBlsj_sRoO4uHFFyJeqm4Lm1RZe8QprocbNf-YaUb4Z3sfOO2-wibsr_SGxSVvg4N4zgaMUBcCe9Cr64vOv4BViBXgljtcM_3GruVyssKCTcAdLer1lCcbRh-zWPtjzBu0M8lSD_N3Lg58Cs701KMBi5owITryEHYXBxE_CSyt8EWFzNKx8E3OjIVds_FZvNvlg_w" />
                  </div>
                  <span>Join 450+ alumni from top tech firms</span>
                </div>
              </div>
              <div className="lg:w-1/2 w-full">
                <GraduateStage />
              </div>
            </div>
          </div>
        </section>

        {/* The claim — why building (not just using) AI is what recruiters screen for */}
        <section className="py-24 px-margin-desktop bg-background" id="claim">
          <div className="max-w-container-max mx-auto">
            <blockquote className="max-w-4xl mx-auto text-center font-headline-lg text-headline-lg text-on-surface leading-tight">
              In 2026, the gap isn&apos;t between students who know AI and students who don&apos;t. It&apos;s between
              students who can <span className="text-secondary">build</span> with AI and students who only know how to{" "}
              <span className="text-on-surface-variant">use</span> it.
              <span className="block mt-6 font-label-md text-label-md text-on-surface-variant">
                — Every tech recruiter we spoke to, in some form
              </span>
            </blockquote>

            <p className="text-center font-label-sm text-label-sm text-secondary mt-20 mb-6">
              What recruiters are actually asking students in 2026
            </p>
            <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
              {[
                ['"What have you built with AI?"', true],
                ['"Walk me through a project that uses LLMs."', false],
                ['"Have you deployed anything live?"', false],
                ['"What AI tools do you use day-to-day?"', false],
                ['"Show me your GitHub."', false],
                ['"Can you build a feature using Claude in front of me?"', false],
              ].map(([q, hi]) => (
                <span
                  key={q}
                  className={
                    hi
                      ? "px-5 py-2.5 rounded-chip bg-primary text-on-primary font-label-md text-label-md"
                      : "px-5 py-2.5 rounded-chip bg-white border border-outline text-on-surface font-label-md text-label-md"
                  }
                >
                  {q}
                </span>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-20 max-w-4xl mx-auto">
              <div className="bg-white rounded-lg shadow-sm p-8">
                <div className="font-display-lg text-display-lg text-primary mb-3">78%</div>
                <h4 className="font-headline-md text-[20px] leading-tight text-on-surface mb-2">
                  of tech recruiters screen for AI fluency
                </h4>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Not &ldquo;AI awareness&rdquo; — demonstrable ability to build. Resumes without it are getting filtered
                  before the first round.
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-sm p-8">
                <div className="font-display-lg text-display-lg text-primary mb-3">3×</div>
                <h4 className="font-headline-md text-[20px] leading-tight text-on-surface mb-2">
                  interview callbacks for candidates with a live AI project
                </h4>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  A deployed URL on your résumé is the single highest-signal proof you can offer. Recruiters open it on
                  their phone while you&apos;re talking.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What you'll learn — five skills, taught by doing */}
        <section className="py-24 px-margin-desktop bg-white" id="learn">
          <div className="max-w-container-max mx-auto text-center">
            <p className="font-label-sm text-label-sm text-secondary mb-3">What you&apos;ll learn</p>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              Five things. <span className="text-on-surface-variant">Taught by doing, not by lecture.</span>
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-4 max-w-2xl mx-auto">
              Every concept is paired with you actually building it the same day. No notes. No exams. Just shipping.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mt-16 text-left max-w-4xl mx-auto">
              {[
                ["Building real AI web apps", "From idea to deployed URL. The full stack — frontend, API, state, deploy."],
                ["Claude as your pair programmer", "The single skill that 10× your output. Stop typing code. Start describing it."],
                ["Grounding AI in your data (RAG)", "Make the AI actually know your data — notes, PDFs, APIs. Behind every serious AI product."],
                ["Tool use & simple agents", "Give the AI hands. Let it search, call APIs, take actions. The frontier most freshers haven't touched."],
                ["Talking about it in interviews", "How to walk a recruiter through your app, your stack choices, and the tradeoffs you made. The skill that turns the project into an offer."],
              ].map(([title, body], i) => (
                <div
                  key={title}
                  className={`bg-white rounded-lg shadow-sm p-6 flex items-start gap-4 ${
                    i === 4 ? "md:col-span-2" : ""
                  }`}
                >
                  <div className="shrink-0 w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-label-md text-label-md">
                    {i + 1}
                  </div>
                  <div>
                    <h4 className="font-headline-md text-[20px] leading-tight text-on-surface mb-1">{title}</h4>
                    <p className="font-body-md text-body-md text-on-surface-variant">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CurriculumSection />

        {/* Schedule + instructor — flat navy with a light grid texture */}
        <section className="relative overflow-hidden py-24 px-margin-desktop bg-primary-container" id="schedule-instructor">
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
              WebkitMaskImage: "radial-gradient(ellipse at center, black 55%, transparent 100%)",
              maskImage: "radial-gradient(ellipse at center, black 55%, transparent 100%)",
            }}
          />
          <div className="relative z-10 max-w-container-max mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Side: Schedule */}
              <div className="space-y-10">
                <h2 className="text-white font-display-lg text-display-lg-mobile md:text-display-lg leading-tight">
                  Your 5-day schedule
                </h2>
                <div className="space-y-4">
                  <div className="bg-white/5 border border-white/15 p-6 rounded-lg">
                    <h4 className="text-white font-headline-md text-[20px] leading-tight mb-1">Day 1 &amp; 2: Fundamentals</h4>
                    <p className="text-white/70 font-body-md text-body-md">Core AI concepts, prompt engineering, and environment setup.</p>
                  </div>
                  <div className="bg-white/5 border border-white/15 p-6 rounded-lg">
                    <h4 className="text-white font-headline-md text-[20px] leading-tight mb-1">Day 3 &amp; 4: Learning</h4>
                    <p className="text-white/70 font-body-md text-body-md">Building autonomous systems, advanced RAG, and agentic workflows.</p>
                  </div>
                  <div className="bg-white/5 border border-white/15 p-6 rounded-lg">
                    <h4 className="text-white font-headline-md text-[20px] leading-tight mb-1">Day 5: Ship &amp; capstone</h4>
                    <p className="text-white/70 font-body-md text-body-md">Deploy your project, kick off the capstone, and an interview-prep session.</p>
                  </div>
                </div>
              </div>
              {/* Right Side: Instructor */}
              <div className="flex flex-col items-center text-center">
                <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-white/10 overflow-hidden mb-8">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt="Alex Blake" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSIHjU-sP4FkKJs7vRO_ITN9f_C5iiBcYLNTqIe7B-bBZMjW3Wo1r-Hr0-2WZ1MUXRWGky2NMRrp24rejjg6oZ8F5e5VqVycUN9C0MhGqDJLkvIYQOWJRt2AjBStY57Tnlc3EvWvd0SHGkywyCwy5k-UrQCtnbYQQjyprVw-Xk2z80bwhkIRfiafVXSVMvcOck_luZ565mRhpt4FYbwRpgfvYZX91mKGigAs6-SipgauFCS9pfYSLRDR5ehlapE0FQ0vXzdR9vQsM" />
                </div>
                <div className="space-y-4 max-w-md">
                  <h3 className="text-white font-headline-md text-headline-md">Alex Blake</h3>
                  <p className="text-white/80 font-body-lg text-body-lg">
                    Ex-Google, scaling generative systems for a decade. Alex focuses on practical, production-ready AI
                    implementation.
                  </p>
                  <div className="pt-4 flex justify-center">
                    <a
                      className="inline-flex items-center justify-center w-12 h-12 rounded bg-white/10 text-white hover:bg-white hover:text-primary transition-colors duration-fast ease-standard"
                      href="#"
                      aria-label="LinkedIn"
                    >
                      <i className="fa-brands fa-linkedin-in text-[20px]" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 px-margin-desktop bg-white" id="tools-learned">
          <div className="max-w-container-max mx-auto text-center">
            <h2 className="font-headline-lg text-headline-lg text-center text-on-surface mb-16">Tools you&apos;ll learn</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-y-12 gap-x-8 max-w-5xl mx-auto">
              {[
                ["Claude", "/assets/claude%20logo.jpeg"],
                ["ChatGPT", "/assets/chatgpt%20logo.png"],
                ["Gemini", "/assets/gemini%20logo.png"],
                ["Gamma", "/assets/gamma%20ai%20logo.jpeg"],
                ["DALL·E", "/assets/dalle%20logo.png"],
                ["Lovable", "/assets/lovable%20logo.jpeg"],
                ["n8n", "/assets/n8n%20logo.png"],
                ["Claude Code", "/assets/claude%20code%20logo.png"],
                ["Vercel", "/assets/vercel%20logo.png"],
                ["GitHub", "/assets/github%20logo.png"],
              ].map(([alt, src]) => (
                <div key={alt} className="flex flex-col items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt={alt} className="w-40 h-40 object-contain" src={src} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 px-margin-desktop bg-background" id="what-you-get">
          <div className="max-w-container-max mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1 flex justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt="Verifiable certificate of accomplishment"
                  className="w-full rounded-lg max-w-sm"
                  src="/assets/certificate.png"
                />
              </div>
              <div className="order-1 lg:order-2 space-y-6 lg:max-w-xl">
                <p className="font-label-sm text-label-sm text-secondary">What you&apos;ll get</p>
                <h2 className="font-headline-lg text-headline-lg leading-tight text-on-surface">
                  More than a certificate.
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Complete the bootcamp and you walk away with proof, a product, and the tools to keep building.
                </p>
                <ul className="space-y-5">
                  {[
                    [
                      "fa-certificate",
                      "A verifiable certificate of accomplishment",
                      "Link it straight from your résumé and LinkedIn — recruiters can verify it.",
                    ],
                    [
                      "fa-bolt",
                      "Claude Pro to keep shipping",
                      "Top graduates get complimentary Claude Pro, so you keep building long after the cohort ends.",
                    ],
                    [
                      "fa-rocket",
                      "A real, deployed AI product",
                      "A live URL and a GitHub repo for your portfolio — the highest-signal proof you can show.",
                    ],
                  ].map(([icon, title, body]) => (
                    <li key={title} className="flex items-start gap-4">
                      <span className="shrink-0 w-10 h-10 rounded-full bg-secondary/15 text-secondary flex items-center justify-center">
                        <i className={`fa-solid ${icon} text-[16px]`} aria-hidden="true" />
                      </span>
                      <div>
                        <h4 className="font-headline-md text-[18px] leading-tight text-on-surface mb-1">{title}</h4>
                        <p className="font-body-md text-body-md text-on-surface-variant">{body}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <a
                  href="#apply"
                  className="bg-primary text-on-primary px-6 py-3 font-label-md text-label-md rounded hover:bg-navy-hover active:bg-navy-pressed transition-colors duration-fast ease-standard inline-flex items-center"
                >
                  Apply now
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Action — Apply now (Cara) / submission panel when registrations close */}
        <ApplySection closed={closed} days={days} layout={APPLY_LAYOUT} />

        {/* FAQ Section */}
        <section className="py-24 px-margin-desktop max-w-container-max mx-auto" id="faq">
          <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-20 items-start">
            {/* Left: intro + contact (sticky on desktop) */}
            <div className="lg:sticky lg:top-28">
              <p className="font-label-sm text-label-sm text-secondary mb-3">FAQ</p>
              <h2 className="font-headline-lg text-headline-lg text-on-surface leading-tight">
                Frequently asked questions
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mt-4">
                Everything you need to know before you apply.
              </p>
              <div className="mt-8 bg-white rounded-lg shadow-sm p-6">
                <h4 className="font-headline-md text-[18px] leading-tight text-on-surface mb-1">Still have a question?</h4>
                <p className="font-body-md text-body-md text-on-surface-variant mb-5">
                  Reach the team and we&apos;ll get back to you.
                </p>
                <div className="flex items-center gap-3">
                  {[
                    ["Email", "mailto:hello@sunstone.in", "fa-solid fa-envelope"],
                    ["WhatsApp", "#", "fa-brands fa-whatsapp"],
                  ].map(([label, href, icon]) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      className="w-10 h-10 rounded-full bg-surface-container text-primary flex items-center justify-center hover:bg-primary hover:text-on-primary transition-colors duration-fast ease-standard"
                    >
                      <i className={`${icon} text-[16px]`} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
            {/* Right: accordion */}
            <div className="space-y-4">
            {[
              [
                "What is the Sunstone AI Builder Bootcamp?",
                "An intensive, hands-on 5-day onsite bootcamp where you build and ship real AI products with Claude — a guided project plus your own capstone. You learn by building, in person, alongside instructors and your cohort; every concept is paired with you shipping it the same day, not slide-only lectures.",
              ],
              [
                "Is it online or offline?",
                "It's an onsite, in-person bootcamp — all five days happen on campus, building in the same room as your instructors and cohort.",
              ],
              [
                "Who is eligible to apply?",
                "It's open to pre-final-year students. There's no minimum CGPA or prior AI experience required — we filter for curiosity, not credentials. A basic grasp of programming fundamentals helps you move faster, but it isn't a hard gate.",
              ],
              [
                "I'm a pre-final-year student. Am I eligible to apply?",
                "Yes — pre-final-year students are exactly who this pilot cohort is built for.",
              ],
              [
                "Is there a fee, and is it refundable?",
                "Yes — it's a paid, refundable bootcamp. You pay a ₹1,000 deposit to confirm your seat, fully refunded once you successfully complete the bootcamp. There are no other hidden costs.",
              ],
              [
                "What will I actually build?",
                "Two projects. First, a guided project that takes you through the full build-and-deploy flow using tools like Claude, Claude Code, Lovable, n8n, Vercel and GitHub. Then a capstone — your own AI product — which you kick off during the bootcamp and finish in your own time afterward, with follow-up doubt-solving sessions to help you ship it.",
              ],
              [
                "Is there interview prep?",
                "Yes — there's a dedicated interview-prep session on how to talk a recruiter through your projects, your stack choices, and the tradeoffs you made. That's often the skill that turns a project into an offer.",
              ],
              [
                "What's the time commitment?",
                "Five intensive onsite days, building every day — plus your own time afterward to finish the capstone. It's build-heavy: you'll be shipping something each day, not just watching.",
              ],
              [
                "What if I can't make it to a day?",
                "It's onsite and the days are participatory build sessions, so attending in person matters — each day builds on the last. If you have an unavoidable conflict, talk to the team and we'll help where we can.",
              ],
              [
                "Will I get a certificate?",
                "Yes — on successful completion you receive a verifiable certificate of accomplishment that you can link from your résumé and LinkedIn profile.",
              ],
              [
                "What's the application process?",
                "Chat with Cara, our admissions bot — about 3 minutes, seven short questions. We review every application within 48 hours and get back to you on email.",
              ],
              [
                "How does the community work?",
                "Once you're enrolled, you join the cohort WhatsApp group (the invite link comes in your enrollment email) — that's where day-to-day chat, help, and announcements happen.",
              ],
              [
                "Is the bootcamp worth it?",
                "You walk away with shipped, deployed AI projects, a verifiable certificate, and the ability to talk a recruiter through what you built — the single highest-signal proof employers look for in 2026.",
              ],
            ].map(([q, a]) => (
              <div key={q} className="border-b border-outline-variant py-6 group cursor-pointer faq-item">
                <div className="flex justify-between items-center gap-6">
                  <h3 className="font-headline-md text-[20px] text-on-surface group-hover:text-secondary transition-colors duration-fast ease-standard">
                    {q}
                  </h3>
                  <i className="fa-solid fa-plus text-on-surface-variant text-[16px] faq-icon shrink-0" aria-hidden="true" />
                </div>
                <div className="max-h-0 overflow-hidden transition-all duration-300 ease-in-out opacity-0 content">
                  <p className="text-on-surface-variant font-body-md text-body-md pt-3">{a}</p>
                </div>
              </div>
            ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <EnrollCTA />
      </main>

      {/* Footer */}
      <Footer />

      <Script id="faq-toggle" strategy="afterInteractive">{`
        document.addEventListener('click', function (e) {
          var item = e.target.closest('.faq-item');
          if (!item) return;
          var content = item.querySelector('.content');
          var icon = item.querySelector('.faq-icon');
          var isOpen = item.getAttribute('aria-expanded') === 'true';
          document.querySelectorAll('.faq-item[aria-expanded="true"]').forEach(function (el) {
            if (el !== item) {
              el.setAttribute('aria-expanded', 'false');
              el.querySelector('.content').style.maxHeight = '0';
              el.querySelector('.content').style.opacity = '0';
              var oi = el.querySelector('.faq-icon');
              oi.classList.remove('fa-minus'); oi.classList.add('fa-plus');
            }
          });
          if (isOpen) {
            item.setAttribute('aria-expanded', 'false');
            content.style.maxHeight = '0';
            content.style.opacity = '0';
            icon.classList.remove('fa-minus'); icon.classList.add('fa-plus');
          } else {
            item.setAttribute('aria-expanded', 'true');
            content.style.maxHeight = content.scrollHeight + 'px';
            content.style.opacity = '1';
            icon.classList.remove('fa-plus'); icon.classList.add('fa-minus');
          }
        });
      `}</Script>
    </div>
  );
}
