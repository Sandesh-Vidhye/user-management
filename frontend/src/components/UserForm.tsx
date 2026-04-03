import { useState } from "react";

interface UserFormProps {
  onAdd: (user: { name: string; email: string; age: number }) => void;
}

export default function UserForm({ onAdd }: UserFormProps) {
  const [form, setForm] = useState({ name: "", email: "", age: "" });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Required fields
    if (!form.name || !form.email || !form.age) {
      alert("All fields required");
      return;
    }

    // Age validation
    if (Number(form.age) <= 0) {
      alert("Age must be greater than 0");
      return;
    }

    onAdd({
      ...form,
      age: Number(form.age)
    });

    setForm({ name: "", email: "", age: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <input
        placeholder="Age"
        type="number"
        min="1"
        value={form.age}
        onChange={(e) => setForm({ ...form, age: e.target.value })}
      />

      <button>Add User</button>
    </form>
  );
}