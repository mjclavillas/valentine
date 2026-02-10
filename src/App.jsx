import { React, useState } from "react";
import "./index.css";
import Hearts from "./Hearts";
import { Analytics } from "@vercel/analytics/react";

const image = [
  {
    first: "https://i.giphy.com/fpmJ0eZWcSZAcGoIv5.webp",
    second: "https://i.giphy.com/g6e4wRNZ9DaTjfM0dY.webp",
  },
];

const message = [
  {
    first: "Will you be my Valentine? 💗",
    second: "I knew you'd say yes!",
    third: "And yet they say I got no rizz 🥰💐",
  },
];

const App = () => {
  const [buttonPos, setButtonPos] = useState({ left: null, top: null });
  const [showNext, setNext] = useState(false);
  const [isImgLoading, setIsImgLoading] = useState(true);

  const moveButton = () => {
    const randomX = Math.floor(Math.random() * 300) - 150;
    const randomY = Math.floor(Math.random() * 300) - 150;
    setButtonPos({ left: `${randomX}px`, top: `${randomY}px` });
  };

  const handleYesClick = () => {
    setIsImgLoading(true);
    setNext(true);
  };

  return (
    <div className="flex flex-col justify-center items-center text-center min-h-screen transition-colors duration-1000">
      <div
        className={`relative flex flex-col rounded-lg border-2 border-[#961968] bg-white p-24 shadow-lg text-[#a34781] transition-all duration-700`}
      >
        <div className="relative h-72 w-72 mx-auto mb-12 flex items-center justify-center overflow-hidden rounded-lg shadow-lg bg-gray-100">
          {isImgLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-[#fff0f5] animate-pulse">
              <span className="text-pink-400 font-bold">Loading...</span>
            </div>
          )}
          <img
            src={!showNext ? image[0].first : image[0].second}
            onLoad={() => setIsImgLoading(false)}
            className={`h-full w-full object-cover transition-opacity duration-500 ${isImgLoading ? "opacity-0" : "opacity-100"}`}
            alt="Valentine"
          />
        </div>

        <div className="transition-all duration-1000">
          {!showNext ? (
            <>
              <p className="tracking-wide text-3xl mb-12 font-bold animate-bounce">
                {message[0].first}
              </p>
              <div className="flex flex-row gap-8 mx-auto justify-center">
                <button
                  onClick={handleYesClick}
                  className="bg-[#ffceed] border-2 border-[#a35888] p-2 px-6 rounded-lg shadow-lg font-bold hover:bg-[#e7a8d0] active:scale-95 transition-transform"
                >
                  Yes 💕
                </button>
                <button
                  onMouseEnter={moveButton}
                  style={{
                    position: buttonPos.left ? "relative" : "static",
                    left: buttonPos.left,
                    top: buttonPos.top,
                    transition:
                      "all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                  }}
                  className="border-2 border-[#a35888] bg-white p-2 px-6 rounded-lg shadow-lg font-bold"
                >
                  No 🙅‍♀️
                </button>
              </div>
            </>
          ) : (
            <div className="animate-in fade-in zoom-in duration-1000">
              <p className="tracking-wide text-3xl mb-6 font-bold">
                {message[0].second}
              </p>
              <p className="tracking-wide text-2xl font-medium italic">
                {message[0].third}
              </p>
            </div>
          )}
        </div>

        <Hearts />
      </div>
      <Analytics />
    </div>
  );
};

export default App;
