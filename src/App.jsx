import React, { useState, useEffect } from "react";
/*
  INSTRUCTION:
  - import fetchCourses, fetchCategories, fetchDifficulties, fetchPrices functions from the utils/api.js file
*/
import {
  fetchCourses,
  fetchCategories,
  fetchDifficulties,
  fetchPrices,
} from "./utils/api";

function App() {
  /*
  INSTRUCTIONS:
  - use useState to store the data for the courses, categories, difficulties, and prices
  - use useState to store the data for the category, difficulty, price, search, and sort
  */
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [difficulties, setDifficulties] = useState([]);
  const [prices, setPrices] = useState([]);

  const [category, setCategory] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [price, setPrice] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("all");

  /*
  INSTRUCTIONS:
  - use useEffect to fetch the data for the courses using the fetchCourses function
  - use useEffect to fetch the data for the categories using the fetchCategories function
  - use useEffect to fetch the data for the difficulties using the fetchDifficulties function
  - use useEffect to fetch the data for the prices using the fetchPrices function
  */
  // fetch courses
  useEffect(() => {
    fetchCourses(search, category, difficulty, price, sort).then((data) => {
      setCourses(data);
    });
  }, [search, category, difficulty, price, sort]);

  // fetch categories
  useEffect(() => {
    fetchCategories().then((data) => {
      setCategories(data);
    });
  }, []);

  // fetch difficulties
  useEffect(() => {
    fetchDifficulties().then((data) => {
      setDifficulties(data);
    });
  }, []);

  // fetch prices
  useEffect(() => {
    fetchPrices().then((data) => {
      setPrices(data);
    });
  }, []);

  return (
    <div className="app">
      <h1>Top 20 Programming Courses</h1>
      <div className="filters">
        {/*
      INSTRUCTIONS:
      - Add a search input for searching by title
      - Add a selector for filtering by category
      - Add a selector for filtering by difficulty
      - Add a selector for filtering by price
      - Add a selector for sorting
      */}
        {/* search input */}
        <input
          type="search"
          placeholder="Search by title"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
          }}
        />

        {/* category filter */}
        <select
          name="category"
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
          }}
        >
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option value={c} key={c}>
              {c}
            </option>
          ))}
        </select>

        {/* difficulty filter */}
        <select
          name="difficulties"
          value={difficulty}
          onChange={(e) => {
            setDifficulty(e.target.value);
          }}
        >
          <option value="all">All Difficulties</option>
          {difficulties.map((d) => (
            <option value={d} key={d}>
              {d}
            </option>
          ))}
        </select>

        {/* price filter */}
        <select
          name="prices"
          value={price}
          onChange={(e) => {
            setPrice(e.target.value);
          }}
        >
          <option value="all">All Prices</option>
          {prices.map((p) => (
            <option value={p} key={p}>
              {p}
            </option>
          ))}
        </select>

        {/* sort filter */}
        <select
          name="sort"
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
          }}
        >
          <option value="all">No Sorting</option>
          <option value={"title"}>Sort By Title</option>
          <option value={"difficulty"}>Sort By Difficulty</option>
        </select>
      </div>

      {/*
      INSTRUCTIONS:
      - Display the courses in the following card format:
        - 3 columns in a row for desktop
        - 2 columns in a row for tablet
        - 1 column in a row for mobile
      - For each course, display the following information in the card:
        - Course category
        - Course title
        - Course difficulty
        - Course price
      - If no courses are found, display a message saying "No courses found"
      */}
      <div className="card-container">
        {courses.length === 0 ? (
          // no courses found
          <h3>No courses found</h3>
        ) : (
          courses.map((course) => (
            // course card
            <div className="card" key={course.title}>
              <div className="card-category">{course.category}</div>
              <h3 className="card-title">{course.title}</h3>
              <div className="card-bottom">
                <div className="card-difficulty">Difficulty: {course.difficulty}</div>
                <div className="card-price">Price: {course.price}</div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
