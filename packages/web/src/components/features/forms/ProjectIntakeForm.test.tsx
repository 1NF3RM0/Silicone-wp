import { render, screen } from "@testing-library/react";
import { ProjectIntakeForm } from "../features/forms/ProjectIntakeForm";
import { describe, it, expect } from "vitest";

describe("ProjectIntakeForm", () => {
  it("renders the first step of the project intake form", () => {
    render(<ProjectIntakeForm />);
    const goalsInput = screen.getByLabelText(
      /What are the main goals of your project?/i
    );
    const nextButton = screen.getByRole("button", { name: /Next/i });

    expect(goalsInput).toBeInTheDocument();
    expect(nextButton).toBeInTheDocument();
  });
});
