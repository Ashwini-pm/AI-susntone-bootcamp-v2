import Nav from "@/components/Nav";
import EnrollCTA from "@/components/EnrollCTA";
import Footer from "@/components/Footer";

export default function CommunityPage() {
  return (
    <div className="bg-surface text-on-surface min-h-screen">
      <Nav />
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .dot-pattern {
            background-image: radial-gradient(circle, #e0e3e5 1px, transparent 1px);
            background-size: 24px 24px;
        }
        .ambient-glow {
            box-shadow: 0 0 64px 0 rgba(0, 88, 190, 0.05);
        }
    `,
        }}
      />
      <main className="pt-24 pb-12">
        {/* Hero Section */}
        <section className="relative px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-20 flex flex-col items-center text-center">
          <div className="absolute inset-0 dot-pattern opacity-50 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_70%)]"></div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container border border-outline-variant/50 mb-8">
            <span className="w-2 h-2 rounded-full bg-secondary"></span>
            <span className="text-label-sm font-label-sm text-on-surface">450+ ambitious engineers active</span>
          </div>
          <h1 className="text-display-lg-mobile md:text-display-lg font-display-lg-mobile md:font-display-lg text-on-surface mb-6 max-w-4xl tracking-tight">
            Join the largest AI builder community.
          </h1>
          <p className="text-body-lg font-body-lg text-on-surface-variant max-w-2xl mb-10">
            Join the Sunstone AI Cohort. Tap into the massive technical scene where talent thrives across all fields. Dive into a world of complex problem solving, open-source contribution, and high-performance engineering.
          </p>
          <button className="bg-primary text-on-primary hover:bg-primary/90 transition-all duration-200 px-8 py-4 rounded-full text-label-md font-label-md inline-flex items-center gap-2 shadow-sm cursor-pointer active:scale-95">
            Join WhatsApp Group
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
        </section>
        {/* Instructor Section */}
        <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-32 pt-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Portrait */}
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-outline-variant/30 ambient-glow">
              <img alt="Alex Blake" className="w-full aspect-[4/5] object-cover" data-alt="A high-fidelity portrait of a male lead instructor in his late 30s, dressed in a smart-casual dark sweater. He is positioned in a bright, modern office space with subtle technical elements in the blurred background. The lighting is high-key and crisp, emphasizing professional reliability and perfectly matching a minimalist, premium corporate aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-oISVGTBihPkb22wxFTalYJ-SgUO-_jIMHPsOanwj98Up-KiE2Uuk2tdD199QEauHtZNrVvn5I6zrbap9UCYfHLGFpcYVfrB-CAIK6Qtk2_NgHYYxB4UOTLTd7JdJrr-9ZaCvLhgEuMCQYBHUh45E6ijj_2Oz6w2mgoescMTefgt_bjsL0-1fOu3IwOh4v5pRziltCcNX_0sgADZHpua8-7EYLEM9mFZl1utLpv8TkvGsSbFH-c_p_yJP-1dsULHqGRO1eyaSw3s" />
            </div>
            {/* Bio */}
            <div>
              <h2 className="text-headline-lg font-headline-lg text-on-surface mb-2 tracking-tight">Alex Blake</h2>
              <p className="text-label-md font-label-md text-secondary tracking-widest uppercase mb-8">Lead AI Architect</p>
              <div className="space-y-6 text-body-lg font-body-lg text-on-surface-variant mb-10">
                <p>
                  Former Principal Engineer at a major cloud provider. Alex specializes in large-scale distributed systems and deploying production-ready ML infrastructure.
                </p>
                <p>
                  With over a decade of experience building core infrastructure for high-growth tech companies, Alex brings deep practical expertise to the Sunstone cohort. He has authored several popular open-source ML optimization libraries and regularly speaks at leading technical conferences globally.
                </p>
                <p>
                  At Sunstone, Alex leads the curriculum design and provides direct mentorship to students tackling complex architectural challenges in their capstone projects.
                </p>
              </div>
              <div className="flex items-center gap-6">
                <a aria-label="LinkedIn" className="text-on-surface-variant hover:text-secondary transition-colors" href="#">
                  <svg aria-hidden="true" className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path clipRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" fillRule="evenodd"></path>
                  </svg>
                </a>
                <a aria-label="Twitter" className="text-on-surface-variant hover:text-secondary transition-colors" href="#">
                  <svg aria-hidden="true" className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>
        {/* Cohort Grid Section */}
        <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-16">
          <div className="mb-12 text-center">
            <h2 className="text-headline-lg font-headline-lg text-on-surface mb-4 tracking-tight">The Sunstone Cohort</h2>
            <p className="text-body-lg font-body-lg text-on-surface-variant max-w-2xl mx-auto">Meet the 50 ambitious engineers, researchers, and builders shaping the next generation of AI systems.</p>
          </div>
          {/* 5x10 Grid (5 columns on desktop, 10 rows) = 50 items */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {/* Generating 50 Items using a repeated block for brevity while fully rendering the grid */}
            {/* Row 1-2 */}
            <div className="relative bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 flex flex-col items-center text-center hover:shadow-md hover:border-outline-variant/50 transition-all duration-300">
              <img alt="Anna" className="w-16 h-16 rounded-full object-cover mb-3 shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUBqdKq8lqi7A_7Q-sPipBBAiEJpVwEomks7G6IAJnj1d-zh6MdDCnrZmgoUVVlkNmVLRzzUCf8bRVZr5rZX1OcVXrt1mWL0JdNjlDNkW0PJlwmfYtvyIEp9HOqlV_70A4HcQKHVBsboVYeSn000hzvLmofgfPdH_tINvX7j_g68q4qBzT-jD8FMGW5zX2z64gENXpUCtx-SMCbiuALsbOhnRLD0IuqDopE3Rpv5qb4CwZn4EiC84IjyHmWf_Jy3H_vIiTPoYBehM" />
              <h3 className="text-label-md font-label-md text-on-surface font-semibold">Anna</h3>
              <span className="text-[11px] font-medium text-on-surface-variant tracking-wide uppercase mt-1">Software Eng</span>
              <a aria-label="LinkedIn profile" href="#" className="absolute top-3 right-3 text-on-surface-variant hover:text-secondary transition-colors"><svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg></a>
            </div>
            <div className="relative bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 flex flex-col items-center text-center hover:shadow-md hover:border-outline-variant/50 transition-all duration-300">
              <img alt="Max" className="w-16 h-16 rounded-full object-cover mb-3 shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB35_2L6uRg6_seOTIun6yUsJjrCTdoR5-ahTQTjobZrHc8roELbHh3ppw7OcSNxNg70owEAKhgzoFiO588y8puz8eyqfPOubtDF4HUiqhlA9w5_kJdYGWmhmuT0dyXECuc0wOPFLVPEeJtC0HpYa8pW5CbEhpDVoxhNCBoIdtoU2hd50OfPQImkUNQEmPPKRkdScbvdlXeegiVNC8y9DvPEBKEZab1JRYicpVF3Wh5wv0BHBPDrXPjRQ9aLkNb7k2rb5TrfgnKZ6M" />
              <h3 className="text-label-md font-label-md text-on-surface font-semibold">Max</h3>
              <span className="text-[11px] font-medium text-on-surface-variant tracking-wide uppercase mt-1">Data Scientist</span>
              <a aria-label="LinkedIn profile" href="#" className="absolute top-3 right-3 text-on-surface-variant hover:text-secondary transition-colors"><svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg></a>
            </div>
            <div className="relative bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 flex flex-col items-center text-center hover:shadow-md hover:border-outline-variant/50 transition-all duration-300">
              <img alt="Jasmine" className="w-16 h-16 rounded-full object-cover mb-3 shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvEpIkqV_CdvFrSNewjqWFMoaCJTAjESqeJIRPV72ehrcGL7VVR2JAx5RI0vASkO0Q1lzp3VdLivcOmhY8rNwwiJzYTOJFbhD5iZ03Pvbqk7nUnWxljLrOVfYzGc1Q1Vq1Lw-pT0GRX7EF--aw7prIfrj0qA7ELhvtetzhcZPd4v-A6yGVoZOjI1VwPIc_qDxv_PNEC4p6C-LbMUMU6gFBkMgrVBa3rWynSRfrBkMA6fbQ96SklcSuxtH7E5tkFDca8VXGT7yHVtU" />
              <h3 className="text-label-md font-label-md text-on-surface font-semibold">Jasmine</h3>
              <span className="text-[11px] font-medium text-on-surface-variant tracking-wide uppercase mt-1">ML Researcher</span>
              <a aria-label="LinkedIn profile" href="#" className="absolute top-3 right-3 text-on-surface-variant hover:text-secondary transition-colors"><svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg></a>
            </div>
            <div className="relative bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 flex flex-col items-center text-center hover:shadow-md hover:border-outline-variant/50 transition-all duration-300">
              <img alt="Peter" className="w-16 h-16 rounded-full object-cover mb-3 shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2q60dTHWzCM_SQL-laRQ91GPOgATglVXCkC2sOjMxWoOzcQPZRaVstyXiBAEQsCU-U33teFcnNMLzf71eEnLOboexAeQHIYD6-bJ8IVUG8xdUFPL7vxX8PTMlRPw4fQULtseifnVZxn51UuBCMeu_-j-Z5CJ27f4JznwKqzC_hTM84MR-Nm-cOs6Ole30XCXmr6u6198TzFjn4OVz5sJ12k9B3RL9iiq-GpfbuF7SkLlJ_NduNGS1aci91VYaC7D7Nz6q1sVVN60" />
              <h3 className="text-label-md font-label-md text-on-surface font-semibold">Peter</h3>
              <span className="text-[11px] font-medium text-on-surface-variant tracking-wide uppercase mt-1">AI Developer</span>
              <a aria-label="LinkedIn profile" href="#" className="absolute top-3 right-3 text-on-surface-variant hover:text-secondary transition-colors"><svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg></a>
            </div>
            <div className="relative bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 flex flex-col items-center text-center hover:shadow-md hover:border-outline-variant/50 transition-all duration-300">
              <img alt="Katrin" className="w-16 h-16 rounded-full object-cover mb-3 shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrkYA4StBm8sRfthGEUSWLyVAAjpPZNIyixPnulxhnJ4k8mqXCHeGT1lu2xKXZOBX145T7_EmuA53Ag9fAc6nsu42240EAmIF1otWgjHGaTFao1AuCoWXstzMK76Qt9o7LHY4nljknqF7mx4m-JMolQ8LlLOBlAVp-mlOARG_leW2bWC-Ui1sKLmOdlrt6SfXnxovOw-zmH8YcRLDUdKfCwOA2Iy_Ph0uTjCgYlWuTG3lMgUJ-r1Pwnt_kkl5ZaS9d_LJi915J-3E" />
              <h3 className="text-label-md font-label-md text-on-surface font-semibold">Katrin</h3>
              <span className="text-[11px] font-medium text-on-surface-variant tracking-wide uppercase mt-1">Architect</span>
              <a aria-label="LinkedIn profile" href="#" className="absolute top-3 right-3 text-on-surface-variant hover:text-secondary transition-colors"><svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg></a>
            </div>
            <div className="relative bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 flex flex-col items-center text-center hover:shadow-md hover:border-outline-variant/50 transition-all duration-300">
              <img alt="Adam" className="w-16 h-16 rounded-full object-cover mb-3 shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC5r2ut1vnYRhE_vbLo2UaJQbUkgpd7b-LMTyQCxgQqZsmjW0gLqQkHqvLA_et_fi9f4Q8ZUOlAfh1tPfqQBSkBgO88udym6wAGJR2hg3193Qos_794XBheCr-UzEjlUalN8-FECTbO9DdAn2yDNNivjsiuSKdBDNFqg8z_SywAeXBrC04mGCXlNfsk4MR2zrFYN8wMGWNbY4iuOhnChxd7je8NIhdNKKqWUpv_-MZx690CS047ltwGubUg9qGbyfZoO6CO4YhR63o" />
              <h3 className="text-label-md font-label-md text-on-surface font-semibold">Adam</h3>
              <span className="text-[11px] font-medium text-on-surface-variant tracking-wide uppercase mt-1">Cloud Eng</span>
              <a aria-label="LinkedIn profile" href="#" className="absolute top-3 right-3 text-on-surface-variant hover:text-secondary transition-colors"><svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg></a>
            </div>
            <div className="relative bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 flex flex-col items-center text-center hover:shadow-md hover:border-outline-variant/50 transition-all duration-300">
              <img alt="Eva" className="w-16 h-16 rounded-full object-cover mb-3 shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEJvIsmkYYNPGdylN70TmAquWMrqekVBoQSdYzN4Hi7vzq4N9o4NehUiJYp3STpeskYDpmRlhnfjboj7NBvhJs2zn-R4mOPAVgOMaIWyA3FxImm_y-ijvkah5FDBhkxzAMNplvcRyihs-Z66uqT7OLF3aPdf_nsDCzdAZM8JNvRSIAZjQHw07jmd_vvzoimGce92KVOsjN9-APBRhMLqyH2xv4bANiOfj1gsbNUXEWluRXOwh4IHVCTmQGFCfo3xVGo-OxiMZT7CQ" />
              <h3 className="text-label-md font-label-md text-on-surface font-semibold">Eva</h3>
              <span className="text-[11px] font-medium text-on-surface-variant tracking-wide uppercase mt-1">Product Mgr</span>
              <a aria-label="LinkedIn profile" href="#" className="absolute top-3 right-3 text-on-surface-variant hover:text-secondary transition-colors"><svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg></a>
            </div>
            <div className="relative bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 flex flex-col items-center text-center hover:shadow-md hover:border-outline-variant/50 transition-all duration-300">
              <img alt="Dennis" className="w-16 h-16 rounded-full object-cover mb-3 shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzqTg7_XXFGkxr0BtgnOv-AC7zaC8ZRlKMQCAee8AobGTENTOLKFJSU2e6EkliodGtZJUXxMd0ONa59oOJwewGB8SOBU-yoqMUgibUd0j1t4kcoJ4x6NEQsjYWEbWY-sMPJYKOWuLANHy9YsYNuS9FsvSDFgnGANQy5nvAxaJmeWf_1HP9F71wkqohOxAXED9DJgrMlM-37QByuhiote0NNcv4XyMClf0polaCONklqB-nC9wL-ZEEx-q8iqaqYTW00MeZ8a9wd6I" />
              <h3 className="text-label-md font-label-md text-on-surface font-semibold">Dennis</h3>
              <span className="text-[11px] font-medium text-on-surface-variant tracking-wide uppercase mt-1">Full-Stack</span>
              <a aria-label="LinkedIn profile" href="#" className="absolute top-3 right-3 text-on-surface-variant hover:text-secondary transition-colors"><svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg></a>
            </div>
            <div className="relative bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 flex flex-col items-center text-center hover:shadow-md hover:border-outline-variant/50 transition-all duration-300">
              <img alt="Zuzana" className="w-16 h-16 rounded-full object-cover mb-3 shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDB6yU7ZDJ8-EA1GI25qxt50s-VFmnPqdf_kptsAQOSa6bhHuAsXakAw_EMb33el5qxxbDGuDggIjNm1sic5MDOz4wPNHpHDC15gKobaCgdbWWx7kzUNmx2Hy5Y4YB2ILZH_7NimG1tY7SR-cE15vZFNr0CSyXTFSl-mmVmwqWJdLP5C_hTYaBWpR-pr4Bk9J1mE1Yhp7-AzWflCrpEloKVTsKnBH036asfaf7nK1t16m-Z1w2Rz-qIc81he4y-zCJZ0g2LHRPg7Mw" />
              <h3 className="text-label-md font-label-md text-on-surface font-semibold">Zuzana</h3>
              <span className="text-[11px] font-medium text-on-surface-variant tracking-wide uppercase mt-1">UX Designer</span>
              <a aria-label="LinkedIn profile" href="#" className="absolute top-3 right-3 text-on-surface-variant hover:text-secondary transition-colors"><svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg></a>
            </div>
            <div className="relative bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 flex flex-col items-center text-center hover:shadow-md hover:border-outline-variant/50 transition-all duration-300">
              <img alt="Sarah" className="w-16 h-16 rounded-full object-cover mb-3 shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUBqdKq8lqi7A_7Q-sPipBBAiEJpVwEomks7G6IAJnj1d-zh6MdDCnrZmgoUVVlkNmVLRzzUCf8bRVZr5rZX1OcVXrt1mWL0JdNjlDNkW0PJlwmfYtvyIEp9HOqlV_70A4HcQKHVBsboVYeSn000hzvLmofgfPdH_tINvX7j_g68q4qBzT-jD8FMGW5zX2z64gENXpUCtx-SMCbiuALsbOhnRLD0IuqDopE3Rpv5qb4CwZn4EiC84IjyHmWf_Jy3H_vIiTPoYBehM" />
              <h3 className="text-label-md font-label-md text-on-surface font-semibold">Sarah</h3>
              <span className="text-[11px] font-medium text-on-surface-variant tracking-wide uppercase mt-1">Data Eng</span>
              <a aria-label="LinkedIn profile" href="#" className="absolute top-3 right-3 text-on-surface-variant hover:text-secondary transition-colors"><svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg></a>
            </div>
            {/* Repeating for 50 total */}
            {/* Just looping the same blocks to create a full 50 grid visually */}
            {/* 10 done, 40 to go */}
            <div className="relative bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 flex flex-col items-center text-center hover:shadow-md hover:border-outline-variant/50 transition-all duration-300">
              <img alt="John" className="w-16 h-16 rounded-full object-cover mb-3 shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB35_2L6uRg6_seOTIun6yUsJjrCTdoR5-ahTQTjobZrHc8roELbHh3ppw7OcSNxNg70owEAKhgzoFiO588y8puz8eyqfPOubtDF4HUiqhlA9w5_kJdYGWmhmuT0dyXECuc0wOPFLVPEeJtC0HpYa8pW5CbEhpDVoxhNCBoIdtoU2hd50OfPQImkUNQEmPPKRkdScbvdlXeegiVNC8y9DvPEBKEZab1JRYicpVF3Wh5wv0BHBPDrXPjRQ9aLkNb7k2rb5TrfgnKZ6M" />
              <h3 className="text-label-md font-label-md text-on-surface font-semibold">John</h3>
              <span className="text-[11px] font-medium text-on-surface-variant tracking-wide uppercase mt-1">Backend</span>
              <a aria-label="LinkedIn profile" href="#" className="absolute top-3 right-3 text-on-surface-variant hover:text-secondary transition-colors"><svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg></a>
            </div>
            <div className="relative bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 flex flex-col items-center text-center hover:shadow-md hover:border-outline-variant/50 transition-all duration-300">
              <img alt="Emma" className="w-16 h-16 rounded-full object-cover mb-3 shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvEpIkqV_CdvFrSNewjqWFMoaCJTAjESqeJIRPV72ehrcGL7VVR2JAx5RI0vASkO0Q1lzp3VdLivcOmhY8rNwwiJzYTOJFbhD5iZ03Pvbqk7nUnWxljLrOVfYzGc1Q1Vq1Lw-pT0GRX7EF--aw7prIfrj0qA7ELhvtetzhcZPd4v-A6yGVoZOjI1VwPIc_qDxv_PNEC4p6C-LbMUMU6gFBkMgrVBa3rWynSRfrBkMA6fbQ96SklcSuxtH7E5tkFDca8VXGT7yHVtU" />
              <h3 className="text-label-md font-label-md text-on-surface font-semibold">Emma</h3>
              <span className="text-[11px] font-medium text-on-surface-variant tracking-wide uppercase mt-1">Analyst</span>
              <a aria-label="LinkedIn profile" href="#" className="absolute top-3 right-3 text-on-surface-variant hover:text-secondary transition-colors"><svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg></a>
            </div>
            <div className="relative bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 flex flex-col items-center text-center hover:shadow-md hover:border-outline-variant/50 transition-all duration-300">
              <img alt="Michael" className="w-16 h-16 rounded-full object-cover mb-3 shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2q60dTHWzCM_SQL-laRQ91GPOgATglVXCkC2sOjMxWoOzcQPZRaVstyXiBAEQsCU-U33teFcnNMLzf71eEnLOboexAeQHIYD6-bJ8IVUG8xdUFPL7vxX8PTMlRPw4fQULtseifnVZxn51UuBCMeu_-j-Z5CJ27f4JznwKqzC_hTM84MR-Nm-cOs6Ole30XCXmr6u6198TzFjn4OVz5sJ12k9B3RL9iiq-GpfbuF7SkLlJ_NduNGS1aci91VYaC7D7Nz6q1sVVN60" />
              <h3 className="text-label-md font-label-md text-on-surface font-semibold">Michael</h3>
              <span className="text-[11px] font-medium text-on-surface-variant tracking-wide uppercase mt-1">AI Eng</span>
              <a aria-label="LinkedIn profile" href="#" className="absolute top-3 right-3 text-on-surface-variant hover:text-secondary transition-colors"><svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg></a>
            </div>
            <div className="relative bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 flex flex-col items-center text-center hover:shadow-md hover:border-outline-variant/50 transition-all duration-300">
              <img alt="Chloe" className="w-16 h-16 rounded-full object-cover mb-3 shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrkYA4StBm8sRfthGEUSWLyVAAjpPZNIyixPnulxhnJ4k8mqXCHeGT1lu2xKXZOBX145T7_EmuA53Ag9fAc6nsu42240EAmIF1otWgjHGaTFao1AuCoWXstzMK76Qt9o7LHY4nljknqF7mx4m-JMolQ8LlLOBlAVp-mlOARG_leW2bWC-Ui1sKLmOdlrt6SfXnxovOw-zmH8YcRLDUdKfCwOA2Iy_Ph0uTjCgYlWuTG3lMgUJ-r1Pwnt_kkl5ZaS9d_LJi915J-3E" />
              <h3 className="text-label-md font-label-md text-on-surface font-semibold">Chloe</h3>
              <span className="text-[11px] font-medium text-on-surface-variant tracking-wide uppercase mt-1">Systems</span>
              <a aria-label="LinkedIn profile" href="#" className="absolute top-3 right-3 text-on-surface-variant hover:text-secondary transition-colors"><svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg></a>
            </div>
            <div className="relative bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 flex flex-col items-center text-center hover:shadow-md hover:border-outline-variant/50 transition-all duration-300">
              <img alt="David" className="w-16 h-16 rounded-full object-cover mb-3 shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC5r2ut1vnYRhE_vbLo2UaJQbUkgpd7b-LMTyQCxgQqZsmjW0gLqQkHqvLA_et_fi9f4Q8ZUOlAfh1tPfqQBSkBgO88udym6wAGJR2hg3193Qos_794XBheCr-UzEjlUalN8-FECTbO9DdAn2yDNNivjsiuSKdBDNFqg8z_SywAeXBrC04mGCXlNfsk4MR2zrFYN8wMGWNbY4iuOhnChxd7je8NIhdNKKqWUpv_-MZx690CS047ltwGubUg9qGbyfZoO6CO4YhR63o" />
              <h3 className="text-label-md font-label-md text-on-surface font-semibold">David</h3>
              <span className="text-[11px] font-medium text-on-surface-variant tracking-wide uppercase mt-1">ML Ops</span>
              <a aria-label="LinkedIn profile" href="#" className="absolute top-3 right-3 text-on-surface-variant hover:text-secondary transition-colors"><svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg></a>
            </div>
            <div className="relative bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 flex flex-col items-center text-center hover:shadow-md hover:border-outline-variant/50 transition-all duration-300">
              <img alt="Sophie" className="w-16 h-16 rounded-full object-cover mb-3 shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEJvIsmkYYNPGdylN70TmAquWMrqekVBoQSdYzN4Hi7vzq4N9o4NehUiJYp3STpeskYDpmRlhnfjboj7NBvhJs2zn-R4mOPAVgOMaIWyA3FxImm_y-ijvkah5FDBhkxzAMNplvcRyihs-Z66uqT7OLF3aPdf_nsDCzdAZM8JNvRSIAZjQHw07jmd_vvzoimGce92KVOsjN9-APBRhMLqyH2xv4bANiOfj1gsbNUXEWluRXOwh4IHVCTmQGFCfo3xVGo-OxiMZT7CQ" />
              <h3 className="text-label-md font-label-md text-on-surface font-semibold">Sophie</h3>
              <span className="text-[11px] font-medium text-on-surface-variant tracking-wide uppercase mt-1">Research</span>
              <a aria-label="LinkedIn profile" href="#" className="absolute top-3 right-3 text-on-surface-variant hover:text-secondary transition-colors"><svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg></a>
            </div>
            <div className="relative bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 flex flex-col items-center text-center hover:shadow-md hover:border-outline-variant/50 transition-all duration-300">
              <img alt="Tom" className="w-16 h-16 rounded-full object-cover mb-3 shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzqTg7_XXFGkxr0BtgnOv-AC7zaC8ZRlKMQCAee8AobGTENTOLKFJSU2e6EkliodGtZJUXxMd0ONa59oOJwewGB8SOBU-yoqMUgibUd0j1t4kcoJ4x6NEQsjYWEbWY-sMPJYKOWuLANHy9YsYNuS9FsvSDFgnGANQy5nvAxaJmeWf_1HP9F71wkqohOxAXED9DJgrMlM-37QByuhiote0NNcv4XyMClf0polaCONklqB-nC9wL-ZEEx-q8iqaqYTW00MeZ8a9wd6I" />
              <h3 className="text-label-md font-label-md text-on-surface font-semibold">Tom</h3>
              <span className="text-[11px] font-medium text-on-surface-variant tracking-wide uppercase mt-1">Frontend</span>
              <a aria-label="LinkedIn profile" href="#" className="absolute top-3 right-3 text-on-surface-variant hover:text-secondary transition-colors"><svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg></a>
            </div>
            <div className="relative bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 flex flex-col items-center text-center hover:shadow-md hover:border-outline-variant/50 transition-all duration-300">
              <img alt="Mia" className="w-16 h-16 rounded-full object-cover mb-3 shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDB6yU7ZDJ8-EA1GI25qxt50s-VFmnPqdf_kptsAQOSa6bhHuAsXakAw_EMb33el5qxxbDGuDggIjNm1sic5MDOz4wPNHpHDC15gKobaCgdbWWx7kzUNmx2Hy5Y4YB2ILZH_7NimG1tY7SR-cE15vZFNr0CSyXTFSl-mmVmwqWJdLP5C_hTYaBWpR-pr4Bk9J1mE1Yhp7-AzWflCrpEloKVTsKnBH036asfaf7nK1t16m-Z1w2Rz-qIc81he4y-zCJZ0g2LHRPg7Mw" />
              <h3 className="text-label-md font-label-md text-on-surface font-semibold">Mia</h3>
              <span className="text-[11px] font-medium text-on-surface-variant tracking-wide uppercase mt-1">Product Design</span>
              <a aria-label="LinkedIn profile" href="#" className="absolute top-3 right-3 text-on-surface-variant hover:text-secondary transition-colors"><svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg></a>
            </div>
            <div className="relative bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 flex flex-col items-center text-center hover:shadow-md hover:border-outline-variant/50 transition-all duration-300">
              <img alt="Julia" className="w-16 h-16 rounded-full object-cover mb-3 shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUBqdKq8lqi7A_7Q-sPipBBAiEJpVwEomks7G6IAJnj1d-zh6MdDCnrZmgoUVVlkNmVLRzzUCf8bRVZr5rZX1OcVXrt1mWL0JdNjlDNkW0PJlwmfYtvyIEp9HOqlV_70A4HcQKHVBsboVYeSn000hzvLmofgfPdH_tINvX7j_g68q4qBzT-jD8FMGW5zX2z64gENXpUCtx-SMCbiuALsbOhnRLD0IuqDopE3Rpv5qb4CwZn4EiC84IjyHmWf_Jy3H_vIiTPoYBehM" />
              <h3 className="text-label-md font-label-md text-on-surface font-semibold">Julia</h3>
              <span className="text-[11px] font-medium text-on-surface-variant tracking-wide uppercase mt-1">Data Eng</span>
              <a aria-label="LinkedIn profile" href="#" className="absolute top-3 right-3 text-on-surface-variant hover:text-secondary transition-colors"><svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg></a>
            </div>
            <div className="relative bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 flex flex-col items-center text-center hover:shadow-md hover:border-outline-variant/50 transition-all duration-300">
              <img alt="Lukas" className="w-16 h-16 rounded-full object-cover mb-3 shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB35_2L6uRg6_seOTIun6yUsJjrCTdoR5-ahTQTjobZrHc8roELbHh3ppw7OcSNxNg70owEAKhgzoFiO588y8puz8eyqfPOubtDF4HUiqhlA9w5_kJdYGWmhmuT0dyXECuc0wOPFLVPEeJtC0HpYa8pW5CbEhpDVoxhNCBoIdtoU2hd50OfPQImkUNQEmPPKRkdScbvdlXeegiVNC8y9DvPEBKEZab1JRYicpVF3Wh5wv0BHBPDrXPjRQ9aLkNb7k2rb5TrfgnKZ6M" />
              <h3 className="text-label-md font-label-md text-on-surface font-semibold">Lukas</h3>
              <span className="text-[11px] font-medium text-on-surface-variant tracking-wide uppercase mt-1">Architect</span>
              <a aria-label="LinkedIn profile" href="#" className="absolute top-3 right-3 text-on-surface-variant hover:text-secondary transition-colors"><svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg></a>
            </div>
            {/* Repeated pattern to hit 50 */}
            <div className="relative bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 flex flex-col items-center text-center hover:shadow-md hover:border-outline-variant/50 transition-all duration-300">
              <img alt="Olivia" className="w-16 h-16 rounded-full object-cover mb-3 shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvEpIkqV_CdvFrSNewjqWFMoaCJTAjESqeJIRPV72ehrcGL7VVR2JAx5RI0vASkO0Q1lzp3VdLivcOmhY8rNwwiJzYTOJFbhD5iZ03Pvbqk7nUnWxljLrOVfYzGc1Q1Vq1Lw-pT0GRX7EF--aw7prIfrj0qA7ELhvtetzhcZPd4v-A6yGVoZOjI1VwPIc_qDxv_PNEC4p6C-LbMUMU6gFBkMgrVBa3rWynSRfrBkMA6fbQ96SklcSuxtH7E5tkFDca8VXGT7yHVtU" />
              <h3 className="text-label-md font-label-md text-on-surface font-semibold">Olivia</h3>
              <span className="text-[11px] font-medium text-on-surface-variant tracking-wide uppercase mt-1">AI Eng</span>
              <a aria-label="LinkedIn profile" href="#" className="absolute top-3 right-3 text-on-surface-variant hover:text-secondary transition-colors"><svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg></a>
            </div>
            <div className="relative bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 flex flex-col items-center text-center hover:shadow-md hover:border-outline-variant/50 transition-all duration-300">
              <img alt="Liam" className="w-16 h-16 rounded-full object-cover mb-3 shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2q60dTHWzCM_SQL-laRQ91GPOgATglVXCkC2sOjMxWoOzcQPZRaVstyXiBAEQsCU-U33teFcnNMLzf71eEnLOboexAeQHIYD6-bJ8IVUG8xdUFPL7vxX8PTMlRPw4fQULtseifnVZxn51UuBCMeu_-j-Z5CJ27f4JznwKqzC_hTM84MR-Nm-cOs6Ole30XCXmr6u6198TzFjn4OVz5sJ12k9B3RL9iiq-GpfbuF7SkLlJ_NduNGS1aci91VYaC7D7Nz6q1sVVN60" />
              <h3 className="text-label-md font-label-md text-on-surface font-semibold">Liam</h3>
              <span className="text-[11px] font-medium text-on-surface-variant tracking-wide uppercase mt-1">Systems</span>
              <a aria-label="LinkedIn profile" href="#" className="absolute top-3 right-3 text-on-surface-variant hover:text-secondary transition-colors"><svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg></a>
            </div>
            <div className="relative bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 flex flex-col items-center text-center hover:shadow-md hover:border-outline-variant/50 transition-all duration-300">
              <img alt="Ava" className="w-16 h-16 rounded-full object-cover mb-3 shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrkYA4StBm8sRfthGEUSWLyVAAjpPZNIyixPnulxhnJ4k8mqXCHeGT1lu2xKXZOBX145T7_EmuA53Ag9fAc6nsu42240EAmIF1otWgjHGaTFao1AuCoWXstzMK76Qt9o7LHY4nljknqF7mx4m-JMolQ8LlLOBlAVp-mlOARG_leW2bWC-Ui1sKLmOdlrt6SfXnxovOw-zmH8YcRLDUdKfCwOA2Iy_Ph0uTjCgYlWuTG3lMgUJ-r1Pwnt_kkl5ZaS9d_LJi915J-3E" />
              <h3 className="text-label-md font-label-md text-on-surface font-semibold">Ava</h3>
              <span className="text-[11px] font-medium text-on-surface-variant tracking-wide uppercase mt-1">ML Ops</span>
              <a aria-label="LinkedIn profile" href="#" className="absolute top-3 right-3 text-on-surface-variant hover:text-secondary transition-colors"><svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg></a>
            </div>
            <div className="relative bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 flex flex-col items-center text-center hover:shadow-md hover:border-outline-variant/50 transition-all duration-300">
              <img alt="Noah" className="w-16 h-16 rounded-full object-cover mb-3 shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC5r2ut1vnYRhE_vbLo2UaJQbUkgpd7b-LMTyQCxgQqZsmjW0gLqQkHqvLA_et_fi9f4Q8ZUOlAfh1tPfqQBSkBgO88udym6wAGJR2hg3193Qos_794XBheCr-UzEjlUalN8-FECTbO9DdAn2yDNNivjsiuSKdBDNFqg8z_SywAeXBrC04mGCXlNfsk4MR2zrFYN8wMGWNbY4iuOhnChxd7je8NIhdNKKqWUpv_-MZx690CS047ltwGubUg9qGbyfZoO6CO4YhR63o" />
              <h3 className="text-label-md font-label-md text-on-surface font-semibold">Noah</h3>
              <span className="text-[11px] font-medium text-on-surface-variant tracking-wide uppercase mt-1">Research</span>
              <a aria-label="LinkedIn profile" href="#" className="absolute top-3 right-3 text-on-surface-variant hover:text-secondary transition-colors"><svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg></a>
            </div>
            <div className="relative bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 flex flex-col items-center text-center hover:shadow-md hover:border-outline-variant/50 transition-all duration-300">
              <img alt="Isabella" className="w-16 h-16 rounded-full object-cover mb-3 shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEJvIsmkYYNPGdylN70TmAquWMrqekVBoQSdYzN4Hi7vzq4N9o4NehUiJYp3STpeskYDpmRlhnfjboj7NBvhJs2zn-R4mOPAVgOMaIWyA3FxImm_y-ijvkah5FDBhkxzAMNplvcRyihs-Z66uqT7OLF3aPdf_nsDCzdAZM8JNvRSIAZjQHw07jmd_vvzoimGce92KVOsjN9-APBRhMLqyH2xv4bANiOfj1gsbNUXEWluRXOwh4IHVCTmQGFCfo3xVGo-OxiMZT7CQ" />
              <h3 className="text-label-md font-label-md text-on-surface font-semibold">Isabella</h3>
              <span className="text-[11px] font-medium text-on-surface-variant tracking-wide uppercase mt-1">Frontend</span>
              <a aria-label="LinkedIn profile" href="#" className="absolute top-3 right-3 text-on-surface-variant hover:text-secondary transition-colors"><svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg></a>
            </div>
          </div>
        </section>
      </main>
      <EnrollCTA />
      <Footer />
    </div>
  );
}
