import { useId, useState } from "react";
import embryoIllustration from "./assets/early-embryo.svg";
import firstTrimesterIllustration from "./assets/first-trimester.svg";
import secondTrimesterIllustration from "./assets/second-trimester.svg";
import thirdTrimesterIllustration from "./assets/third-trimester.svg";
import { babyDevelopmentByWeek } from "./babyDevelopmentData";
import "./BabyDevelopment.css";

export type BabyDevelopmentProps = {
  pregnancyWeek: number;
  daysIntoWeek: number;
  trimester: 1 | 2 | 3;
  dueDate: string | Date;
};

type IllustrationStage = {
  image: string;
  label: string;
  alt: string;
};

const getTrimesterForWeek = (week: number): 1 | 2 | 3 => {
  if (week <= 13) return 1;
  if (week <= 27) return 2;
  return 3;
};

const getIllustration = (week: number): IllustrationStage => {
  if (week <= 7) {
    return {
      image: embryoIllustration,
      label: "Early development",
      alt: "Illustration of the earliest embryo stage in a soft, glowing amniotic sac",
    };
  }
  if (week <= 13) {
    return {
      image: firstTrimesterIllustration,
      label: "First trimester",
      alt: "Illustration of a tiny curled fetus in the first trimester",
    };
  }
  if (week <= 27) {
    return {
      image: secondTrimesterIllustration,
      label: "Second trimester",
      alt: "Illustration of a growing fetus with developing limbs in the second trimester",
    };
  }
  return {
    image: thirdTrimesterIllustration,
    label: "Third trimester",
    alt: "Illustration of a larger, curled near-term fetus in the third trimester",
  };
};

const formatDueDate = (value: string | Date) => {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "Date unavailable";
  }

  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
};

