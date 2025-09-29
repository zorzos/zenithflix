import { Toolbar } from "primereact/toolbar";
import { Avatar } from "primereact/avatar";
import { Button } from "primereact/button";

export const ZenithToolbar = () => {
	const startContent = (
		<>
			<div className="hidden md:grid grid-flow-col items-center gap-2">
				<Avatar
					image="https://gravatar.com/userimage/45671092/4e248782b7d13e672b85357968fa564e.jpeg?v=1403726308000&size=256"
					shape="circle"
					size="large"
					aria-label="Avatar"
				/>
				<span className="text-gray-900 font-medium">Rafail</span>
			</div>
			<div className="md:hidden flex items-center">
				<Button
					icon="pi pi-bars"
					className="p-button-rounded p-button-text text-gray-900"
					aria-label="Menu"
				/>
			</div>
		</>
	);

	const centerContent = (
		<h1
			className="m-0 text-4xl sm:text-3xl md:text-4xl lg:text-5xl tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-sky-500 drop-shadow-md text-center md:text-left"
			aria-label="Logo">
			ZenithFlix
		</h1>
	);

	return (
		<div className="mb-3 rounded-lg border">
			<Toolbar
				start={startContent}
				center={centerContent}
				className="flex flex-wrap justify-between items-center p-2 md:p-4 border-b border-gray-200"
				aria-label="Toolbar"
			/>
		</div>
	);
};
