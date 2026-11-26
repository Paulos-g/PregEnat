import MotherDashNav from "../../../Dash-Component/MotherDashNav";
import MotherNutrition from "../../../Dash-Component/MotherNutrition";

function MotherNutritionPage() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_8%_8%,rgb(255_228_240/70%),transparent_28%),radial-gradient(circle_at_94%_14%,rgb(221_242_255/75%),transparent_32%),linear-gradient(180deg,#fffafd_0%,#f8fbff_100%)]">
      <MotherDashNav />
      <main className="px-4 py-6 sm:px-6 sm:py-8 lg:ml-[260px] lg:px-8">
        <div className="mx-auto max-w-6xl">
          <MotherNutrition />
        </div>
      </main>
    </div>
  );
}

export default MotherNutritionPage;
