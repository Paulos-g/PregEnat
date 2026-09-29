import { useState } from "react";
import { FaBell, FaHeart, FaArrowRight, FaCheck } from "react-icons/fa";

function Reminder() {
  const [enabled, setEnabled] = useState(false);

  return (
    <div data-aos="fade-up">
      {" "}
      <section className="mx-auto my-12 w-full max-w-6xl px-4 sm:px-6">
        {/* Inline styles for bell wiggle and heart popup animation */}
        <style>{`
        @keyframes bellWiggle {
          0% { transform: rotate(0deg); }
          15% { transform: rotate(18deg); }
          30% { transform: rotate(-18deg); }
          45% { transform: rotate(12deg); }
          60% { transform: rotate(-12deg); }
          75% { transform: rotate(6deg); }
          100% { transform: rotate(0deg); }
        }
        .group:hover .animate-bell-wiggle {
          animation: bellWiggle 0.7s ease-in-out infinite;
        }
      `}</style>

        <div className="group relative flex flex-col md:flex-row items-center justify-between gap-6 rounded-3xl border border-pink-200/60 bg-[linear-gradient(90deg,#FDF0F6_0%,#FAF6FC_50%,#F0F9FF_100%)] p-6 sm:p-8 shadow-xs hover:shadow-md transition-all duration-300">
          {/* Left Section: Bell Icon & Text */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start md:items-center gap-5 text-center sm:text-left">
            {/* Bell Icon Container with Floating Heart Pop-up */}
            <div className="relative flex-shrink-0">
              {/* Pop-up Heart Icon on Hover */}
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-pink-500 text-lg opacity-0 scale-50 pointer-events-none group-hover:opacity-100 group-hover:scale-125 group-hover:-translate-y-3 transition-all duration-300 ease-out drop-shadow-xs">
                <FaHeart />
              </span>

              {/* Bell Icon Box */}
              <div className="grid size-14 sm:size-16 place-items-center rounded-2xl bg-[#EC559B] text-white shadow-md group-hover:bg-[#e0458d] transition-colors duration-300 cursor-pointer">
                <FaBell className="text-2xl sm:text-3xl animate-bell-wiggle" />
              </div>
            </div>

            {/* Text Content */}
            <div className="space-y-1 max-w-2xl">
              <h3
                className="font-playfair text-xl sm:text-2xl font-bold text-[#3F1B2C]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Smart Nutrition Reminders
              </h3>
              <p className="text-xs sm:text-sm text-[#BE185D]/80 leading-relaxed font-normal">
                Enable push notifications to receive weekly meal plans,
                supplement reminders, and hydration alerts tailored to your
                exact week of pregnancy.
              </p>
            </div>
          </div>

          {/* Right Section: Enable Alerts Button */}
          <div className="flex-shrink-0">
            <button
              type="button"
              onClick={() => setEnabled(!enabled)}
              className={`flex items-center gap-2 rounded-full px-6 sm:px-8 py-3.5 text-xs sm:text-sm font-bold text-white shadow-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer ${
                enabled
                  ? "bg-emerald-500 hover:bg-emerald-600"
                  : "bg-[#EC559B] hover:bg-[#d94388]"
              }`}
            >
              {enabled ? (
                <>
                  <FaCheck className="text-sm" />
                  <span>Alerts Enabled!</span>
                </>
              ) : (
                <>
                  <span>Enable Alerts</span>
                  <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Reminder;
export { Reminder as ReminderBox };
