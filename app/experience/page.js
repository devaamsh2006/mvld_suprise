"use client";
import { useState } from 'react';
import Link from 'next/link';
import FriendshipTimer from "../../components/FriendshipTimer";
import TextPreloader from "../../components/TextPreloader";

// ==========================================
// CONFIGURATION AREA
// Change the date below to set the friendship start date.
// Format: YYYY-MM-DDTHH:mm:ss
// ==========================================
const START_DATE = "2023-10-05T00:00:00";
// ==========================================

export default function Experience() {
    const [showLoader, setShowLoader] = useState(true);

    return (
        <main className="min-h-screen w-full bg-zinc-900 flex flex-col lg:flex-row overflow-hidden relative">
            {showLoader && (
                <TextPreloader onComplete={() => setShowLoader(false)} />
            )}

            {/* Left Side: 3D Spline Scene */}
            <div className="w-full lg:w-1/2 h-[50vh] lg:h-screen relative">
                <iframe
                    src="/spline-embed.html"
                    className="w-full h-full border-none"
                    title="3D Experience"
                />
            </div>

            {/* Right Side: Timer Animation */}
            <div className="w-full lg:w-1/2 h-[50vh] lg:h-screen flex items-center justify-center relative overflow-hidden">
                {/* Ambient background glow for the right side */}
                <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>
                <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl pointer-events-none"></div>

                <FriendshipTimer startDate={START_DATE} />

                <div className="absolute bottom-10 z-10">
                    <Link href="/memories">
                        <button className="px-6 py-2 rounded-full bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 transition-all backdrop-blur-sm shadow-lg transform hover:scale-105 active:scale-95 text-sm font-medium tracking-wide">
                            View Our Memories →
                        </button>
                    </Link>
                </div>
            </div>
        </main>
    );
}
