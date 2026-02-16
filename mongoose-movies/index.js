import "dotenv/config";
import express from "express";
import path from "path";
import db from "./components/movies/db.js"; //load db.js

const __dirname = import.meta.dirname;

const app = express();
const port = process.env.PORT || "8888";

//set up application template engine
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "pug");

//set up folder for static files
app.use(express.static(path.join(__dirname, "public")));

//USE PAGE ROUTES FROM ROUTER(S)
// home
app.get("/", async (req, res) => {
  let movies = await db.getMovies();

  if (!movies.length) {
    await db.initializeMovies();
    movies = await db.getMovies();
  }

  res.render("index", { movies });
});

// update
app.get("/update", async (req, res) => {
  await db.updateMovieRating("Inception", "PG");
  res.redirect("/");
});

// delete
app.get("/delete", async (req, res) => {
  await db.deleteMoviesByRating("R");
  res.redirect("/");
});

//set up server listening
app.listen(port, () => {
  console.log(`Running on http://localhost:${port}`);
});
