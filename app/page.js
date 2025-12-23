"use client";

import SplitText from "../components/SplitText";
import Link from 'next/link';

export default function Home() {
  const handleAnimationComplete = () => {
    console.log('All letters have animated!');
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black text-white overflow-hidden p-4 relative">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[30rem] h-[30rem] bg-purple-400/30 rounded-full mix-blend-screen filter blur-3xl animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-[30rem] h-[30rem] bg-yellow-400/30 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/3 w-[30rem] h-[30rem] bg-pink-400/30 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="z-10 w-full max-w-5xl items-center justify-center font-mono text-sm lg:flex flex-col gap-8">

        {/* Hero Section */}
        <section className="flex flex-col items-center justify-center gap-6 text-center w-full">
          <div className="relative group perspective-1000">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-rose-400 via-fuchsia-500 to-indigo-500 opacity-60 blur-xl transition duration-500 group-hover:opacity-100"></div>
            <div className="relative rounded-2xl bg-zinc-900/80 backdrop-blur-md p-10 md:p-16 ring-1 ring-white/10 shadow-2xl transform transition-transform duration-500 hover:scale-[1.01]">
              <SplitText
                text="Hello, MVLD!"
                className="text-5xl md:text-7xl font-extrabold text-center bg-clip-text bg-gradient-to-r from-pink-500 to-violet-600 tracking-tight"
                delay={100}
                duration={0.6}
                ease="power3.out"
                splitType="chars"
                from={{ opacity: 0, y: 40 }}
                to={{ opacity: 1, y: 0 }}
                threshold={0.1}
                rootMargin="-100px"
                textAlign="center"
                onLetterAnimationComplete={handleAnimationComplete}
              />
              <Link href="/experience">
                <button className="mt-10 px-8 py-3 rounded-full text-white font-bold text-lg bg-white/10 border border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.2)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-white/20 hover:shadow-[0_0_25px_rgba(236,72,153,0.6)] active:scale-95 flex items-center gap-2 mx-auto">
                  Wanna See what I made for you?
                  <span className="text-xl">→</span>
                </button>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
