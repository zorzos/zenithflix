import {
	render,
	screen,
	fireEvent,
	act,
	waitFor,
} from "@testing-library/react";
import { MoviesContainer } from "../components/MoviesContainer";
import { Movie } from "../types/Movie";
import moviesData from "../../../data.json";

// Mocks for child components
jest.mock("../components/MoviePoster", () => ({
	MoviePoster: ({ title }: { title: string }) => (
		<div data-testid="poster">{title}</div>
	),
}));

jest.mock("../components/MovieSkeleton", () => ({
	MovieSkeleton: ({ count }: { count: number }) => (
		<div data-testid="skeleton">{count} skeletons</div>
	),
}));

jest.mock("primereact/progressbar", () => ({
	ProgressBar: ({ value }: { value: number }) => (
		<div data-testid="progress">{value}</div>
	),
}));

jest.mock("../utils/movieUtils", () => ({
	hasMovieStarted: (progress: number) => progress > 0,
}));

describe("MoviesContainer", () => {
	const setActiveMovie = jest.fn();

	beforeEach(() => {
		jest.useFakeTimers();
	});

	afterEach(() => {
		jest.useRealTimers();
		jest.clearAllMocks();
	});

	it("renders the card title", () => {
		render(
			<MoviesContainer
				title="Trending Now"
				setActiveMovie={setActiveMovie}
				started={false}
			/>
		);

		expect(screen.getByText("Trending Now")).toBeInTheDocument();
	});

	it("shows skeletons while loading", () => {
		render(
			<MoviesContainer
				title="Trending Now"
				setActiveMovie={setActiveMovie}
				started={false}
			/>
		);

		expect(screen.getByTestId("skeleton")).toBeInTheDocument();
	});

	it("renders movies from JSON if not started", async () => {
		render(
			<MoviesContainer
				title="Trending Now"
				setActiveMovie={setActiveMovie}
				started={false}
			/>
		);

		// Advance timer wrapped in act
		act(() => {
			jest.advanceTimersByTime(2500);
		});

		await waitFor(() => {
			moviesData.content
				.filter((m: Movie) => !m.watchProgress)
				.forEach((movie: Movie) => {
					expect(screen.getAllByText(movie.title).length).toBeGreaterThan(0);
				});
		});
	});

	it("renders movies from history if started", async () => {
		const history: Movie[] = [
			{
				id: 999,
				title: "History Movie",
				year: 2020,
				genre: ["Action"],
				rating: 7.5,
				thumbnail: "history.jpg",
				duration: 120,
				description: "Test",
				cast: ["Actor"],
				watchProgress: 50,
			},
		];

		render(
			<MoviesContainer
				title="Continue Watching"
				setActiveMovie={setActiveMovie}
				started={true}
				history={history}
			/>
		);

		act(() => {
			jest.advanceTimersByTime(2500);
		});

		await waitFor(() => {
			expect(screen.getAllByText("History Movie").length).toBeGreaterThan(0);
		});
	});

	it("calls setActiveMovie when a movie is clicked", async () => {
		render(
			<MoviesContainer
				title="Trending Now"
				setActiveMovie={setActiveMovie}
				started={false}
			/>
		);

		act(() => {
			jest.advanceTimersByTime(2500);
		});

		await waitFor(() => {
			const movieTitle = moviesData.content.find(
				(m: Movie) => !m.watchProgress
			)!.title;

			const movieElements = screen.getAllByText(movieTitle);
			const movieLink = movieElements[0].closest("a");

			if (movieLink) {
				act(() => {
					fireEvent.click(movieLink);
				});
			}

			expect(setActiveMovie).toHaveBeenCalled();
		});
	});

	it("renders progress bar only for in-progress movies", async () => {
		const inProgressMovies: Movie[] = [
			{
				id: 1,
				title: "In Progress",
				year: 2021,
				genre: ["Action"],
				rating: 8,
				thumbnail: "img.jpg",
				duration: 100,
				description: "desc",
				cast: ["Actor"],
				watchProgress: 50,
			},
		];

		render(
			<MoviesContainer
				title="Continue Watching"
				setActiveMovie={setActiveMovie}
				started={true}
				history={inProgressMovies}
			/>
		);

		act(() => {
			jest.advanceTimersByTime(2500);
		});

		await waitFor(() => {
			expect(screen.getByTestId("progress")).toHaveTextContent("50");
		});
	});
});
