import { render, screen, fireEvent } from "@testing-library/react";
import Form from "../Form";

describe("Form", () => {
  it("shows validation errors when submitting empty form", () => {
    render(<Form />);

    fireEvent.click(screen.getByText("SEND"));

    expect(
      screen.getAllByText("This field is required").length
    ).toBeGreaterThan(0);
  });

  it("resets form after successful submit", () => {
    render(<Form />);

    fireEvent.change(screen.getByLabelText(/name/i), {
      target: { value: "John Doe" },
    });

    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "john@example.com" },
    });

    fireEvent.change(screen.getByLabelText(/message/i), {
      target: { value: "Hello there" },
    });

    fireEvent.click(screen.getByText("SEND"));

    expect(screen.getByLabelText(/name/i)).toHaveValue("");
    expect(screen.getByLabelText(/email/i)).toHaveValue("");
    expect(screen.getByLabelText(/message/i)).toHaveValue("");
  });
});
