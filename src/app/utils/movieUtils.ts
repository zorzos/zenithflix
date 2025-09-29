import { Movie } from "../types/Movie";

export const hasMovieStarted = (watchProgress: number) => {
	return watchProgress > 0 && watchProgress < 100;
};

export const getTimeLeft = (duration: number, watchProgress: number) => {
	return Math.round(duration * (1 - watchProgress / 100));
};
