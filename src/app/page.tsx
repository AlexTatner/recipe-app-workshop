"use client";

import { useState } from "react";

interface Recipe {
  id: number;
  title: string;
  image: string;
  usedIngredients: { name: string }[];
  missedIngredients: { name: string }[];
}

export default function Home() {
  const [ingredients, setIngredients] = useState("");
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);

  const findRecipes = async () => {
    if (!ingredients) return;
    setLoading(true);
    const response = await fetch(`/api/recipes?ingredients=${ingredients}`);
    const data = await response.json();
    setRecipes(data);
    setLoading(false);
  };

  return (
    <main className="container">
      <h1 className="text-center my-4">Recipe Finder</h1>
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="input-group mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Enter ingredients (e.g., chicken, rice, broccoli)"
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
            />
            <button
              className="btn btn-primary"
              type="button"
              onClick={findRecipes}
              disabled={loading}
            >
              {loading ? "Searching..." : "Find Recipes"}
            </button>
          </div>
        </div>
      </div>

      {recipes.length > 0 && (
        <div className="row">
          {recipes.map((recipe) => (
            <div key={recipe.id} className="col-md-4 mb-4">
              <div className="card">
                <img src={recipe.image} className="card-img-top" alt={recipe.title} />
                <div className="card-body">
                  <h5 className="card-title">{recipe.title}</h5>
                  <p className="card-text">
                    <strong>Used Ingredients:</strong>{" "}
                    {recipe.usedIngredients.map((ing) => ing.name).join(", ")}
                  </p>
                  <p className="card-text">
                    <strong>Missed Ingredients:</strong>{" "}
                    {recipe.missedIngredients.map((ing) => ing.name).join(", ")}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}