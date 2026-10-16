import { useState, useEffect } from "react";
import Head from "./HeadText";
import api from "../lib/axios.js";
import { useNavigate } from "react-router-dom";
// Age range options matching the reference dropdown
const AGE_OPTIONS = [
  "Newborn (0–1 month)",
  "1–2 months",
  "2–3 months",
  "3–4 months",
  "4–5 months",
  "5–6 months",
  "6–7 months",
  "7–8 months",
  "8–9 months",
  "9–10 months",
  "10–11 months",
  "11–12 months",
];

type User = {
  _id: string;
  firstname: string;
  email: string;
};

// Shared label style matching the reference's uppercase pink tracking labels
const labelClass =
  "block text-[0.6rem] sm:text-[0.65rem] font-extrabold uppercase tracking-widest text-[#ce2974] mb-2";

// Shared input/select base style
const inputClass =
  "w-full rounded-2xl border border-[#e8d5e8] bg-white px-4 py-3 text-sm text-[#3b1227] placeholder:text-[#c0a8b8] shadow-xs focus:border-[#ee4389] focus:outline-none focus:ring-2 focus:ring-[#ee4389]/20 transition-all duration-200";

function BabyCareInput() {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/auth/me", {
          credentials: "include",
        });
        if (!res.ok) {
          setUser(null);
          return;
        }
        const data = await res.json();
        setUser(data.user);
        if (!data.user.onboardingCompleted) {
          navigate("/child-journey");
        }
      } catch (error) {
        console;
      }
    };
    fetchUser(); // This actually executes the function
  }, []);
  const [name, setName] = useState("");
  const [sex, setSex] = useState("");
  const [month, setMonth] = useState(AGE_OPTIONS[0]);
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");

  const [isloading, setLoading] = useState(false);
  // Button color responds dynamically to selected sex
  const saveBtnClass = (() => {
    if (sex === "Girl")
      return "bg-[#ee4389] hover:bg-[#d63578] shadow-[0_8px_24px_rgb(238_67_137_/_30%)]";
    if (sex === "Boy")
      return "bg-[#1f7095] hover:bg-[#185e7a] shadow-[0_8px_24px_rgb(31_112_149_/_30%)]";
    return "bg-[#b8b0c8] hover:bg-[#a09ab8] shadow-[0_8px_24px_rgb(160_154_184_/_25%)]";
  })();

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post(
        "/journey/child/journey",
        {
          name,
          sex,
          month,
          weight,
          height,
        },
        { withCredentials: true },
      );
      navigate("/baby-dashboard");
    } catch (error) {
      console.error("error at babycare submition", error);
    } finally {
      setLoading(false);
    }
    // Form submission handler — extend as needed
  };

  return (
    <section className="py-14 lg:py-20 px-6 sm:px-10 lg:px-16 bg-white">
      <div data-aos="fade-up">
        <Head
          sText="BABY DASHBOARD"
          head={
            <>
              Your Baby&apos;s <span className="text-[#ee4389]">Profile</span>
            </>
          }
          description="Enter your baby's information to get personalised development and feeding guidance."
        />
      </div>

      {/* ── Form card ── */}
      <div data-aos="fade-up" className="mx-auto w-full max-w-2xl">
        <div className="rounded-3xl bg-[#f0edf8] border border-[#e2d9f3] p-7 sm:p-9 shadow-sm">
          {/* Card sub-heading */}
          <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#3b1227] mb-7">
            Add Your Baby
          </h3>

          <form onSubmit={handleSubmit}>
            {/* ── Row 1: Baby's Name + Sex ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
              {/* Baby's Name */}
              <div>
                <label htmlFor="baby-name" className={labelClass}>
                  Baby&apos;s Name
                </label>
                <input
                  id="baby-name"
                  type="text"
                  placeholder="e.g. Lily or Ethan"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClass}
                />
              </div>

              {/* Sex selection */}
              <div>
                <span className={labelClass}>Sex</span>
                <div className="flex gap-3">
                  {/* Girl button */}
                  <button
                    type="button"
                    onClick={() => setSex("Girl")}
                    className={`flex flex-1 items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold transition-all duration-200 cursor-pointer ${
                      sex === "Girl"
                        ? "border-[#ee4389] bg-pink-50 text-[#ee4389] shadow-sm ring-2 ring-[#ee4389]/20"
                        : "border-[#e8d5e8] bg-white text-[#3b1227] hover:border-[#ee4389]/50 hover:bg-pink-50/50"
                    }`}
                    aria-pressed={sex === "Girl"}
                  >
                    <span role="img" aria-label="girl">
                      👧
                    </span>
                    Girl
                  </button>

                  {/* Boy button */}
                  <button
                    type="button"
                    onClick={() => setSex("Boy")}
                    className={`flex flex-1 items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold transition-all duration-200 cursor-pointer ${
                      sex === "Boy"
                        ? "border-[#1f7095] bg-sky-50 text-[#1f7095] shadow-sm ring-2 ring-[#1f7095]/20"
                        : "border-[#e8d5e8] bg-white text-[#3b1227] hover:border-[#1f7095]/50 hover:bg-sky-50/50"
                    }`}
                    aria-pressed={sex === "Boy"}
                  >
                    <span role="img" aria-label="boy">
                      👶
                    </span>
                    Boy
                  </button>
                </div>
              </div>
            </div>

            {/* ── Row 2: Current Age + Weight ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
              {/* Current Age dropdown */}
              <div>
                <label htmlFor="baby-age" className={labelClass}>
                  Current Age (Months)
                </label>
                <select
                  id="baby-age"
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                  className={inputClass}
                >
                  {AGE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* Weight */}
              <div>
                <label htmlFor="baby-weight" className={labelClass}>
                  Weight (KG)
                </label>
                <input
                  id="baby-weight"
                  type="number"
                  min="0"
                  step="0.1"
                  placeholder="e.g. 7.2"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            {/* ── Row 3: Height (full width) ── */}
            <div className="mb-7">
              <label htmlFor="baby-height" className={labelClass}>
                Height (CM)
              </label>
              <input
                id="baby-height"
                type="number"
                min="0"
                step="0.1"
                placeholder="e.g. 67.5"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className={inputClass}
              />
            </div>

            {/* ── Save Baby Profile button ── */}
            <button
              type="submit"
              className={`w-full rounded-full py-4 text-sm sm:text-base font-bold tracking-wide text-white transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer ${saveBtnClass}`}
            >
              {isloading ? "Submiting form..." : "Save Baby Profile →"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default BabyCareInput;
