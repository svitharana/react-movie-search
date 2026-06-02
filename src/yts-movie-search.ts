const BASE_URL = "https://movies-api.accel.li/api/v2/list_movies.json"

async function getMovies() {

    const response = await fetch(BASE_URL);
    const data = await response.json();

    console.log(data);
}

getMovies();