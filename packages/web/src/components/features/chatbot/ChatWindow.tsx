"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChatMessage } from "./ChatMessage";
import { useLocale } from "@/src/hooks/useLocale";

interface ChatWindowProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

type Mode = "none" | "quick" | "intake" | "compare";

const greetings: { [key: string]: string } = {
  en: "Hello! I'm an AI assistant. How can I help you today? Please note that I am an AI and my responses may not always be accurate. For critical issues, please contact a human.",
  es: "¡Hola! Soy un asistente de IA. ¿Cómo puedo ayudarte hoy? Ten en cuenta que soy una IA y mis respuestas no siempre son precisas. Para problemas críticos, comunícate con un humano.",
  fr: "Bonjour! Je suis un assistant IA. Comment puis-je vous aider aujourd'hui? Veuillez noter que je suis une IA et que mes réponses ne sont pas toujours exactes. Pour les problèmes critiques, veuillez contacter un humain.",
};

export function ChatWindow({ isOpen, setIsOpen }: ChatWindowProps) {
  const locale = useLocale();
  const [messages, setMessages] = useState([
    {
      text: greetings[locale] || greetings.en,
      isUser: false,
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [mode, setMode] = useState<Mode>("none");
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      setMessages([...messages, { text: inputValue, isUser: true }]);
      setInputValue("");
      // TODO: Add logic to get AI response based on mode
    }
  };

  const handleModeSelection = (selectedMode: Mode) => {
    setMode(selectedMode);
    setMessages([
      ...messages,
      {
        text: `You've selected: ${
          selectedMode === "quick"
            ? "Quick Questions"
            : selectedMode === "intake"
            ? "Project Intake Wizard"
            : "Compare AI vs. hand-coded"
        }`,
        isUser: true,
      },
      {
        text: `Great! I can help with that. What are your questions?`,
        isUser: false,
      },
    ]);
  };

  const handleExportTranscript = () => {
    const transcript = messages
      .map((msg) => (msg.isUser ? "User: " : "AI: ") + msg.text)
      .join("\n");
    const blob = new Blob([transcript], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "chat-transcript.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="fixed bottom-24 right-4 w-96 h-[500px] bg-white rounded-lg shadow-lg flex flex-col">
      <div className="p-4 bg-blue-500 text-light-primary-text dark:text-dark-primary-text rounded-t-lg flex justify-between items-center">
        <h3 className="text-lg font-bold">Chat with us</h3>
        <div>
          <button onClick={handleExportTranscript} className="mr-4">
            Export
          </button>
          <button onClick={() => setIsOpen(false)}>Close</button>
        </div>
      </div>
      <div className="flex-grow p-4 overflow-y-auto" ref={chatContainerRef}>
        {messages.map((msg, index) => (
          <ChatMessage key={index} text={msg.text} isUser={msg.isUser} />
        ))}
        {mode === "none" && (
          <div className="flex justify-around mt-4">
            <button
              className="bg-blue-500 text-light-primary-text dark:text-dark-primary-text rounded-lg px-4 py-2"
            >
              Quick Questions
            </button>
            <button
              className="bg-blue-500 text-light-primary-text dark:text-dark-primary-text rounded-lg px-4 py-2"
            >
              Project Intake
            </button>
            <button
              className="bg-blue-500 text-light-primary-text dark:text-dark-primary-text rounded-lg px-4 py-2"
              onClick={() => handleModeSelection("compare")}
            >
              Compare
            </button>
          </div>
        )}
      </div>
      <div className="p-4 border-t">
        <div className="flex">
          <input
            type="text"
            className="flex-grow border rounded-l-lg p-2"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
            disabled={mode === "none"}
          />
          <button
            className="bg-blue-500 text-light-primary-text dark:text-dark-primary-text rounded-r-lg px-4"
            onClick={handleSendMessage}
            disabled={mode === "none"}
          >
            Send
          </button>
        </div>
        <div className="text-center mt-2">
          <button
            className="text-sm text-gray-500"
            onClick={() =>
              setMessages([
                ...messages,
                {
                  text: "A human representative will be with you shortly. You can also email us at support@example.com.",
                  isUser: false,
                },
              ])
            }
          >
            Talk to a human
          </button>
        </div>
      </div>
    </div>
  );
}
