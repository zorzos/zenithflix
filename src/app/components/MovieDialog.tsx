import React from "react";
import { Dialog } from "primereact/dialog";
import { MovieDialogProps } from "../types/MovieDialogProps";
import { MoviePoster } from "./MoviePoster";
import { Tag } from "primereact/tag";
import { ProgressBar } from "primereact/progressbar";
import { getTimeLeft, hasMovieStarted } from "../utils/movieUtils";
import { Button } from "primereact/button";

export const MovieDialog = (props: MovieDialogProps) => {
	const { movie, setMovie } = props;
	const isInProgress = hasMovieStarted(movie?.watchProgress || 0);
	const timeLeft = getTimeLeft(movie?.duration || 0, movie?.watchProgress || 0);

	const onHide = () => {
		if (!movie) return;
		setMovie(undefined);
	};

	const generateTags = (items: string[]) =>
		items.map((item: string, i: number) => (
			<Tag
				key={i}
				value={item}
			/>
		));

	const playButtonLabel = isInProgress
		? `Play (${timeLeft} mins left)`
		: "Play";

	const onPlayClick = () => {
		onHide();
	};

	const content = (
		<div className="grid grid-cols-2 gap-2">
			<span className="flex flex-col justify-between h-full">
				<span className="grid gap-2">
					<p className="flex gap-1 items-center">
						<span>Rating: {movie?.rating}</span>
						<i className="pi pi-star-fill text-sky-500"></i>
					</p>
					<span>
						<p>Summary:</p> {movie?.description}
					</span>
					<span>
						<p>Genre:</p>
						<span className="flex gap-1">
							{generateTags(movie?.genre || [])}
						</span>
					</span>
					<span>
						<p>Cast:</p>
						<span className="flex gap-1">
							{generateTags(movie?.cast || [])}
						</span>
					</span>
				</span>
				<Button
					label={playButtonLabel}
					icon="pi pi-play-circle"
					raised={true}
					className="p-4 bg-indigo-500 text-white"
					size="large"
					onClick={() => onPlayClick()}
				/>
			</span>
			<div className="relative w-full aspect-[2/3] rounded-lg overflow-hidden flex flex-col">
				{movie && (
					<MoviePoster
						thumbnail={movie?.thumbnail}
						title={movie?.title}
						sizes="140px"
					/>
				)}
				{isInProgress && (
					<div className="absolute bottom-2 left-2 right-2">
						<ProgressBar
							value={movie?.watchProgress}
							showValue={false}
							className="h-2 rounded-full bg-gray-300"
						/>
					</div>
				)}
			</div>
		</div>
	);

	return (
		<Dialog
			className="w-full md:w-1/2"
			header={`${movie?.title} (${movie?.year})`}
			visible={!!movie}
			draggable={false}
			resizable={false}
			onHide={onHide}>
			{content}
		</Dialog>
	);
};
