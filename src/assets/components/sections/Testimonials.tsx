import {
    ArrowLeft,
    ArrowRight,
    Play,
    Star,
} from "lucide-react";

import  peterImg from "../../img/art/peter.png"

export default function Testimonial() {
    return (
        <section className="bg-black px-6 py-28 text-white">
        <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-16 lg:grid-cols-2">
            {/* Image */}
            <div className="relative">
                <img
                src={peterImg}
                alt="Peter Humann portrait"
                className="h-125 w-full rounded-xl object-cover"
                />

                {/* Play Button */}
                <button className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-black shadow-xl transition hover:scale-110">
                <Play fill="currentColor" size={24} />
                </button>
            </div>

            {/* Quote */}
            <div>
                <div className="mb-8 flex gap-1">
                {[...Array(5)].map((_, index) => (
                    <Star
                    key={index}
                    size={18}
                    fill="currentColor"
                    />
                ))}
                </div>

                <blockquote>
                "My work explores desire, memory, identity, and the
                emotional complexity of the human body."
                </blockquote>

                <div className="mt-10">
                <p className="font-medium">
                    Peter Humann
                </p>

                <p className="text-sm text-gray-400">
                    Artist Statement
                </p>
                </div>

                <div className="mt-8 flex items-center gap-2 text-sm font-medium text-gray-300">
                <span>✦</span>
                <span>Featured Review</span>
                </div>
            </div>
            </div>

            {/* Bottom Navigation */}
            <div className="mt-12 flex items-center justify-between">
            <div className="flex gap-2">
                <div className="h-2 w-2 rounded-full bg-white"></div>
                <div className="h-2 w-2 rounded-full bg-gray-600"></div>
            </div>

            <div className="flex gap-2">
                <button className="rounded-md border border-white/10 p-3 transition hover:border-white">
                <ArrowLeft size={16} />
                </button>

                <button className="rounded-md border border-white/10 p-3 transition hover:border-white">
                <ArrowRight size={16} />
                </button>
            </div>
            </div>
        </div>
        </section>
    );
}