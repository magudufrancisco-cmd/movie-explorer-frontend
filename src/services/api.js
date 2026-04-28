const API_KEY = "de04012c";

export const searchMovies = async (query) => {
  const response = await fetch(
    `https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`
  );

  const data = await response.json();
  return data;
};

export const getMovieDetails = async (id) => {
  const response = await fetch(
    `https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`
  );

  const data = await response.json();
  return data;
};