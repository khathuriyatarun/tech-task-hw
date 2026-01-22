import { render, screen } from "@testing-library/react";
import ClientQuote from "../ClientQuote";

describe("ClientQuote", () => {
    it("renders quote and author text", () => {
        render(<ClientQuote />);

        expect(
            screen.getByText(/Dept helped us tell our story/i)
        ).toBeInTheDocument();

        expect(
            screen.getByText(/MATTIJS TEN DRINK/i)
        ).toBeInTheDocument();
    });
});
