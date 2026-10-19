import { useEffect, useState } from "react";

type User = {
  _id: string;
  firstname: string;
  email: string;
};

function AuthGuard() {
  const [user, setUser] = useState<User | null>(null); // i used the angles to tell that im accepting object
  const [isLoading, setLoading] = useState(true);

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
