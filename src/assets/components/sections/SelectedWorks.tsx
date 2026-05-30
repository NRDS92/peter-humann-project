import { ArrowLeft, ArrowRight } from "lucide-react";
import selected1 from "../../img/art/selected1.png";
import selected2 from "../../img/art/selected2.png";
import selected3 from "../../img/art/selected3.png";
import selected4 from "../../img/art/selected4.png";
import selected5 from "../../img/art/selected5.png";


const works = [
    {
        id: 1,
        image: selected1,
        title: "Am Busen Der Natur",
    },
    {
        id: 2,
        image: selected2,
        title: "Wet",
    },
    {
        id: 3,
        image: selected3,
        title: "Carlos",
    },
    {
        id: 4,
        image: selected4,
        title: "Chris",
    },
    {
        id: 5,
        image: selected5,
        title: "Rosalito",
    },
];

export default function SelectedWorks() {
    return (
        <section className="bg-[#F5F5F3] py-28">
        <div className="mx-auto max-w-7xl px-6">
            {/* Header */}
            <div className="text-center">
            <h2 className="font-serif text-5xl font-semibold text-black md:text-6xl">
                Selected works
            </h2>

            <p className="mt-5 text-gray-600">
                A cross-section of recent and significant pieces from the studio.
            </p>
            </div>

            {/* Slider Area */}
            <div className="relative mt-16">
            {/* Left Button */}
            <button className="absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-lg border bg-white p-3 shadow-sm">
                <ArrowLeft size={18} />
            </button>

            {/* Right Button */}
            <button className="absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-lg border bg-white p-3 shadow-sm">
                <ArrowRight size={18} />
            </button>

            {/* Cards */}
            <div className="flex gap-6 overflow-x-auto px-10 scrollbar-hide">
                {works.map((work) => (
                <div
                    key={work.id}
                    className="min-w-75 overflow-hidden rounded-2xl bg-white shadow-sm"
                >
                    <img
                    src={work.image}
                    alt={work.title}
                    className="h-95 w-full object-cover"
                    />

                    <div className="p-4">
                    <h3 className="font-medium text-black">
                        {work.title}
                    </h3>
                    </div>
                </div>
                ))}
            </div>
            </div>

            {/* Pagination */}
            <div className="mt-10 flex justify-center gap-2">
            <div className="h-2 w-2 rounded-full bg-black"></div>
            <div className="h-2 w-2 rounded-full bg-gray-300"></div>
            <div className="h-2 w-2 rounded-full bg-gray-300"></div>
            <div className="h-2 w-2 rounded-full bg-gray-300"></div>
            <div className="h-2 w-2 rounded-full bg-gray-300"></div>
            </div>
        </div>
        </section>
    );
}