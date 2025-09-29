import { Skeleton } from "primereact/skeleton";
import { MovieSkeletonProps } from "../types/MovieSkeletonProps";

export const MovieSkeleton = (props: MovieSkeletonProps) => {
	const { count } = props;
	return [...Array(count)].map((_, i) => (
		<div
			key={i}
			className="grid min-w-36 mt-2 gap-2">
			<Skeleton
				shape="rectangle"
				className="w-full aspect-[2/3] rounded-md"
			/>
			<Skeleton
				width="75%"
				height="1rem"
				className="rounded"
			/>
			<Skeleton
				width="50%"
				height="0.75rem"
				className="rounded"
			/>
		</div>
	));
};
