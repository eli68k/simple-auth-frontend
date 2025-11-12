// קומפוננטת האפליקציה הראשית – מציגה ארבעה כרטיסי פעולה
import React, { useState, useEffect } from "react";
import { api } from "./api";
import "./App.css";

export default function App() {
  return (
    <div className="wrap">
      <h1>Simple Auth – דמו קטן</h1>
      <p className="muted">
        יצירת משתמש, שינוי סיסמה, מחיקה והצגת רשימת משתמשים – מול MongoDB.
      </p>

      <div className="grid">
        <CreateUserCard />
        <ChangePasswordCard />
        <DeleteUserCard />
        <UsersListCard />
      </div>
    </div>
  );
}

/* ============= יצירת משתמש ============= */
function CreateUserCard() {
  const [email, setEmail] = useState("");
  const [password, setPass] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      await api.post("/users", { email, password });
      setMsg("נוצר משתמש חדש ✔️");
      setEmail("");
      setPass("");
    } catch (err) {
      setMsg("❌ " + err.message);
    }
  };

  return (
    <div className="card">
      <h3>יצירת משתמש</h3>

      <form className="form" onSubmit={submit}>
        <label>
          אימייל
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="user@example.com"
          />
        </label>

        <label>
          סיסמה
          <input
            type="password"
            value={password}
            onChange={(e) => setPass(e.target.value)}
            placeholder="לפחות 6 תווים"
          />
        </label>

        <button>צור</button>
      </form>

      {msg && <p className="msg">{msg}</p>}
    </div>
  );
}

/* ============= שינוי סיסמה ============= */
function ChangePasswordCard() {
  const [email, setEmail] = useState("");
  const [currentPassword, setCur] = useState("");
  const [newPassword, setNew] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");

    if (newPassword === currentPassword) {
      return setMsg("❌ סיסמה חדשה חייבת להיות שונה מהנוכחית");
    }

    try {
      await api.post("/users/change-password", {
        email,
        currentPassword,
        newPassword,
      });
      setMsg("הסיסמה עודכנה ✔️");
      setEmail("");
      setCur("");
      setNew("");
    } catch (err) {
      setMsg("❌ " + err.message);
    }
  };

  return (
    <div className="card">
      <h3>שינוי סיסמה</h3>

      <form className="form" onSubmit={submit}>
        <label>
          אימייל
          <input value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>

        <label>
          סיסמה נוכחית
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCur(e.target.value)}
          />
        </label>

        <label>
          סיסמה חדשה
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNew(e.target.value)}
          />
        </label>

        <button>עדכן</button>
      </form>

      {msg && <p className="msg">{msg}</p>}
    </div>
  );
}

/* ============= מחיקת משתמש ============= */
function DeleteUserCard() {
  const [email, setEmail] = useState("");
  const [password, setPass] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");

    try {
      await api.delete("/users", { data: { email, password } });
      setMsg("המשתמש נמחק ✔️");
      setEmail("");
      setPass("");
    } catch (err) {
      setMsg("❌ " + err.message);
    }
  };

  return (
    <div className="card">
      <h3>מחיקת משתמש</h3>

      <form className="form" onSubmit={submit}>
        <label>
          אימייל
          <input value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>

        <label>
          סיסמה
          <input
            type="password"
            value={password}
            onChange={(e) => setPass(e.target.value)}
          />
        </label>

        <button className="danger">מחק</button>
      </form>

      {msg && <p className="msg">{msg}</p>}
    </div>
  );
}

/* ============= רשימת משתמשים ============= */
function UsersListCard() {
  const [items, setItems] = useState([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const load = async () => {
    setLoading(true);
    setMsg("");

    try {
      const { data } = await api.get("/users");
      setItems(data.users || []);
      setCount(data.count || 0);
    } catch (err) {
      setMsg("❌ " + err.message);
      setItems([]);
      setCount(0);
    } finally {
      setLoading(false);
    }
  };

  // טעינה ראשונית אוטומטית
  useEffect(() => {
    load();
  }, []);

  return (
    <div className="card">
      <h3>רשימת משתמשים</h3>

      <div
        style={{
          display: "flex",
          gap: 8,
          alignItems: "center",
          marginBottom: 8,
        }}
      >
        <button onClick={load} disabled={loading}>
          {loading ? "טוען..." : "רענן"}
        </button>

        <span className="muted">סה״כ: {count}</span>
      </div>

      {msg && <p className="msg">{msg}</p>}

      {items.length === 0 ? (
        <p className="muted">אין משתמשים עדיין.</p>
      ) : (
        <div className="table-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>#</th>
                <th>Email</th>
                <th>Created</th>
              </tr>
            </thead>

            <tbody>
              {items.map((u, idx) => (
                <tr key={u._id || u.email}>
                  <td>{idx + 1}</td>
                  <td>{u.email}</td>
                  <td>{new Date(u.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
