// 'use client';

// import React from 'react';
// import Link from 'next/link';
// import { DollarSign, Zap, Users, TrendingUp, Video, Shield, Trophy } from 'lucide-react';

// export default function HomePage() {
//   return (
//     <div className="min-h-screen bg-slate-950 text-white max-w-[100vw] overflow-x-hidden">
//       <style jsx global>{`
//         @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;600;700&display=swap');
        
//         * {
//           margin: 0;
//           padding: 0;
//           box-sizing: border-box;
//         }
        
//         body {
//           font-family: 'Outfit', sans-serif;
//           overflow-x: hidden;
//         }
        
//         * {
//           word-wrap: break-word;
//           overflow-wrap: break-word;
//         }
        
//         .display-font {
//           font-family: 'Bebas Neue', sans-serif;
//           letter-spacing: 0.02em;
//           word-wrap: break-word;
//         }
        
//         .card-hover {
//           transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
//         }
        
//         .card-hover:hover {
//           transform: translateY(-4px);
//           box-shadow: 0 20px 60px rgba(0, 240, 255, 0.2);
//         }
        
//         .accent-line {
//           position: relative;
//         }
        
//         .accent-line::before {
//           content: '';
//           position: absolute;
//           left: 50%;
//           top: 50%;
//           width: 60px;
//           height: 3px;
//           background: #00f0ff;
//           transform: translate(-50%, -50%);
//           margin-left: -200px;
//         }
        
//         @media (max-width: 768px) {
//           .accent-line::before {
//             display: none;
//           }
//         }
        
//         @keyframes float {
//           0%, 100% { transform: translateY(0px); }
//           50% { transform: translateY(-20px); }
//         }
        
//         .float-animation {
//           animation: float 6s ease-in-out infinite;
//         }
        
//         @keyframes slideIn {
//           from {
//             opacity: 0;
//             transform: translateY(30px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
        
//         .slide-in {
//           animation: slideIn 0.8s ease-out forwards;
//         }
        
//         .slide-in-delay-1 { animation-delay: 0.1s; opacity: 0; }
//         .slide-in-delay-2 { animation-delay: 0.2s; opacity: 0; }
//         .slide-in-delay-3 { animation-delay: 0.3s; opacity: 0; }
        
//         .glow-text {
//           text-shadow: 0 0 30px rgba(0, 240, 255, 0.5);
//         }
        
//         .bg-pattern {
//           background-image: 
//             linear-gradient(rgba(0, 240, 255, 0.03) 1px, transparent 1px),
//             linear-gradient(90deg, rgba(0, 240, 255, 0.03) 1px, transparent 1px);
//           background-size: 50px 50px;
//         }
//       `}</style>

//       {/* Navigation */}
//       <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-xl border-b border-cyan-500/10">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
//           <Link href="/" className="flex items-center gap-2">
//             <Video className="w-6 h-6 sm:w-8 sm:h-8 text-cyan-400" />
//             <span className="display-font text-2xl sm:text-3xl tracking-wider">VIDBLOQ</span>
//           </Link>
//           <div className="flex items-center gap-4">
//             <Link href="/sports" className="hidden sm:block text-sm text-slate-300 hover:text-cyan-400 transition-colors font-semibold">
//               Sports Betting
//             </Link>
//             <button className="px-4 sm:px-6 py-2 sm:py-2.5 bg-cyan-500 hover:bg-cyan-600 rounded-lg font-semibold transition-all text-sm sm:text-base">
//               Get Started
//             </button>
//           </div>
//         </div>
//       </nav>

//       {/* Hero Section */}
//       <section className="relative pt-24 sm:pt-32 pb-12 sm:pb-20 px-4 sm:px-6 bg-pattern overflow-hidden">
//         <div className="max-w-7xl mx-auto">
//           <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
//             <div className="space-y-6 sm:space-y-8">
//               <div className="slide-in">
//                 <div className="inline-block px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full mb-4 sm:mb-6">
//                   <span className="text-cyan-400 text-xs sm:text-sm font-semibold">BLOCKCHAIN-POWERED</span>
//                 </div>
//                 <h1 className="display-font text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-none mb-4 sm:mb-6">
//                   MONETIZE<br />
//                   YOUR <span className="glow-text text-cyan-400">LIVE</span><br />
//                   STREAMS
//                 </h1>
//                 <p className="text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed">
//                   Transform video calls into revenue streams with blockchain-powered tipping, betting markets, and contests. Built for creators, teams, and communities.
//                 </p>
//               </div>
              
