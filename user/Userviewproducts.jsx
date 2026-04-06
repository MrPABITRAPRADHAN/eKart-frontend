import { useContext, useState, useMemo } from "react";
import "../Style/Userviewproducts.css";
import { ProductContext } from "../context/ProductContext";
import ProductCard from "./ProductCard";
import FilterProducts from "./FilterProducts";
import UserNavbar from "./UserNavbar";

function Userviewproducts() {
  const products = useContext(ProductContext);
  console.log(products)

  const [filters, setFilters] = useState({
    category: "",
    brand: "",
    price: "",
    size: "",
  });

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleResetFilters = () => {
  setFilters({
    category: "",
    brand: "",
    price: "",
    size: "",
  });
};

  // 🔥 Real-time filtering
  const filteredProducts = useMemo(() => {
    if (!products) return [];

    return products.filter((p) => {
      const matchCategory =
        !filters.category || p.category === filters.category;

      const matchBrand = !filters.brand || p.brand === filters.brand;

      const matchSize = !filters.size || p.size === filters.size;

      const matchPrice = (() => {
        if (!filters.price) return true;

        const price = p.price;

        switch (filters.price) {
          case "less500":
            return price < 500;
          case "500-1000":
            return price >= 500 && price <= 1000;
          case "1000-5000":
            return price > 1000 && price <= 5000;
          case "5000-10000":
            return price > 5000 && price <= 10000;
          case "10000more":
            return price > 10000;
          default:
            return true;
        }
      })();

      return matchCategory && matchBrand && matchSize && matchPrice;
    });
  }, [products, filters]);

  return (
    <div style={{paddingTop: "7%" }} className="flex flex-col min-h-screen bg-[#0e1420]">
      <UserNavbar />

      <div className="flex flex-col md:flex-row gap-6 p-4">
        <FilterProducts
          filters={filters}
          handleFilterChange={handleFilterChange}
           handleResetFilters={handleResetFilters}
        />

        <ProductCard product={filteredProducts} />
      </div>
    </div>
  );
}

export default Userviewproducts;