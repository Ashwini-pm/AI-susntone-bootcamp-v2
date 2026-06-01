import Nav from "@/components/Nav";
import EnrollCTA from "@/components/EnrollCTA";
import Footer from "@/components/Footer";
import ForumBoard from "@/components/ForumBoard";

export default function ForumPage() {
  return (
    <div
      className="bg-surface text-on-surface min-h-screen"
      style={{ fontFamily: '"Public Sans", sans-serif' }}
    >
      <Nav />
      {/* Main Content */}
      <main className="flex-grow w-full px-margin-desktop max-w-container-max mx-auto py-8 pt-24">
        {/* Search & Header Area */}
        <div className="mb-8 bg-surface rounded-xl p-6 shadow-sm border border-outline-variant/30 relative overflow-hidden mt-4">
          <div className="relative z-10">
            <h1 className="text-3xl font-headline font-bold mb-2">Anonymous Community Forum</h1>
            <p className="text-on-surface-variant mb-6">Ask questions, share knowledge, and connect with fellow bootcampers.</p>
            <div className="relative max-w-2xl">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
              <input className="w-full pl-12 pr-4 py-3 bg-surface-container-low border border-outline-variant/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563eb] focus:border-transparent text-body-md transition-all" placeholder="Search for technical help, career advice, or project feedback..." type="text" />
            </div>
          </div>
          {/* Decorative background element */}
          <div className="absolute right-0 top-0 w-64 h-64 bg-gradient-to-br from-[#2563eb]/5 to-[#4f46e5]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
        </div>
        <ForumBoard />
      </main>
      <EnrollCTA />
      <Footer />
      {/* Footer */}
    </div>
  );
}
