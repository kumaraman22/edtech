import Link from 'next/link';

export default function AboutUs() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 md:pt-20 pb-20">
        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-12 items-center">
          <div className="z-10 space-y-6">
            <span className="inline-block py-1 px-4 rounded-full bg-primary-fixed text-on-primary-fixed font-label-caps text-xs font-bold">OUR MISSION</span>
            <h1 className="font-h1 text-h1 text-on-surface leading-tight">Empowering the Next Generation</h1>
            <p className="font-body-lg text-body-lg text-secondary max-w-[32rem]">
                Udaan was founded on a simple belief: every child deserves a mentor who truly understands them. We are revolutionizing education through 1:1 live learning, creating personalized pathways for curiosity and growth.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link href="/book-trial" className="bg-primary text-on-primary px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-primary/20 transition-all squishy-button inline-block">
                  Book a FREE trial
              </Link>
              <button className="border-2 border-primary text-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-fixed transition-all squishy-button">
                  Learn More
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -z-10 w-full h-full bg-primary-container/10 rounded-full blur-3xl transform translate-x-10 translate-y-10"></div>
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white/50">
              <img alt="Student learning 1:1" className="w-full aspect-[4/3] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfzZ4EfG6Bjsfc_VGQN6HFTFBjHQ3zXQFYh_5FLnG7SgN-QMTNxp40xtZs3KTiD2tT9TZGjKs7Iak7Hg3z5FVLNMZ8AW9WW9VlXyN_lKEeDspcCjm-0-EoAAIIAiOVcRM76nwefS-0KJWlw0n8SE8o1chi72SQPlP5BZd3OvCY0PyUHtXGQlWxnA8a0a4soV30L-P1mwRkseh9Hy4yhd4ZUl-840F2mii9-A-lCpEUzUYzAB-qvFo5w2aGfdpzmUz9_-iKqL_Zi7V9"/>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-surface-container-low py-xl">
        <div className="max-w-7xl mx-auto px-8">
          <div className="bg-white rounded-[3rem] p-8 md:p-16 flex flex-col md:flex-row gap-12 items-center shadow-sm border border-slate-100">
            <div className="w-full md:w-2/5">
              <img alt="Our Team" className="rounded-3xl shadow-xl w-full aspect-square object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2ANap0gyWLPIwMaB_2DoMasyZHkkWtGoBJBlct44mZm4RTDLtW6CDQRb8tl-BAAxTrfif6K5sXOW9_3lA3B7K-cPcsfK-f1naCpQ4NKD00LwkEemdvFWdvFYG1uX4Nl85Z-HfTXvTIZhLSbpojvDVNI8SSmUPvfPkeMC34DmZ_ShATn01kD-kFUCjpcSOyhLF7Lt-efLbpkT85ml0e9FfqckM-kCGGkGPJ8hQ6HWow29-FI0xCaL-cJktBfpSDnejaUN2R_FtWmYm"/>
            </div>
            <div className="w-full md:w-3/5 space-y-6">
              <h2 className="font-h2 text-h2 text-on-surface">Our Story: Where Curiosity Takes Flight</h2>
              <div className="space-y-6 font-body-md text-secondary">
                <p className="leading-relaxed">Udaan, which means "Flight" in Hindi, began with a group of educators and technologists who saw a gap in the standard classroom. In a world of 30:1 student-teacher ratios, individual genius was often lost in the noise.</p>
                <p className="leading-relaxed">We started our journey to democratize elite mentorship. By combining high-clarity video learning with AI-driven progress tracking, we've created a space where children aren't just consumers of information—they are creators of their own future.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-xl mt-16">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="font-h2 text-h2 text-on-surface">The Values That Guide Us</h2>
            <p className="text-secondary font-body-lg max-w-2xl mx-auto">Our culture is built on the same principles we teach our students: curiosity, resilience, and excellence.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-surface-container-low p-8 rounded-3xl border border-surface-container shadow-sm hover:shadow-xl transition-all group border-t-4 border-t-amber-500">
              <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-amber-600 text-3xl">school</span>
              </div>
              <h3 className="font-h3 text-2xl text-on-surface mb-4">Mastery-Based Learning</h3>
              <p className="font-body-md text-secondary">We believe in deep understanding. Students only move forward once they have truly mastered the current concept, ensuring no gaps in knowledge.</p>
            </div>
            <div className="bg-surface-container-low p-8 rounded-3xl border border-surface-container shadow-sm hover:shadow-xl transition-all group border-t-4 border-t-blue-500">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-blue-600 text-3xl">record_voice_over</span>
              </div>
              <h3 className="font-h3 text-2xl text-on-surface mb-4">Mentor Excellence</h3>
              <p className="font-body-md text-secondary">Our mentors are more than teachers—they are handpicked experts who inspire confidence and foster a lifelong love for learning.</p>
            </div>
            <div className="bg-surface-container-low p-8 rounded-3xl border border-surface-container shadow-sm hover:shadow-xl transition-all group border-t-4 border-t-purple-500">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-purple-600 text-3xl">favorite</span>
              </div>
              <h3 className="font-h3 text-2xl text-on-surface mb-4">Student Centricity</h3>
              <p className="font-body-md text-secondary">Every curriculum is adapted to the child's pace, interests, and goals. At Udaan, the student is the architect of their education.</p>
            </div>
          </div>
        </div>
      </section>

      {/* The Udaan Difference */}
      <section className="bg-surface-container-low py-xl mt-16">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="font-h2 text-h2 text-center mb-16">The Udaan Difference</h2>
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div className="space-y-6">
              <p className="font-body-lg text-secondary mb-8">Beyond standard tutoring, we offer a comprehensive ecosystem for growth.</p>
              <div className="grid gap-6">
                <div className="flex gap-6 items-start p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
                  <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-amber-500">auto_awesome</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-on-surface mb-1">AI-Driven Personalized Paths</h4>
                    <p className="text-secondary text-sm leading-relaxed">Real-time data adjusts curriculum complexity based on student performance.</p>
                  </div>
                </div>
                <div className="flex gap-6 items-start p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-blue-500">public</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-on-surface mb-1">Global Community</h4>
                    <p className="text-secondary text-sm leading-relaxed">Join workshops and peer-learning groups with students from 40+ countries.</p>
                  </div>
                </div>
                <div className="flex gap-6 items-start p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
                  <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-purple-500">rocket_launch</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-on-surface mb-1">Future-Ready Skills</h4>
                    <p className="text-secondary text-sm leading-relaxed">Coding, Public Speaking, and Design Thinking integrated into every course.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6 h-full">
              <div className="space-y-6">
                <img alt="Global Community" className="rounded-3xl shadow-lg w-full h-64 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4EJk-kZU1OeC7sM8h_j51TdwGhLREkcguqdX4lb5u2DlmbjikS3buH7F4KsQ-iNOMhoVBZZvwRZqWKZV8sbuBCmSj5lUE6xG50Aw76xIYTxqXrBoERXTW0kt9e6anksZT0pEEfqTw3AlVznoSoe_yUrGdPa7QXS6H_psam01wSLOm7uHSI5Cin4a6doYVBloaASCdF25TTTDoSHyvOquYjy1-sKsszTyApTmAmm41MN6CbIb1lu-JZMdjLBp4nQl-eSdJzzB5JHgU"/>
                <div className="bg-primary-container/20 h-40 rounded-3xl flex flex-col items-center justify-center p-6 text-center border border-primary-container/30">
                  <span className="font-h2 text-3xl text-on-primary-container font-black">10k+</span>
                  <p className="text-on-primary-container/80 text-sm font-bold uppercase tracking-wider">Global Students</p>
                </div>
              </div>
              <div className="space-y-6 pt-12">
                <div className="bg-primary h-40 rounded-3xl flex flex-col items-center justify-center p-6 text-center shadow-lg">
                  <span className="font-h2 text-3xl text-white font-black">500+</span>
                  <p className="text-white/80 text-sm font-bold uppercase tracking-wider">Expert Mentors</p>
                </div>
                <img alt="Tech Dashboard" className="rounded-3xl shadow-lg w-full h-64 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMttWCkTIZtQhm9I7D6CM0lZcJ9tF_a1PVOqe1UyrPYUtCeSCvATVTZXnXHupF9Cu691CjwETwjiEN7eafiXwCFk3SYQY9aBiBz1GNOUTU0fpCpDlvoTWzFNCRzwDhOtabvRQOHvS5unNQgVlW3PCEukHLAmncMyryPru_aCAt-S6jd7re8RD7NFW4fIzSHECIQJWIaAhRVBuKs-QjYkalClKd8yIyNEQUQB6u4OhokEXAei7vG3zvRfwJdpC-KZVy12SzWatNrzGU"/>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white py-xl mt-16 mb-16">
        <div className="max-w-5xl mx-auto px-8">
          <div className="ai-action-gradient p-12 md:p-16 rounded-[3rem] text-center relative overflow-hidden group shadow-2xl">
            <div className="relative z-10 space-y-8">
              <h2 className="font-h2 text-4xl md:text-5xl text-white">Start Your Child's Journey</h2>
              <p className="text-white/90 font-body-lg max-w-2xl mx-auto">Give your child the wings they need to soar. Experience the power of 1:1 mentorship today with a personalized trial class.</p>
              <div className="pt-4">
                <Link href="/book-trial" className="bg-white text-primary px-12 py-5 rounded-full font-bold text-xl shadow-xl hover:scale-105 active:scale-95 transition-all squishy-button inline-block">
                    Book a FREE trial
                </Link>
              </div>
              <p className="text-white/70 text-sm font-medium">No credit card required • 30,000+ trials booked this month</p>
            </div>
            <div className="absolute inset-0 opacity-10 pointer-events-none transform scale-150 rotate-12">
              <span className="material-symbols-outlined text-[400px] text-white">auto_awesome</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
