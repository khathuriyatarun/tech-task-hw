import { render, screen } from "@testing-library/react";
import ClientCard from "../ClientCard";

describe("ClientCard", () => {
    it("renders client cards based on provided data", () => {
        render(
            <ClientCard
                data={[
                    {
                        title: "BOL.COM",
                        subTitle: "A Summer island in the Netherlands",
                        image: "/test1.png",
                    },
                    {
                        title: "PHILIPS",
                        subTitle: "Innovative technology",
                        image: "/test2.png",
                    },
                ]}
            />
        );

        expect(screen.getByText("BOL.COM")).toBeInTheDocument();
        expect(screen.getByText("PHILIPS")).toBeInTheDocument();
    });
});
