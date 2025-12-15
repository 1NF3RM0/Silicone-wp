"use client";

import React from "react";

interface ChatMessageProps {
  text: string;
  isUser: boolean;
}

export function ChatMessage({ text, isUser }: ChatMessageProps) {
  return (
    <div
      className={`flex ${isUser ? "justify-end" : "justify-start"} mb-2`}
    >
      <div
        className={`rounded-lg px-4 py-2 ${
          isUser ? "bg-blue-500 text-light-primary-text dark:text-dark-primary-text" : "bg-light-secondary-ui dark:bg-dark-secondary-ui"
        }`}
      >
        {text}
      </div>
    </div>
  );
}
