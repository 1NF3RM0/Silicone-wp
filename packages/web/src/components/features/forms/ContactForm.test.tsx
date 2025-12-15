import { render, screen } from "@testing-library/react";
import { ContactForm } from "../features/forms/ContactForm";
import { describe, it, expect } from "vitest";

describe("ContactForm", () => {
  it("should match the snapshot", () => {
    const { container } = render(<ContactForm />);
    expect(container).toMatchSnapshot();
  });
});