//               <div className="flex flex-col sm:flex-row gap-4 slide-in slide-in-delay-1">
//                 <button className="px-6 sm:px-8 py-3 sm:py-4 bg-cyan-500 hover:bg-cyan-600 rounded-xl font-bold text-base sm:text-lg transition-all w-full sm:w-auto text-center">
//                   Launch Your Platform
//                 </button>
//                 <button className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-slate-700 hover:border-cyan-500/50 hover:bg-cyan-500/5 rounded-xl font-bold text-base sm:text-lg transition-all w-full sm:w-auto text-center">
//                   View Demo
//                 </button>
//               </div>

//               <div className="grid grid-cols-3 gap-3 sm:gap-6 lg:gap-8 pt-6 sm:pt-8 slide-in slide-in-delay-2">
//                 <div>
//                   <div className="display-font text-2xl sm:text-3xl lg:text-4xl text-cyan-400">INSTANT</div>
//                   <div className="text-slate-400 text-xs sm:text-sm mt-1">Payouts</div>
//                 </div>
//                 <div>
//                   <div className="display-font text-2xl sm:text-3xl lg:text-4xl text-cyan-400">SECURE</div>
//                   <div className="text-slate-400 text-xs sm:text-sm mt-1">Transactions</div>
//                 </div>
//                 <div>
//                   <div className="display-font text-2xl sm:text-3xl lg:text-4xl text-cyan-400">GLOBAL</div>
//                   <div className="text-slate-400 text-xs sm:text-sm mt-1">Payments</div>
//                 </div>
//               </div>
//             </div>

//             <div className="relative float-animation slide-in slide-in-delay-3 mt-8 lg:mt-0">
//               <div className="relative z-10 bg-slate-800 rounded-2xl p-4 sm:p-6 lg:p-8 border border-cyan-500/20 shadow-2xl">
//                 <div className="flex items-center gap-3 mb-4 sm:mb-6">
//                   <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
//                   <span className="text-xs sm:text-sm font-semibold text-slate-300">LIVE STREAM</span>
//                 </div>
//                 <div className="aspect-video bg-slate-950 rounded-lg mb-4 sm:mb-6 flex items-center justify-center border border-slate-700">
//                   <Video className="w-12 h-12 sm:w-16 sm:h-16 text-slate-600" />
//                 </div>
//                 <div className="space-y-2 sm:space-y-3">
//                   <div className="flex items-center gap-3 p-2 sm:p-3 bg-slate-950/50 rounded-lg border border-cyan-500/20">
//                     <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-lime-400 flex-shrink-0" />
//                     <span className="text-xs sm:text-sm">New tip received</span>
//                   </div>
//                   <div className="flex items-center gap-3 p-2 sm:p-3 bg-slate-950/50 rounded-lg border border-orange-500/20">
//                     <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-orange-400 flex-shrink-0" />
//                     <span className="text-xs sm:text-sm">Market bet placed</span>
//                   </div>
//                   <div className="flex items-center gap-3 p-2 sm:p-3 bg-slate-950/50 rounded-lg border border-lime-400/20">
//                     <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-lime-400 flex-shrink-0" />
//                     <span className="text-xs sm:text-sm">Contest entry confirmed</span>
//                   </div>
//                 </div>
//               </div>
//               <div className="absolute inset-0 bg-cyan-500/20 blur-3xl -z-10"></div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Features Grid */}
//       <section className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-900">
//         <div className="max-w-7xl mx-auto">
//           <h2 className="display-font text-4xl sm:text-5xl lg:text-6xl text-center mb-4 accent-line">
//             WAYS TO EARN
//           </h2>
//           <p className="text-center text-slate-400 text-base sm:text-lg mb-12 sm:mb-16 max-w-2xl mx-auto px-4">
//             Multiple ways to monetize every stream. Fast payouts, transparent pricing, complete control.
//           </p>

