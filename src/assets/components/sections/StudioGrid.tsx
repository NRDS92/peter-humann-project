import img1 from "../../img/art/selected1.png"
import img2 from "../../img/art/selected2.png"
import img3 from "../../img/art/selected3.png"
import img4 from "../../img/art/selected4.png"
import img5 from "../../img/art/selected5.png"
import img6 from "../../img/art/selected6.png"
import img7 from "../../img/art/selected7.png"

export default function StudioGrid() {
    const images = [
        img1,
        img2,
        img3,
        img4,
        img5,
        img6,
        img7
    ];

    return (
        <section className="bg-black px-6 py-20 text-white">
            <div className="mx-auto max-w-7xl">
                {/* Header */}
                <div className="mb-16 text-center">
                    <h2 className="font-serif text-5xl font-semibold md:text-6xl">
                        Studio Journal
                    </h2>

                    <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-400">
                        New works, works in progress, exhibition updates,
                        and moments from the creative process in Cologne..
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:auto-rows-[150px]">
    
                    {/* Left Large */}
                    <div className="md:col-span-4 md:row-span-3 overflow-hidden rounded-xl">
                        <img
                        src={images[0]}
                        alt=""
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                        />
                    </div>

                    {/* Center Top */}
                    <div className="md:col-span-4 md:row-span-2 overflow-hidden rounded-xl">
                        <img
                        src={images[1]}
                        alt=""
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                        />
                    </div>

                    {/* Right Large */}
                    <div className="md:col-span-4 md:row-span-4 overflow-hidden rounded-xl">
                        <img
                        src={images[2]}
                        alt=""
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                        />
                    </div>

                    {/* Center Middle */}
                    <div className="md:col-span-4 md:row-span-2 overflow-hidden rounded-xl">
                        <img
                        src={images[3]}
                        alt=""
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                        />
                    </div>

                    {/* Left Bottom */}
                    <div className="md:col-span-4 md:row-span-3 overflow-hidden rounded-xl">
                        <img
                        src={images[4]}
                        alt=""
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                        />
                    </div>

                    {/* Center Bottom */}
                    <div className="md:col-span-4 md:row-span-2 overflow-hidden rounded-xl">
                        <img
                        src={images[5]}
                        alt=""
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                        />
                    </div>

                    {/* Right Bottom */}
                    <div className="md:col-span-4 md:row-span-2 overflow-hidden rounded-xl">
                        <img
                        src={images[6]}
                        alt=""
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}