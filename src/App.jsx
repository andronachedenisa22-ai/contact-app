import { useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";
import emailjs from "@emailjs/browser";
import { auth } from "./firebase";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);

  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");

  const [name, setName] = useState("");
  const [fromEmail, setFromEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [status, setStatus] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  const register = async () => {
    try {
      await createUserWithEmailAndPassword(auth, authEmail, authPassword);
      setStatus("Cont creat cu succes.");
    } catch (error) {
      setStatus("Eroare la creare cont: " + error.message);
    }
  };

  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, authEmail, authPassword);
      setStatus("Autentificare reusita.");
    } catch (error) {
      setStatus("Eroare la autentificare: " + error.message);
    }
  };

  const logout = async () => {
    await signOut(auth);
    setStatus("Te-ai delogat.");
  };

  const sendMessage = async (e) => {
    e.preventDefault();

    const templateParams = {
      name: name,
      from_email: fromEmail,
      subject: subject,
      message: message,
      user_email: user.email
    };

    try {
  await emailjs.send(
  "service_si7ajim",
  "template_z0oizq5",
  templateParams,
  "LSRQOlbNEEvIQOUN3"
);

      setStatus("Mesaj trimis cu succes.");
      setName("");
      setFromEmail("");
      setSubject("");
      setMessage("");
    } 
    catch (error) {
  setStatus("Eroare: " + (error.text || error.message || "nu se poate trimite mesajul"));
  console.log(error);
}
  };

  if (!user) {
    return (
      <div className="container">
        <h1>Contact App</h1>
        <h2>Login / Register</h2>

        <input
          type="email"
          placeholder="Email"
          value={authEmail}
          onChange={(e) => setAuthEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Parola"
          value={authPassword}
          onChange={(e) => setAuthPassword(e.target.value)}
        />

        <button onClick={login}>Login</button>
        <button onClick={register}>Register</button>

        <p>{status}</p>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Contact App</h1>

      <p>Esti autentificat ca: {user.email}</p>
      <button onClick={logout}>Logout</button>

      <h2>Trimite un mesaj</h2>

      <form onSubmit={sendMessage}>
        <input
          type="text"
          placeholder="Nume"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Emailul tau"
          value={fromEmail}
          onChange={(e) => setFromEmail(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Subiect"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          required
        />

        <textarea
          placeholder="Mesaj"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />

        <button type="submit">Trimite mesaj</button>
      </form>

      <p>{status}</p>
    </div>
  );
}

export default App;