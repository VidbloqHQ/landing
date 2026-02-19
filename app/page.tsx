'use client';

import React from 'react';
import Link from 'next/link';
import { DollarSign, Zap, Users, TrendingUp, Video, Shield } from 'lucide-react';

export default function LandingPage() {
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
            <Link href="/" className="hidden sm:block text-sm text-slate-300 hover:text-cyan-400 transition-colors font-semibold">
              Platform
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
                  <span className="text-cyan-400 text-xs sm:text-sm font-semibold">FOR SPORTS LEAGUES & PLATFORMS</span>
                </div>
                <h1 className="display-font text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-none mb-4 sm:mb-6">
                  STREAM YOUR<br />
                  MATCHES WITH<br />
                  <span className="glow-text text-cyan-400">LIVE BETTING</span>
                </h1>
                <p className="text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed">
                  Complete platform for sports organizations. Stream your games, AI analyzes every play for fans and coaches, monetize through betting. Turn your league into a revenue engine while improving player development.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 slide-in slide-in-delay-1">
                <button className="px-6 sm:px-8 py-3 sm:py-4 bg-cyan-500 hover:bg-cyan-600 rounded-xl font-bold text-base sm:text-lg transition-all w-full sm:w-auto text-center">
                  See Demo
                </button>
                <button className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-slate-700 hover:border-cyan-500/50 hover:bg-cyan-500/5 rounded-xl font-bold text-base sm:text-lg transition-all w-full sm:w-auto text-center">
                  Talk to Us
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3 sm:gap-6 lg:gap-8 pt-6 sm:pt-8 slide-in slide-in-delay-2">
                <div>
                  <div className="display-font text-2xl sm:text-3xl lg:text-4xl text-cyan-400">STREAM</div>
                  <div className="text-slate-400 text-xs sm:text-sm mt-1">Your Games</div>
                </div>
                <div>
                  <div className="display-font text-2xl sm:text-3xl lg:text-4xl text-cyan-400">AI</div>
                  <div className="text-slate-400 text-xs sm:text-sm mt-1">Analysis</div>
                </div>
                <div>
                  <div className="display-font text-2xl sm:text-3xl lg:text-4xl text-cyan-400">EARN</div>
                  <div className="text-slate-400 text-xs sm:text-sm mt-1">Revenue</div>
                </div>
              </div>
            </div>

            <div className="relative float-animation slide-in slide-in-delay-3 mt-8 lg:mt-0">
              <div className="relative z-10 bg-slate-800 rounded-2xl p-4 sm:p-6 lg:p-8 border border-cyan-500/20 shadow-2xl">
                <div className="flex items-center justify-between mb-4 sm:mb-6">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="text-xs sm:text-sm font-semibold text-slate-300">YOUR LEAGUE LIVE</span>
                  </div>
                  <span className="text-xs sm:text-sm text-cyan-400 font-bold">45:32</span>
                </div>
                
                <div className="bg-slate-950 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6 border border-slate-700">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs sm:text-sm font-semibold">Team A</span>
                    <span className="display-font text-xl sm:text-2xl text-cyan-400">2</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs sm:text-sm font-semibold">Team B</span>
                    <span className="display-font text-xl sm:text-2xl">1</span>
                  </div>
                </div>
                
                <div className="space-y-2 sm:space-y-3">
                  <div className="bg-slate-950/50 rounded-lg p-2 sm:p-3 border border-lime-400/20">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="text-lime-400 font-semibold">Next Goal: Team A</span>
                      <span className="text-slate-400">2.5x</span>
                    </div>
                  </div>
                  <div className="bg-slate-950/50 rounded-lg p-2 sm:p-3 border border-orange-500/20">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="text-orange-400 font-semibold">Over 2.5 Goals</span>
                      <span className="text-slate-400">1.8x</span>
                    </div>
                  </div>
                  <div className="bg-slate-950/50 rounded-lg p-2 sm:p-3 border border-cyan-500/20">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="text-cyan-400 font-semibold">Match Winner: A</span>
                      <span className="text-slate-400">1.6x</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 bg-cyan-500/20 blur-3xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Sports Features */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="display-font text-4xl sm:text-5xl lg:text-6xl text-center mb-4 accent-line">
            COMPLETE PLATFORM
          </h2>
          <p className="text-center text-slate-400 text-base sm:text-lg mb-12 sm:mb-16 max-w-2xl mx-auto px-4">
            Everything you need to stream matches and monetize your league. One platform, multiple revenue streams.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              {
                icon: Video,
                title: "HD STREAMING",
                subtitle: "Broadcast quality",
                description: "Stream your matches to fans worldwide. Crystal clear video, reliable delivery, instant replay capability.",
                color: "cyan"
              },
              {
                icon: TrendingUp,
                title: "AI ANALYSIS",
                subtitle: "Automatic detection",
                description: "Every goal, shot, and key play detected in real-time. Stats and highlights generated automatically.",
                color: "lime"
              },
              {
                icon: DollarSign,
                title: "BETTING MARKETS",
                subtitle: "Fan engagement",
                description: "Fans bet on your matches in real-time. Transparent odds, instant settlements, new revenue for your league.",
                color: "orange"
              },
              {
                icon: Zap,
                title: "YOUR BRAND",
                subtitle: "Fully customized",
                description: "Platform looks and feels like yours. Your logo, your colors, your identity. We stay invisible.",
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

      {/* Analysis for Teams */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-950">
        <div className="max-w-7xl mx-auto">
          <h2 className="display-font text-4xl sm:text-5xl lg:text-6xl text-center mb-4">
            NOT JUST FOR FANS
          </h2>
          <p className="text-center text-slate-400 text-base sm:text-lg mb-12 sm:mb-16 max-w-2xl mx-auto px-4">
            The same AI analyzing games for betting also powers your coaching staff. Every match becomes a data goldmine.
          </p>

          <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                title: "FOR COACHES",
                points: [
                  "Review every key moment instantly",
                  "Track team patterns and weaknesses",
                  "Compare performance across matches",
                  "Share clips with players directly"
                ]
              },
              {
                title: "FOR SCOUTS",
                points: [
                  "Identify standout players automatically",
                  "Track individual player stats",
                  "Build recruitment shortlists",
                  "Export highlight reels instantly"
                ]
              },
              {
                title: "FOR PLAYERS",
                points: [
                  "See your own performance data",
                  "Watch your goals and key plays",
                  "Track improvement over time",
                  "Share highlights with agents"
                ]
              }
            ].map((audience, idx) => (
              <div key={idx} className="bg-slate-800 border border-slate-700 rounded-xl p-6 sm:p-8">
                <h3 className="display-font text-2xl sm:text-3xl mb-6 text-cyan-400">{audience.title}</h3>
                <ul className="space-y-3">
                  {audience.points.map((point, pidx) => (
                    <li key={pidx} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 flex-shrink-0"></div>
                      <span className="text-slate-300 text-sm sm:text-base">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sports Platforms */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-950">
        <div className="max-w-7xl mx-auto">
          <h2 className="display-font text-4xl sm:text-5xl lg:text-6xl text-center mb-12 sm:mb-16">WHO WE SERVE</h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                title: "Youth & Amateur Leagues",
                description: "Add betting features to your league management platform. Engage parents and fans with prediction markets on match outcomes."
              },
              {
                title: "Sports Video Platforms",
                description: "Monetize your video streaming service. Give viewers ways to bet on the games they're watching in real-time."
              },
              {
                title: "Tournament Organizers",
                description: "Create bracket predictions and tournament pools. Automated payouts for championship picks and knockout round winners."
              }
            ].map((sport, idx) => (
              <div key={idx} className="card-hover bg-slate-800/50 border border-slate-700 rounded-xl p-6 sm:p-8 text-center">
                <h3 className="display-font text-2xl sm:text-3xl mb-4">{sport.title}</h3>
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed">{sport.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-950 bg-pattern">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="display-font text-4xl sm:text-5xl lg:text-6xl mb-4 sm:mb-6">
                BUILT FOR<br />YOUR LEAGUE
              </h2>
              <p className="text-slate-300 text-base sm:text-lg mb-6 sm:mb-8 leading-relaxed">
                VidBloq handles streaming, AI analysis, and betting markets. You focus on your sport. Simple setup, powerful results, revenue from day one.
              </p>
              <div className="space-y-4">
                {[
                  { label: "Quick Launch", detail: "Get your league streaming in days" },
                  { label: "Zero Manual Work", detail: "AI handles all game analysis" },
                  { label: "Instant Payouts", detail: "Fans get winnings immediately" },
                  { label: "Full Control", detail: "Your brand, your rules, your platform" }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 bg-slate-900/50 rounded-lg border border-slate-800">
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
              <div className="bg-slate-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-slate-800 relative z-10 overflow-hidden">
                <div className="text-center py-6 sm:py-8">
                  <div className="display-font text-3xl sm:text-4xl lg:text-5xl text-cyan-400 mb-6">
                    ONE AI ENGINE
                  </div>
                  <div className="space-y-3 mb-6">
                    <div className="text-sm sm:text-base text-slate-300">→ Fans get betting markets</div>
                    <div className="text-sm sm:text-base text-slate-300">→ Coaches get game analysis</div>
                    <div className="text-sm sm:text-base text-slate-300">→ Scouts get player data</div>
                    <div className="text-sm sm:text-base text-slate-300">→ Players get performance stats</div>
                  </div>
                  <div className="h-px bg-cyan-500/30 mb-6"></div>
                  <div className="display-font text-2xl sm:text-3xl lg:text-4xl text-lime-400">
                    EVERYONE WINS
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 bg-cyan-500/10 blur-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Why VidBloq */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="display-font text-4xl sm:text-5xl lg:text-6xl text-center mb-12 sm:mb-16">WHY VIDBLOQ</h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "Complete Solution",
                description: "Streaming, AI analysis, betting markets, fan payments, coaching tools. One platform for your entire league."
              },
              {
                title: "Data For Everyone",
                description: "Same AI serves fans (betting), coaches (analysis), scouts (recruitment), and players (development). Everyone wins."
              },
              {
                title: "You Keep More",
                description: "Simple revenue split. You earn from every bet placed on your matches. No hidden fees, no surprises."
              }
            ].map((reason, idx) => (
              <div key={idx} className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 sm:p-8 text-center">
                <h3 className="display-font text-2xl sm:text-3xl mb-4 text-cyan-400">{reason.title}</h3>
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-950">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="display-font text-4xl sm:text-5xl lg:text-6xl xl:text-7xl mb-4 sm:mb-6">
            READY TO<br />
            <span className="text-cyan-400">GET STARTED?</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-slate-300 mb-8 sm:mb-12 max-w-2xl mx-auto px-4">
            Launch your league on VidBloq. Stream matches, engage fans, earn revenue. Let's talk about your sport.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 sm:px-10 py-4 sm:py-5 bg-cyan-500 hover:bg-cyan-600 rounded-xl font-bold text-base sm:text-lg transition-all">
              Book a Demo
            </button>
            <button className="px-8 sm:px-10 py-4 sm:py-5 border-2 border-slate-700 hover:border-cyan-500/50 hover:bg-cyan-500/5 rounded-xl font-bold text-base sm:text-lg transition-all">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 sm:py-12 px-4 sm:px-6 bg-slate-950 border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <Video className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400" />
            <span className="display-font text-xl sm:text-2xl">VIDBLOQ</span>
          </Link>
          <div className="text-slate-400 text-xs sm:text-sm text-center">
            AI-Powered Sports Betting & Analytics • © 2026
          </div>
          <div className="flex gap-4 sm:gap-6 text-xs sm:text-sm text-slate-400">
            <Link href="/" className="hover:text-cyan-400 transition-colors">Platform</Link>
            <a href="#" className="hover:text-cyan-400 transition-colors">Docs</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}