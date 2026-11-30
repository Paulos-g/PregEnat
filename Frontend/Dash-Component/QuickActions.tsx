import { FaAppleAlt, FaCalendarAlt, FaBook, FaHeartbeat } from "react-icons/fa";
import { Link } from "react-router-dom";

const actions = [
  { label: "Pregnancy guide", icon: FaHeartbeat, path: "/pregnancy-stage", color: "pink" },
  { label: "Nutrition plan", icon: FaAppleAlt, path: "/mother-nutrition", color: "emerald" },
  { label: "Appointments", icon: FaCalendarAlt, path: "/mother#appointments", color: "violet" },
  { label: "Resources", icon: FaBook, path: "/mother-resources", color: "sky" },
];

const colors: Record<string, string> = {
  pink: "bg-pink-50 text-pink-600 hover:bg-pink-100",
  emerald: "bg-emerald-50 text-emerald-600 hover:bg-emerald-100",
  violet: "bg-violet-50 text-violet-600 hover:bg-violet-100",
  sky: "bg-sky-50 text-sky-600 hover:bg-sky-100",
};

function QuickActions() {
  return (
    <section data-aos="fade-up" data-aos-delay="200">
      <h2 className="mb-4 font-serif text-2xl font-bold text-[#332b48]">
        Quick actions
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {actions.map(({ label, icon: Icon, path, color }) => (
          <Link
            key={label}
            to={path}
            className={`flex min-h-24 flex-col justify-between rounded-2xl p-4 font-bold transition-all duration-700 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-md ${colors[color]}`}
          >
            <Icon aria-hidden="true" />
            <span className="mt-4 text-sm leading-5">{label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default QuickActions;
