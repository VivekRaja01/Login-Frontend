import React from "react";

export default function Hero() {
  return (
    <section
      className="relative h-[80vh] flex items-end text-white bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://assets.nflxext.com/ffe/siteui/vlv3/9b7f92a6-7468-497b-8c89-c56c5b53b54e/8b6f0d42-f7e1-4e2d-995d-149caec0a5d0/IN-en-20230710-popsignuptwoweeks-perspective_alpha_website_large.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      <div className="relative p-10 max-w-xl">
        <h1 className="text-5xl font-bold mb-4">Unlimited movies, TV shows and more.</h1>
        <p className="text-lg mb-6">Watch anywhere. Cancel anytime.</p>
        <button className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded font-semibold">
          Watch Now
        </button>
      </div>
    </section>
  );
}
