import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PrintableResume } from "@/components/cv/PrintableResume";

describe("PrintableResume (/cv)", () => {
  const originalPrint = window.print;

  afterEach(() => {
    window.print = originalPrint;
  });

  it("renders Jed's full grounded CV without exposing private street address or phone", () => {
    const { container } = render(<PrintableResume />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Jed Gabriel Malonzo"
    );
    expect(screen.getByText(/BS Information Technology/i)).toBeInTheDocument();
    expect(screen.getByText(/Antipolo City, Philippines/i)).toBeInTheDocument();
    expect(screen.getByText(/jedgabrielmalonzo@gmail\.com/i)).toBeInTheDocument();

    // All 8 projects & 8 certifications & 4 seminars present
    expect(screen.getAllByTestId("cv-project-row")).toHaveLength(8);
    expect(screen.getAllByTestId("cv-cert-row")).toHaveLength(8);
    expect(screen.getAllByTestId("cv-seminar-row")).toHaveLength(4);

    // Privacy check
    const fullText = container.textContent ?? "";
    expect(fullText).not.toMatch(/Kingsville/i);
    expect(fullText).not.toMatch(/Block 4/i);
    expect(fullText).not.toMatch(/0960/);
    expect(fullText).not.toMatch(/960\s*564/);
  });

  it("invokes window.print when Print / Save PDF is clicked", () => {
    const printSpy = vi.fn();
    window.print = printSpy;

    render(<PrintableResume />);
    fireEvent.click(screen.getByRole("button", { name: /Print \/ Save PDF/i }));
    expect(printSpy).toHaveBeenCalledTimes(1);
  });
});