//           <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
//             {[
//               {
//                 icon: DollarSign,
//                 title: "P2P TIPPING",
//                 subtitle: "Direct payments",
//                 description: "Let your audience support you instantly. No delays, no chargebacks, no hassle.",
//                 color: "lime"
//               },
//               {
//                 icon: TrendingUp,
//                 title: "BETTING MARKETS",
//                 subtitle: "Prediction markets",
//                 description: "Engage your audience with real-time betting. Transparent odds, provably fair outcomes.",
//                 color: "orange"
//               },
//               {
//                 icon: Zap,
//                 title: "CONTESTS",
//                 subtitle: "Competitions",
//                 description: "Run tournaments and challenges. Automatic prize distribution keeps everyone engaged.",
//                 color: "cyan"
//               },
//               {
//                 icon: Users,
//                 title: "PAID ACCESS",
//                 subtitle: "Exclusive content",
//                 description: "Monetize premium streams. Give your VIPs exclusive access to special events.",
//                 color: "purple"
//               }
//             ].map((feature, idx) => (
//               <div 
//                 key={idx}
//                 className="card-hover bg-slate-800 border border-slate-700 rounded-xl p-6 hover:border-cyan-500/50"
//               >
//                 <div className={`w-12 h-12 rounded-lg bg-${feature.color}-500/10 flex items-center justify-center mb-4`}>
//                   <feature.icon className={`w-6 h-6 text-${feature.color}-400`} />
//                 </div>
//                 <h3 className="display-font text-xl sm:text-2xl mb-2">{feature.title}</h3>
//                 <div className="text-cyan-400 text-xs sm:text-sm font-semibold mb-3">{feature.subtitle}</div>
//                 <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">{feature.description}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Sports Highlight Banner */}
//       <section className="py-12 sm:py-16 px-4 sm:px-6 bg-slate-950">
//         <div className="max-w-7xl mx-auto">
//           <div className="bg-slate-800 border border-cyan-500/30 rounded-2xl p-8 sm:p-12 text-center">
//             <Trophy className="w-12 h-12 sm:w-16 sm:h-16 text-cyan-400 mx-auto mb-4" />
//             <h2 className="display-font text-3xl sm:text-4xl lg:text-5xl mb-4">
//               SPORTS BETTING IS LIVE
//             </h2>
//             <p className="text-base sm:text-lg text-slate-300 mb-6 max-w-2xl mx-auto">
//               AI-powered sports analytics + prediction markets. Watch live matches, place bets, earn from your sports knowledge.
//             </p>
//             <Link href="/sports">
//               <button className="px-8 py-4 bg-cyan-500 hover:bg-cyan-600 rounded-xl font-bold text-base sm:text-lg transition-all">
//                 Explore Sports Betting →
//               </button>
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* Tech Stack */}
//       <section className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-900 bg-pattern">
//         <div className="max-w-7xl mx-auto">
//           <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
//             <div>
//               <h2 className="display-font text-4xl sm:text-5xl lg:text-6xl mb-4 sm:mb-6">
//                 ENTERPRISE<br />READY
//               </h2>
//               <p className="text-slate-300 text-base sm:text-lg mb-6 sm:mb-8 leading-relaxed">
//                 VidBloq combines broadcast-quality video with secure blockchain payments. White-label architecture means you control your brand, data, and user experience.
//               </p>
//               <div className="space-y-4">
//                 {[
//                   { label: "HD Video Streaming", detail: "Crystal clear, low-latency broadcasts" },
//                   { label: "Instant Settlements", detail: "Get paid in seconds, not days" },
//                   { label: "Global Reach", detail: "Accept payments from anywhere" },
//                   { label: "White-Label Ready", detail: "Your brand, your platform" }
//                 ].map((item, idx) => (
//                   <div key={idx} className="flex items-center gap-4 p-4 bg-slate-950/50 rounded-lg border border-slate-800">
//                     <Shield className="w-5 h-5 text-cyan-400 flex-shrink-0" />
//                     <div className="flex-1 min-w-0">
//                       <div className="font-semibold text-sm sm:text-base">{item.label}</div>
//                       <div className="text-xs sm:text-sm text-slate-400">{item.detail}</div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div className="relative mt-8 lg:mt-0">
//               <div className="bg-slate-950 rounded-2xl p-4 sm:p-6 lg:p-8 border border-slate-800 relative z-10 overflow-hidden">
//                 <div className="font-mono text-xs sm:text-sm text-cyan-400 mb-4">// Simple Integration</div>
//                 <pre className="text-xs sm:text-sm text-slate-300 leading-relaxed overflow-x-auto">
// {`// Add monetization to your app
// import VidBloq from 'vidbloq';

