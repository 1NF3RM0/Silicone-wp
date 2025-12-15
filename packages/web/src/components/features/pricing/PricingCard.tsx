import React from "react";

interface PricingCardProps {
  tier: string;
  title: string;
  description: string;
  scope: string[];
  turnaround: string;
  qaDepth: string;
  support: string;
  changeBudget: string;
}

export function PricingCard({
  tier,
  title,
  description,
  scope,
  turnaround,
  qaDepth,
  support,
  changeBudget,
}: PricingCardProps) {
  return (
    <div className="border rounded-lg p-6 shadow-lg">
      <h2 className="text-2xl font-bold mb-2">{tier}</h2>
      <h3 className="text-xl font-semibold mb-4">{title}</h3>
      <p className="mb-4">{description}</p>
      <ul className="mb-4 space-y-2">
        {scope.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      <div className="space-y-2">
        <p>
          <strong>Turnaround:</strong> {turnaround}
        </p>
        <p>
          <strong>QA Depth:</strong> {qaDepth}
        </p>
        <p>
          <strong>Support:</strong> {support}
        </p>
        <p>
          <strong>Change Budget:</strong> {changeBudget}
        </p>
      </div>
    </div>
  );
}
