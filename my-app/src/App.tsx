import { useEffect, useState } from "react";
import "./App.css";

interface Profile {
  name: string;
  surname: string;
  picture: string;
}

function App() {
  const [profile, setProfile] = useState<Profile>({ name: "", surname: "", picture: "" });
  const [form, setForm] = useState<Profile>({ name: "", surname: "", picture: "" });

  const API_URL = "http://localhost:5000"; // Backend URL

  // Fetch profile from backend
  useEffect(() => {
    fetch(`${API_URL}/profile`)
      .then(res => res.json())
      .then(data => {
        if (data) {
          setProfile(data);
          setForm(data);
        }
      });
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    const res = await fetch(`${API_URL}/profile`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const updated = await res.json();
    setProfile(updated);
    alert("Profile updated!");
  };

  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h1>{profile.name} {profile.surname}</h1>
      {profile.picture && (
        <img
          src={profile.picture}
          alt={`${profile.name} ${profile.surname}`}
          style={{ width: "200px", borderRadius: "50%", marginTop: "20px" }}
        />
      )}

      <h2>Edit Profile</h2>
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Name"
        style={{ margin: "5px" }}
      />
      <input
        name="surname"
        value={form.surname}
        onChange={handleChange}
        placeholder="Surname"
        style={{ margin: "5px" }}
      />
      <input
        name="picture"
        value={form.picture}
        onChange={handleChange}
        placeholder="Picture URL"
        style={{ margin: "5px" }}
      />
      <br />
      <button onClick={handleSave} style={{ marginTop: "10px", padding: "5px 15px" }}>
        Save
      </button>
    </div>
  );
}

export default App;