// const stream = new VidBloq({
//   features: ['tipping', 'betting', 
//              'contests']
// });

// // You're ready to earn
// stream.start();`}
//                 </pre>
//               </div>
//               <div className="absolute inset-0 bg-cyan-500/10 blur-2xl"></div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Use Cases */}
//       <section className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-950">
//         <div className="max-w-7xl mx-auto">
//           <h2 className="display-font text-4xl sm:text-5xl lg:text-6xl text-center mb-12 sm:mb-16">WHO USES VIDBLOQ</h2>
          
//           <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
//             {[
//               {
//                 title: "Gaming Communities",
//                 description: "Tournament streams with integrated betting markets and prize pools"
//               },
//               {
//                 title: "Sports Fans",
//                 description: "Live match streams with AI analytics and prediction markets"
//               },
//               {
//                 title: "Corporate Teams",
//                 description: "Monetized webinars, training sessions, and exclusive Q&As"
//               }
//             ].map((useCase, idx) => (
//               <div key={idx} className="card-hover bg-slate-800/50 border border-slate-700 rounded-xl p-6 sm:p-8 text-center">
//                 <h3 className="display-font text-2xl sm:text-3xl mb-4">{useCase.title}</h3>
//                 <p className="text-slate-400 text-sm sm:text-base leading-relaxed">{useCase.description}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-900">
//         <div className="max-w-4xl mx-auto text-center">
//           <h2 className="display-font text-4xl sm:text-5xl lg:text-6xl xl:text-7xl mb-4 sm:mb-6">
//             READY TO<br />
//             <span className="text-cyan-400">GO LIVE?</span>
//           </h2>
//           <p className="text-base sm:text-lg lg:text-xl text-slate-300 mb-8 sm:mb-12 max-w-2xl mx-auto px-4">
//             Start monetizing your streams today. Simple integration, powerful features, built for growth.
//           </p>
//           <div className="flex flex-col sm:flex-row gap-4 justify-center">
//             <button className="px-8 sm:px-10 py-4 sm:py-5 bg-cyan-500 hover:bg-cyan-600 rounded-xl font-bold text-base sm:text-lg transition-all">
//               Get Started Now
//             </button>
//             <button className="px-8 sm:px-10 py-4 sm:py-5 border-2 border-slate-700 hover:border-cyan-500/50 hover:bg-cyan-500/5 rounded-xl font-bold text-base sm:text-lg transition-all">
//               View Documentation
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="py-8 sm:py-12 px-4 sm:px-6 bg-slate-950 border-t border-slate-800">
//         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
//           <div className="flex items-center gap-2">
//             <Video className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400" />
//             <span className="display-font text-xl sm:text-2xl">VIDBLOQ</span>
//           </div>
//           <div className="text-slate-400 text-xs sm:text-sm text-center">
//             Blockchain-Powered Video Monetization • © 2026
//           </div>
//           <div className="flex gap-4 sm:gap-6 text-xs sm:text-sm text-slate-400">
//             <Link href="/sports" className="hover:text-cyan-400 transition-colors">Sports</Link>
//             <a href="#" className="hover:text-cyan-400 transition-colors">Docs</a>
//             <a href="#" className="hover:text-cyan-400 transition-colors">GitHub</a>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }

'use client';

