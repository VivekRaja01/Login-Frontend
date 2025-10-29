import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Slider from "react-slick";
import {
  FaPlay,
  FaInfoCircle,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import { FiPlus, FiMinus } from "react-icons/fi";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../App.css";

export default function Home() {
  const navigate = useNavigate();
  const email = localStorage.getItem("userEmail");

  // ✅ Redirect protection
  useEffect(() => {
    if (!email) {
      navigate("/signin");
    }
  }, [email, navigate]);

  // 🎬 Hero Slider Movies
  const heroSlides = [
    {
      title: "NETFLIX",
      desc: "Netflix is a global streaming service offering movies, shows, and games online.",
      img: "/movies/slider1.webp",
    },
    {
      title: "Trending in 2025",
      desc: "Members can stream content, download titles, and enjoy ad-free viewing.",
      img: "/movies/slider2.jpg",
    },
    {
      title: "The Gray Man",
      desc: "A CIA agent uncovers dark secrets while on the run.",
      img: "/movies/grayman.jpg",
    },
    {
      title: "VENOM 3",
      desc: "A new symbiote rises — chaos is inevitable.",
      img: "/movies/slider3.avif",
    },
  ];

  // 🧩 Movie Sections
  const sections = [
    {
      title: "Trending Now",
      movies: [
        { id: 1, title: "Extraction 2", img: "/movies/extraction2.jpg" },
        { id: 2, title: "Red Notice", img: "/movies/rednotice.jpg" },
        { id: 3, title: "The Gray Man", img: "/movies/grayman.jpg" },
        { id: 4, title: "Bird Box", img: "/movies/birdbox.jpg" },
        { id: 5, title: "Rebel Moon", img: "/movies/rebelmoon.jpg" },
        { id: 6, title: "Taken in Plain Sight", img: "/movies/Taken in Plain Sight.jpeg" },
        { id: 7, title: "The Twits", img: "/movies/the twits.jpeg" },
        { id: 8, title: "The Killer", img: "/movies/thekiller.jpeg" },
      ],
    },
    {
      title: "New Releases",
      movies: [
        { id: 9, title: "Lift", img: "/movies/lift.jpg" },
        { id: 10, title: "Heart of Stone", img: "/movies/heartofstone.jpg" },
        { id: 11, title: "Damsel", img: "/movies/damsel.jpg" },
        { id: 12, title: "Atlas", img: "/movies/atlas.jpeg" },
        { id: 13, title: "The Woman in Cabin 10", img: "/movies/The Woman in Cabin 10.webp" },
        { id: 14, title: "Leave the World Behind", img: "/movies/leave.jpg" },
        { id: 15, title: "The Vault", img: "/movies/vault.jpeg" },
        { id: 16, title: "Nowhere", img: "/movies/nowwhere.jpg" },
      ],
    },
    {
      title: "Popular Movies",
      movies: [
        { id: 17, title: "Inception", img: "/movies/inception.jpeg" },
        { id: 18, title: "Interstellar", img: "/movies/interstellar.jpeg" },
        { id: 19, title: "Joker", img: "/movies/joker.jpeg" },
        { id: 20, title: "Oppenheimer", img: "/movies/oppenheimer.jpeg" },
        { id: 21, title: "The Dark Knight", img: "/movies/darkknight.jpeg" },
        { id: 22, title: "Dune Part Two", img: "/movies/dune2.jpeg" },
        { id: 23, title: "Godzilla x Kong", img: "/movies/godzilla.jpg" },
        { id: 24, title: "Spider-Man: Across the Spider-Verse", img: "/movies/spiderman.jpg" },
      ],
    },
  ];

  // Scroll Function
  const scroll = (ref, direction) => {
    ref.current.scrollBy({
      left: direction === "left" ? -500 : 500,
      behavior: "smooth",
    });
  };

  // Slider Settings
  const sliderSettings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4000,
    speed: 1200,
    slidesToShow: 1,
    slidesToScroll: 1,
    fade: true,
    arrows: false,
    pauseOnHover: false,
  };

  // FAQ Section
  const faqs = [
    {
      q: "What is Netflix?",
      a: "Netflix is a streaming service that offers movies, TV shows, and games on internet-connected devices.",
    },
    {
      q: "How much does Netflix cost?",
      a: "Plans range from ₹149 to ₹649 per month, depending on video quality and device access.",
    },
    {
      q: "Can I watch offline?",
      a: "Yes. You can download selected titles on the Netflix app and watch offline anytime.",
    },
    {
      q: "How do I cancel my subscription?",
      a: "You can cancel anytime from your account settings. There are no cancellation fees.",
    },
    {
      q: "What can I watch on Netflix?",
      a: "Netflix has an extensive library of films, documentaries, TV shows, anime, and originals.",
    },
    {
      q: "Is Netflix good for kids?",
      a: "Netflix Kids provides parental controls and safe, family-friendly entertainment.",
    },
  ];

  const [openFAQ, setOpenFAQ] = useState(null);
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white scroll-smooth">
      <Navbar email={email} />

      {/* HERO SLIDER */}
      <section className="hero-slider">
        <Slider {...sliderSettings}>
          {heroSlides.map((slide, idx) => (
            <div key={idx} className="relative">
              <div
                className="h-[70vh] w-full bg-cover bg-center"
                style={{ backgroundImage: `url(${slide.img})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute bottom-20 left-6 sm:left-16 max-w-lg px-3">
                  <h1 className="text-4xl sm:text-6xl font-extrabold mb-3 drop-shadow-lg">
                    {slide.title}
                  </h1>
                  <p className="text-gray-300 text-base sm:text-lg mb-6 drop-shadow">
                    {slide.desc}
                  </p>
                  <div className="flex gap-3 flex-wrap">
                    <button className="bg-white text-black px-5 py-2 rounded font-semibold flex items-center gap-2 hover:bg-gray-200 transition text-sm sm:text-base">
                      <FaPlay /> Play
                    </button>
                    <button className="bg-gray-700/80 px-5 py-2 rounded font-semibold flex items-center gap-2 hover:bg-gray-600 transition text-sm sm:text-base">
                      <FaInfoCircle /> More Info
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </section>

      {/* MOVIE ROWS */}
      <main className="px-4 sm:px-8 md:px-12 space-y-12 py-12">
        {sections.map((section) => {
          const scrollRef = useRef();
          return (
            <div key={section.title} className="relative">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">{section.title}</h2>
              <button
                onClick={() => scroll(scrollRef, "left")}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/80 p-3 rounded-full hidden sm:block"
              >
                <FaChevronLeft size={22} />
              </button>

              <div
                ref={scrollRef}
                className="flex overflow-x-auto gap-4 pb-3 scroll-smooth scrollbar-hide"
              >
                {section.movies.map((movie) => (
                  <div
                    key={movie.id}
                    className="min-w-[140px] sm:min-w-[180px] md:min-w-[220px] relative group rounded overflow-hidden flex-shrink-0 transition-transform duration-300 hover:scale-105"
                  >
                    <img
                      src={movie.img}
                      alt={movie.title}
                      className="w-full h-52 sm:h-60 md:h-72 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col justify-center items-center transition-all">
                      <FaPlay className="text-3xl mb-2 text-white cursor-pointer hover:text-yellow-400 transition" />
                      <p className="text-sm sm:text-base font-semibold">{movie.title}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => scroll(scrollRef, "right")}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/80 p-3 rounded-full hidden sm:block"
              >
                <FaChevronRight size={22} />
              </button>
            </div>
          );
        })}
      </main>

      {/* UPDATED RESPONSIVE FAQ SECTION */}
      <section className="px-4 sm:px-8 md:px-16 lg:px-24 py-12 border-t border-gray-800 bg-black">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8">
          Frequently Asked Questions
        </h2>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-lg overflow-hidden border border-gray-700 transition-all duration-300"
            >
              <button
                onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                className="w-full flex justify-between items-center px-4 sm:px-6 py-3 sm:py-4 text-left text-sm sm:text-lg font-medium hover:bg-gray-800 transition-all"
              >
                <span className="flex-1 pr-3">{faq.q}</span>
                {openFAQ === index ? (
                  <FiMinus className="flex-shrink-0 text-lg sm:text-xl" />
                ) : (
                  <FiPlus className="flex-shrink-0 text-lg sm:text-xl" />
                )}
              </button>

              <div
                className={`px-4 sm:px-6 text-gray-400 text-xs sm:text-base transition-all duration-500 ease-in-out ${
                  openFAQ === index
                    ? "max-h-40 sm:max-h-52 md:max-h-72 py-3 sm:py-4 opacity-100"
                    : "max-h-0 opacity-0"
                } overflow-hidden`}
              >
                {faq.a}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-10 border-t border-gray-800 py-8 text-center text-gray-400 text-sm">
        <div className="mb-4">
          Questions? Call{" "}
          <span className="underline cursor-pointer text-white">
            000-800-919-1743
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2 mb-6 text-gray-400 text-xs sm:text-sm">
          {[
            "FAQ",
            "Help Centre",
            "Account",
            "Media Centre",
            "Investor Relations",
            "Jobs",
            "Ways to Watch",
            "Terms of Use",
            "Privacy",
            "Cookie Preferences",
            "Corporate Information",
            "Contact Us",
            "Speed Test",
            "Legal Notices",
            "Only on Netflix",
            "Select Language",
          ].map((item) => (
            <span key={item} className="hover:underline cursor-pointer">
              {item}
            </span>
          ))}
        </div>

        <div className="text-xl font-semibold italic mb-3 text-white">
          NETFLIX India
        </div>

        <div className="max-w-2xl mx-auto text-xs text-gray-400 leading-5">
          This page is protected by Google reCAPTCHA to ensure you're not a bot.{" "}
          {!showInfo && (
            <button
              onClick={() => setShowInfo(true)}
              className="text-blue-400 underline hover:text-blue-500 ml-1"
            >
              Learn more
            </button>
          )}
          {showInfo && (
            <p className="mt-2">
              The information collected by Google reCAPTCHA is subject to the{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 underline"
              >
                Google Privacy Policy
              </a>{" "}
              and{" "}
              <a
                href="https://policies.google.com/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 underline"
              >
                Terms of Service
              </a>
              , and is used for providing, maintaining, and improving the reCAPTCHA service
              and for general security purposes.
            </p>
          )}
          <br />
          <p className="text-red-600 font-semibold">Created By Vivek Raja</p>
        </div>
      </footer>
    </div>
  );
}
