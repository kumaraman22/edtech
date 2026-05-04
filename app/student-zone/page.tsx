export default function StudentZoneLogin() {
  return (
    <main className="student-zone-page min-h-[calc(100vh-5rem)] bg-surface-container-lowest">
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#ffbd25_0%,#ffd866_48%,#fffaf0_100%)] px-6 pt-10 pb-10">
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,#815500_1px,transparent_0)] [background-size:22px_22px]"></div>

        <div className="relative mx-auto flex max-w-4xl flex-col items-center">
          <div className="relative h-28 w-32 md:h-36 md:w-40">
            <div className="absolute left-1/2 top-0 h-24 w-16 -translate-x-1/2 rounded-t-full bg-white shadow-xl md:h-30 md:w-20"></div>
            <div className="absolute left-1/2 top-4 h-20 w-8 -translate-x-1/2 rounded-t-full bg-[#ff6b2b] md:h-24 md:w-10"></div>
            <div className="absolute left-1/2 top-20 h-14 w-12 -translate-x-1/2 rounded-b-full bg-[linear-gradient(180deg,#ffb129_0%,#ff6b2b_80%)] md:top-24"></div>
          </div>

          <div className="relative -mt-3 w-full rounded-t-[3.5rem] bg-surface-container-lowest px-6 pb-10 pt-16 shadow-[0_-18px_50px_rgba(129,85,0,0.08)] md:rounded-t-[5rem] md:px-12">
            <div className="absolute -top-10 left-1/2 h-20 w-[24rem] max-w-[82vw] -translate-x-1/2 rounded-t-full bg-surface-container-lowest"></div>

            <div className="relative mx-auto flex w-full max-w-2xl flex-col items-center">
              <h1 className="text-center font-h2 text-3xl text-on-surface md:text-h2">
                Welcome to student zone
              </h1>

              <form action="/student-zone/dashboard" className="mt-10 flex w-full flex-col items-center">
                <label className="block w-full">
                  <span className="sr-only">Existing email id</span>
                  <input
                    className="h-12 w-full border-0 border-b border-outline bg-transparent px-0 text-left font-body-md text-xl text-on-surface placeholder:text-secondary focus:border-primary focus:ring-0"
                    placeholder="Please enter Student Email/Username"
                    type="email"
                    name="email"
                    required
                  />
                </label>
                <button
                  className="mt-14 h-12 min-w-48 rounded-lg bg-[#d3bfb1] px-8 font-h3 text-lg font-bold text-white shadow-md transition-all duration-200 hover:bg-primary-container hover:text-on-primary-container active:scale-95"
                  type="submit"
                >
                  Continue
                </button>
              </form>

              <div className="mt-10 w-full rounded-lg bg-primary-fixed px-5 py-3 text-center font-body-md text-sm font-semibold text-on-primary-fixed-variant">
                Use your registered Udaan email to login.
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
