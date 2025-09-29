import { useState, useEffect } from "react";
import moviesData from "../../../data.json";
import { Movie } from "../types/Movie";

const STORAGE_KEY = "zenithflix_watch_history";

export const useWatchHistory = () => {
	const [history, setHistory] = useState<Movie[]>([]);

	useEffect(() => {
		const stored = localStorage.getItem(STORAGE_KEY);
		let parsed: Movie[] = [];

		if (stored) {
			try {
				parsed = JSON.parse(stored) as Movie[];
			} catch (err) {
				console.error("Failed to parse watch history:", err);
				parsed = [];
			}
		}

		if (!stored || parsed.length === 0) {
			const inProgress = moviesData.content.filter(
				(movie: Movie) => movie.watchProgress > 0 && movie.watchProgress < 100
			);

			if (inProgress.length > 0) {
				localStorage.setItem(STORAGE_KEY, JSON.stringify(inProgress));
				setHistory(inProgress);
			} else {
				setHistory([]);
			}
		} else {
			setHistory(parsed);
		}
	}, []);

	return {
		history,
	};
};
