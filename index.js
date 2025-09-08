import { useState } from "react";
import styles from "../public/styles.module.css";

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = { role: "user", content: input };
    setMessages([...messages, userMsg]);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input }),
    });
    const data = await res.json();
    const botMsg = { role: "assistant", content: data.reply };
    setMessages((prev) => [...prev, botMsg]);
    setInput("");
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>🤖 My Chatbot</h1>
      <div className={styles.chatBox}>
        {messages.map((msg, i) => (
          <div key={i} className={msg.role === "user" ? styles.userMsg : styles.botMsg}>
            {msg.content}
          </div>
        ))}
      </div>
      <div className={styles.inputArea}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="اكتب رسالتك..."
        />
        <button onClick={sendMessage}>إرسال</button>
      </div>
    </div>
  );
}
