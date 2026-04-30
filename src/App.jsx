export default function SorryWebsite() {
  return (
    <div className="min-h-screen bg-pink-100 flex items-center justify-center p-6 overflow-hidden relative">
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute text-pink-300 text-3xl animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.2}s`,
            }}
          >
            💖
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-2xl w-full bg-white/80 backdrop-blur-lg rounded-[2rem] shadow-2xl p-10 text-center border border-pink-200">
        <div className="text-7xl mb-4 animate-pulse">🥺</div>

        <h1 className="text-5xl font-bold text-pink-600 mb-4">
          I’m Really Sorry
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          I know I messed up & It was not a great day for us but it won't change anything between us. 
          <br />
          You mean the world to me, and seeing you upset makes my heart heavy.
        </p>

        <div className="bg-pink-50 rounded-3xl p-6 mb-8 shadow-inner">
          <p className="text-gray-700 text-base leading-7">
            Every moment with you is really very special to me. Your smile, your laugh, The way you are with me, everything about you makes me happy & calm. I promise to do better.
            <br />
            <br />
            Please forgive your Bhondhu Bf who loves you way too much 💕
          </p>
        </div>

        <button
          onClick={() => alert("Thank you for forgiving me 💕🥺")}
          className="bg-pink-500 hover:bg-pink-600 transition-all duration-300 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:scale-105"
        >
          Will you Forgive Me? 🌸
        </button>

        <div className="mt-8 flex justify-center gap-3 text-3xl">
          <span className="animate-bounce">💗</span>
          <span className="animate-bounce delay-100">🌷</span>
          <span className="animate-bounce delay-200">✨</span>
        </div>
      </div>
    </div>
  );
}