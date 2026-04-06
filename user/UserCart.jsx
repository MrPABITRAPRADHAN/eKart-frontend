import { useContext, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { CartProvider } from "../context/CartContext";

function UserCart() {
  const { cart, setCart } = useContext(CartProvider);
  const navigate = useNavigate();

  // Increase quantity
  const increaseQty = (id) => {
    const updated = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: (item.quantity || 1) + 1 }
        : item
    );
    setCart(updated);
  };

  // Decrease quantity
  const decreaseQty = (id) => {
    const updated = cart.map((item) =>
      item.id === id
        ? {
            ...item,
            quantity:
              item.quantity > 1 ? item.quantity - 1 : 1,
          }
        : item
    );
    setCart(updated);
  };

  // Remove product
  const removeItem = (id) => {
    const updated = cart.filter((item) => item.id !== id);
    setCart(updated);
  };

  // Navigate to Order Summary (single product)
  const handleBuyNow = (product) => {
    navigate(`/ordersummary${id}`, { state: product });
  };

  // Grand total
  const totalAmount = useMemo(() => {
    return cart.reduce((acc, item) => {
      const qty = item.quantity || 1;
      return acc + item.price * qty;
    }, 0);
  }, [cart]);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex justify-center items-center text-xl">
        Your Cart is Empty 🛒
      </div>
    );
  }

  return (
    <div style={{paddingTop:"7%"}} className=" min-h-screen bg-gray-100 md:p-8">
      <h2 className="text-2xl font-bold mb-6">Shopping Bag</h2>

      <div className="flex flex-col gap-6">
        {cart.map((item) => {
          const qty = item.quantity || 1;

          return (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-md p-4 flex flex-col lg:flex-row justify-between gap-6"
            >
              {/* Product Section */}
              <div className="flex gap-4 w-full lg:w-2/3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-30 h-32 object-cover rounded-lg"
                />
                <div className="flex flex-col gap-1">
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-gray-500">{item.category}</p>
                  <p>₹ {item.price}</p>

                  <button
                    onClick={() => removeItem(item.id)}
                    style={{ background: "#3547eb" }}
                    className="text-white text-sm mt-2 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>

              {/* Quantity + Price + Buy */}
              <div className="flex flex-col md:flex-row items-start md:items-center gap-6 justify-between w-full lg:w-1/2">

                {/* Quantity */}
                <div className="flex items-center border rounded-lg overflow-hidden">
                  <button
                    onClick={() => decreaseQty(item.id)}
                    style={{ background: "#4135eb" }}
                    className="px-3 py-1 bg-gray-200"
                  >
                    -
                  </button>
                  <span className="px-4">{qty}</span>
                  <button
                    onClick={() => increaseQty(item.id)}
                    style={{ background: "#4135eb" }}
                    className="px-3 py-1"
                  >
                    +
                  </button>
                </div>

                {/* Subtotal */}
                <div className="font-semibold">
                  ₹ {item.price * qty}
                </div>

                {/* Buy Now */}
                <button
                   onClick={() => handleBuyNow(item.id)}
                   style={{ background: "#EB4235" }}
                   className="text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
                  >
               Buy Now
               </button>

              </div>
            </div>
          );
        })}
      </div>

      {/* Grand Total Section */}
      <div className="mt-10 bg-white p-6 rounded-xl shadow-md flex flex-col md:flex-row justify-between items-center gap-6">
        <h3 className="text-xl font-bold">
          Total: ₹ {totalAmount}
        </h3>

        <button
          onClick={() => navigate("/ordersummary", { state: cart })}
          style={{ background: "#EB4235" }}
          className="text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
        >
          Buy All
        </button>
      </div>
    </div>
  );
}

export default UserCart;