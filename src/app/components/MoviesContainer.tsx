import moviesData from "../../../data.json";
import { useEffect, useState } from "react";

import { MovieContainerProps } from "../types/MovieContainerProps";
import { Movie } from "../types/Movie";

import { MoviePoster } from "./MoviePoster";
import { MovieSkeleton } from "./MovieSkeleton";

import { Card } from "primereact/card";
import { hasMovieStarted } from "../utils/movieUtils";
import { ProgressBar } from "primereact/progressbar";

export const MoviesContainer = (props: MovieContainerProps) => {
	const { setActiveMovie, title, started, history } = props;
	const [loading, setLoading] = useState<boolean>(false);
	const [movies, setMovies] = useState<Movie[]>([]);

	useEffect(() => {
		setLoading(true);
		const timer = setTimeout(async () => {
			let movieList: Movie[] = [];
			if (started && history) {
				movieList = history;
			} else {
				movieList = moviesData.content.filter(
					(movie: Movie) => !movie.watchProgress
				);
			}
			setMovies(movieList);
			setLoading(false);
		}, 2500);

		return () => clearTimeout(timer);
	}, [started, history]);

	const movieTiles = movies.map((movie: Movie) => {
		const isInProgress = hasMovieStarted(movie.watchProgress);
		return (
			<a
				key={movie.id}
				className="grid min-w-36 mt-2 gap-2 hover:scale-110 hover:cursor-pointer transform transition duration-300 ease-in-out hover:drop-shadow-lg"
				onClick={() => setActiveMovie(movie)}>
				<div className="relative w-full aspect-[2/3] rounded-lg overflow-hidden flex flex-col">
					<MoviePoster
						thumbnail={movie.thumbnail}
						title={movie.title}
						sizes="140px"
					/>
					{isInProgress && (
						<div className="absolute bottom-2 left-2 right-2">
							<ProgressBar
								value={movie.watchProgress}
								showValue={false}
								className="h-2 rounded-full bg-gray-300"
							/>
						</div>
					)}
				</div>
				<h2 className="text-sm font-semibold truncate">{movie.title}</h2>
				<p className="text-xs text-gray-500">
					{movie.year} • {movie.genre.join(", ")}
				</p>
			</a>
		);
	});

	const card = (
		<Card
			title={title}
			className="overflow-x-auto scrollbar-hide">
			<div className="flex gap-4">
				{loading ? <MovieSkeleton count={10} /> : movieTiles}
			</div>
		</Card>
	);

	return card;
};
