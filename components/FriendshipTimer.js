"use client";
import { useState, useEffect } from 'react';

const FriendshipTimer = ({ startDate }) => {
    const [timeElapsed, setTimeElapsed] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });

    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const start = new Date(startDate).getTime();

        const calculateTime = () => {
            const now = new Date().getTime();
            const distance = now - start;

            // If date is in future, distance is negative, we can handle that or just show 0
            if (distance < 0) {
                return { days: 0, hours: 0, minutes: 0, seconds: 0 };
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            return { days, hours, minutes, seconds };
        };

        // Initial calculation
        setTimeElapsed(calculateTime());

        const timer = setInterval(() => {
            setTimeElapsed(calculateTime());
        }, 1000);

        return () => clearInterval(timer);
    }, [startDate]);

    if (!mounted) return null; // Prevent hydration mismatch

    return (
        <div className="flex flex-col items-center justify-center p-8 text-center w-full">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-10 text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-200 to-gray-500 font-sans tracking-tight">
                Time Since Once Friendship Started
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6 w-full max-w-4xl">
                <TimeUnit value={timeElapsed.days} label="Days" />
                <TimeUnit value={timeElapsed.hours} label="Hours" />
                <TimeUnit value={timeElapsed.minutes} label="Minutes" />
                <TimeUnit value={timeElapsed.seconds} label="Seconds" />
            </div>

            <p className="mt-12 text-gray-500 font-light tracking-widest text-sm uppercase">
                Cherishing every moment
            </p>
        </div>
    );
};

const TimeUnit = ({ value, label }) => (
    <div className="group flex flex-col items-center bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/5 shadow-xl hover:bg-white/10 hover:border-white/20 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/10">
        <span className="text-4xl sm:text-5xl md:text-6xl font-mono font-bold text-white mb-2 tabular-nums">
            {value.toString().padStart(2, '0')}
        </span>
        <span className="text-xs md:text-sm text-gray-400 tracking-wider font-semibold uppercase group-hover:text-pink-400 transition-colors duration-300">{label}</span>
    </div>
);

export default FriendshipTimer;
