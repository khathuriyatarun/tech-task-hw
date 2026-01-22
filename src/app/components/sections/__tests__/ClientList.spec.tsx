import { render, screen } from "@testing-library/react";
import ClientList from "../ClientList";

describe("ClientList", () => {
  it("renders heading, description, and all client logos", () => {
    render(<ClientList />);
    expect(screen.getByText("Clients")).toBeInTheDocument();
    expect(
      screen.getByText(/We value a great working relationship/i)
    ).toBeInTheDocument();
    const logos = screen.getAllByRole("img");
    expect(logos.length).toBeGreaterThan(0);
  });
});
