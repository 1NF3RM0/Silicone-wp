"use client";

import React from "react";

interface ChatbotLauncherProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export function ChatbotLauncher({ isOpen, setIsOpen }: ChatbotLauncherProps) {
  return (
    <button
      className="bg-blue-500 text-light-primary-text dark:text-dark-primary-text rounded-full w-16 h-16 flex items-center justify-center shadow-lg"
      onClick={() => setIsOpen(!isOpen)}
    >
      {isOpen ? "Close" : "Chat"}
    </button>
  );
}
