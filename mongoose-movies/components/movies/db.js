import mongoose from "mongoose";

const dbUrl = `${process.env.MONGO_URI}${process.env.DB_NAME}`;

//set up Schema and model
const MovieSchema = new mongoose.Schema({
  title: String,
  year: Number,
  rating: String
});

const Movie = mongoose.model("Movie", MovieSchema);

await mongoose.connect(dbUrl);

//MongoDb functions
async function initializeMovies() {
  let movieArray = [
    { title: "The Vow", year: 2012, rating: "PG-13" },
    { title: "Interstellar", year: 2014, rating: "PG-13" },
    { title: "Inception", year: 2010, rating: "PG-13" },
    { title: "The Matrix", year: 1999, rating: "R" }
  ];

  await Movie.insertMany(movieArray);
}

//Get all movies
async function getMovies() {
  return await Movie.find({});
}

//Function to update movie rating
async function updateMovieRating(title, newRating) {
  await Movie.updateOne(
    { title: String(title) },
    { rating: String(newRating) }
  );
}

//Function to delete movies by rating
async function deleteMoviesByRating(rating) {
  await Movie.deleteMany({ rating: String(rating) });
}

export default {
  initializeMovies,
  getMovies,
  updateMovieRating,
  deleteMoviesByRating
};
