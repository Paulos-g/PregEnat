import { useEffect, useState } from "react";

function Profile() {
  const [isLoading, setLoading] = useState(false);
  const [user, setUser] = useState("");

  useEffect(() => {
    try {
      const response = async () => {
        await fetch("https://localhost500/api/auth/me", {
          credentials: "include",
        });
        if (!response) {
          setUser(null);
          return;
        }
      };
    } catch (error) {
      console.error("Error fetching user:", error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  });

  return <></>;
}
export default Profile;
