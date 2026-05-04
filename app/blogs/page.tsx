export default function Blogs() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-xl px-gutter max-w-7xl mx-auto text-center mt-12 mb-12">
        <h1 className="font-h1 text-h1 text-on-background mb-base">Our Blog</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">Insights and updates from the world of 1:1 learning. Discover tips, tricks, and educational breakthroughs.</p>
      </section>

      {/* Main Content: Blog Grid */}
      <section className="py-lg px-gutter max-w-7xl mx-auto mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Blog Card 1 */}
          <article className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col">
            <div className="h-48 overflow-hidden">
              <img alt="Child learning" className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpx0FcOzF8cUFcMbk-qp5MF6Fanb5BDmmgFaSXAyMfFH1ojs2Fj5d2T8v0d8P1cxFNpL0f5Uvk51f2uOX3pLkkcxTMnDyPpifnIIIRLvr3SrCbCxmkDYyNR6u1mLmDHQHtTzVp18_GkvFcyBp7zHD7R-tkao0WKdGEDMN9BAr-a-TcO2Hz_RGcKZFakq4IqGqz5LgEvQkd_Q47PC-Y_N5pMQUGIdAhQzsuIan1SzDL2yLEG2kDHIRG2qifRVLnooynHIekrkuFewMb"/>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <span className="inline-block px-3 py-1 bg-surface-container-high text-primary font-label-caps text-label-caps rounded-full w-fit mb-4">Learning</span>
              <h3 className="font-h3 text-h3 text-on-surface mb-4">The Power of Personalized Education</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow">How tailored curriculums are changing the way children absorb complex concepts in science and math.</p>
              <a className="inline-flex items-center text-primary font-label-caps text-label-caps hover:underline" href="#">
                Read More <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
              </a>
            </div>
          </article>
          {/* Blog Card 2 */}
          <article className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col">
            <div className="h-48 overflow-hidden">
              <img alt="AI Learning Path" className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKuOgvrSz2rpu2U_E8gnuZjUDrGSzE2OcdYtUMWoWhp_ekNpnB-DlqVBcBYawUR6CnfAqrfzN4c-Lu-AJcRmER8GrIt2UkywlvuPK7jjmVeZhRNiQRWJVdb8LM7-pniJeUsGygwBKgmA9DyYRPnsIp1LleBd1tROdhwsRGDc6D6JHoWOWZeYaZctxSXu_YisfWK8GGDyvUQt5-uOPOD5rlmxOknDLV2tOIiwP8mKtwRqiCFBPhuRPlwKIzBQUZ1-unoj3pkLZMHLuq"/>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <span className="inline-block px-3 py-1 bg-surface-container-high text-primary font-label-caps text-label-caps rounded-full w-fit mb-4">AI Innovation</span>
              <h3 className="font-h3 text-h3 text-on-surface mb-4">Meet Your AI Learning Sidekick</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow">Integrating artificial intelligence into daily study habits to boost memory retention and engagement.</p>
              <a className="inline-flex items-center text-primary font-label-caps text-label-caps hover:underline" href="#">
                Read More <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
              </a>
            </div>
          </article>
          {/* Blog Card 3 */}
          <article className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col">
            <div className="h-48 overflow-hidden">
              <img alt="Parenting Tips" className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7zqSkTFuBMelTPtT6pjgHm0G_kFsL7zMLz7s3mHdLPGk_7mbdoiCSK3e6QMO3A82Gu5vnmwNm5xPq7VwY36Uk3cgb8mKY0GpQekT5vxjyGf9KlcXR2bWlLqZdNf1A7WI44McKIIZGAj1lAdQU3m3p_QvBEt3mZCGZYohbHXyre9HWQi773ZjoRcZshLwbNQiG7rfx8_Qda5aVyqGn3QAN6-0daxPMcEMnqfoEBqyncgjc3EqosDc5Z1Depmx3uZvEx6x7c9RW0J62"/>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <span className="inline-block px-3 py-1 bg-surface-container-high text-primary font-label-caps text-label-caps rounded-full w-fit mb-4">Parenting</span>
              <h3 className="font-h3 text-h3 text-on-surface mb-4">Building Curiosity at Home</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow">Simple strategies for parents to encourage a love for lifelong learning outside the classroom.</p>
              <a className="inline-flex items-center text-primary font-label-caps text-label-caps hover:underline" href="#">
                Read More <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
              </a>
            </div>
          </article>
          {/* Blog Card 4 */}
          <article className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col">
            <div className="h-48 overflow-hidden">
              <img alt="Coding for kids" className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmP0kuGI1Qxbp57Cbxe_6FxTc1KZmGMnJ5eZJdomr8ERkygi-mWiYQ21h5SuOXmCtJePr-b_Eu9c1Xe_5EGKhXxkJ1IqHipb-P2LvhWGc9Lk4POruvOhlPlC8U22p7GIuZaRv3wfjXIZGxSuESXW36uPuncYALuY69R5Q3BwHu8hp43rrMDyIj9w6KCBBRWuPkWnXxi4FmB4lT5HtmoYCJcGRWSU8-IfezCwVeEVW7ZB4APaU-lCnhzYrO1x8U70HlZUlHJ_Lb5dqK"/>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <span className="inline-block px-3 py-1 bg-surface-container-high text-primary font-label-caps text-label-caps rounded-full w-fit mb-4">Technology</span>
              <h3 className="font-h3 text-h3 text-on-surface mb-4">Why Coding is the New Literacy</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow">Understanding the fundamental logic behind programming and its benefits for young minds.</p>
              <a className="inline-flex items-center text-primary font-label-caps text-label-caps hover:underline" href="#">
                Read More <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
              </a>
            </div>
          </article>
          {/* Blog Card 5 */}
          <article className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col">
            <div className="h-48 overflow-hidden">
              <img alt="Group study" className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuL3bl_hWBImPS04MG1w43cOFBmq1zAQfQG3fb781hG3qF2k3mYwRpy8CjdcsW1-MHWuJEcK19pH7T8-tS1MlzYwRjReMiYYT3FM2PKOcfOeNYJp5DhFnOVEN3RNcAeJnOzwEWhzixXk6z7l9p0jZRwV4x2nzfgC3AeJGnuoahpjF2sfy8VhrZbCG2zfsdDF9VdQLRNgMHXyS3B38jwWtLscwoBTBDYIyO8ZnnpbJPl4Rds3VfHKoUP6fWhKAK7mnXCEmfLt_6XZnd"/>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <span className="inline-block px-3 py-1 bg-surface-container-high text-primary font-label-caps text-label-caps rounded-full w-fit mb-4">Community</span>
              <h3 className="font-h3 text-h3 text-on-surface mb-4">Learning Together: Peer Reviews</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow">Exploring the collaborative features of Udaan that connect students from across the globe.</p>
              <a className="inline-flex items-center text-primary font-label-caps text-label-caps hover:underline" href="#">
                Read More <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
              </a>
            </div>
          </article>
          {/* Blog Card 6 */}
          <article className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col">
            <div className="h-48 overflow-hidden">
              <img alt="Mental wellness" className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_BmxjvaD6vKmSsrxtad421w_Q2Cu8FTO-pp89o5ZDP9PZsBTRAkHYLXo1FtGWN0ZAdx9CqQ9U3x5BicF7xJBDUkP9SjZy_4QYF2Ds0NHOMjGlqYuvH_17JGq4GnkK2gH8zwi7mT6JtU4-DYOFiBaO1te8tlXKVuCN20ICu6SrHQUJarz_YNH7Vl1st2dMh0T6BZQoO--pf6QE4DpBr7RFH8nnw2EqG1bXfXtxh5EmtHJuAYMLdLBsfN_OQubFZGtoPVvUWRJ5CMhw"/>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <span className="inline-block px-3 py-1 bg-surface-container-high text-primary font-label-caps text-label-caps rounded-full w-fit mb-4">Wellness</span>
              <h3 className="font-h3 text-h3 text-on-surface mb-4">The Importance of Study Breaks</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow">Balancing intense learning sessions with restorative downtime for optimal cognitive performance.</p>
              <a className="inline-flex items-center text-primary font-label-caps text-label-caps hover:underline" href="#">
                Read More <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* Pagination or Load More */}
      <div className="flex justify-center py-16 mb-16">
        <button className="px-8 py-3 border-2 border-primary text-primary font-label-caps text-label-caps rounded-full hover:bg-primary hover:text-white transition-all duration-300 active:scale-95">Load More Articles</button>
      </div>
    </>
  );
}
