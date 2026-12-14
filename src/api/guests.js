import { API } from "../constants";

// Reusable function for fetching API data
async function fetchData(endpoint) {
  const response = await fetch(`${API}${endpoint}`);

  if (!response.ok) {
    throw new Error("Unable to fetch guest information.");
  }

  const result = await response.json();

  return result.data;
}

// Fetch all guests
export function getGuests() {
  return fetchData("/guests");
}

// Fetch one guest by ID
export function getGuest(id) {
  return fetchData(`/guests/${id}`);
}