import Link from 'next/link';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <header className="relative overflow-hidden pt-12 md:pt-20 pb-32">
        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-12 items-center">
          <div className="z-10">
            <span className="inline-block py-1 px-4 rounded-full bg-tertiary-container text-on-tertiary-container font-label-caps mb-6">NEW AGE LEARNING</span>
            <h1 className="font-h1 text-h1 text-on-surface mb-6">1:1 live learning for your child to reach their <span className="text-primary">full potential</span></h1>
            <p className="font-body-lg text-body-lg text-secondary mb-8 max-w-[32rem]">One child. One mentor. Real attention. Clear progress. Tailored curriculum that evolves with your child's interests.</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/book-trial" className="bg-primary text-on-primary px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-primary/20 transition-all squishy-button inline-block">
                  Book a FREE trial class
              </Link>
              <div className="flex items-center gap-3 px-4">
                <div className="flex -space-x-3">
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                    <img alt="User" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC58Hfc5OaxRboQ0tMvz7mdBSkWMPp8giQrGJRCWugO0NPzs7C29w0mVGETgi1hyPRDHFtu-VF2FwSzQD_YYHIWh6Q5riYLgrXDmiTlU2jPK-ESzpF5FSXYyF3xLvDyOXpFi6Wmwr8kcafzbb0cZzn9j1c1La3qd-jjHcfos8LDVokBckzyHE-UKYckWRM5UIN0abDeUEtiO4oDPTplM_awEfD0IvPXJPfwHz6JvYyB6H-Wa3fXnbGPK5O2Hl6xyKjkoAbTFTFn1Qyz"/>
                  </div>
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                    <img alt="User" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmKnPu2MMxwfOwPymaf1zrbCitfgm4O6ysO-J_I-AS3gAVTM9RuqcH5XDH3O_kb4ej9v0oPLlFqxaPzW6N5SYtKS5sa7eZSWCpyifRsx50DwQNA-m_JkY1nBR4a97Gq-w3HZBWlpj8dqtno0lWEqR6ogzztoU5oXmiWuZ8_ar6_wW_eZKdB2qZ463Yf9LwFJiWn-CFL4jtlbwO9ZT0zv0YsDJ3IGyG4fzN4DCGAAlsPxkBJkx2Ao6PMvHMmvaB5DXq62lVKgFjFmXO"/>
                  </div>
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                    <img alt="User" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDINj19cSrnI-jq7wckNR_2CP9kkXP8C1VCqNO_tXpXzKsOL0JRDGP0Q-aiZo10C8e_0wKwHXtFPVeQwyBXtf69eSw1DDz-ZmUtpZLZfWHLkIzRWF3yaHPZnfQhc1AXkrO-PbYt_CS8iLLszFRQ8YEewJML_EcpiWDPPjSBm7krLK2Cp3ipSJYGjDETQHq0Ik7jwcuemI-eG9KCZppkcv-OTYb2cfn_bPUOWzkFitPViyz0qcN4zTaHl2KXESW6qq-lJgMMbJW2VvvP"/>
                  </div>
                </div>
                <span className="text-sm font-medium text-secondary">Join 50k+ students</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -z-10 w-full h-full bg-primary-container/10 rounded-full blur-3xl transform translate-x-10 translate-y-10"></div>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl w-11/12 mx-auto">
              <img className="w-full aspect-[4/3] object-cover" alt="Student" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoSO9-1rGVt52rdJIK3IU6nBx5NeS2fQJoDr9uSoEm16qFeCx8XnhZncn_Dyft5oSKiy5I8x96B6cn5u1JpI0vKyW-g2Y0Nr_ZB2njWOPMNGpdhYSBsglhgfw5siRhys-gY_PP-5qEj9aTZFGSD6P7ZArZGW4f-hhf34Qz8fwNAeR9F6kONUUqC5IJSeTB8kBoBwPX4o9lRazu3upw9h8j9gFON0kp4MJeAEEOk43qAKFmM7GA77-s028_c8YucP5frWcbyY-WotQH"/>
            </div>
            {/* Floating Badges */}
            <div className="absolute -top-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce" style={{animationDuration: '3s'}}>
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                <span className="material-symbols-outlined">science</span>
              </div>
              <span className="font-bold">Science</span>
            </div>
            <div className="absolute top-1/4 -right-8 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce" style={{animationDuration: '3.5s'}}>
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                <span className="material-symbols-outlined">code</span>
              </div>
              <span className="font-bold">Coding</span>
            </div>
            <div className="absolute -bottom-8 left-12 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce" style={{animationDuration: '2.5s'}}>
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                <span className="material-symbols-outlined">functions</span>
              </div>
              <span className="font-bold">Math</span>
            </div>
          </div>
        </div>
      </header>

      {/* Floating Stats Section */}
      <section className="max-w-5xl mx-auto px-8 relative -mt-16">
        <div className="bg-inverse-surface text-inverse-on-surface rounded-full py-6 px-12 shadow-2xl flex items-center justify-center gap-6 text-center">
          <span className="material-symbols-outlined text-primary-container">public</span>
          <p className="font-h3 text-lg md:text-xl">
            <span className="font-black text-primary-container">51,793</span> students have experienced 1:1 classes with <span className="font-bold">Udaan</span> globally.
          </p>
        </div>
      </section>

      {/* The Proven Advantage Section */}
      <section className="py-xl max-w-7xl mx-auto px-8 mt-16">
        <div className="text-center mb-16">
          <h2 className="font-h2 text-h2 mb-4">The Proven Advantage of 1:1 Learning</h2>
          <p className="font-body-lg text-secondary max-w-2xl mx-auto">Research shows that students in 1:1 learning environments perform better than 98% of students in traditional classrooms.</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          <div className="space-y-8">
            <div className="bg-surface-container-low p-8 rounded-3xl border border-surface-container">
              <img className="w-full rounded-2xl mb-6 shadow-sm" alt="Graph" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDX_NMnhVjIUAYCPCQe-VMvDQ8qyzHuujb4nVrhhr-C05Sr7uUo178V0mu7sUosY0w5cJbGy887LB6u-zWceOY7P6dPjBCCbTbMN8WL3ch7pFkQ1M7G4o3VMUxuVqZhwxFjD3eqUe_wT20GRNE0l77tQULUhJ52_sMA5ulhSen9f7EA611gJ4fqO48UHl3Nd3l-HjBLh6KBufDBIEPFCDDy-dJ65BdUz7JJJn86cqa28tSWT7Iu7PybkWwi_vkzCSWRYU3US-NJ8mMc"/>
              <p className="text-on-surface-variant italic font-medium">"Individualized attention allows for immediate course correction and deep conceptual understanding that isn't possible in a group."</p>
            </div>
          </div>
          <div className="grid gap-6">
            <div className="flex gap-6 items-start p-6 rounded-2xl hover:bg-white transition-all hover:shadow-md border border-transparent hover:border-slate-100">
              <div className="w-16 h-16 rounded-2xl bg-amber-100 flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-amber-600 text-3xl">videocam</span>
              </div>
              <div>
                <h3 className="font-h3 text-h3 mb-2">Live 1:1 online classes</h3>
                <p className="text-secondary">Direct interaction with elite mentors who adapt to your child's pace and style.</p>
              </div>
            </div>
            <div className="flex gap-6 items-start p-6 rounded-2xl hover:bg-white transition-all hover:shadow-md border border-transparent hover:border-slate-100">
              <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-blue-600 text-3xl">insights</span>
              </div>
              <div>
                <h3 className="font-h3 text-h3 mb-2">Mastery-based progress tracking</h3>
                <p className="text-secondary">We move forward only when the core concept is fully mastered, ensuring no gaps in knowledge.</p>
              </div>
            </div>
            <div className="flex gap-6 items-start p-6 rounded-2xl hover:bg-white transition-all hover:shadow-md border border-transparent hover:border-slate-100">
              <div className="w-16 h-16 rounded-2xl bg-purple-100 flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-purple-600 text-3xl">chat</span>
              </div>
              <div>
                <h3 className="font-h3 text-h3 mb-2">Real-time feedback &amp; guidance</h3>
                <p className="text-secondary">Instant feedback cycles help build confidence and correct misconceptions on the spot.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Getting Started Section */}
      <section className="bg-surface-container py-xl">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="font-h2 text-h2 text-center mb-16">Get started in 3 simple steps</h2>
          <div className="grid md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-0.5 bg-dashed border-t-2 border-dashed border-primary/30 -z-0"></div>
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-primary text-on-primary flex items-center justify-center font-black text-2xl mb-6 shadow-xl">1</div>
              <h3 className="font-h3 text-h3 mb-3">Select course</h3>
              <p className="text-secondary px-4">Choose from our specialized programs in Math, Coding, Science, or English.</p>
            </div>
            <div className="relative z-10 flex flex-col items-center text-center">
              <Link href="/book-trial" className="w-20 h-20 rounded-full bg-primary text-on-primary flex items-center justify-center font-black text-2xl mb-6 shadow-xl">2</Link>
              <h3 className="font-h3 text-h3 mb-3">Book the FREE trial class</h3>
              <p className="text-secondary px-4">Experience our 1:1 platform and meet your dedicated mentor for the first time.</p>
            </div>
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-primary text-on-primary flex items-center justify-center font-black text-2xl mb-6 shadow-xl">3</div>
              <h3 className="font-h3 text-h3 mb-3">Enroll for the course</h3>
              <p className="text-secondary px-4">Begin your child's personalized learning journey with a customized curriculum.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Online Courses Section */}
      <section className="py-xl max-w-7xl mx-auto px-8 mt-16">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="font-h2 text-h2 mb-4">Our Online Courses</h2>
            <p className="text-secondary text-lg">Curriculums designed by experts for different age groups.</p>
          </div>
          <div className="flex gap-2">
            <button className="w-12 h-12 rounded-full border border-outline flex items-center justify-center hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-lg">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Coding */}
          <div className="bg-white rounded-[16px] border border-slate-100 shadow-sm hover:shadow-xl transition-all group overflow-hidden flex flex-col h-full border-t-[4px] border-t-blue-500">
            <div className="p-6 flex-grow">
              <div className="flex justify-between items-start mb-4">
                <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-bold">AGE 6-17</span>
                <span className="material-symbols-outlined text-blue-600">code</span>
              </div>
              <h3 className="font-h3 text-xl mb-3">Coding</h3>
              <p className="text-sm text-secondary mb-6">From visual blocks to Python &amp; Java. Building apps, games, and logic from scratch.</p>
            </div>
            <div className="p-6 pt-0">
              <button className="w-full py-3 rounded-full border-2 border-blue-500 text-blue-600 font-bold hover:bg-blue-50 transition-colors">See Details</button>
            </div>
          </div>
          {/* Math */}
          <div className="bg-white rounded-[16px] border border-slate-100 shadow-sm hover:shadow-xl transition-all group overflow-hidden flex flex-col h-full border-t-[4px] border-t-amber-500">
            <div className="p-6 flex-grow">
              <div className="flex justify-between items-start mb-4">
                <span className="bg-amber-50 text-amber-600 px-3 py-1 rounded-full text-xs font-bold">AGE 5-15</span>
                <span className="material-symbols-outlined text-amber-600">calculate</span>
              </div>
              <h3 className="font-h3 text-xl mb-3">Mathematics</h3>
              <p className="text-sm text-secondary mb-6">Mastering concepts through visualization and real-world problem-solving, not just rote memorization.</p>
            </div>
            <div className="p-6 pt-0">
              <button className="w-full py-3 rounded-full border-2 border-amber-500 text-amber-600 font-bold hover:bg-amber-50 transition-colors">See Details</button>
            </div>
          </div>
          {/* English */}
          <div className="bg-white rounded-[16px] border border-slate-100 shadow-sm hover:shadow-xl transition-all group overflow-hidden flex flex-col h-full border-t-[4px] border-t-purple-500">
            <div className="p-6 flex-grow">
              <div className="flex justify-between items-start mb-4">
                <span className="bg-purple-50 text-purple-600 px-3 py-1 rounded-full text-xs font-bold">AGE 7-16</span>
                <span className="material-symbols-outlined text-purple-600">history_edu</span>
              </div>
              <h3 className="font-h3 text-xl mb-3">English</h3>
              <p className="text-sm text-secondary mb-6">Confidence in public speaking, creative writing, and impeccable grammar for global communication.</p>
            </div>
            <div className="p-6 pt-0">
              <button className="w-full py-3 rounded-full border-2 border-purple-500 text-purple-600 font-bold hover:bg-purple-50 transition-colors">See Details</button>
            </div>
          </div>
          {/* Science */}
          <div className="bg-white rounded-[16px] border border-slate-100 shadow-sm hover:shadow-xl transition-all group overflow-hidden flex flex-col h-full border-t-[4px] border-t-green-500">
            <div className="p-6 flex-grow">
              <div className="flex justify-between items-start mb-4">
                <span className="bg-green-50 text-green-600 px-3 py-1 rounded-full text-xs font-bold">AGE 8-16</span>
                <span className="material-symbols-outlined text-green-600">science</span>
              </div>
              <h3 className="font-h3 text-xl mb-3">Science</h3>
              <p className="text-sm text-secondary mb-6">Interactive experiments and visual explanations of physics, chemistry, and biology basics.</p>
            </div>
            <div className="p-6 pt-0">
              <button className="w-full py-3 rounded-full border-2 border-green-500 text-green-600 font-bold hover:bg-green-50 transition-colors">See Details</button>
            </div>
          </div>
        </div>
      </section>

      {/* Elevate Daily Learning */}
      <section className="py-xl bg-white mt-16">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="font-h2 text-h2 text-center mb-16">Elevate Daily Learning</h2>
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-surface-container-low rounded-3xl p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center overflow-hidden relative">
              <div className="flex-1 space-y-6">
                <h3 className="font-h2 text-h2">Udaan AfterSchool app</h3>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
                    <span className="font-medium">24/7 Access to mentors</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
                    <span className="font-medium">Daily homework help</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
                    <span className="font-medium">Interactive practice tests</span>
                  </li>
                </ul>
                <div className="flex gap-4 pt-4">
                  <img alt="Play Store" className="h-10 cursor-pointer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxP4YxdPzHaAm-OFvoElMOa9EI3E4vks9EHPa3bG3_i0V7UkSJkcwKwO-2ggBFXUYlE7VXdNJWqYp_7cX8bQgcCuoQ7Q_oZ3OFj92XMJlbUj6J7ySM1pSmP566nxx25A3oILsV8CaI7rPUCnYKd4kmDb2pEI2dJ3o0OrcOIi7rEoL0loOoSgucbsgimj0Zt26g962ncbGmQ6xy5xX_9l3inUoU-2QonUkSazbKXTzlAh4WY_TnnIACt3DElHdUd9Em_Tgee_YoN8qU"/>
                  <img alt="App Store" className="h-10 cursor-pointer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDI1dDec6339uAN8UetYNnia_EB8_xVlk3w1b9Lc7eJF31EOHrUSBFjOxaxhb4Xu4TleA9u5rO9Ulf4u255P8oV3IbESO4X0TsTAD2T_RSFUjlKBKRu6LxCqlIAIGZ3ens0yRN0SlxZkm-mrzbIOl9xzlTWUUZ6j-5EU6tDPxygGIEOACPYOa5WMb7t_bgQmzu86jJME5BbzG6mQ0K6Eb3xlWPBuCVmQBlF1phpl9cajoWwaPyX0rzB87P2ovsyIyJq6LXY4XP1kHOo"/>
                </div>
              </div>
              <div className="flex-1 relative">
                <img alt="Mobile App" className="w-full max-w-[280px] mx-auto rounded-[40px] shadow-2xl border-8 border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvrP0NYOivh29Xqgw-foAqPURp_tSQ2UjLT3x7hsaxd-dnWN8Fup01vc-hCso5l3wn5Fl7hNRyttUYuCHYXq2yPf_u7ucV6VxcyfF0C0RCuKWCPn_CZB4hqYa3CsGwybTAbVjNZtZ7HqCnficC0wJ-WizGi-oiLdUpCUsLPcbQQ1tO2SttpPhfHGTnqWh_AyLh8RhA-zNfQ5_tsDydIz-2UCHyc3jHJQ9dztb1SU8jsaOf2RjNT_i7N_hnf-QrdxDaFxX-uZbC-Zgk"/>
              </div>
            </div>
            <div className="ai-action-gradient rounded-3xl p-8 md:p-12 text-white relative overflow-hidden group">
              <div className="relative z-10">
                <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-bold mb-4 backdrop-blur-md">EXPERIMENTAL SPACE</span>
                <h3 className="font-h2 text-h2 text-white mb-6">Sandbox platform</h3>
                <p className="text-white/80 mb-8 max-w-[24rem]">An AI-powered playground where students can build, break, and recreate digital projects safely.</p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>auto_awesome</span>
                    <span>Collaborative AI coding assistant</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>rocket_launch</span>
                    <span>Instant project hosting</span>
                  </li>
                </ul>
                <button className="bg-white text-primary px-8 py-3 rounded-full font-bold shadow-lg hover:bg-slate-50 transition-all squishy-button">Explore Sandbox</button>
              </div>
              <div className="absolute right-0 bottom-0 opacity-20 pointer-events-none transform translate-x-1/4 translate-y-1/4 group-hover:scale-110 transition-transform duration-700">
                <span className="material-symbols-outlined text-[300px]">hub</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-xl max-w-7xl mx-auto px-8 mt-16 mb-16">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="material-symbols-outlined text-amber-500" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
            <span className="material-symbols-outlined text-amber-500" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
            <span className="material-symbols-outlined text-amber-500" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
            <span className="material-symbols-outlined text-amber-500" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
            <span className="material-symbols-outlined text-amber-500" style={{fontVariationSettings: "'FILL' 0.5"}}>star_half</span>
            <span className="font-bold ml-2">4.5+/5 Rating from Parents</span>
          </div>
          <h2 className="font-h2 text-h2">Trusted by thousands of families</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-surface-container-low p-8 rounded-3xl border border-surface-container shadow-sm hover:shadow-md transition-all">
            <p className="text-on-surface-variant mb-6">"My daughter's math confidence has skyrocketed. The 1:1 format is exactly what she needed to ask questions without hesitation."</p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden">
                <img alt="Parent" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFNDzvlRA9R-SbvC4eJYLJKsCFMuxuqg5PrNzu0c_zqxBO14EMAS1DNIJ01GtIUyITG9qeQjM9kbABBoV8afUzsy0TlPz_frvevP6QLakFFjypOxXlo_Kh5qwMVtYxe-Zj4wIlLt5dw8ZkEoFVbQ9bn5PFFW1c-mwlqX5llF_0pm6K5HauZQjYElu6as1M9ms1m1nr6cFTZuee7UEaKFUQktzzPjJKWwbugTKBSmqFVFNM04HhEnrxaDSIowNKNpsXfC3s4S5P6QcG"/>
              </div>
              <div>
                <p className="font-bold">Sarah Jenkins</p>
                <p className="text-xs text-secondary">Mother of 8-year-old</p>
              </div>
            </div>
          </div>
          <div className="bg-surface-container-low p-8 rounded-3xl border border-surface-container shadow-sm hover:shadow-md transition-all">
            <p className="text-on-surface-variant mb-6">"Udaan doesn't just teach coding; they teach problem-solving. My son is now building his own mini-games in Python!"</p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden">
                <img alt="Parent" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1i5KFEG7EAKP53ZAX-1DXSmCdRj4QdNfbuviaRjEVwqmdOPSjMuKARUdbT-NU98CO_EyXuJ-0hPcjYfMubwg9FNOdldfAGcU6NITyaoxIKNGRnvqSJ8fBoA_bEAcVHkvlyj_WHcooT5Qy2CRDhmvjp1zY8D7xcwMTaYwliyJ5NdGUkKFksI4MaSUymwqOADWd2GnakmLzWc6A14dibIzxVM_fU7f-gLvrxgYAH--9Bev9r-oHbGjKld67ucwSKZVjYvoAwv92rig6"/>
              </div>
              <div>
                <p className="font-bold">David Chen</p>
                <p className="text-xs text-secondary">Father of 12-year-old</p>
              </div>
            </div>
          </div>
          <div className="bg-surface-container-low p-8 rounded-3xl border border-surface-container shadow-sm hover:shadow-md transition-all">
            <p className="text-on-surface-variant mb-6">"The mentors are world-class. They are patient, encouraging, and truly care about my child's individual progress."</p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden">
                <img alt="Parent" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBaD6rtzMc1Ponyox6ZOEIwrL0WTWo-e_JNUjx5yit5tsdvB4QUkRNw8rU32SlP5Z26EvkqD78yBmUjOvaEW95vcF5LOCKwVJMAxn7zzpcbymtPS4g8qDCISniOhoJPh3z4BZllVRJHMuLaFWtkJeydrYHrFUNl56mRqELBLenNX2vd7aXmihc0zfYvletGNsms2plqflCzerKVY1MtHKSYtMRoE9nwJykT1n-v8F6t6vOQamqajHAK6f7eOmz7bt-LWrn46sThgfh1"/>
              </div>
              <div>
                <p className="font-bold">Elena Rodriguez</p>
                <p className="text-xs text-secondary">Mother of 10-year-old</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
