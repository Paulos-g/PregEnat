import { useEffect, useState } from "react";

type User = {
  _id: string;
  firstname: string;
  email: string;
};

function Profile() {
  const [isLoading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null); // i used the angles to tell that im accepting object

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

  if (isLoading) {
    return (
      <div className="flex w-full max-w-sm animate-pulse items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm mt-">
        <div className="h-12 w-12 rounded-full bg-gray-200" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-3/4 rounded bg-gray-200" />
          <div className="h-3 w-1/2 rounded bg-gray-200" />
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="flex w-full max-w-sm items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-lg font-semibold text-white">
        {user.firstname.charAt(0).toUpperCase()}
      </div>
      <div className="min-w-0">
        <p className="text-sm text-gray-500">Welcome back 👋</p>
        <h1 className="truncate text-lg font-semibold text-gray-900">
          {user.firstname}
        </h1>
        {/* <p className="truncate text-sm text-gray-500">{user.email}</p> */}
      </div>
    </div>
  );
}

export default Profile;
