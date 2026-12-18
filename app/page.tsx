
"use client";

import { useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<
    { role: string; content: string }[]
  >([]);

  return (
    <main style={{
      minHeight: "100vh",
      background: "#090d18",
      color: "white",
      fontFamily: "Arial",
      padding: "30px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center"
    }}>
      <h1 style={{fontSize: "38px", color: "#8b9cff"}}>
        NAJARNY AI
      </h1>
      <p>Your personal AI assistant.</p>

      <section style={{
        width: "100%",
        maxWidth: "700px",
        marginTop: "30px"
      }}>
        <div style={{
          minHeight: "350px",
          background: "#151c2e",
          borderRadius: "15px",
          padding: "20px"
        }}>
          {messages.length === 0 &&
            <p>Hi! I'm Najarny AI. How can I help you today?</p>
          }

          {messages.map((m, i) => (
            <p key={i}>
              <b>{m.role === "user" ? "You" : "Najarny AI"}:</b>
              {" "}{m.content}
            </p>
          ))}
        </div>

        <form onSubmit={(e) => {
          e.preventDefault();
          if (!message.trim()) return;
          setMessages(prev => [
            ...prev,
            { role: "user", content: message }
          ]);
          setMessage("");
        }} style={{
          display: "flex",
          gap: "10px",
          marginTop: "15px"
        }}>
          <input
            value={message}
            onChange={e => setMessage(e.target.value)}
            placeholder="Ask Najarny AI anything..."
            style={{
              flex: 1,
              padding: "15px",
              borderRadius: "10px",
              border: "1px solid #444",
              background: "#151c2e",
              color: "white"
            }}
          />
          <button style={{
            padding: "15px",
            borderRadius: "10px",
            background: "#7185ff",
            color: "white",
            border: "none"
          }}>
            Send
          </button>
        </form>
      </section>
    </main>
  );
}
