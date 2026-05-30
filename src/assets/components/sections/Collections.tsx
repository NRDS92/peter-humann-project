import {
    Compass,
    Pencil,
    Image as ImageIcon,
    ArrowRight,
} from "lucide-react";

export default function Collections() {
    const collections = [
        {
        icon: Compass,
        title: "Queer portraits",
        description:
            "Oil and acrylic on canvas exploring identity, vulnerability, and the queer gaze.",
        },
        {
        icon: Pencil,
        title: "Paper works",
        description:
            "Intimate drawings and mixed media pieces on paper, raw and immediate.",
        },
        {
        icon: ImageIcon,
        title: "Photo overpainting",
        description:
            "Photographs transformed through paint, merging documentation with abstraction.",
        },
    ];

    return (
        <section className="bg-black px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl">
            {/* Section Label */}
            <p className="mb-6 text-center text-xs uppercase tracking-[0.25em] text-gray-400">
            Collections
            </p>

            {/* Title */}
            <h2 className="mx-auto max-w-4xl text-center font-serif text-5xl font-semibold leading-tight md:text-7xl">
            Work organized by vision
            <br />
            and medium
            </h2>

            {/* Description */}
            <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-7 text-gray-300 md:text-base">
            Each series is a conversation with form, color, and the stories
            bodies tell. Below are the collections that define my practice.
            </p>

            {/* Collection Cards */}
            <div className="mt-24 grid gap-16 md:grid-cols-3">
            {collections.map((item) => {
                const Icon = item.icon;

                return (
                <div
                    key={item.title}
                    className="flex flex-col items-center text-center"
                >
                    <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-full border border-white/20">
                    <Icon size={40} />
                    </div>

                    <h3 className="font-serif text-3xl font-semibold">
                    {item.title}
                    </h3>

                    <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
                    {item.description}
                    </p>
                </div>
                );
            })}
            </div>

            {/* CTA */}
            <div className="mt-24 flex justify-center gap-5">
            <button className="rounded-lg border border-white/20 px-5 py-2 text-sm transition hover:border-white">
                Explore
            </button>

            <button className="flex items-center gap-2 text-sm transition hover:opacity-70">
                Arrow
                <ArrowRight size={16} />
            </button>
            </div>
        </div>
        </section>
    );
}