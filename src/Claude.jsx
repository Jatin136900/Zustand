import img from "../src/assets/images/img.png";
import {
    Code,
    PenTool,
    TrendingUp,
    Edit3,
    GraduationCap,
} from "lucide-react";

const actions = [
    { label: "Filter By Age", icon: Code },
    { label: "Filter By Gender", icon: PenTool },
    { label: "Filter By Channel", icon: TrendingUp },
    { label: "Campaign Performance (Last 7 days)", icon: Edit3 },
    { label: "Optimization Strategies", icon: GraduationCap },
];

export default function Claude() {
    return (
        <div className="min-h-screen bg-[#1f1f1f] flex items-center justify-center text-white">
            <div className="w-full max-w-4xl flex flex-col items-center px-4 sm:px-6">

                {/* Top badge */}
                <div className="mb-12 sm:mb-16">
                    <span className="bg-black/40 px-4 py-1 rounded-full text-xs sm:text-sm text-gray-300">
                        Free plan ·{" "}
                        <span className="underline text-white cursor-pointer">
                            Upgrade
                        </span>
                    </span>
                </div>

                {/* Heading */}
                <div className="flex flex-col sm:flex-row items-center gap-3 mb-10 sm:mb-14 text-center sm:text-left">
                    <img
                        src={img}
                        alt="icon"
                        className="w-7 h-7 sm:w-8 sm:h-8 object-contain"
                    />
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-medium text-gray-200 tracking-wide">
                        Good afternoon, Jatin Verma
                    </h1>
                </div>

                {/* Input box */}
                <div className="w-full bg-[#2a2a2a] rounded-3xl px-4 sm:px-6 py-3 sm:py-4 flex items-center gap-3">

                    {/* Plus */}
                    <button className="text-xl text-gray-400 hover:text-orange-400 transition">
                        +
                    </button>

                    {/* Input */}
                    <input
                        type="text"
                        placeholder="How can I help you today?"
                        className="flex-1 bg-transparent outline-none text-gray-300 placeholder-gray-500 text-base sm:text-lg"
                    />

                    {/* Model name */}
                    <span className="text-xs sm:text-sm text-gray-400 hidden sm:block">
                        Sonnet 4.5
                    </span>

                    {/* Send */}
                    <button className="bg-orange-500 hover:bg-orange-600 transition px-3 sm:px-4 py-2 rounded-xl text-black font-semibold">
                        ↑
                    </button>
                </div>

                {/* Bottom buttons */}
                <div className="mt-8 sm:mt-10 flex flex-col gap-3">
                    {actions.map(({ label, icon: Icon }) => (
                        <button
                            key={label}
                            className="
        w-[140px]
        flex items-center gap-2
        px-4 py-2
        border border-gray-600
        rounded-xl
        text-sm text-gray-300
        hover:bg-gray-800 hover:text-white
        transition
      "
                        >
                            <Icon size={16} className="shrink-0" />
                            <span>{label}</span>
                        </button>
                    ))}
                </div>


            </div>
        </div>
    );
}
