import { useEffect, useState } from "react";
import BabyDashNav from "../../../Dash-Component/BabyDashNav";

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
    return <h1>Loading...</h1>;
  }

  if (!child) {
    return <h1>Child information not found.</h1>;
  }

  return (
    <>
      <BabyDashNav />
      <div>
        <h1>Welcome, {child.name}! 👶</h1>
        <p>Age: {child.month} months</p>
      </div>
    </>
  );
}

export default BabyDashboard;
