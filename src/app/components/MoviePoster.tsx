import Image from "next/image";
import { MoviePosterProps } from "../types/MoviePosterProps";

export const MoviePoster = (props: MoviePosterProps) => {
	const { thumbnail, title, sizes } = props;

	return (
		<Image
			src={thumbnail}
			alt={`Poster of ${title}`}
			fill
			className="object-cover"
			sizes={sizes}
		/>
	);
};
