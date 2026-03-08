const API_KEY = "9c5cd84d3bmsh2ef99bcb4078a71p1d5bc2jsn79bd4716554a";
const BASE_URL = "https://anime-db.p.rapidapi.com";

const headers = {
  method: 'GET',
  headers: {
    'X-RapidAPI-Key': API_KEY,
    'X-RapidAPI-Host': 'anime-db.p.rapidapi.com',
  },
};

// Fetch list of anime (e.g., popular, top ranked, etc.)
export const fetchAnimes = async (page = 1, size = 10) => {
  try {
    const res = await fetch(`${BASE_URL}/anime?page=${page}&size=${size}`, headers);
    const data = await res.json();
    return data.data; // API returns data: [...]
  } catch (err) {
    console.error("Error fetching anime list:", err);
    return [];
  }
};

// Fetch single anime details by ID
export const fetchAnimeDetails = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}/anime/${id}`, headers);
    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Error fetching anime details:", err);
    return null;
  }
};

// Search anime by name
export const searchAnimes = async (query) => {
  try {
    const res = await fetch(`${BASE_URL}/anime?search=${encodeURIComponent(query)}`, {
      method: 'GET',
      headers: headers
    });

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const data = await res.json();
    return data.data; // return actual anime array
  } catch (err) {
    console.error("Error searching animes:", err);
    return [];
  }
};
