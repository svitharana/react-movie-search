const BASE_URL = "https://movies-api.accel.li/api/v2/list_movies.json?limit=10"

export default async function getMovies() {

    const response = await fetch(BASE_URL);
    const data = await response.json();

    return data;
}

getMovies();