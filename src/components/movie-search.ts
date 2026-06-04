const BASE_URL = "https://movies-api.accel.li/api/v2/list_movies.json"

export interface MovieFilters {
    limit?: number;
    page?:number;
    genre?: string;
    minimum_rating?: string;
    quality?: string;
    sort_by?: string;
    query_term?: string;
}
export default async function getMovies(filters?: MovieFilters) {
    
    const params = new URLSearchParams(filters as unknown as Record<string,string>)
    const response = await fetch(`${BASE_URL}?${params.toString()}`);
    const data = await response.json();

    return data;
}
