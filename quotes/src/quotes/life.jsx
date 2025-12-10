import { useState } from "react"

export const Life = () => {
    const [quote, setQuote] = useState("Your quotes will appear here, just click below.");

    const quot = [
        '“Try not to become a man of success. Rather become a man of value.” — Albert Einstein',
        '“Success is not how high you have climbed, but how you make a positive difference to the world.” — Roy T. Bennett',
        '“Success is getting what you want, happiness is wanting what you get.” — W.P. Kinsella',
        '“Failure is the condiment that gives success its flavor.” — Truman Capote',
        '“Have no fear of perfection - you will never reach it.” — Salvador Dali',
        `“Don't spend time beating on a wall, hoping to transform it into a door.” — Coco Chanel`
    ];

    const handleQuotes = () => {
        const quolen = Math.floor(Math.random() * quot.length);
        setQuote(quot[quolen]);
    }

    return (
       // Outer Container: Full screen height, center content, background color
       <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">

        {/* Card: White background, rounded corners, shadow */}
        <div className="bg-white max-w-lg w-full rounded-2xl shadow-xl p-8 text-center border border-gray-200">

            {/* Heading */}
            <h1 className="text-3xl font-bold text-gray-800 mb-6 tracking-wide uppercase">
                Life Quotes
            </h1>

            {/* Quote Area: Fixed minimum height taaki button upar-neeche na bhage */}
            <div className="min-h-[120px] flex items-center justify-center mb-8">
                <p className="text-xl text-gray-600 italic font-medium leading-relaxed">
                    {quote}
                </p>
            </div>

            {/* Button: Blue color, rounded pill shape, hover effect */}
            <button
                onClick={handleQuotes}
                className="bg-indigo-600 text-white font-semibold py-3 px-6 rounded-full shadow-lg hover:bg-indigo-700 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 active:scale-95"
            >
                Click here to get Quotes
            </button>
        </div>
       </div>
    )
}
