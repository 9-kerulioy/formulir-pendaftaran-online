import { useState, useTransition, useOptimistic } from "react";

export default function App() {
  const [participants, setParticipants] = useState([]);
  const [isPending, startTransition] = useTransition();
  const [optimisticParticipants, addOptimisticParticipant] = useOptimistic(
    participants,
    (state, newUser) => [...state, newUser]
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();

    // 🔹 useFormState (validasi sederhana)
    if (!name || !email) {
      alert("Nama dan Email harus diisi!");
      return;
    }

    const newUser = { name, email };

    // 🔹 useOptimistic - update UI duluan
    addOptimisticParticipant(newUser);

    // 🔹 useTransition - tampilkan loading saat submit
    startTransition(async () => {
      await new Promise((resolve) => setTimeout(resolve, 1000)); // simulasi delay
      setParticipants((prev) => [...prev, newUser]);
      form.reset();
    });
  };

  return (
    <div style={{ fontFamily: "sans-serif", padding: 20, maxWidth: 400, margin: "auto" }}>
      <h1>Formulir Pendaftaran Online</h1>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <input type="text" name="name" placeholder="Nama" />
        <input type="email" name="email" placeholder="Email" />
        <button type="submit" disabled={isPending}>
          {isPending ? "Mengirim..." : "Daftar"}
        </button>
      </form>

      <h2>Daftar Peserta:</h2>
      <ul>
        {optimisticParticipants.map((p, i) => (
          <li key={i}>
            {p.name} — {p.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

