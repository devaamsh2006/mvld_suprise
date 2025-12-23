"use client";
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const messages = [
    "Initializing...",
    "Loading Memories...",
    "Preparing Magic...",
    "Make sure to Appreciate Me"
];

export default function TextPreloader({ onComplete }) {
    const containerRef = useRef(null);
    const textRefs = useRef([]);

    useEffect(() => {
        const tl = gsap.timeline({
            onComplete: () => {
                // Slide the entire loader up to reveal content
                gsap.to(containerRef.current, {
                    yPercent: -100,
                    duration: 1,
                    ease: 'power4.inOut',
                    onComplete: onComplete
                });
            }
        });

        messages.forEach((msg, index) => {
            // Animate current text IN
            // Start blurry, dim, and slightly small
            tl.fromTo(textRefs.current[index],
                { opacity: 0, filter: 'blur(20px)', color: '#444', scale: 0.9, y: 20 },
                {
                    opacity: 1,
                    filter: 'blur(0px)',
                    color: '#fff',
                    scale: 1,
                    y: 0,
                    duration: 1.5,
                    ease: 'power2.out'
                }
            )
                // Stay visible for a moment
                .to(textRefs.current[index], { duration: 1 })
                // Animate text OUT
                // Fade out into blur again, drifting up slightly
                .to(textRefs.current[index],
                    {
                        opacity: 0,
                        filter: 'blur(20px)',
                        y: -20,
                        scale: 1.1,
                        duration: 1,
                        ease: 'power2.in'
                    }
                );
        });

        return () => tl.kill();
    }, [onComplete]);

    return (
        <div ref={containerRef} className="fixed inset-0 z-[100] flex items-center justify-center bg-zinc-950">
            <div className="relative flex flex-col items-center justify-center w-full px-4">
                {messages.map((msg, i) => (
                    <h1
                        key={i}
                        ref={el => textRefs.current[i] = el}
                        className="absolute text-3xl md:text-6xl font-bold tracking-tighter text-center w-full"
                        style={{ opacity: 0 }} // Start invisible
                    >
                        {msg}
                    </h1>
                ))}
            </div>
        </div>
    );
}
