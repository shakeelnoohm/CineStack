require("dotenv").config();

const API_KEY = process.env.OMDB_API_KEY;
const BASE_URL = "https://www.omdbapi.com";

// Get movie by IMDb ID
async function getMovie(movieId) {
	try {
		const response = await fetch(
			`${BASE_URL}/?i=${movieId}&apikey=${API_KEY}`
		);

		const data = await response.json();

		// Movie not found
		if (data.Response !== "True") {
			console.log("Movie not found");
			return null;
		}

		// Return cleaned object
		return {
			poster: data.Poster,
			title: data.Title,
			imdbId: data.imdbID,
		};
	} catch (error) {
		console.log("Error fetching movie:", error);
		return null;
	}
}

// Search movie by name
async function searchMovie(name) {
	try {
		const response = await fetch(
			`${BASE_URL}/?t=${encodeURIComponent(
				name
			)}&apikey=${API_KEY}`
		);

		const data = await response.json();

		// Movie not found
		if (data.Response !== "True") {
			console.log("Movie not found");
			return null;
		}

		// Return cleaned object
		return {
			poster: data.Poster,
			title: data.Title,
			imdbId: data.imdbID,
		};
	} catch (error) {
		console.log("Error searching movie:", error);
		return null;
	}
}

// Get multiple movies
async function getAllMovies(movieIds = []) {
	try {
		const movies = await Promise.all(
			movieIds.map((movieId) => getMovie(movieId))
		);

		// Remove null values
		return movies.filter((movie) => movie !== null);
	} catch (error) {
		console.log("Error fetching movies:", error);
		return [];
	}
}

module.exports = {
	getMovie,
	getAllMovies,
	searchMovie,
};