"use client";

import React, { useState, useMemo } from "react";

const options = {
  stack: [
    { name: "Next.js", devDays: 5 },
    { name: "React", devDays: 4 },
    { name: "Vue", devDays: 4 },
  ],
  integrations: [
    { name: "CRM", devDays: 3 },
    { name: "Analytics", devDays: 2 },
    { name: "CMS", devDays: 4 },
  ],
  animations: [
    { name: "Basic", devDays: 2 },
    { name: "Advanced", devDays: 5 },
  ],
  chatbot: [
    { name: "None", devDays: 0 },
    { name: "Basic", devDays: 3 },
    { name: "Advanced", devDays: 6 },
  ],
  security: [
    { name: "Penetration Testing", devDays: 5 },
    { name: "Compliance Audit", devDays: 4 },
  ],
};

export function Configurator() {
  const [selectedStack, setSelectedStack] = useState(options.stack[0]);
  const [selectedIntegrations, setSelectedIntegrations] = useState<string[]>(
    []
  );
  const [selectedAnimations, setSelectedAnimations] = useState(
    options.animations[0]
  );
  const [selectedChatbot, setSelectedChatbot] = useState(options.chatbot[0]);
  const [selectedSecurity, setSelectedSecurity] = useState<string[]>([]);

  const totalDevDays = useMemo(() => {
    let days = 0;
    days += selectedStack.devDays;
    days += selectedIntegrations.reduce((acc, curr) => {
      const option = options.integrations.find((o) => o.name === curr);
      return acc + (option ? option.devDays : 0);
    }, 0);
    days += selectedAnimations.devDays;
    days += selectedChatbot.devDays;
    days += selectedSecurity.reduce((acc, curr) => {
      const option = options.security.find((o) => o.name === curr);
      return acc + (option ? option.devDays : 0);
    }, 0);
    return days;
  }, [
    selectedStack,
    selectedIntegrations,
    selectedAnimations,
    selectedChatbot,
    selectedSecurity,
  ]);

  const handleIntegrationChange = (name: string) => {
    setSelectedIntegrations((prev) =>
      prev.includes(name) ? prev.filter((i) => i !== name) : [...prev, name]
    );
  };

  const handleSecurityChange = (name: string) => {
    setSelectedSecurity((prev) =>
      prev.includes(name) ? prev.filter((i) => i !== name) : [...prev, name]
    );
  };

  return (
    <div className="border rounded-lg p-6 shadow-lg mt-12">
      <h2 className="text-3xl font-bold text-center mb-6">
        Configure Your Project
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-xl font-semibold mb-2">Stack</h3>
          <div className="flex space-x-4">
            {options.stack.map((option) => (
              <button
                key={option.name}
                onClick={() => setSelectedStack(option)}
                className={`px-4 py-2 rounded-lg ${
                  selectedStack === option
                    ? "bg-blue-500 text-light-primary-text dark:text-dark-primary-text"
                    : "bg-gray-200"
                }`}
              >
                {option.name}
              </button>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-2">Integrations</h3>
          <div className="flex space-x-4">
            {options.integrations.map((option) => (
              <button
                key={option.name}
                onClick={() => handleIntegrationChange(option.name)}
                className={`px-4 py-2 rounded-lg ${
                  selectedIntegrations.includes(option.name)
                    ? "bg-blue-500 text-light-primary-text dark:text-dark-primary-text"
                    : "bg-gray-200"
                }`}
              >
                {option.name}
              </button>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-2">Animations</h3>
          <div className="flex space-x-4">
            {options.animations.map((option) => (
              <button
                key={option.name}
                onClick={() => setSelectedAnimations(option)}
                className={`px-4 py-2 rounded-lg ${
                  selectedAnimations === option
                    ? "bg-blue-500 text-light-primary-text dark:text-dark-primary-text"
                    : "bg-gray-200"
                }`}
              >
                {option.name}
              </button>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-2">Chatbot</h3>
          <div className="flex space-x-4">
            {options.chatbot.map((option) => (
              <button
                key={option.name}
                onClick={() => setSelectedChatbot(option)}
                className={`px-4 py-2 rounded-lg ${
                  selectedChatbot.name === option.name
                    ? "bg-blue-500 text-light-primary-text dark:text-dark-primary-text"
                    : "bg-gray-200"
                }`}
              >
                {option.name}
              </button>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-2">Security Add-ons</h3>
          <div className="flex space-x-4">
            {options.security.map((option) => (
              <button
                key={option.name}
                onClick={() => handleSecurityChange(option.name)}
                className={`px-4 py-2 rounded-lg ${
                  selectedSecurity.includes(option.name)
                    ? "bg-blue-500 text-light-primary-text dark:text-dark-primary-text"
                    : "bg-gray-200"
                }`}
              >
                {option.name}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-8 text-center">
        <h3 className="text-2xl font-bold">
          Estimated Dev Days: {totalDevDays}
        </h3>
      </div>
    </div>
  );
}
