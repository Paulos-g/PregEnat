import { useEffect, useState } from "react";
import BabyDashNav from "../../../Dash-Component/BabyDashNav";
import Profile from "../../Components/Profile";
import BabyProgressRing from "../../../Dash-Component/BabyProgressRing";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

type Child = {
  name: string;
  sex: string;
  month: string;
  weight: number;
  height: number;
};

function BabyDashboard() {
  const [child, setChild] = useState<Child | null>(null);
  const [isLoading, setLoading] = useState(true);

  useEffect(() => {
    const fetchChild = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/auth/child", {
          credentials: "include",
        });

        if (!res.ok) {
          setChild(null);
          return;
        }

        const data: Child = await res.json();
        setChild(data);
      } catch (error) {
        console.error("Error fetching child:", error);
        setChild(null);
      } finally {
        setLoading(false);
      }
    };

    fetchChild();
  }, []);

  if (isLoading) {
    return (
      <>
        <BabyDashNav />
        <main
          className="mx-auto max-w-2xl px-4 py-8"
          aria-label="Loading baby dashboard"
          aria-busy="true"
        >
          <div className="mb-6">
            <Profile />
          </div>

          <div className="mb-4 space-y-2 text-center">
            <Skeleton width={120} />
            <div>
              <Skeleton containerClassName="block" width="80%" height={28} />
            </div>
          </div>

          <div className="flex flex-col items-center gap-6 rounded-3xl border border-pink-100 bg-white/80 px-4 py-8 shadow-[0_8px_32px_rgba(238,67,137,0.10)]">
            <Skeleton circle width={200} height={200} />
            <div className="w-full space-y-3 text-center">
              <Skeleton width="70%" height={20} />
              <Skeleton width="45%" />
            </div>
          </div>
        </main>
      </>
    );
  }

  if (!child) {
    return <h1>Child information not found.</h1>;
  }

  // ── Calculate age in months from DOB ──
  const now = new Date();
  const dob = new Date(child.month);
  let ageInMonths = 0;

  if (!isNaN(dob.getTime())) {
    ageInMonths =
      (now.getFullYear() - dob.getFullYear()) * 12 +
      (now.getMonth() - dob.getMonth());
    // If today's day is before the birth day in the month, subtract one month
    if (now.getDate() < dob.getDate()) {
      ageInMonths -= 1;
    }
    ageInMonths = Math.max(ageInMonths, 0);
  }

  const hours = now.getHours();
  let greeting = "";

  if (hours < 12) {
    greeting = "Good Morning";
  } else if (hours < 18) {
    greeting = "Good Afternoon";
  } else {
    greeting = "Good Evening";
  }

  return (
    <>
      <BabyDashNav />

      {/* Page body */}
      <main className="mx-auto max-w-2xl px-4 py-8">
        {/* Parent greeting strip */}
        <div className="mb-6">
          <Profile />
        </div>

        {/* Status heading */}
        <div className="mb-2 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-pink-400">
            {greeting}
          </p>
          <h1 className="text-2xl font-bold text-slate-700">
            {child.name} is in good shape today 💪
          </h1>
        </div>

        {/* Circular progress ring */}
        <div className="rounded-3xl border border-pink-100 bg-white/80 shadow-[0_8px_32px_rgba(238,67,137,0.10)] backdrop-blur-sm">
          <BabyProgressRing
            name={child.name}
            ageInMonths={ageInMonths}
            sex={child.sex}
          />
        </div>
      </main>
    </>
  );
}

export default BabyDashboard;
