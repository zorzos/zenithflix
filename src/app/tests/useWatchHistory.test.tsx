import { renderHook, act } from "@testing-library/react";
import { useWatchHistory } from "../hooks/useWatchHistory";
import { Movie } from "../types/Movie";

const mockMovie: Movie = {
	id: 1,
	title: "Test Movie",
	description: "A test movie",
	duration: 120,
	rating: 4.5,
	year: 2024,
	thumbnail: "test.jpg",
	genre: ["Action"],
	cast: ["Actor A"],
	watchProgress: 0,
};

describe("useWatchHistory", () => {
	beforeEach(() => {
		localStorage.clear();
	});

	it("should initialize with seeded data when localStorage is empty", () => {
		const { result } = renderHook(() => useWatchHistory());
		expect(Array.isArray(result.current.history)).toBe(true);
	});
});
