import React, { useEffect, useState } from "react";
import "./Search.css";

const URL = "https://api.spoonacular.com/recipes/complexSearch";
const API_KEY = "2caea2d799d644f28f0cb1538e0ee457"; // your API key
  // const API_KEY ="ce86b49a720c4e579897ffd5b1c13f8d"; //emaildeleted api

function Search({ setFoodData }) {
  const [query, setQuery] = useState("Pasta");
  const [debouncedQuery, setDebouncedQuery] = useState(query);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(query);
    }, 800); // 

    return () => {
      clearTimeout(handler); 
    };
  }, [query]);

  useEffect(() => {
    async function fetchFood() {
      if (!debouncedQuery) return;
      try {
        const res = await fetch(`${URL}?query=${debouncedQuery}&apiKey=${API_KEY}`);
        const data = await res.json();
        setFoodData(data.results || []);
      } catch (err) {
        console.error("Error fetching recipes:", err);
      }
    }
    fetchFood();
  }, [debouncedQuery, setFoodData]);

  return (
    <div className="searchContainer">
      <input
        onChange={(e) => setQuery(e.target.value)}
        value={query}
        type="text"
        placeholder="Search recipes..."
      />
    </div>
  );
}

export default Search;
