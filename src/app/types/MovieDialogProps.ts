import { Movie } from "./Movie";

export type MovieDialogProps = {
	movie: Movie | undefined;
	setMovie: (movie: undefined) => void;
};
