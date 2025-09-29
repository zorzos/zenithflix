"use client";
import { useState } from "react";
import { ZenithToolbar } from "./components/ZenithToolbar";
import { Movie } from "./types/Movie";
import { MovieDialog } from "./components/MovieDialog";
import { useWatchHistory } from "./hooks/useWatchHistory";
import { MoviesContainer } from "./components/MoviesContainer";

export default function Home() {
	const { history } = useWatchHistory();
	const [activeMovie, setActiveMovie] = useState<Movie>();

	console.log("Current watch history", history);

	return (
		<>
			<div className="grid gap-2">
				<ZenithToolbar />
				<MoviesContainer
					title="Trending Now"
					setActiveMovie={setActiveMovie}
					started={false}
				/>
				<MoviesContainer
					title="Continue Watching"
					setActiveMovie={setActiveMovie}
					started={true}
					history={history}
				/>
				<MovieDialog
					movie={activeMovie}
					setMovie={setActiveMovie}
				/>
			</div>
		</>
	);
}
