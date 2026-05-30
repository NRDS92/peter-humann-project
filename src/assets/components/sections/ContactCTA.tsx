import selected1 from "../../img/art/selected1.png";

export default function ContactCTA() {
    return (
        <section className="bg-black text-white">
        {/* Content */}
        <div className="mx-auto flex max-w-4xl flex-col items-center px-6 py-20 text-center">
            <h2 className="font-serif text-5xl font-semibold leading-tight md:text-7xl">
                Let's talk about
                <br />
                art, exhibitions,
                <br />
                and acquisitions
            </h2>

            <p className="mt-8 max-w-2xl text-sm leading-7 text-gray-300 md:text-base">
            Interested in collecting, exhibiting, or collaborating? Get in touch to
            discuss available works, commissions, and upcoming projects.
            </p>

            <div className="mt-8 flex gap-3">
            <button className="rounded-lg bg-white px-5 py-2 text-sm font-medium text-black transition hover:opacity-90">
                Inquire
            </button>

            <button className="rounded-lg border border-white/20 px-5 py-2 text-sm font-medium text-white transition hover:border-white">
                Visit
            </button>
            </div>
        </div>

        {/* Artwork */}
        <div className="overflow-hidden">
            <img
            src={selected1}
            alt="Artwork by Peter Humann"
            className="h-100 w-full object-cover md:h-150
            +"
            />
        </div>
        </section>
    );
}