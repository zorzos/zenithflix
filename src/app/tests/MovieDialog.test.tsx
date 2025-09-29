import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { MovieDialog } from "../components/MovieDialog";
import { Movie } from "../types/Movie";

jest.mock("../components/MoviePoster", () => ({
	MoviePoster: ({ title }: { title: string }) => (
		<div data-testid="poster">{title}</div>
	),
}));

jest.mock("primereact/progressbar", () => ({
	ProgressBar: ({ value }: { value: number }) => (
		<div data-testid="progress">{value}</div>
	),
}));

const mockMovie: Movie = {
	id: 1,
	title: "Inception",
	year: 2010,
	genre: ["Sci-Fi", "Thriller"],
	rating: 8.8,
	thumbnail: "inception.jpg",
	duration: 148,
	description:
		"A thief who steals corporate secrets through dream-sharing technology.",
	cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt"],
	watchProgress: 50,
};

describe("MovieDialog", () => {
	it("renders movie details", () => {
		render(
			<MovieDialog
				movie={mockMovie}
				setMovie={jest.fn()}
			/>
		);

		expect(screen.getByText(/Inception \(2010\)/)).toBeInTheDocument();
		expect(screen.getByText(/Rating: 8.8/)).toBeInTheDocument();
		expect(screen.getByText(/A thief who steals/)).toBeInTheDocument();
		expect(screen.getByText("Sci-Fi")).toBeInTheDocument();
		expect(screen.getByText("Leonardo DiCaprio")).toBeInTheDocument();
	});

	it("shows Play button with time left when in progress", () => {
		render(
			<MovieDialog
				movie={mockMovie}
				setMovie={jest.fn()}
			/>
		);

		expect(screen.getByRole("button", { name: /Play/ })).toHaveTextContent(
			"mins left"
		);
	});

	it("shows plain Play button when not started", () => {
		const notStarted = { ...mockMovie, watchProgress: 0 };

		render(
			<MovieDialog
				movie={notStarted}
				setMovie={jest.fn()}
			/>
		);

		expect(screen.getByRole("button", { name: "Play" })).toBeInTheDocument();
	});

	it("renders MoviePoster", () => {
		render(
			<MovieDialog
				movie={mockMovie}
				setMovie={jest.fn()}
			/>
		);
		expect(screen.getByTestId("poster")).toHaveTextContent("Inception");
	});

	it("renders ProgressBar when in progress", () => {
		render(
			<MovieDialog
				movie={mockMovie}
				setMovie={jest.fn()}
			/>
		);
		expect(screen.getByTestId("progress")).toHaveTextContent("50");
	});

	it("does not render ProgressBar when not started", () => {
		const notStarted = { ...mockMovie, watchProgress: 0 };
		render(
			<MovieDialog
				movie={notStarted}
				setMovie={jest.fn()}
			/>
		);
		expect(screen.queryByTestId("progress")).not.toBeInTheDocument();
	});

	it("calls setMovie(undefined) when play is clicked", () => {
		const setMovie = jest.fn();
		render(
			<MovieDialog
				movie={mockMovie}
				setMovie={setMovie}
			/>
		);

		fireEvent.click(screen.getByRole("button", { name: /Play/ }));
		expect(setMovie).toHaveBeenCalledWith(undefined);
	});
});
