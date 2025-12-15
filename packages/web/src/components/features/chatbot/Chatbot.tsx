"use client";

import React, { useState } from "react";
import { ChatbotLauncher } from "./ChatbotLauncher";
import { ChatWindow } from "./ChatWindow";

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <ChatbotLauncher isOpen={isOpen} setIsOpen={setIsOpen} />
      {isOpen && <ChatWindow isOpen={isOpen} setIsOpen={setIsOpen} />}
    </div>
  );
}
