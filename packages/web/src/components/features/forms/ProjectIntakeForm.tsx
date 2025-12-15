"use client";

import React, { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const formSchema = z.object({
  goals: z.string().min(10, "Goals must be at least 10 characters"),
  timeline: z.string().min(2, "Timeline must be at least 2 characters"),
  budget: z.string().min(2, "Budget must be at least 2 characters"),
  stack: z.string().min(2, "Stack must be at least 2 characters"),
  animation: z.string().min(2, "Animation scope must be at least 2 characters"),
  chatbot: z.string().min(2, "Chatbot requirements must be at least 2 characters"),
  qa: z.string().min(2, "QA depth must be at least 2 characters"),
});

type FormData = z.infer<typeof formSchema>;

const steps = [
  { id: "goals", title: "Project Goals" },
  { id: "timeline", title: "Timeline" },
  { id: "budget", title: "Budget Range" },
  { id: "stack", title: "Preferred Stack" },
  { id: "animation", title: "Animation Scope" },
  { id: "chatbot", title: "Chatbot Requirements" },
  { id: "qa", title: "QA Depth" },
];

export function ProjectIntakeForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (data: FormData) => {
    console.log(data);
    // TODO: Send data to CRM API
  };

  const handleNext = async () => {
    const isValid = await trigger(steps[currentStep].id as keyof FormData);
    if (isValid) {
      setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
    }
  };

  const handlePrev = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2">{steps[currentStep].title}</h2>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div
            className="bg-blue-600 h-2.5 rounded-full"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {steps[currentStep].id === "goals" && (
        <div>
          <label htmlFor="goals" className="block mb-2">
            What are the main goals of your project?
          </label>
          <textarea
            id="goals"
            {...register("goals")}
            className="w-full border rounded-lg p-2"
            rows={5}
          />
          {errors.goals && (
            <p className="text-red-500 text-sm mt-1">{errors.goals.message}</p>
          )}
        </div>
      )}

      {steps[currentStep].id === "timeline" && (
        <div>
          <label htmlFor="timeline" className="block mb-2">
            What is your desired timeline for this project?
          </label>
          <input
            type="text"
            id="timeline"
            {...register("timeline")}
            className="w-full border rounded-lg p-2"
          />
          {errors.timeline && (
            <p className="text-red-500 text-sm mt-1">
              {errors.timeline.message}
            </p>
          )}
        </div>
      )}

      {steps[currentStep].id === "budget" && (
        <div>
          <label htmlFor="budget" className="block mb-2">
            What is your budget range for this project?
          </label>
          <input
            type="text"
            id="budget"
            {...register("budget")}
            className="w-full border rounded-lg p-2"
          />
          {errors.budget && (
            <p className="text-red-500 text-sm mt-1">{errors.budget.message}</p>
          )}
        </div>
      )}

      {steps[currentStep].id === "stack" && (
        <div>
          <label htmlFor="stack" className="block mb-2">
            What is your preferred technology stack?
          </label>
          <input
            type="text"
            id="stack"
            {...register("stack")}
            className="w-full border rounded-lg p-2"
          />
          {errors.stack && (
            <p className="text-red-500 text-sm mt-1">{errors.stack.message}</p>
          )}
        </div>
      )}

      {steps[currentStep].id === "animation" && (
        <div>
          <label htmlFor="animation" className="block mb-2">
            What is the desired scope of animations?
          </label>
          <input
            type="text"
            id="animation"
            {...register("animation")}
            className="w-full border rounded-lg p-2"
          />
          {errors.animation && (
            <p className="text-red-500 text-sm mt-1">
              {errors.animation.message}
            </p>
          )}
        </div>
      )}

      {steps[currentStep].id === "chatbot" && (
        <div>
          <label htmlFor="chatbot" className="block mb-2">
            What are your chatbot requirements?
          </label>
          <input
            type="text"
            id="chatbot"
            {...register("chatbot")}
            className="w-full border rounded-lg p-2"
          />
          {errors.chatbot && (
            <p className="text-red-500 text-sm mt-1">
              {errors.chatbot.message}
            </p>
          )}
        </div>
      )}

      {steps[currentStep].id === "qa" && (
        <div>
          <label htmlFor="qa" className="block mb-2">
            What is the desired QA depth?
          </label>
          <input
            type="text"
            id="qa"
            {...register("qa")}
            className="w-full border rounded-lg p-2"
          />
          {errors.qa && (
            <p className="text-red-500 text-sm mt-1">{errors.qa.message}</p>
          )}
        </div>
      )}

      <div className="flex justify-between mt-8">
        {currentStep > 0 && (
          <button
            type="button"
            onClick={handlePrev}
            className="bg-light-secondary-ui dark:bg-dark-secondary-ui text-light-primary-text dark:text-dark-primary-text rounded-lg px-6 py-2"
          >
            Previous
          </button>
        )}
        {currentStep < steps.length - 1 && (
          <button
            type="button"
            onClick={handleNext}
            className="bg-blue-500 text-light-primary-text dark:text-dark-primary-text rounded-lg px-6 py-2"
          >
            Next
          </button>
        )}
        {currentStep === steps.length - 1 && (
          <button
            type="submit"
            className="bg-blue-500 text-light-primary-text dark:text-dark-primary-text rounded-lg px-6 py-2"
          >
            Submit
          </button>
        )}
      </div>
      <p className="text-xs text-gray-500 mt-4 text-center">
        By submitting this form, you agree to our privacy policy.
      </p>
    </form>
  );
}
