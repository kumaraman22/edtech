import Link from "next/link";

export default function Landing() {
  return (
    <>
      <section className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 p-8 lg:p-16 font-sans bg-[#fcfcfc] w-full mt-8 mb-16">
        {/* Left Column: Visual Dashboard */}
        <div className="relative grid grid-cols-12 grid-rows-6 gap-4 min-h-[700px]">
          {/* Goal Tracking Card */}
          <div className="col-span-3 row-span-4 bg-white rounded-3xl p-5 border border-[#fef3c7] shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
            <h3 className="text-xl font-bold mb-4 text-slate-800">Goal Tracking</h3>
            <ul className="text-[10px] space-y-3 text-slate-500">
              <li className="flex gap-2">
                <span className="text-[#ff8c3a]">•</span>
                <span>Add learning goals</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#ff8c3a]">•</span>
                <span>Practice daily with activities and quizzes</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#ff8c3a]">•</span>
                <span>Complete evaluations and milestones to unlock rewards</span>
              </li>
            </ul>
            {/* Progress Viz */}
            <div className="mt-8 flex justify-center items-end gap-1 h-12">
              <div className="w-4 bg-red-100 h-1/2 rounded-t-sm"></div>
              <div className="w-4 bg-yellow-100 h-2/3 rounded-t-sm"></div>
              <div className="w-4 bg-green-100 h-1/3 rounded-t-sm"></div>
            </div>
          </div>
          {/* AI Powered Card */}
          <div className="col-span-3 row-span-2 bg-white rounded-3xl p-5 border border-[#fef3c7] shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col items-center justify-center text-center">
            <h3 className="text-lg font-bold text-slate-800">AI-powered</h3>
            <p className="text-[10px] text-teal-600 mb-4 leading-tight">adaptive learning journey</p>
            <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center relative">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                <span className="text-2xl">🤖</span>
              </div>
              {/* Decorative orange curve */}
              <div className="absolute -inset-2 border-2 border-orange-300 rounded-full border-t-transparent border-r-transparent rotate-45"></div>
            </div>
          </div>
          {/* Center Hero Image Wrapper */}
          <div className="col-span-5 row-span-4 flex items-center justify-center z-10 -ml-4 -mr-4">
            <div className="w-full h-full relative">
              <img alt="Happy Student" className="w-full h-full object-contain rounded-3xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCzCcjBmt7ywivypapzhSNYidlthu9K4KiG6mpSCZFJvlZEe5-ICRM5UDfzQXmmXYXTfMqtWJ49kNckkZ7tZz7_1rgicxM-YKU5a66WWFurONCc2aEXsL9iO2Iba471BsIlON7NkuZx0nsfx7jUMQve2BJYfB-iCxwBNCT-wf3CI8nKcPIMAS1oeeDKPF-kHEccS7vfuV9xJ02GizKrFFE4_yNb1Waz9t8xx29UebgtqPnOiTestaHUhwSZ_iSIlkw_lNc0jcKzQ2w"/>
              {/* Floating Icons from the UI */}
              <div className="absolute top-10 left-5 bg-white p-2 rounded-full shadow-lg text-yellow-500">🏆</div>
              <div className="absolute top-20 right-5 bg-white p-2 rounded-full shadow-lg text-orange-500">🔥</div>
              <div className="absolute bottom-20 left-0 bg-white p-2 rounded-full shadow-lg text-orange-400">🏅</div>
              <div className="absolute bottom-10 right-10 bg-white p-2 rounded-full shadow-lg text-yellow-400">✨</div>
            </div>
          </div>
          {/* Parents Rating Card */}
          <div className="col-span-2 row-span-1 bg-white rounded-3xl p-3 border border-[#fef3c7] shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col items-center justify-center">
            <p className="text-[10px] text-slate-500">Parents rated us</p>
            <p className="text-lg font-bold text-slate-800">4.5</p>
            <div className="flex text-yellow-400 text-xs">★★★★★</div>
          </div>
          {/* Countries Card */}
          <div className="col-span-2 row-span-1 bg-white rounded-3xl p-3 border border-[#fef3c7] shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col items-center justify-center">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-500 text-lg">🌍</div>
            <p className="text-lg font-bold text-slate-800">15+</p>
            <p className="text-[10px] text-slate-500">Countries</p>
          </div>
          {/* Badges Card */}
          <div className="col-span-3 row-span-1 bg-white rounded-3xl p-3 border border-[#fef3c7] shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
            <p className="text-[10px] font-bold mb-1 text-slate-800">Earn badges</p>
            <p className="text-[8px] text-slate-500 mb-2">for your achievements</p>
            <div className="flex -space-x-1">
              <div className="w-6 h-6 rounded-full bg-slate-200 border border-white flex items-center justify-center text-[10px]">🛡️</div>
              <div className="w-6 h-6 rounded-full bg-slate-200 border border-white flex items-center justify-center text-[10px]">🎖️</div>
              <div className="w-6 h-6 rounded-full bg-slate-200 border border-white flex items-center justify-center text-[10px]">🥇</div>
              <div className="w-6 h-6 rounded-full bg-slate-200 border border-white flex items-center justify-center text-[10px]">🏅</div>
            </div>
          </div>
          {/* Worksheets Card */}
          <div className="col-span-3 row-span-1 bg-white rounded-3xl p-3 border border-[#fef3c7] shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col items-center justify-center text-center">
            <p className="text-lg font-bold text-slate-800">15000+</p>
            <p className="text-[10px] text-teal-600">exercises and worksheets</p>
          </div>
          {/* Mentors Card */}
          <div className="col-span-4 row-span-2 bg-white rounded-3xl p-4 border border-[#fef3c7] shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col items-center">
            <div className="flex -space-x-2 mb-2">
              <img alt="Mentor" className="w-8 h-8 rounded-full border-2 border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbkVQy6IpRjemYv-G_h-AJEKL_b3Ip3dcdIKFv_GfCCPnP84LnJhqUvXje4_xWtzlZFKo783Mc_NtoWopJz-KSeH0EUA-VOcieg7LjDyhWyex5pu6_IzoklQ8ygIpNH-x-B3NoqsUuVvfzpIZceyNAGtSLQNamescbHcbtBiWTG3Xi5L3KY-ZJsE4rAz-G1BM_58PDNTyIPO5TY0AuQnUpZaKeUiCTOj0IxosvA1qQIfwAgDBGMEU6iIC8x6CsnVvpLIlVG7SYrXeG"/>
              <img alt="Mentor" className="w-8 h-8 rounded-full border-2 border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkQ-KPHm3ovJanCPuWIA7K-O_5_HMPMdwHYH887yjl8E5pHDyrkz1hMalIsrGFalQJTT2ENElsyVFtxh4OHfCR1roJlP31pQIoo6ieTNRywSS9eH5XGTNq5GRt738lJWd_SQa9AK9SV09XaKc_Q4HeXHh5zxkt615erDcbS1JYO06GqZPCbOXgHxciGlRJZFcJ8A6BtucmXiVJzhqhhVuJbAWsZ-kiRtxuYyQzflnVEAVEb21Sms90I_ZhpiQDruIHB_2xI_1voFWT"/>
              <img alt="Mentor" className="w-8 h-8 rounded-full border-2 border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuANNGp-nkhi6jx4RXh1onXB_lQuF7NruIAxthx5kmw4G-RmC0AEhsUduh55g2TCynzGyNNSekogHsRnaDWG2wFIGfM1YT01APVRbi9Mrh6TGOToy2uhOSKfow65oxJvz8F-mlFnYLbQLOaFSspZRLZSODo18Lub7ECX4AKJU7MWHvyAFWcfsYtm7OYyhYaAGfOkLDT9ykLzyLu9CuIJF6WhRXcgXhmf7sa9nqRTSKvaZVdoNQdPq5j2JDkTdPcpiun_15AdN4Yn7dp_"/>
              <img alt="Mentor" className="w-8 h-8 rounded-full border-2 border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAifoRFC8re57u91MsQ4TzPBYbua35lVU-GovOFaz2wJD-LqdPkq-K7JJoXz1A-VQdJQ4TETqwouaQM2-mdO9DumEIwM9NAieWfKbPG-injj-iPngRgkApzhssuByhTdVaLFonUAjltGQAUFCDowvD8NvWy2ZcYMJ8OlB4z3uqjBnGGozUri1Vj40mdaXDKxf3wkfdxOBasSjWotcnl9SsCHXsKVyncuMjYckEddh800V45Y1yUrQi8wcTiHCKwAQ5aK3Zcg9ztKUg9"/>
            </div>
            <p className="text-[10px] text-teal-600">Registered mentors</p>
            <p className="text-xl font-bold text-slate-800">800+</p>
          </div>
          {/* Languages Card */}
          <div className="col-span-3 row-span-2 bg-white rounded-3xl p-4 border border-[#fef3c7] shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col items-center justify-center text-center">
            <p className="text-[10px] text-slate-500">Learn</p>
            <p className="text-lg font-bold text-slate-800">5+ Languages</p>
            <div className="flex gap-1 mt-2">
              <span className="w-6 h-4 bg-blue-800 rounded-sm"></span>
              <span className="w-6 h-4 bg-red-600 rounded-sm"></span>
              <span className="w-6 h-4 bg-yellow-500 rounded-sm"></span>
              <span className="w-6 h-4 bg-green-700 rounded-sm"></span>
            </div>
          </div>
          {/* Students Count Card */}
          <div className="col-span-5 row-span-2 bg-white rounded-3xl p-4 border border-[#fef3c7] shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col items-center justify-center">
            <p className="text-[10px] text-slate-500">Loved by over</p>
            <p className="text-2xl font-bold mb-2 text-slate-800">30000+ students</p>
            <div className="flex -space-x-2">
              <img alt="Student" className="w-6 h-6 rounded-full border border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9LofxgFVCR0qK4qd8KxDCNlDgXxwxkFSVlhVxvgIcUydBuGXKBi7LuAGdtLoP9mXlqEW77TGP6CjFr4RkzqhpDgY1VjxhvdmsKBjlcVzzNsGNizeQSF1oEnZIbfNyH9aG-jYWZ7wOc0Cf3FKDHwlyvOzuu5HKkwbvnwPgFG-8-2Fotv-J6grxeZ-tz3IAb358gonp1YZSN8tITl35_ZTDlMMRjllx-RxWn1Tx68w5WspF3cmxOaVfGNc2nj7vQQD8x2mONnkakXWK"/>
              <img alt="Student" className="w-6 h-6 rounded-full border border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTzNVghRLWUvBuoRkUoxqyzf5Yvzv4jjRDL1i6CL_IoDxK2KHaMnu6fTyFDgMp1HuvD55MW8UQiAsxevFF5LHwlQ60mS5-n3RbjRN4M0q_eFtPC-h_rrn3SDi-bU9Ge7Wkn5aUtlnyJ9gqxxZHFuf0MHmpDe-O6Nh4acm1IkzeQIffMT10SgcA6SwTUDPbRM55chNHwiDJsaGRTCimJz-Qi04sEJ7UxrHi0KxXAHlWLkiDuF9jTuubxBIB1UvfgNfz3uWIAw52hjcV"/>
              <img alt="Student" className="w-6 h-6 rounded-full border border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYmKFZR8rF1uehfVixvKGyg-niLExnpXEjw1QxRblNLPidOf8ZhkV0pZCNj9JK8xw1wk-3JX_Z3V53EgF1b3diroFgbJBWGZML7ZXmQNMDgdZi87Cz427Njia32Dfn3rG8mfm4xgkKFtrifOQlUgF1Iyj2G0O-b9v209uw4VaY2bGtuHFWok8YtxfcZ_WWYwRjIzXTTPeksg6SP3EMolz60_s0r2aoX9nqZSkSH9OwGQzpMfUhvV6satTRtDecRQKn--ftIWgixSLq"/>
              <img alt="Student" className="w-6 h-6 rounded-full border border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9vZBSMkW9BplfsNl1SOEKXGMtIu4WcdPKdPZ6LORWRvN3Sd4v5PfDTcdINJIP2e5iGGI2F3-YekXDBGAlZR5r6ajYXOxL2ZsW2oD3026JdDO7Z6ceoEwN741wYl5yUBMacxNDqOwjAHvPAN8Hrt-su25RZPi1-MMbd1arQ54ueg1o54_PmF8YnVzlfjataHkJVt8DXW-Vwck6H0b78KrArKcylbWguJtqwajzg8AAvOo_iXpOQ0ea_1hs6WBnjeLbhmMKHfhdsLiN"/>
            </div>
          </div>
        </div>
        
        {/* Right Column: Welcome and Portals */}
        <div className="flex flex-col justify-center items-center lg:items-start space-y-10 px-4">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl font-medium text-slate-600">Welcome to <span className="text-[#ff8c3a] font-bold">Udaan</span></h1>
          </div>
          {/* Portal Cards Container */}
          <div className="w-full max-w-[28rem] space-y-6">
            {/* Student Zone Card */}
            <div className="bg-white border border-gray-100 rounded-[40px] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex items-start gap-6 group hover:border-[#fdbf3b] transition-all duration-300">
              <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                <div className="w-8 h-8 bg-[#ff8c3a] rounded-full opacity-80 flex items-center justify-center">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-slate-800 mb-2">Login to Student Zone</h2>
                <p className="text-slate-500 leading-relaxed mb-6">Only for registered students to track, manage and attend online classes.</p>
                <Link href="/student-zone" className="w-full bg-[linear-gradient(to_right,#fdbf3b,#ffb01f)] text-slate-800 font-bold py-4 px-6 rounded-2xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                  Login to Student Zone
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                </Link>
              </div>
            </div>
            {/* Sandbox Card */}
            <div className="bg-white border border-gray-100 rounded-[40px] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex items-start gap-6 group hover:border-[#fdbf3b] transition-all duration-300">
              <div className="w-16 h-16 bg-yellow-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                <div className="w-8 h-8 border-4 border-[#fdbf3b] rounded-full rotate-45 flex items-center justify-center">
                  <div className="w-2 h-2 bg-[#fdbf3b] rounded-full"></div>
                </div>
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-slate-800 mb-2">Sandbox</h2>
                <p className="text-slate-500 leading-relaxed mb-6">Available for everyone! Add learning goals, complete activities, do AI quizzes and much much more!</p>
                <button className="w-full bg-[linear-gradient(to_right,#fdbf3b,#ffb01f)] text-slate-800 font-bold py-4 px-6 rounded-2xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                  Login to Sandbox 
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
