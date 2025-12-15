import { type Metadata } from "next";
import { PricingCard } from "@/src/components/features/pricing/PricingCard";
import { Configurator } from "@/src/components/features/pricing/Configurator";

export const metadata: Metadata = {
  title: "Pricing",
};

const pricingTiers = [
  {
    tier: "Starter",
    title: "AI-Led",
    description: "Ideal for small projects and startups.",
    scope: ["Up to 5 pages", "AI-generated design", "Basic features"],
    turnaround: "1-2 weeks",
    qaDepth: "AI-assisted testing",
    support: "Email support",
    changeBudget: "5%",
  },
  {
    tier: "Growth",
    title: "Hybrid",
    description: "Perfect for growing businesses and complex applications.",
    scope: [
      "Up to 15 pages",
      "Hybrid AI and human design",
      "Advanced features",
    ],
    turnaround: "3-4 weeks",
    qaDepth: "Human and AI testing",
    support: "Priority email and chat support",
    changeBudget: "10%",
  },
  {
    tier: "Enterprise",
    title: "Custom Engineering",
    description: "Tailored for large-scale enterprise solutions.",
    scope: ["Unlimited pages", "Custom design and development", "Full-stack"],
    turnaround: "Custom",
    qaDepth: "Dedicated QA team",
    support: "24/7 dedicated support",
    changeBudget: "20%",
  },
];

export default function PricingPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center mb-4">
        Transparent Pricing for Your Needs
      </h1>
      <p className="text-center text-lg text-gray-600 mb-12">
        Choose the plan that's right for you.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {pricingTiers.map((tier) => (
          <PricingCard key={tier.tier} {...tier} />
        ))}
      </div>
      <Configurator />
      <div className="mt-12 border rounded-lg p-6 shadow-lg">
        <h2 className="text-3xl font-bold text-center mb-6">
          What AI Can and Can’t Guarantee
        </h2>
        <p className="text-lg text-gray-600">
          Our AI-driven development process is designed to accelerate delivery
          and reduce costs. However, it's important to understand the
          limitations. While AI is excellent at generating code, creating
          designs, and automating tests, it may not always capture the nuances
          of human creativity and complex problem-solving. For our Starter and
          Growth plans, we combine AI with human oversight to ensure quality.
          Our Enterprise plan offers fully custom engineering with a dedicated
          team to handle the most complex and unique requirements.
        </p>
      </div>
    </div>
  );
}