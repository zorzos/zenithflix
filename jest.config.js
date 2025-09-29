/** @type {import('jest').Config} */
module.exports = {
	preset: "ts-jest",
	testEnvironment: "jsdom",

	transform: {
		"^.+\\.(ts|tsx)$": "ts-jest",
	},

	moduleNameMapper: {
		"\\.(css|less|scss|sass)$": "identity-obj-proxy",
		"\\.(jpg|jpeg|png|gif|webp|avif|svg|eot|otf|ttf|woff|woff2)$":
			"<rootDir>/__mocks__/fileMock.js",
	},

	setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
};