import React from 'react';
import Link from 'next/link';
import { DollarSign, Zap, Users, TrendingUp, Video, Shield, Trophy } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white max-w-[100vw] overflow-x-hidden">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;600;700&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Outfit', sans-serif;
          overflow-x: hidden;
        }
        
        * {
          word-wrap: break-word;
          overflow-wrap: break-word;
        }
        
        .display-font {
          font-family: 'Bebas Neue', sans-serif;
          letter-spacing: 0.02em;
          word-wrap: break-word;
        }
        
        .card-hover {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .card-hover:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 60px rgba(0, 240, 255, 0.2);
        }
        
        .accent-line {
          position: relative;
        }
        
        .accent-line::before {
          content: '';
          position: absolute;
          left: 50%;
          top: 50%;
          width: 60px;
          height: 3px;
          background: #00f0ff;
          transform: translate(-50%, -50%);
          margin-left: -200px;
        }
        
        @media (max-width: 768px) {
          .accent-line::before {
            display: none;
          }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        .float-animation {
          animation: float 6s ease-in-out infinite;
        }
        
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .slide-in {
          animation: slideIn 0.8s ease-out forwards;
        }
        
        .slide-in-delay-1 { animation-delay: 0.1s; opacity: 0; }
        .slide-in-delay-2 { animation-delay: 0.2s; opacity: 0; }
        .slide-in-delay-3 { animation-delay: 0.3s; opacity: 0; }
        
        .glow-text {
          text-shadow: 0 0 30px rgba(0, 240, 255, 0.5);
        }
        
        .bg-pattern {
          background-image: 
            linear-gradient(rgba(0, 240, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 240, 255, 0.03) 1px, transparent 1px);
          background-size: 50px 50px;
        }
      `}</style>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-xl border-b border-cyan-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Video className="w-6 h-6 sm:w-8 sm:h-8 text-cyan-400" />
            <span className="display-font text-2xl sm:text-3xl tracking-wider">VIDBLOQ</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/sports" className="hidden sm:block text-sm text-slate-300 hover:text-cyan-400 transition-colors font-semibold">
              Sports Betting
            </Link>
            <button className="px-4 sm:px-6 py-2 sm:py-2.5 bg-cyan-500 hover:bg-cyan-600 rounded-lg font-semibold transition-all text-sm sm:text-base">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 sm:pt-32 pb-12 sm:pb-20 px-4 sm:px-6 bg-pattern overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6 sm:space-y-8">
              <div className="slide-in">
                <div className="inline-block px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full mb-4 sm:mb-6">
                  <span className="text-cyan-400 text-xs sm:text-sm font-semibold">BLOCKCHAIN-POWERED</span>
                </div>
                <h1 className="display-font text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-none mb-4 sm:mb-6">
                  MONETIZE<br />
                  YOUR <span className="glow-text text-cyan-400">LIVE</span><br />
                  STREAMS
                </h1>
                <p className="text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed">
                  Transform video calls into revenue streams with blockchain-powered tipping, betting markets, and contests. Built for creators, teams, and communities.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 slide-in slide-in-delay-1">
                <button className="px-6 sm:px-8 py-3 sm:py-4 bg-cyan-500 hover:bg-cyan-600 rounded-xl font-bold text-base sm:text-lg transition-all w-full sm:w-auto text-center">
                  Launch Your Platform
                </button>
                <button className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-slate-700 hover:border-cyan-500/50 hover:bg-cyan-500/5 rounded-xl font-bold text-base sm:text-lg transition-all w-full sm:w-auto text-center">
                  View Demo
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3 sm:gap-6 lg:gap-8 pt-6 sm:pt-8 slide-in slide-in-delay-2">
                <div>
                  <div className="display-font text-2xl sm:text-3xl lg:text-4xl text-cyan-400">INSTANT</div>
                  <div className="text-slate-400 text-xs sm:text-sm mt-1">Payouts</div>
                </div>
                <div>
                  <div className="display-font text-2xl sm:text-3xl lg:text-4xl text-cyan-400">SECURE</div>
                  <div className="text-slate-400 text-xs sm:text-sm mt-1">Transactions</div>
                </div>
                <div>
                  <div className="display-font text-2xl sm:text-3xl lg:text-4xl text-cyan-400">GLOBAL</div>
                  <div className="text-slate-400 text-xs sm:text-sm mt-1">Payments</div>
                </div>
              </div>
            </div>

            <div className="relative float-animation slide-in slide-in-delay-3 mt-8 lg:mt-0">
              <div className="relative z-10 bg-slate-800 rounded-2xl p-4 sm:p-6 lg:p-8 border border-cyan-500/20 shadow-2xl">
                <div className="flex items-center gap-3 mb-4 sm:mb-6">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-xs sm:text-sm font-semibold text-slate-300">LIVE STREAM</span>
                </div>
                <div className="aspect-video bg-slate-950 rounded-lg mb-4 sm:mb-6 flex items-center justify-center border border-slate-700">
                  <Video className="w-12 h-12 sm:w-16 sm:h-16 text-slate-600" />
                </div>
                <div className="space-y-2 sm:space-y-3">
                  <div className="flex items-center gap-3 p-2 sm:p-3 bg-slate-950/50 rounded-lg border border-cyan-500/20">
                    <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-lime-400 flex-shrink-0" />
                    <span className="text-xs sm:text-sm">New tip received</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 sm:p-3 bg-slate-950/50 rounded-lg border border-orange-500/20">
                    <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-orange-400 flex-shrink-0" />
                    <span className="text-xs sm:text-sm">Market bet placed</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 sm:p-3 bg-slate-950/50 rounded-lg border border-lime-400/20">
                    <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-lime-400 flex-shrink-0" />
                    <span className="text-xs sm:text-sm">Contest entry confirmed</span>
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 bg-cyan-500/20 blur-3xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="display-font text-4xl sm:text-5xl lg:text-6xl text-center mb-4 accent-line">
            WAYS TO EARN
          </h2>
          <p className="text-center text-slate-400 text-base sm:text-lg mb-12 sm:mb-16 max-w-2xl mx-auto px-4">
            Multiple ways to monetize every stream. Fast payouts, transparent pricing, complete control.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              {
                icon: DollarSign,
                title: "P2P TIPPING",
                subtitle: "Direct payments",
                description: "Let your audience support you instantly. No delays, no chargebacks, no hassle.",
                color: "lime"
              },
              {
                icon: TrendingUp,
                title: "BETTING MARKETS",
                subtitle: "Prediction markets",
                description: "Engage your audience with real-time betting. Transparent odds, provably fair outcomes.",
                color: "orange"
              },
              {
                icon: Zap,
                title: "CONTESTS",
                subtitle: "Competitions",
                description: "Run tournaments and challenges. Automatic prize distribution keeps everyone engaged.",
                color: "cyan"
              },
              {
                icon: Users,
                title: "PAID ACCESS",
                subtitle: "Exclusive content",
                description: "Monetize premium streams. Give your VIPs exclusive access to special events.",
                color: "purple"
              }
            ].map((feature, idx) => (
              <div 
                key={idx}
                className="card-hover bg-slate-800 border border-slate-700 rounded-xl p-6 hover:border-cyan-500/50"
              >
                <div className={`w-12 h-12 rounded-lg bg-${feature.color}-500/10 flex items-center justify-center mb-4`}>
                  <feature.icon className={`w-6 h-6 text-${feature.color}-400`} />
                </div>
                <h3 className="display-font text-xl sm:text-2xl mb-2">{feature.title}</h3>
                <div className="text-cyan-400 text-xs sm:text-sm font-semibold mb-3">{feature.subtitle}</div>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sports Highlight Banner */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-slate-950">
        <div className="max-w-7xl mx-auto">
          <div className="bg-slate-800 border border-cyan-500/30 rounded-2xl p-8 sm:p-12 text-center">
            <Trophy className="w-12 h-12 sm:w-16 sm:h-16 text-cyan-400 mx-auto mb-4" />
            <h2 className="display-font text-3xl sm:text-4xl lg:text-5xl mb-4">
              FOR SPORTS LEAGUES
            </h2>
            <p className="text-base sm:text-lg text-slate-300 mb-6 max-w-2xl mx-auto">
              Stream matches with AI-powered analysis and betting. Data for coaches, revenue from fans, performance tracking for players.
            </p>
            <Link href="/sports">
              <button className="px-8 py-4 bg-cyan-500 hover:bg-cyan-600 rounded-xl font-bold text-base sm:text-lg transition-all">
                See Sports Platform →
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-900 bg-pattern">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="display-font text-4xl sm:text-5xl lg:text-6xl mb-4 sm:mb-6">
                ENTERPRISE<br />READY
              </h2>
              <p className="text-slate-300 text-base sm:text-lg mb-6 sm:mb-8 leading-relaxed">
                VidBloq combines broadcast-quality video with secure blockchain payments. White-label architecture means you control your brand, data, and user experience.
              </p>
              <div className="space-y-4">
                {[
                  { label: "HD Video Streaming", detail: "Crystal clear, low-latency broadcasts" },
                  { label: "Instant Settlements", detail: "Get paid in seconds, not days" },
                  { label: "Global Reach", detail: "Accept payments from anywhere" },
                  { label: "White-Label Ready", detail: "Your brand, your platform" }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 bg-slate-950/50 rounded-lg border border-slate-800">
                    <Shield className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm sm:text-base">{item.label}</div>
                      <div className="text-xs sm:text-sm text-slate-400">{item.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mt-8 lg:mt-0">
              <div className="bg-slate-950 rounded-2xl p-4 sm:p-6 lg:p-8 border border-slate-800 relative z-10 overflow-hidden">
                <div className="font-mono text-xs sm:text-sm text-cyan-400 mb-4">// Simple Integration</div>
                <pre className="text-xs sm:text-sm text-slate-300 leading-relaxed overflow-x-auto">
{`// Add monetization to your app
import VidBloq from 'vidbloq';

const stream = new VidBloq({
  features: ['tipping', 'betting', 
             'contests']
});

// You're ready to earn
stream.start();`}
                </pre>
              </div>
              <div className="absolute inset-0 bg-cyan-500/10 blur-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-950">
        <div className="max-w-7xl mx-auto">
          <h2 className="display-font text-4xl sm:text-5xl lg:text-6xl text-center mb-12 sm:mb-16">WHO USES VIDBLOQ</h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                title: "Gaming Communities",
                description: "Tournament streams with integrated betting markets and prize pools"
              },
              {
                title: "Sports Fans",
                description: "Live match streams with AI analytics and prediction markets"
              },
              {
                title: "Corporate Teams",
                description: "Monetized webinars, training sessions, and exclusive Q&As"
              }
            ].map((useCase, idx) => (
              <div key={idx} className="card-hover bg-slate-800/50 border border-slate-700 rounded-xl p-6 sm:p-8 text-center">
                <h3 className="display-font text-2xl sm:text-3xl mb-4">{useCase.title}</h3>
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed">{useCase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="display-font text-4xl sm:text-5xl lg:text-6xl xl:text-7xl mb-4 sm:mb-6">
            READY TO<br />
            <span className="text-cyan-400">GO LIVE?</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-slate-300 mb-8 sm:mb-12 max-w-2xl mx-auto px-4">
            Start monetizing your streams today. Simple integration, powerful features, built for growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 sm:px-10 py-4 sm:py-5 bg-cyan-500 hover:bg-cyan-600 rounded-xl font-bold text-base sm:text-lg transition-all">
              Get Started Now
            </button>
            <button className="px-8 sm:px-10 py-4 sm:py-5 border-2 border-slate-700 hover:border-cyan-500/50 hover:bg-cyan-500/5 rounded-xl font-bold text-base sm:text-lg transition-all">
              View Documentation
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 sm:py-12 px-4 sm:px-6 bg-slate-950 border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Video className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400" />
            <span className="display-font text-xl sm:text-2xl">VIDBLOQ</span>
          </div>
          <div className="text-slate-400 text-xs sm:text-sm text-center">
            Blockchain-Powered Video Monetization • © 2026
          </div>
          <div className="flex gap-4 sm:gap-6 text-xs sm:text-sm text-slate-400">
            <Link href="/sports" className="hover:text-cyan-400 transition-colors">Sports</Link>
            <a href="#" className="hover:text-cyan-400 transition-colors">Docs</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}