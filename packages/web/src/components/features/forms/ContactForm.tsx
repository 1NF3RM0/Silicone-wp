"use client";

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import HCaptcha from "@hcaptcha/react-hcaptcha";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
  newsletter: z.boolean().optional(),
});

type FormData = z.infer<typeof formSchema>;

const FORM_STORAGE_KEY = "contactFormDraft";

export function ContactForm() {
  const [hcaptchaToken, setHcaptchaToken] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: async () => {
      if (typeof window === "undefined") {
        return { name: "", email: "", message: "", newsletter: false };
      }
      const savedData = localStorage.getItem(FORM_STORAGE_KEY);
      return savedData
        ? JSON.parse(savedData)
        : { name: "", email: "", message: "", newsletter: false };
    },
  });

  const watchedData = watch();

  useEffect(() => {
    localStorage.setItem(FORM_STORAGE_KEY, JSON.stringify(watchedData));
  }, [watchedData]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<
    "success" | "error" | null
  >(null);

  const onSubmit = async (data: FormData) => {
    if (!hcaptchaToken) {
      alert("Please complete the hCaptcha");
      return;
    }

    setIsSubmitting(true);
    setSubmissionStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...data, hcaptchaToken }),
      });

      if (response.ok) {
        setSubmissionStatus("success");
        localStorage.removeItem(FORM_STORAGE_KEY);
        reset({ name: "", email: "", message: "", newsletter: false });
      } else {
        setSubmissionStatus("error");
      }
    } catch (error) {
      setSubmissionStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-xl mx-auto">
      <div className="mb-4">
        <label htmlFor="name" className="block mb-2">
          Name
        </label>
        <input
          type="text"
          id="name"
          {...register("name")}
          className="w-full border rounded-lg p-2"
        />
        {errors.name && (
          <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
        )}
      </div>
      <div className="mb-4">
        <label htmlFor="email" className="block mb-2">
          Email
        </label>
        <input
          type="email"
          id="email"
          {...register("email")}
          className="w-full border rounded-lg p-2"
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
        )}
      </div>
      <div className="mb-4">
        <label htmlFor="message" className="block mb-2">
          Message
        </label>
        <textarea
          id="message"
          {...register("message")}
          className="w-full border rounded-lg p-2"
          rows={5}
        />
        {errors.message && (
          <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
        )}
      </div>
      <div className="mb-4">
        <label htmlFor="newsletter" className="flex items-center">
          <input
            type="checkbox"
            id="newsletter"
            {...register("newsletter")}
            className="mr-2"
          />
          <span>Sign up for our newsletter</span>
        </label>
      </div>
      <div className="mb-4">
        <HCaptcha
          sitekey="10000000-ffff-ffff-ffff-000000000001" // Test sitekey
          onVerify={(token) => setHcaptchaToken(token)}
        />
      </div>
      <div className="text-center">
        <button
          type="submit"
          className="bg-blue-500 text-light-primary-text dark:text-dark-primary-text rounded-lg px-6 py-2"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Submit"}
        </button>
      </div>
      {submissionStatus === "success" && (
        <p className="text-green-500 text-center mt-4">
          Form submitted successfully!
        </p>
      )}
      {submissionStatus === "error" && (
        <p className="text-red-500 text-center mt-4">
          Something went wrong. Please try again.
        </p>
      )}
      <p className="text-xs text-gray-500 mt-4 text-center">
        By submitting this form, you agree to our privacy policy.
      </p>
    </form>
  );
}
