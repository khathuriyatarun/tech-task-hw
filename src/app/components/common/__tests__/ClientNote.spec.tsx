import { render, screen } from "@testing-library/react";
import ClientNote from "../ClientNote";

describe("ClientNote", () => {
  it("renders image overlay content and list items", () => {
    render(
      <ClientNote
        imageOverlayCardData={{
          title: "FLORENSIS",
          description: "Rethinking the entire online ecosystem",
          imageUrl: "/test.png",
        }}
        overlayContentData={[
          {
            title: "MICROSOFT",
            subTitle: "Gaming culture in Ireland",
          },
          {
            title: "AMAZON",
            subTitle: "Delivering through drones",
          },
        ]}
      />
    );

    expect(screen.getByText("FLORENSIS")).toBeInTheDocument();
    expect(screen.getByText("MICROSOFT")).toBeInTheDocument();
    expect(
      screen.getByText("Gaming culture in Ireland")
    ).toBeInTheDocument();

    expect(screen.getByText("AMAZON")).toBeInTheDocument();
    expect(
      screen.getByText("Delivering through drones")
    ).toBeInTheDocument();
  });
});
