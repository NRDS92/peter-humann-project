import { ArrowRight } from "lucide-react";

import statementImg from "../../img/art/StatementImg.png";

export default function ArtistStatement() {
    return (
        <section className="bg-black px-6 py-20 text-white">
        <div className="mx-auto max-w-6xl">

            {/* Label */}
            <p className="mb-6 text-center text-xs uppercase tracking-widest text-gray-400">
            Unfiltered
            </p>

            {/* Heading */}
            <h2 className="mx-auto max-w-3xl text-center font-serif text-5xl font-semibold leading-tight md:text-7xl">
            Art that refuses to look away
            </h2>

            {/* Description */}
            <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-7 text-gray-300 md:text-base">
            I paint what I know. The body, desire, identity, the spaces between
            who we are and who we pretend to be. There is no distance between the
            personal and the political in this work.
            </p>

            {/* Actions */}
            <div className="mt-10 flex justify-center gap-4">
            <button className="rounded-lg border border-white/20 px-5 py-2 text-sm transition hover:border-white">
                Read
            </button>

            <button className="flex items-center gap-2 text-sm text-white transition hover:opacity-70">
                Arrow
                <ArrowRight size={16} />
            </button>
            </div>

            {/* Artwork */}
            <div className="mt-20 overflow-hidden rounded-2xl">
            <img
                src={statementImg}
                alt="Peter Humann Artwork"
                className="h-112.5 w-full object-cover md:h-162.5"
            />
            </div>
        </div>
        </section>
    );
}