import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";
import { CartProvider } from "../context/CartContext";

function ProductContainer({ singleProduct }) {
  const { cart, setCart } = useContext(CartProvider);
  const navigate = useNavigate();

  const [added, setAdded] = useState(false);

  if (!singleProduct) {
    return <p>Loading product...</p>;
  }

  const {
    id,
    name,
    price,
    desc,
    category,
    image,
    rating,
    brand,
    stock,
    imgArray,
  } = singleProduct;

  const [heroImg, setHeroImg] = useState(image);

  function handleAddToCart() {
    const isExists = cart.some((item) => item.id === id);

    if (!isExists) {
      setCart([...cart, {...singleProduct, quantity:1}]);
    }

    setAdded(true);
  }

  function handleBuyNow() {
    navigate("/ordersummary/:id", { state: singleProduct });
  }

  return (
    <div className="w-full px-4 md:px-10 py-8 flex flex-col lg:flex-row gap-10">
      
      {/* IMAGE SECTION */}
      <div className="flex flex-col md:flex-row gap-6 w-full lg:w-1/2">
        
        <div className="flex md:flex-col gap-3">
          {imgArray?.map((img, index) => (
            <img
              key={index}
              src={img}
              alt="thumbnail"
              className="w-16 h-16 object-cover cursor-pointer border rounded-lg hover:scale-105 transition"
              onMouseEnter={() => setHeroImg(img)}
            />
          ))}
        </div>

        <div className="flex justify-center items-center w-full">
          <img
            src={heroImg}
            alt="product"
            className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-xl shadow-lg"
          />
        </div>
      </div>

      {/* CONTENT SECTION */}
      <div className="flex flex-col gap-4 w-full lg:w-1/2">
        <h2 className="text-2xl font-semibold">{name}</h2>
        <p className="text-orange-400">Brand: {brand}</p>
        <p>Rating: ⭐ {rating}</p>
        <p>Stock: {stock}</p>

        <div className="text-xl font-bold">MRP: ₹ {price}</div>
        <p className="text-orange-400">{desc}</p>

        <div className="flex gap-5 mt-4">
          <Button
            onClick={handleAddToCart}
            variant={added ? "success" : "dark"}
          >
            {added ? "Added ✓" : "Add to Cart"}
          </Button>

          <Button variant="danger" onClick={handleBuyNow}>
            Buy Now
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ProductContainer;
