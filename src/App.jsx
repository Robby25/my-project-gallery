import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import ProductCard from "./components/ProductCard";
import Header from "./components/Header";
function App() {
  // const [count, setCount] = useState(0);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
  }, []);
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase()),
  );
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        Loading...
      </div>
    );
  }
  return (
    <div className="max-w-6xl mx-auto p-6">
      <Header />
      <br/>
      <br/>
      <h1 className="text-3xl font-bold mb-6 text-center">Product explorer</h1>
      <SearchBar search={search} setSearch={setSearch} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {filteredProducts.map((product) => (
          <ProductCard product={product} />
        ))}
      </div>
      <ProductCard />
    </div>
  );
}
export default App;