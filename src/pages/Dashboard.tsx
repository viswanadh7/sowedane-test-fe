import React, { useEffect, useState } from "react";
import { getMe } from "../api/user";
import { useAuth } from "../store/useAuth";
import { logout } from "../api/auth";
import { Link, useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [profile, setProfile] = useState<any>(null);
  const setUser = useAuth((s) => s.setUser);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const resp = await getMe();
        setProfile(resp.data);
        setUser(resp.data);
      } catch {
      }
    })();
  }, []);

  async function handleLogout() {
    await logout();
    setUser(null);
    navigate("/");
  }

  if (!profile) return <div>Loading profile...</div>;

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Dashboard</h2>
      <div className="mb-4">
        <p><strong>Email:</strong> {profile.email}</p>
        <p><strong>Name:</strong> {profile.name || "—"}</p>
        <p><strong>Email confirmed:</strong> {profile.emailConfirmed ? "Yes" : "No"}</p>
        <p><strong>Private data:</strong> {JSON.stringify(profile.encrypted)}</p>
      </div>
      <div className="flex gap-3">
        <Link to="/profile" className="px-4 py-2 bg-indigo-600 text-white rounded">Edit Profile</Link>
        <button onClick={handleLogout} className="px-4 py-2 bg-red-600 text-white rounded">Logout</button>
      </div>
    </div>
  );
}