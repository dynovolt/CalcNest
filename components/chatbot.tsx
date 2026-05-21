"use client";

import { useState } from "react";
import { Bot, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Chatbot() {
  const [messages, setMessages] = useState([
    { role: "ai", text: "I can recommend a calculator by course, exam type, or rental duration." }
  ]);
  const [value, setValue] = useState("");

  function send() {
    if (!value.trim()) return;
    const reply = value.toLowerCase().includes("engineering")
      ? "For engineering courses, TI-36X Pro is the best balance. HP Prime is ideal for graphing-heavy projects."
      : "For exams and first-year labs, Casio fx-991CW is the safest recommendation.";
    setMessages((current) => [...current, { role: "you", text: value }, { role: "ai", text: reply }]);
    setValue("");
  }

  return (
    <div className="glass rounded-lg p-5">
      <h3 className="flex items-center gap-2 text-lg font-black"><Bot className="h-5 w-5 text-teal-500" /> AI rental assistant</h3>
      <div className="mt-4 max-h-72 space-y-3 overflow-auto">
        {messages.map((message, index) => (
          <div key={index} className={`rounded-md p-3 text-sm ${message.role === "ai" ? "bg-teal-500/10" : "bg-slate-950 text-white dark:bg-white dark:text-slate-950"}`}>{message.text}</div>
        ))}
      </div>
      <div className="mt-4 flex gap-2">
        <Input value={value} onChange={(event) => setValue(event.target.value)} placeholder="I need one for thermodynamics..." />
        <Button aria-label="Send" onClick={send}><Send className="h-4 w-4" /></Button>
      </div>
    </div>
  );
}