function BabyDevelopment({
  pregnancyWeek,
  daysIntoWeek,
  trimester,
  dueDate,
}: BabyDevelopmentProps) {
  const sliderId = useId();
  const currentWeek = Math.min(40, Math.max(1, Math.floor(pregnancyWeek)));
  const currentDays = Math.min(6, Math.max(0, Math.floor(daysIntoWeek)));
  const currentTrimester = trimester;
  const [exploredWeek, setExploredWeek] = useState<number | null>(null);
  const selectedWeek = exploredWeek ?? currentWeek;

  const selectedData = babyDevelopmentByWeek[selectedWeek - 1];
  const isCurrentWeek = selectedWeek === currentWeek;
  const selectedTrimester = isCurrentWeek
    ? currentTrimester
    : getTrimesterForWeek(selectedWeek);
  const illustration = getIllustration(selectedWeek);
  const selectedDays = isCurrentWeek ? currentDays : 0;
  const illustrationScale =
    selectedWeek <= 3 ? 0.54 : 0.68 + (selectedWeek / 40) * 0.32;

  const previousWeek = () => {
    setExploredWeek((week) => Math.max(1, (week ?? currentWeek) - 1));
  };
  const nextWeek = () => {
    setExploredWeek((week) => Math.min(40, (week ?? currentWeek) + 1));
  };

  return (
    <section className="baby-dev" aria-labelledby={`baby-dev-title-${sliderId}`}>
      <header className="baby-dev__header">
        <div>
          <p className="baby-dev__eyebrow">A little one, growing every week</p>
          <h2 className="baby-dev__title" id={`baby-dev-title-${sliderId}`}>
            Baby development
          </h2>
        </div>
        <div className="baby-dev__due-date">
          <span className="baby-dev__due-date-label">Estimated due date</span>
          <strong>{formatDueDate(dueDate)}</strong>
        </div>
      </header>

      <div className="baby-dev__content">
        <div className="baby-dev__visual">
          <div className="baby-dev__glow" />
          <div className="baby-dev__orbit baby-dev__orbit--one" />
          <div className="baby-dev__orbit baby-dev__orbit--two" />
          <span className="baby-dev__week-badge">
            Week {selectedWeek}
            {isCurrentWeek ? ` · ${selectedDays} days` : ""}
          </span>
          <img
            className="baby-dev__illustration"
            src={illustration.image}
            alt={illustration.alt}
            style={{ transform: `scale(${illustrationScale})` }}
          />
          <span className="baby-dev__stage-label">{illustration.label}</span>
          <span className="baby-dev__sparkle baby-dev__sparkle--one" />
          <span className="baby-dev__sparkle baby-dev__sparkle--two" />
          <span className="baby-dev__sparkle baby-dev__sparkle--three" />
        </div>

        <div className="baby-dev__details" aria-live="polite">
          <div className="baby-dev__trimester">
            <span className="baby-dev__trimester-dot" />
            Trimester {selectedTrimester}
          </div>
          <h3 className="baby-dev__week-heading">
            Week {selectedWeek}
            <span>
              {selectedDays === 1
                ? "1 day"
                : `${selectedDays} days`}
            </span>
          </h3>
          <p className="baby-dev__description">{selectedData.description}</p>

          <div className="baby-dev__metrics">
            <article className="baby-dev__metric baby-dev__metric--size">
              <span className="baby-dev__metric-icon" aria-hidden="true">
                ✦
              </span>
              <p>Approx. size</p>
              <strong>{selectedData.size}</strong>
              <span>About the size of {selectedData.fruit.toLowerCase()}</span>
            </article>
            <article className="baby-dev__metric baby-dev__metric--weight">
              <span className="baby-dev__metric-icon" aria-hidden="true">
                ♡
              </span>
              <p>Approx. weight</p>
              <strong>{selectedData.weight}</strong>
              <span>Every baby grows at their own pace</span>
            </article>
          </div>
        </div>
      </div>

      <div className="baby-dev__explorer">
        <div className="baby-dev__explorer-heading">
          <div>
            <p className="baby-dev__explorer-title">Explore the journey</p>
            <span>Move through the weeks to see how baby grows</span>
          </div>
          <span className="baby-dev__week-count">Week {selectedWeek} of 40</span>
        </div>
        <div className="baby-dev__slider-row">
          <button
            className="baby-dev__step-button"
            type="button"
            onClick={previousWeek}
            disabled={selectedWeek <= 1}
            aria-label="Show previous pregnancy week"
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="m12.5 4.5-5.5 5.5 5.5 5.5" />
            </svg>
          </button>
          <label className="baby-dev__range-wrap" htmlFor={sliderId}>
            <span className="baby-dev__sr-only">
              Explore baby development by pregnancy week
            </span>
            <input
              id={sliderId}
              className="baby-dev__range"
              type="range"
              min="1"
              max="40"
              step="1"
              value={selectedWeek}
              onChange={(event) =>
                setExploredWeek(Number(event.target.value))
              }
              aria-valuetext={`Week ${selectedWeek}, trimester ${selectedTrimester}`}
              style={{
                background: `linear-gradient(to right, #d94f8c 0%, #d94f8c ${((selectedWeek - 1) / 39) * 100}%, #f5dce9 ${((selectedWeek - 1) / 39) * 100}%, #f5dce9 100%)`,
              }}
            />
            <span className="baby-dev__range-labels" aria-hidden="true">
              <span>Week 1</span>
              <span>Week 40</span>
            </span>
          </label>
          <button
            className="baby-dev__step-button"
            type="button"
            onClick={nextWeek}
            disabled={selectedWeek >= 40}
            aria-label="Show next pregnancy week"
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="m7.5 4.5 5.5 5.5-5.5 5.5" />
            </svg>
          </button>
        </div>
        {selectedWeek !== currentWeek && (
          <button
            className="baby-dev__current-week"
            type="button"
            onClick={() => setExploredWeek(null)}
          >
            Return to your current week
          </button>
        )}
      </div>

      <p className="baby-dev__disclaimer">
        Size and weight are approximate comparisons, not a medical measurement.
        Ask your care provider about your baby&apos;s individual growth.
      </p>
    </section>
  );
}

export default BabyDevelopment;
