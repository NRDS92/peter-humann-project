import { ChevronDown } from "lucide-react";
import phLogo from "../../img/logo/phLogo.png";

export default function Navbar() {
    return (
        <header className="w-full shadow-lg shadow-white  bg-white">
        <div className="mx-auto flex h-20 items-center justify-between px-8">
            {/* Left Navigation */}
            <nav className="flex items-center gap-10 text-lg font-medium text-black">
            <a
                href="#about"
                className="transition-opacity duration-200 hover:opacity-60"
            >
                About
            </a>

            <a
                href="#portfolio"
                className="transition-opacity duration-200 hover:opacity-60"
            >
                Portfolio
            </a>

            <button className="flex items-center gap-1 transition-opacity duration-200 hover:opacity-60">
                More
                <ChevronDown size={18} />
            </button>
            </nav>

            {/* Center Logo */}
            <div className="absolute left-1/2 -translate-x-1/2">
            <img src={phLogo} alt="Logo" className="h-16 w-auto" />
            </div>

            {/* Right Button */}
            <button className="rounded-2xl bg-[#1B1B25] px-6 py-3 text-lg font-medium text-white transition-all duration-200 hover:scale-105">
            Menu
            </button>
        </div>
        </header>
    );
}