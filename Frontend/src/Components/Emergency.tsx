import HeadText from "./HeadText";
import { emergencyContactsData, emergencyNotice } from "../Data/EmergencyData";
import type { EmergencyContact } from "../Data/EmergencyData";
import {
  FaExclamationTriangle,
  FaShieldAlt,
  FaHeart,
  FaPhoneAlt,
  FaCommentAlt,
} from "react-icons/fa";

function getEmergencyIcon(type: EmergencyContact["iconType"]) {
  switch (type) {
    case "warning":
      return <FaExclamationTriangle className="text-xl" />;
    case "shield":
      return <FaShieldAlt className="text-xl" />;
    case "heart":
      return <FaHeart className="text-xl" />;
    case "chat":
      return <FaCommentAlt className="text-xl" />;
    case "phone":
    case "medical":
    default:
      return <FaPhoneAlt className="text-xl" />;
  }
}

function Emergency() {
  return (
    <section className="mx-auto my-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div data-aos="fade-up">
        {" "}
        <HeadText
          sText="URGENT CARE & HELPLINES"
          head="Emergency Contacts"
          description="Keep these essential medical helplines and emergency numbers handy. Always seek immediate professional medical advice when in doubt."
        />
      </div>

      {/* 6 Cards Grid */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {emergencyContactsData.map((item, index) => (
          <div data-aos="fade-up" data-aos-delay={index * 200}>
            <a
              key={item.id}
              href={item.actionUrl}
              className={`group relative flex items-start gap-4 rounded-3xl p-6 border ${item.theme.cardBg} ${item.theme.cardBorder} ${item.theme.hoverBorder} ${item.theme.hoverShadow} transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.015] cursor-pointer`}
            >
              {/* Round Theme Icon */}
              <div
                className={`grid size-12 flex-shrink-0 place-items-center rounded-2xl ${item.theme.iconBg} shadow-xs group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300`}
              >
                {getEmergencyIcon(item.iconType)}
              </div>

              {/* Contact Details */}
              <div className="flex-1 min-w-0">
                <span
                  className={`block text-[11px] sm:text-xs font-bold uppercase tracking-wider ${item.theme.titleColor}`}
                >
                  {item.category}
                </span>
                <h3
                  className="mt-1 font-playfair text-xl sm:text-2xl font-bold text-[#3F1B2C] leading-snug group-hover:text-pink-600 transition-colors"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {item.number}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-gray-600/90 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </a>
          </div>
        ))}
      </div>

      {/* Bottom Important Notice Banner */}
      <div className="mt-8 rounded-2xl border border-red-200/90 bg-[#FEF2F2] p-5 sm:p-6 shadow-xs flex items-start gap-4">
        <FaExclamationTriangle className="text-red-500 text-xl flex-shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-red-800 leading-relaxed font-normal">
          <strong className="font-bold text-red-700">Important: </strong>
          {emergencyNotice.importantText.replace("Important: ", "")}
        </p>
      </div>
    </section>
  );
}

export default Emergency;
export { Emergency as Emergencies };
