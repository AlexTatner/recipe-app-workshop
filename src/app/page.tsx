export default function Home() {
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
            />
            <button className="btn btn-primary" type="button">
              Find Recipes
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}