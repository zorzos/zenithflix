import { render, screen } from "@testing-library/react";
import { MoviePoster } from "../components/MoviePoster";

describe("MoviePoster", () => {
	it("renders an image with correct alt and src", () => {
		const props = {
			thumbnail:
				"https://image.tmdb.org/t/p/w500/to0spRl1CMDvyUbOnbb4fTk3VAd.jpg",
			title: "Inception",
			sizes: "140px",
		};

		render(<MoviePoster {...props} />);

		const img = screen.getByAltText(/Poster of Inception/i) as HTMLImageElement;
		expect(img).toBeInTheDocument();
		expect(img.src).toContain("to0spRl1CMDvyUbOnbb4fTk3VAd.jpg");
	});
});
