import { render, screen } from "@testing-library/react";
import OverlayContent from "../OverlayContent";

describe("OverlayContent", () => {
    it("renders title, description, and CTA text", () => {
        render(
            <OverlayContent
                title="FLORENSIS"
                description="Rethinking the entire online ecosystem"
                ctaText="Read more"
            />
        );

        expect(screen.getByText("FLORENSIS")).toBeInTheDocument();
        expect(
            screen.getByText("Rethinking the entire online ecosystem")
        ).toBeInTheDocument();

        expect(screen.getByText("Read more")).toBeInTheDocument();
    });
});
