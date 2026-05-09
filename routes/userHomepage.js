const express = require("express");
const router = express.Router();

const authentication = require("../controllers/authentication");
const dbFunction = require("../model/databaseFunction");
const homepage = require("../controllers/userHomePageController");
const omdb = require("../controllers/omdbMovies");

// Check if user is logged in (for GET requests - just redirect if no session)
function checkSession(req, res, next) {
	if (!req.session.user) {
		return res.redirect("/login");
	}
	next();
}


router.get("/", checkSession, async (req, res) => {
	try {
		const userData = await dbFunction.getUserDetails(
			req.session.user.username
		);

		if (!userData) {
			req.session.destroy();
			return res.redirect("/login");
		}

		return homepage.renderUserHomePage(req, res, userData);
	} catch (error) {
		console.log("Error in GET /homepage:", error);
		return res.redirect("/login");
	}
});

router.get("/watched", checkSession, async (req, res) => {
	try {
		if (!req.query.userId || !req.query.movieId) {
			return res.redirect("/homepage");
		}

		await dbFunction.addMovieToWatched(
			req.query.userId,
			req.query.movieId
		);

		const userData = await dbFunction.getUserDetails(
			req.session.user.username
		);

		if (!userData) {
			return res.redirect("/login");
		}

		return homepage.renderUserHomePage(
			req,
			res,
			userData,
			"Added to watched"
		);
	} catch (error) {
		console.log("Error adding to watched:", error);
		return res.redirect("/homepage");
	}
});

router.get("/un-watched", checkSession, async (req, res) => {
	try {
		if (!req.query.userId || !req.query.movieId) {
			return res.redirect("/homepage");
		}

		await dbFunction.removeMovieFromWatched(
			req.query.userId,
			req.query.movieId
		);

		const userData = await dbFunction.getUserDetails(
			req.session.user.username
		);

		if (!userData) {
			return res.redirect("/login");
		}

		return homepage.renderUserHomePage(
			req,
			res,
			userData,
			"Removed from watched"
		);
	} catch (error) {
		console.log("Error removing from watched:", error);
		return res.redirect("/homepage");
	}
});

router.get("/later", checkSession, async (req, res) => {
	try {
		if (!req.query.userId || !req.query.movieId) {
			return res.redirect("/homepage");
		}

		await dbFunction.addMovieToLater(
			req.query.userId,
			req.query.movieId
		);

		const userData = await dbFunction.getUserDetails(
			req.session.user.username
		);

		if (!userData) {
			return res.redirect("/login");
		}

		return homepage.renderUserHomePage(
			req,
			res,
			userData,
			"Added to watch later"
		);
	} catch (error) {
		console.log("Error adding to later:", error);
		return res.redirect("/homepage");
	}
});

router.get("/un-later", checkSession, async (req, res) => {
	try {
		if (!req.query.userId || !req.query.movieId) {
			return res.redirect("/homepage");
		}

		await dbFunction.removeMovieFromLater(
			req.query.userId,
			req.query.movieId
		);

		const userData = await dbFunction.getUserDetails(
			req.session.user.username
		);

		if (!userData) {
			return res.redirect("/login");
		}

		return homepage.renderUserHomePage(
			req,
			res,
			userData,
			"Removed from watch later"
		);
	} catch (error) {
		console.log("Error removing from later:", error);
		return res.redirect("/homepage");
	}
});

router.get("/logout", checkSession, (req, res) => {
	req.session.destroy(() => {
		return res.redirect("/");
	});
});

router.post("/search", checkSession, async (req, res) => {
	try {
		if (!req.body.search || req.body.search.trim() === "") {
			return res.redirect("/homepage");
		}

		const movieDetails = await omdb.searchMovie(req.body.search);

		if (!movieDetails) {
			return res.redirect("/homepage");
		}

		const userData = await dbFunction.getUserDetails(
			req.session.user.username
		);

		if (!userData) {
			return res.redirect("/login");
		}

		return homepage.renderUserSearch(
			req,
			res,
			userData,
			movieDetails.imdbId
		);
	} catch (error) {
		console.log("Error searching movie:", error);
		return res.redirect("/homepage");
	}
});

module.exports = router;