import axios from "axios";

/*
  INSTRUCTIONS:
  - create a constant API_URL that contains the base URL for the API
  - create a function fetchCourses that fetches the courses from the API
  - create a function fetchCategories that fetches the categories from the API
  - create a function fetchDifficulties that fetches the difficulties from the API
  - create a function fetchPrices that fetches the prices from the API
*/
// API_URL
const API_URL = "http://localhost:5123/";

// fetch courses
export async function fetchCourses(search, category, difficulty, price, sort) {
  // original url
  let url = API_URL + "courses";

  // filter added url
  const queryParams = {};

  // search 
  if (search) {
    queryParams.search = search;
  }
  // category filter
  if (category !== "all") {
    queryParams.category = category;
  }
  // difficulty filter
  if (difficulty !== "all") {
    queryParams.difficulty = difficulty;
  }
  // price filter
  if (price !== "all") {
    queryParams.price = price;
  }
  // sort filter
  if (sort !== "all") {
    queryParams.sort = sort;
  }

  const queryString = new URLSearchParams(queryParams).toString();

  // add filter to the original url
  if (queryString) {
    url += "?" + queryString;
  }
  const response = await axios.get(url);
  return response.data;
}

// fetch categories
export async function fetchCategories() {
  const response = await axios.get(API_URL + "categories");
  return response.data;
}

// fetch difficulties
export async function fetchDifficulties() {
  const response = await axios.get(API_URL + "difficulties");
  return response.data;
}

// fetch prices
export async function fetchPrices() {
  const response = await axios.get(API_URL + "prices");
  return response.data;
}
