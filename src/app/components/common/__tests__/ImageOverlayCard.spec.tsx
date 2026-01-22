import { render, screen } from "@testing-library/react";
import ImageOverlayCard from "../ImageOverlayCard";

describe("ImageOverlayCard", () => {
    it("renders background image and overlay content", () => {
        const { container } = render(
            <ImageOverlayCard
                title="FLORENSIS"
                description="Rethinking the entire online ecosystem"
                ctaText="Read more"
                imageUrl="/test-image.png"
            />
        );
        const wrapper = container.firstChild as HTMLElement;
        expect(wrapper).toHaveStyle(
            "background-image: url(/test-image.png)"
        );

        expect(screen.getByText("FLORENSIS")).toBeInTheDocument();
        expect(
            screen.getByText("Rethinking the entire online ecosystem")
        ).toBeInTheDocument();
        expect(screen.getByText("Read more")).toBeInTheDocument();
    });
});
