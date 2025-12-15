import { type Metadata } from "next";
import { ProjectIntakeForm } from "@/src/components/features/forms/ProjectIntakeForm";

export const metadata: Metadata = {
  title: "Project Intake",
};

export default function ProjectIntakePage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center mb-12">
        Project Intake Form
      </h1>
      <ProjectIntakeForm />
    </div>
  );
}
