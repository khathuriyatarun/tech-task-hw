import { render, screen } from "@testing-library/react";
import HeroBanner from "../HeroBanner";

describe("HeroBanner", () => {
  it("renders hero banner content correctly", () => {
    render(<HeroBanner />);
    expect(screen.getByText("WORK")).toBeInTheDocument();
    expect(
      screen.getByText(/A selection of projects that/i)
    ).toBeInTheDocument();
    expect(screen.getByText("pioneer tech")).toBeInTheDocument();
    expect(screen.getByText("marketing")).toBeInTheDocument();
  });

  it("applies background image style", () => {
    const { container } = render(<HeroBanner />);
    const heroDiv = container.firstChild as HTMLElement;
    expect(heroDiv).toHaveStyle(
      "background-image: url(/hero.png)"
    );
  });
});
