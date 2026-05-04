import { Suspense } from "react";
import BookingConfirmationForm from "@/components/BookingConfirmationForm";

export default function BookingConfirmation() {
  return (
    <>
      <main className="flex-grow max-w-7xl mx-auto w-full px-8 py-xl mt-8 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Content Left: Student Details */}
          <div className="lg:col-span-8 space-y-6">
            <section className="bg-white p-6 md:p-8 rounded-[32px] border border-slate-100 shadow-sm">
              <h2 className="font-h2 text-h2 text-on-surface mb-6">Free Trial Booking</h2>
              {/* Progress Steps */}
              <div className="flex items-center justify-between mb-12 px-12 relative">
                <div className="flex flex-col items-center gap-2 z-10">
                  <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center font-black text-lg shadow-lg">1</div>
                  <span className="font-label-caps text-primary font-bold">Student Info</span>
                </div>
                <div className="flex-grow h-0.5 border-t-2 border-dashed border-primary/30 mx-4"></div>
                <div className="flex flex-col items-center gap-2 z-10">
                  <div className="w-12 h-12 rounded-full bg-surface-container-high border-2 border-slate-200 flex items-center justify-center text-on-surface-variant font-bold">2</div>
                  <span className="font-label-caps text-on-surface-variant">Review</span>
                </div>
              </div>
              {/* Student Detail Form */}
              <Suspense fallback={null}>
                <BookingConfirmationForm />
              </Suspense>
            </section>
            {/* Journey Steps */}
            <section className="pt-12">
              <h3 className="font-h2 text-h2 text-on-surface text-center mb-16">Get started in 3 simple steps</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 rounded-full bg-primary text-on-primary flex items-center justify-center font-black text-2xl mb-6 shadow-xl">1</div>
                  <h4 className="font-h3 text-h3 mb-3">Select course</h4>
                  <p className="text-secondary px-4">Choose from our specialized programs in Math, Coding, Science, or English.</p>
                </div>
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 rounded-full bg-primary text-on-primary flex items-center justify-center font-black text-2xl mb-6 shadow-xl">2</div>
                  <h4 className="font-h3 text-h3 mb-3">Book FREE trial</h4>
                  <p className="text-secondary px-4">Experience our 1:1 platform and meet your dedicated mentor for the first time.</p>
                </div>
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 rounded-full bg-primary text-on-primary flex items-center justify-center font-black text-2xl mb-6 shadow-xl">3</div>
                  <h4 className="font-h3 text-h3 mb-3">Enroll now</h4>
                  <p className="text-secondary px-4">Begin your child's personalized learning journey with a customized curriculum.</p>
                </div>
              </div>
            </section>
          </div>
          {/* Content Right: Booking Summary */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <div className="bg-white rounded-[32px] border border-slate-100 shadow-xl overflow-hidden">
                <div className="bg-primary-container p-6">
                  <h3 className="font-h3 text-h3 text-on-primary-fixed-variant">Order Summary</h3>
                </div>
                <div className="p-8 space-y-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-h3 text-lg mb-1">Free Trial Session</p>
                      <p className="text-sm text-secondary">Mathematics • Grade 4-6</p>
                    </div>
                    <span className="font-body-md text-secondary line-through">$49.00</span>
                  </div>
                  <div className="border-t border-slate-100 pt-6 space-y-4">
                    <div className="flex justify-between text-body-md text-secondary">
                      <span>Subtotal</span>
                      <span>$49.00</span>
                    </div>
                    <div className="flex justify-between text-body-md text-green-600 font-bold">
                      <span>Free Trial Discount</span>
                      <span>- $49.00</span>
                    </div>
                  </div>
                  <div className="border-t-2 border-slate-100 pt-6">
                    <div className="flex justify-between items-center mb-8">
                      <span className="font-h3 text-xl">Total Due</span>
                      <span className="font-h2 text-h2 text-primary">$0.00</span>
                    </div>
                    <button form="booking-confirmation-form" type="submit" className="w-full bg-primary text-on-primary py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-primary/20 transition-all squishy-button flex items-center justify-center gap-2">
                      Confirm Booking
                      <span className="material-symbols-outlined">arrow_forward</span>
                    </button>
                    <p className="text-[10px] text-center text-secondary mt-6 px-4 uppercase tracking-widest font-bold">No credit card required for trial</p>
                  </div>
                </div>
              </div>
              {/* Trust Indicators */}
              <div className="bg-surface-container-low p-6 rounded-[24px] border border-surface-container space-y-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <span className="material-symbols-outlined fill-current" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
                  </div>
                  <span className="font-label-caps text-on-surface font-bold">Secure Checkout</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                    <span className="material-symbols-outlined fill-current" style={{ fontVariationSettings: "'FILL' 1" }}>event_available</span>
                  </div>
                  <span className="font-label-caps text-on-surface font-bold">Flexible Rescheduling</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Testimonials Section */}
        <section className="mt-16 py-16 border-t border-slate-100">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="material-symbols-outlined text-amber-500 fill-current" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined text-amber-500 fill-current" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined text-amber-500 fill-current" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined text-amber-500 fill-current" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined text-amber-500" style={{ fontVariationSettings: "'FILL' 0.5" }}>star_half</span>
              <span className="font-bold ml-2">4.5+/5 Rating from Parents</span>
            </div>
            <h2 className="font-h2 text-h2">Trusted by thousands of families</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-surface-container-low p-8 rounded-3xl border border-surface-container shadow-sm hover:shadow-md transition-all">
              <p className="text-on-surface-variant mb-6 italic">"My daughter's math confidence has skyrocketed. The 1:1 format is exactly what she needed to ask questions without hesitation."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden">
                  <img alt="Sarah Jenkins" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuARE-o2t2tnHVlcKsO4c_SBY57nMkFzWSTiNw5Lh4yLgkpTpG6TYQglmrIrEED5EF8peTlkpPg2-9SIEfxuT8GOLtKJ7OXH95T9XbQPaiwoA1uxwXo654ZzvnUlYECmIYLeauMpc070f214onvoBse2GY-QhfGziR-jDBKYuKj8HptX93Qn2tN7w-yj41PNBa2FZv3SjvKpKD2EcGaPfgkL7mxtqYEUdzx23ClaNFIJSq9LjpZdxoZVbk8YcwWcGRWR7pPzJ8MfMZbn"/>
                </div>
                <div>
                  <p className="font-bold">Sarah Jenkins</p>
                  <p className="text-xs text-secondary">Mother of 8-year-old</p>
                </div>
              </div>
            </div>
            <div className="bg-surface-container-low p-8 rounded-3xl border border-surface-container shadow-sm hover:shadow-md transition-all">
              <p className="text-on-surface-variant mb-6 italic">"Udaan doesn't just teach coding; they teach problem-solving. My son is now building his own mini-games in Python!"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden">
                  <img alt="David Miller" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaWdmYaCivzyQyImA9VwJFnt1rRMC9c3E0zlB04cD2GOck8o-infq9TlJCZheMxaQBsbxYLJNbqx6LEyT9qRc6fjPFNjshjdHm-qms7yHwVd8LLdnZTaecoepWmV9NUzyvCght9E8g8y4ftceoYMjXYGBB9FVTZeb0tQBezMbbzIXmhsRUgcwISCnsTjYsOF7qRPo9MFAJHM6zzxglsU9-XBsjBMpEF-oURIHGgiisvQy5AJjPGdW9w3i41dnovO_Yq6s5a1BD9WiD"/>
                </div>
                <div>
                  <p className="font-bold">David Miller</p>
                  <p className="text-xs text-secondary">Father of 12-year-old</p>
                </div>
              </div>
            </div>
            <div className="bg-surface-container-low p-8 rounded-3xl border border-surface-container shadow-sm hover:shadow-md transition-all">
              <p className="text-on-surface-variant mb-6 italic">"The mentors are world-class. They are patient, encouraging, and truly care about my child's individual progress."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden">
                  <img alt="Priya Kapoor" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzAzlqGXkJ_HMqmdXvcRkQZEyiqN9N3cTvhFHOVkZR7CbwV_6Jr5aYsRRfweeRv1-FYg8871jPOTC5tjJy45apyI5bRC5JSjLpw-l-AxBAHeBNL4eJbKzZ_LutXN88-X2qwvBG0Oq0zx5nICm3f-bIl8RD1vvn9Rj3w8lH7ifrDsZ-L7Cr4JWspENcT0RcaLzEDIA-QG1TVL-UaQsCpsLE3BEqR4BjlyZNfYy5Cy3KpT10hnfLAKMJP-LpJanIrolKxDaOwQgmA8Wn"/>
                </div>
                <div>
                  <p className="font-bold">Priya Kapoor</p>
                  <p className="text-xs text-secondary">Mother of 10-year-old</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
