

export default function Footer() {
    return (
        <footer className="bg-[#F5F1E8] text-black">
        <div className="mx-auto max-w-7xl px-8 py-20">
            {/* Top */}
            <div className="grid grid-cols-1 gap-16 md:grid-cols-2 lg:grid-cols-4">
            {/* Logo */}
            <div>
                <h2 className="logo-font text-5xl">
                Peter Humann
                </h2>

                <p className="mt-4 max-w-xs text-sm leading-6 text-gray-600">
                Contemporary queer artist based in Cologne,
                exploring identity, desire, intimacy, and
                the human form through painting, sculpture,
                and mixed media.
                </p>
            </div>

            {/* Navigation */}
            <div>
                <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider">
                Navigation
                </h3>

                <ul className="space-y-4 text-gray-700">
                <li>
                    <a
                    href="#portfolio"
                    className="transition hover:opacity-60"
                    >
                    Portfolio
                    </a>
                </li>

                <li>
                    <a
                    href="#about"
                    className="transition hover:opacity-60"
                    >
                    About
                    </a>
                </li>

                <li>
                    <a
                    href="#collections"
                    className="transition hover:opacity-60"
                    >
                    Collections
                    </a>
                </li>

                <li>
                    <a
                    href="#exhibitions"
                    className="transition hover:opacity-60"
                    >
                    Exhibitions
                    </a>
                </li>

                <li>
                    <a
                    href="#contact"
                    className="transition hover:opacity-60"
                    >
                    Contact
                    </a>
                </li>
                </ul>
            </div>

            {/* Collections */}
            <div>
                <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider">
                Collections
                </h3>

                <ul className="space-y-4 text-gray-700">
                <li>Paintings</li>
                <li>Paper Works</li>
                <li>Photo Overpainting</li>
                <li>Sculpture</li>
                <li>Studio Journal</li>
                </ul>
            </div>

            {/* Newsletter */}
            <div>
                <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider">
                Newsletter
                </h3>

                <p className="mb-8 text-sm leading-6 text-gray-600">
                Subscribe to receive updates on new work,
                exhibitions, and studio news.
                </p>

                <div className="flex flex-col gap-4">
                <input
                    type="email"
                    placeholder="Your email address"
                    className="
                    w-full
                    border-0
                    border-b
                    border-gray-400
                    bg-transparent
                    pb-3
                    outline-none
                    placeholder:text-gray-500
                    focus:border-black
                    "
                />

                <button className="w-fit rounded-full border border-black px-5 py-2 text-sm transition hover:bg-black hover:text-white">
                    Subscribe
                </button>
                </div>

                <p className="mt-4 text-xs text-gray-500">
                No spam. Only art and exhibition updates.
                </p>
            </div>
            </div>

            {/* Divider */}
            <div className="my-12 h-px bg-gray-300" />

            {/* Bottom */}
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-6 text-sm text-gray-600">
                <span>
                © 2026 Peter Humann. All rights reserved.
                </span>

                <a
                href="#"
                className="transition hover:opacity-60"
                >
                Privacy Policy
                </a>

                <a
                href="#"
                className="transition hover:opacity-60"
                >
                Terms
                </a>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-6">
                <a
                href="#"
                className="transition hover:opacity-60"
                >
                <h3 className="text-sm font-medium">
                Instagram
                </h3>
                </a>

                <a
                href="#"
                className="transition hover:opacity-60"
                >
                <h3 className="text-sm font-medium">
                Instagram
                </h3>
                </a>

                <a
                href="mailto:hello@peterhumann.com"
                className="text-sm transition hover:opacity-60"
                >
                hello@peterhumann.com
                </a>
            </div>
            </div>
        </div>
        </footer>
    );
}