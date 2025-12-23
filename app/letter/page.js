"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Link from 'next/link';

export default function LetterPage() {
    const [isOpen, setIsOpen] = useState(false);

    const fullNote = "Hello My Dear Ladies!! ❤️❤️       Meek tlsu ga you girls are always my backbone for everything ani.. The only girls in my life after my family are you and only you.. I am sorry telvakunda emmana mistakes chesi unte 😅...        I Love you lots... ❤️❤️❤️";

    return (
        <main className="min-h-screen w-full bg-zinc-900 flex flex-col items-center justify-center relative overflow-hidden p-4">
            {/* Ambient Background */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-500/10 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[100px]"></div>
            </div>

            {/* Overlay to close when clicking outside */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                        className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
                    />
                )}
            </AnimatePresence>

            {/* Single Big Letter Card - Moved to root level to fix z-index stacking */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ y: 100, opacity: 0, scale: 0.5 }}
                        animate={{
                            y: -50,
                            opacity: 1,
                            scale: 1,
                            rotate: -2
                        }}
                        exit={{ y: 100, opacity: 0, scale: 0.5 }}
                        transition={{
                            duration: 0.5,
                            type: "spring",
                            damping: 20
                        }}
                        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[90vw] max-w-lg bg-[#f8f5e6] p-8 md:p-12 rounded-xl shadow-2xl text-zinc-800 font-serif leading-relaxed border border-zinc-200"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <p className="text-xl md:text-2xl handwritten whitespace-pre-wrap">
                            {fullNote}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="relative z-10 w-full max-w-md flex flex-col items-center">

                {/* Navigation Back */}
                <Link
                    href="/memories"
                    className="absolute -top-32 left-0 text-white/50 hover:text-white transition-colors text-sm flex items-center gap-2"
                >
                    ← Back to Memories
                </Link>

                {/* The Card/Letter Stacking Context */}
                <div className="relative w-72 h-48 md:w-80 md:h-56 flex justify-center items-end">

                    {/* Single Big Letter Card */}
                    {/* Single Big Letter Card (Moved to root) */}

                    {/* Envelope (Top Layer) */}
                    <motion.div
                        className="relative z-20 w-full cursor-pointer group"
                        onClick={() => setIsOpen(!isOpen)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {/* Envelope Body */}
                        <div className="w-full h-48 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg shadow-2xl relative overflow-hidden border-t-8 border-indigo-400">

                            {/* Flap Triangle (CSS/SVG Logic) */}
                            <div className="absolute top-0 left-0 w-full h-full">
                                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full absolute top-0 left-0 drop-shadow-md">
                                    <path d="M0,0 L50,50 L100,0" fill="rgba(255,255,255,0.2)" />
                                </svg>
                            </div>

                            {/* Content on Envelope */}
                            <div className="absolute inset-x-0 bottom-8 flex flex-col items-center justify-center text-white">
                                <motion.div
                                    animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                                    className="flex flex-col items-center"
                                >
                                    {/* <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mb-2">
                                        <rect width="20" height="16" x="2" y="4" rx="2" />
                                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                    </svg>
                                    <span className="font-semibold tracking-wide text-sm opacity-90 uppercase">
                                        {isOpen ? "Close Letter" : "Read Letter"}
                                    </span> */}
                                </motion.div>
                            </div>

                            {/* Shine effect */}
                            <div className="absolute -inset-full top-0 block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
                        </div>
                    </motion.div>

                </div>

                {/* Hint Text */}
                {!isOpen && (
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mt-8 text-white/40 text-sm animate-pulse"
                    >
                        Tap the envelope to open
                    </motion.p>
                )}

            </div>
        </main>
    );
}
