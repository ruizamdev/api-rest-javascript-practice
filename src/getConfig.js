async function getTheMovieDbApiConfig() {
  const res = await fetch('https://api.themoviedb.org/3/configuration?api_key=' + API_KEY);
  const data = await res.json();
  console.log('API Configuration data', { data })
}

getTheMovieDbApiConfig();