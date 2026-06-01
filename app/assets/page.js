import Link from "next/link";
import Nav from "@/components/Nav";
import EnrollCTA from "@/components/EnrollCTA";
import Footer from "@/components/Footer";
import ResourceHub from "@/components/ResourceHub";

export default function AssetsPage() {
  return (
    <div className="bg-surface text-on-surface min-h-screen">
      <Nav />
      {/* Main Canvas */}
      <main className="flex-1 w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-28 pb-12 flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
        {/* Left Column: Content */}
        <ResourceHub />
        {/* Right Column: Sidebar */}
        <div className="w-full lg:w-[320px] flex flex-col gap-6 lg:sticky top-24 shrink-0">
          {/* Resource Details Card */}
          <div className="bg-surface-container-lowest border border-outline-variant/30 shadow-sm rounded-xl p-6 flex flex-col gap-4">
            <h3 className="text-headline-md font-headline-md text-on-surface mb-2">Resource Details</h3>
            <div className="flex justify-between items-center py-3 border-b border-surface-variant">
              <div className="flex items-center gap-3 text-on-surface-variant"><span className="material-symbols-outlined text-[20px]">leaderboard</span> <span className="text-label-md font-label-md">Level</span></div>
              <span className="text-body-md font-body-md text-on-surface font-medium">All Levels</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-surface-variant">
              <div className="flex items-center gap-3 text-on-surface-variant"><span className="material-symbols-outlined text-[20px]">menu_book</span> <span className="text-label-md font-label-md">Items</span></div>
              <span className="text-body-md font-body-md text-on-surface font-medium">6 guides</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-surface-variant">
              <div className="flex items-center gap-3 text-on-surface-variant"><span className="material-symbols-outlined text-[20px]">schedule</span> <span className="text-label-md font-label-md">Duration</span></div>
              <span className="text-body-md font-body-md text-on-surface font-medium">~1.5 hours</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-surface-variant">
              <div className="flex items-center gap-3 text-on-surface-variant"><span className="material-symbols-outlined text-[20px]">view_module</span> <span className="text-label-md font-label-md">Modules</span></div>
              <span className="text-body-md font-body-md text-on-surface font-medium">3 categories</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-surface-variant">
              <div className="flex items-center gap-3 text-on-surface-variant"><span className="material-symbols-outlined text-[20px]">article</span> <span className="text-label-md font-label-md">Format</span></div>
              <span className="text-body-md font-body-md text-on-surface font-medium">Text</span>
            </div>
            <div className="flex justify-between items-center py-3">
              <div className="flex items-center gap-3 text-on-surface-variant"><span className="material-symbols-outlined text-[20px]">payments</span> <span className="text-label-md font-label-md">Price</span></div>
              <span className="text-body-md font-body-md text-on-surface font-medium">Free</span>
            </div>
          </div>
          {/* Who This Is For Card */}
          <div className="bg-surface-container-lowest border border-outline-variant/30 shadow-sm rounded-xl p-6 flex flex-col gap-6">
            <h3 className="text-headline-md font-headline-md text-on-surface flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary">groups</span>
              Who This Is For
            </h3>
            <ul className="flex flex-col gap-4">
              <li className="flex gap-4 items-start text-body-md font-body-md text-on-surface-variant">
                <span className="material-symbols-outlined text-on-surface-variant mt-0.5">arrow_forward</span>
                Professionals aiming to understand placement trends and optimize resumes for AI roles.
              </li>
              <li className="flex gap-4 items-start text-body-md font-body-md text-on-surface-variant">
                <span className="material-symbols-outlined text-on-surface-variant mt-0.5">arrow_forward</span>
                Students and engineers looking for insights into real-world AI engineering workflows.
              </li>
              <li className="flex gap-4 items-start text-body-md font-body-md text-on-surface-variant">
                <span className="material-symbols-outlined text-on-surface-variant mt-0.5">arrow_forward</span>
                Bootcamp participants needing clear guides on submissions and project guidelines.
              </li>
            </ul>
          </div>
        </div>
      </main>
      <EnrollCTA />
      <Footer />
      {/* Footer */}
    </div>
  );
}
