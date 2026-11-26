import { useState } from "react";
import {
  FaCalendarAlt,
  FaFacebookF,
  FaLinkedinIn,
  FaShare,
  FaTwitter,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import babyImg from "../assets/Babypng.png";
import api from "../lib/axios";

type DateCalcProps = {
  enableSave?: boolean;
};

function DateCalc({ enableSave = false }: DateCalcProps) {
  const navigate = useNavigate();
  const [method, setMethod] = useState<"LMP" | "CONCEPTION">("LMP");
  const [startDate, setStartDate] = useState("");
  const [cycleLength, setCycleLength] = useState<number>(28);
  const [result, setResult] = useState<{
    dueDateFormatted: string;
    dueDateISO: string;
    weeks: number;
    days: number;
    trimester: string;
  } | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  const calculateDueDate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!startDate) return;

    const [year, month, day] = startDate.split("-").map(Number);
    const baseDate = new Date(year, month - 1, day);
    if (isNaN(baseDate.getTime())) return;

    const dueDate = new Date(baseDate);

    if (method === "LMP") {
      const daysToAdd = 280 + (cycleLength - 28);
      dueDate.setDate(dueDate.getDate() + daysToAdd);
    } else {
      dueDate.setDate(dueDate.getDate() + 266);
    }

    const today = new Date();
    const lmpDate =
      method === "LMP"
        ? new Date(baseDate)
        : new Date(baseDate.getTime() - 14 * 24 * 60 * 60 * 1000);

    const diffTime = Math.max(0, today.getTime() - lmpDate.getTime());
    const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const weeks = Math.floor(totalDays / 7);
    const days = totalDays % 7;

    let trimester = "1st Trimester";
    if (weeks >= 13 && weeks <= 27) {
      trimester = "2nd Trimester";
    } else if (weeks >= 28) {
      trimester = "3rd Trimester";
    }

    const options: Intl.DateTimeFormatOptions = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    };

    const dueDateISO = `${dueDate.getFullYear()}-${String(
      dueDate.getMonth() + 1,
    ).padStart(2, "0")}-${String(dueDate.getDate()).padStart(2, "0")}`;

    setResult({
      dueDateFormatted: dueDate.toLocaleDateString("en-US", options),
      dueDateISO,
      weeks,
      days,
      trimester,
    });
    setSaveMessage("");
  };

  const savePregnancyDates = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!result || !startDate) return;

    setIsSaving(true);
    setSaveMessage("");

    try {
      await api.post("/journey/mother-journey", {
        calculationMethod: method,
        originalDate: startDate,
        estimatedDueDate: result.dueDateISO,
      });
      navigate("/mother", { replace: true });
    } catch (error) {
      console.error("Error saving pregnancy dates:", error);
      setSaveMessage(
        "We couldn't save your pregnancy dates. Please try again.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <section className="relative mx-auto my-12 w-full max-w-6xl px-4 sm:px-6">
      <div className="relative overflow-visible rounded-3xl border-2 border-[#D8B4D4] bg-[#F4E8F2] p-6 sm:p-8 md:p-10 shadow-xs">
        {/* Baby Image overlapping the top-right corner */}
        <div className="pointer-events-none absolute -top-12 -right-4 z-10 hidden sm:block md:-top-20 md:-right-8 lg:-top-24 lg:-right-12">
          <img
            src={babyImg}
            alt="Cute baby"
            className="w-48 max-w-none sm:w-64 md:w-80 lg:w-[420px] drop-shadow-md"
          />
        </div>

        <div className="relative z-0 max-w-3xl">
          {/* Header Title */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#2D4E68]">
            Due Date Calculator
          </h2>

          {/* Calculator Inputs Form */}
          <form onSubmit={calculateDueDate} className="mt-6">
            <div className="flex flex-wrap items-end gap-4">
              {/* Method Select */}
              <div className="flex flex-col gap-1.5 flex-1 min-w-[180px]">
                <label className="text-xs sm:text-sm font-semibold text-[#2D4E68]">
                  Calculate Date Based On:
                </label>
                <select
                  name="calculationMethod"
                  value={method}
                  onChange={(e) => {
                    setMethod(
                      e.target.value === "CONCEPTION" ? "CONCEPTION" : "LMP",
                    );
                    setResult(null);
                    setSaveMessage("");
                  }}
                  className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-700 shadow-xs focus:border-[#B97EB7] focus:outline-hidden focus:ring-2 focus:ring-[#B97EB7]/30"
                >
                  <option value="LMP">Last Period</option>
                  <option value="CONCEPTION">Conception Date</option>
                </select>
              </div>

              {/* Date Input */}
              <div className="flex flex-col gap-1.5 flex-1 min-w-[180px]">
                <label className="text-xs sm:text-sm font-semibold text-[#2D4E68]">
                  {enableSave
                    ? "Original Date*"
                    : method === "LMP"
                      ? "First Day of Last Period*"
                      : "Conception Date*"}
                </label>
                <input
                  type="date"
                  name="originalDate"
                  required
                  value={startDate}
                  onChange={(e) => {
                    setStartDate(e.target.value);
                    setResult(null);
                    setSaveMessage("");
                  }}
                  className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-700 shadow-xs focus:border-[#B97EB7] focus:outline-hidden focus:ring-2 focus:ring-[#B97EB7]/30"
                />
              </div>

              {/* Cycle Length Input */}
              {!enableSave && method === "LMP" && (
                <div className="flex flex-col gap-1.5 w-24 sm:w-28">
                  <label className="text-xs sm:text-sm font-semibold text-[#2D4E68]">
                    Cycle Length
                  </label>
                  <input
                    type="number"
                    min={20}
                    max={45}
                    value={cycleLength}
                    onChange={(e) => {
                      setCycleLength(Number(e.target.value));
                      setResult(null);
                      setSaveMessage("");
                    }}
                    className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-center text-sm text-gray-700 shadow-xs focus:border-[#B97EB7] focus:outline-hidden focus:ring-2 focus:ring-[#B97EB7]/30"
                  />
                </div>
              )}

              {/* Get the Date Button */}
              <button
                type="submit"
                className="mt-2 sm:mt-0 flex items-center justify-center gap-2 rounded-full bg-[#B97EB7] hover:bg-[#a76da5] px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-md transition-transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <FaCalendarAlt className="text-base" />
                <span>GET THE DATE!</span>
              </button>
            </div>
          </form>

          {/* Results Box */}
          {result && (
            <div className="mt-6 rounded-2xl bg-white p-5 border border-[#D8B4D4] shadow-xs">
              <p className="text-xs font-bold uppercase tracking-widest text-[#B97EB7]">
                Estimated Due Date
              </p>
              <h3 className="mt-1 text-xl sm:text-2xl font-extrabold text-[#2D4E68]">
                {result.dueDateFormatted}
              </h3>
              <div className="mt-3 flex flex-wrap gap-4 text-xs sm:text-sm text-gray-600">
                <span className="rounded-lg bg-[#F4E8F2] px-3 py-1 font-semibold text-[#2D4E68]">
                  Progress: {result.weeks} Weeks, {result.days} Days
                </span>
                <span className="rounded-lg bg-pink-50 px-3 py-1 font-semibold text-pink-700">
                  {result.trimester}
                </span>
              </div>
              {enableSave && (
                <form
                  onSubmit={savePregnancyDates}
                  className="mt-5 border-t border-[#F0E2EE] pt-5"
                >
                  <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#2D4E68] sm:text-sm">
                    Estimated due date
                    <input
                      type="date"
                      name="estimatedDueDate"
                      value={result.dueDateISO}
                      readOnly
                      className="w-full rounded-xl border border-[#D8B4D4] bg-[#FDF9FC] px-3.5 py-2.5 text-sm text-gray-700 shadow-xs"
                    />
                  </label>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="mt-4 flex min-h-11 items-center justify-center rounded-full bg-[#B97EB7] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md transition-transform hover:-translate-y-0.5 hover:bg-[#a76da5] disabled:cursor-wait disabled:opacity-60 sm:text-sm"
                  >
                    {isSaving ? "Saving..." : "Save pregnancy dates"}
                  </button>
                  {saveMessage && (
                    <p
                      role="status"
                      className={`mt-3 text-sm ${
                        saveMessage.startsWith("Your")
                          ? "text-emerald-700"
                          : "text-rose-700"
                      }`}
                    >
                      {saveMessage}
                    </p>
                  )}
                </form>
              )}
            </div>
          )}

          {/* Divider */}
          <hr className="my-6 border-t border-[#DDBAD9]" />

          {/* Notes */}
          <div className="space-y-2 text-xs sm:text-sm text-[#5A6E82]">
            <p>
              * Last Menstrual Period (LMP) cycles typically range from 22 to 44
              days. 28 Days is the average for most women.
            </p>
            <p>This is not a diagnosis. Calculations provided are estimates.</p>
          </div>

          {/* Social Share Footer */}
          <div className="mt-6 flex items-center gap-3 text-xs sm:text-sm font-bold text-[#2D4E68]">
            <span className="flex items-center gap-1.5">
              <FaShare className="text-[#B97EB7]" />
              Share This Tool:
            </span>
            <div className="flex items-center gap-2 text-[#B97EB7]">
              <a
                href="#facebook"
                aria-label="Share on Facebook"
                className="grid size-7 place-items-center rounded-full bg-white text-xs hover:bg-[#B97EB7] hover:text-white transition"
              >
                <FaFacebookF />
              </a>
              <a
                href="#twitter"
                aria-label="Share on Twitter"
                className="grid size-7 place-items-center rounded-full bg-white text-xs hover:bg-[#B97EB7] hover:text-white transition"
              >
                <FaTwitter />
              </a>
              <a
                href="#linkedin"
                aria-label="Share on LinkedIn"
                className="grid size-7 place-items-center rounded-full bg-white text-xs hover:bg-[#B97EB7] hover:text-white transition"
              >
                <FaLinkedinIn />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DateCalc;
