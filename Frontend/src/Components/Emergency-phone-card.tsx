import { emergencyPhoneCardsData } from "../Data/EmergencyPhoneCardData";

function EmergencyPhoneCard() {
  return (
    <section className="bg-rose-50/60 py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <div data-aos="fade-up">
          <p className="text-xs sm:text-sm font-bold tracking-widest text-[#ce2974] uppercase">
            Ethiopia Emergency Contacts
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#3b1227] tracking-tight">
            Call for help, fast
          </h2>
          <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-[#8c5777]">
            Save these numbers to your phone. If you or your baby are in danger,
            call first, then ask someone to bring you to a facility.
          </p>
        </div>

        {/* Cards grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {emergencyPhoneCardsData.map((card, index) => (
            <div key={card.id} data-aos="fade-up" data-aos-delay={index * 100}>
              <div className="group rounded-2xl bg-white border border-rose-100 p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-lg">
                {/* Icon + Title row */}
                <div className="flex items-start gap-4">
                  <div
                    className={`grid size-12 flex-shrink-0 place-items-center rounded-full ${card.iconBg} ${card.iconColor} shadow-xs transition-transform duration-300 ease-out group-hover:scale-110`}
                  >
                    <card.Icon className="text-lg" />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-serif text-lg font-semibold text-[#3b1227] leading-snug">
                      {card.serviceName}
                    </h3>
                    <p className="text-sm text-[#8c5777]">
                      {card.serviceNameAmharic}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p className="mt-4 text-sm leading-relaxed text-gray-600">
                  {card.description}
                </p>

                {/* Phone number */}
                <p className="mt-4 font-serif text-base font-semibold italic text-[#8c5777]/70">
                  {card.phoneNumber ?? "Number to be verified"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default EmergencyPhoneCard;
