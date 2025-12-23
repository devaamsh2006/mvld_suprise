
import Link from 'next/link';
import Stack from '../../components/Stack';
import Spline from '@splinetool/react-spline/next';

const images = [
    "/img10.png",
    "/img1.jpeg",
    "/img2.jpeg",
    "/img3.jpeg",
    "/img4.jpeg",
    "/img5.jpeg",
    "/img6.jpeg",
    "/img7.jpeg",
    "/img8.jpeg",
    "/img9.jpeg"
];

export default function Memories() {
    return (
        <main className="min-h-screen w-full bg-zinc-900 flex flex-col items-center justify-start overflow-hidden relative">

            {/* Ambient Background */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-500/10 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-500/10 rounded-full blur-[120px]"></div>
            </div>

            {/* Centered Heading */}
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-8 lg:mt-12 mb-4 z-20 text-center tracking-tight">
                Our Memories
            </h1>

            <div className="flex flex-col lg:flex-row w-full h-full items-center justify-center flex-1">
                {/* Left Side: Memories Stack */}
                <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-8 lg:pl-32 z-10">

                    <div className="relative w-72 h-72 md:w-96 md:h-96">
                        <Stack
                            randomRotation={true}
                            sensitivity={180}
                            sendToBackOnClick={true}
                            cards={images.map((src, i) => (
                                <img
                                    key={i}
                                    src={src}
                                    alt={`card-${i + 1}`}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            ))}
                        />
                    </div>

                    <p className="mt-8 text-gray-400 text-sm animate-pulse">
                        Click to shuffle through memories
                    </p>

                    {/* Navigation Buttons */}
                    <div className="flex flex-col items-center gap-4 mt-8">
                        {/* New Proceed Button */}
                        <Link href="/letter">
                            <button className="px-8 py-3 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] transform hover:scale-105 active:scale-95">
                                Proceed to Next Moment →
                            </button>
                        </Link>

                        <Link href="/experience" className="text-white/50 hover:text-white transition-colors text-sm">
                            ← Back to Experience
                        </Link>
                    </div>
                </div>

                {/* Right Side: Spline 3D Scene */}
                <div className="w-full lg:w-1/2 h-[50vh] lg:h-[600px] relative z-10 flex items-center justify-center">
                    <Spline
                        scene="https://prod.spline.design/Rc1KatESrIxdY63z/scene.splinecode"
                        className="w-full h-full scale-90"
                    />
                </div>
            </div>
        </main>
    );
}
