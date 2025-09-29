import { Movie } from "./Movie";

export type MovieContainerProps = {
	setActiveMovie: (item: Movie) => void;
	title: string;
	started: boolean;
	history?: Movie[];
};
