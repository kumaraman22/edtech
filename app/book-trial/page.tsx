import BookTrialForm from "@/components/BookTrialForm";

export default function BookTrial() {
  return (
    <>
      <main className="max-w-7xl mx-auto px-8 py-xl mt-8 mb-16">
        {/* Hero Title */}
        <header className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-label-caps font-label-caps">LIMITED TIME OFFER</span>
          <h1 className="font-h1 text-h1 text-on-surface mb-6">Start Your Child's Learning Journey <br className="hidden md:block"/> with a <span className="text-primary">Free Trial</span></h1>
          <p className="font-body-lg text-body-lg text-secondary max-w-2xl mx-auto">Join over 10,000+ parents who have transformed their children's future through Udaan's personalized AI-driven education.</p>
        </header>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          {/* Form Area (Left) */}
          <section className="lg:col-span-7 bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 p-12">
            <BookTrialForm />
          </section>
          {/* Social Proof/Benefits (Right) */}
          <aside className="lg:col-span-5 space-y-8">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl group">
              <img alt="Child learning" className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOcXnTy702khA0K2DOXRBHbSKwfb_gJzJ5cUSZ7owrJoCCrqfeHY5rLCT9da3TTqlWGAuZ-sNiXGeYeNM3lFcWUTyN8cBRpjy8Kb6sXSxf4AVeACJ_MfP-eYhD5_qDPn6MBQ90rZQJr-0HTzufwCtVIgiDiwgGv412c4y9fYZpH4vUpyyaDQUU7l8MH_jEL_xZRRKfWA_0umvQmIfBVHBk_pyeQ9sF-JWZx1SFEilHy3wPJF5UvF_EG_IwNYeST-0jQl20nldYNM0B"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 flex items-center gap-3 bg-white/95 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/20 shadow-xl">
                <div className="flex text-amber-500">
                  <span className="material-symbols-outlined fill-current" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined fill-current" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined fill-current" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined fill-current" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined">star_half</span>
                </div>
                <span className="font-bold text-on-surface text-sm">4.5/5 Rating from Parents</span>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-6">
              <div className="flex items-start gap-6 p-6 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all group">
                <div className="w-14 h-14 rounded-2xl bg-tertiary-fixed text-tertiary flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl fill-current" style={{ fontVariationSettings: "'FILL' 1" }}>person_search</span>
                </div>
                <div>
                  <h3 className="font-h3 text-xl text-on-surface mb-2">1:1 Expert Attention</h3>
                  <p className="text-secondary text-body-md">Your child gets dedicated attention from top-tier mentors to ensure rapid progress.</p>
                </div>
              </div>
              <div className="flex items-start gap-6 p-6 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all group">
                <div className="w-14 h-14 rounded-2xl bg-primary-fixed text-primary flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl fill-current" style={{ fontVariationSettings: "'FILL' 1" }}>map</span>
                </div>
                <div>
                  <h3 className="font-h3 text-xl text-on-surface mb-2">Personalized Roadmap</h3>
                  <p className="text-secondary text-body-md">Our AI analyzes learning gaps to build a customized path just for your child.</p>
                </div>
              </div>
              <div className="flex items-start gap-6 p-6 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all group">
                <div className="w-14 h-14 rounded-2xl bg-surface-container-high text-on-tertiary-container flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl fill-current" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
                </div>
                <div>
                  <h3 className="font-h3 text-xl text-on-surface mb-2">No Commitment Required</h3>
                  <p className="text-secondary text-body-md">Experience the Udaan method for free. No credit card required to start.</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
