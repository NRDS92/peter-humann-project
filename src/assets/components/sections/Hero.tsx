import heroImg from "../../img/art/heroImg.png"


export default function Hero() {
    return (
        <section className="bg-black text-white">
        {/* Content */}
        <div className="mx-auto flex max-w-5xl flex-col items-center px-6 py-20 text-center">
            <h1 className="max-w-4xl font-serif text-5xl font-semibold leading-tight md:text-7xl">
            Contemporary art
            <br />
            that speaks to desire
            <br />
            and identity
            </h1>

            <p className="mt-8 max-w-2xl text-sm text-gray-300 md:text-base">
            Paintings, sculptures, and works on paper exploring queer narratives
            and the human form. Based in Cologne.
            </p>

            <div className="mt-8 flex gap-3">
            <button className="rounded-md bg-white px-5 py-2 text-sm font-medium text-black transition hover:opacity-90">
                View work
            </button>

            <button className="rounded-md border border-gray-600 px-5 py-2 text-sm font-medium text-white transition hover:border-white">
                Inquire
            </button>
            </div>
        </div>

        {/* Artwork */}
        <div className="w-full">
            <img
            src={heroImg}
            alt="Peter Humann Artwork"
            className="h-125 w-full object-cover md:h-175"
            />
        </div>
        </section>
    );
}