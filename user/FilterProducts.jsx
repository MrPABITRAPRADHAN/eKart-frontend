import { NavLink } from "react-router-dom";

function FilterProducts({ filters, handleFilterChange, handleResetFilters }) {
  return (
    <div className="w-full md:w-1/4 lg:w-1/5 bg-[#f9f9f9] p-4 h-[90%] rounded-lg shadow-sm sticky top-4">
      
      <div className="flex items-center gap-2 mb-6 text-sm">
        <NavLink to="/">Home</NavLink>
        <span>›</span>
        <span>Products</span>
      </div>

      <section className="flex flex-col gap-4 mt-4">

        <select
          name="category"
          value={filters.category}
          onChange={handleFilterChange}
          className="p-2 border rounded"
        >
          <option value="">Category</option>
          <option value="woman">Woman</option>
          <option value="man">Man</option>
          <option value="kids">Kids</option>
        </select>

        <select
          name="brand"
          value={filters.brand}
          onChange={handleFilterChange}
          className="p-2 border rounded"
        >
          <option value="">Brand</option>
          <option value="nike">Nike</option>
          <option value="adidas">Adidas</option>
          <option value="puma">Puma</option>
        </select>

        <select
          name="price"
          value={filters.price}
          onChange={handleFilterChange}
          className="p-2 border rounded"
        >
          <option value="">Price</option>
          <option value="less500">Less 500</option>
          <option value="500-1000">500-1000</option>
          <option value="1000-5000">1000-5000</option>
          <option value="5000-10000">5000-10000</option>
          <option value="10000more">10000+</option>
        </select>

        <select
          name="size"
          value={filters.size}
          onChange={handleFilterChange}
          className="p-2 border rounded"
        >
          <option value="">Size</option>
          <option value="XS">XS</option>
          <option value="S">S</option>
          <option value="M">M</option>
          <option value="L">L</option>
          <option value="XL">XL</option>
          <option value="XXL">XXL</option>
        </select>

        {/* 🔥 Reset Button */}
        <button
          onClick={handleResetFilters}
          className="mt-4 bg-black text-white py-2 rounded hover:bg-gray-800 transition duration-300"
        >
          Reset Filters
        </button>

      </section>
    </div>
  );
}

export default FilterProducts;