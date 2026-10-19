import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
type User = {
  _id: string;
  firstname: string;
  email: string;
};

function AuthGuard() {
  const [user, setUser] = useState<User | null>(null); // i used the angles to tell that im accepting object
  const [isLoading, setLoading] = useState(true);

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

        if (data.user.journey === "child") {
          return navigate("/child-journey");
        } else if (data.user.journey === "mother") {
          return navigate("/mother");
        } else {
          navigate("/");
        }
      } catch (error) {
        console.error("Error fetching user:", error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);
  return <></>;
}

export default AuthGuard;
//redirecting the user after while time to the right journey
