import { useLocation } from "react-router-dom";
import { useState, useMemo } from "react";
import { orange } from "@mui/material/colors";

function OrderSummary() {
  const location = useLocation();
  const product = location.state;

  const [address, setAddress] = useState(
    "Satya Dev PG, 1st Floor, Room 104, 1st Main Road, Bengaluru 560076"
  );
  const [isEditing, setIsEditing] = useState(false);

  if (!product) {
    return <p className="text-center mt-10">No product selected</p>;
  }

  // Random discount (10% - 50%)
  const discountPercent = useMemo(
    () => Math.floor(Math.random() * 40) + 10,
    []
  );

  const platformFee = useMemo(
    () => Math.floor(Math.random() * 20) + 5,
    []
  );

  const discountAmount = Math.floor(
    (product.price * discountPercent) / 100
  );

  const totalAmount =
    product.price - discountAmount + platformFee;

  return (
    <div className=" min-h-screen bg-[#0E1420] p-4 md:p-2">
      <div style={{paddingTop: "7%" }} className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT SECTION */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Delivery Address */}
          <div style={{padding: "3%" }} className="bg-white rounded-lg shadow">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">Delivery To:</h2>
              <button
                onClick={() => setIsEditing(!isEditing)}
                style={{ background: "#EB4235" }}
                className="bg-orange-800 text-white text-sm font-medium"
              >
                {isEditing ? "Save" : "Change"}
              </button>
            </div>

            {isEditing ? (
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full mt-3 p-2 border rounded"
              />
            ) : (
              <p className="mt-3 text-gray-700">{address}</p>
            )}
          </div>

          {/* Product Details */}
          <div style={{padding: "3%" }} className="bg-white p-6 rounded-lg shadow flex flex-col md:flex-row gap-6">
            <img
              src={product.image}
              alt={product.name}
              className="w-full md:w-48 h-48 object-cover rounded"
            />

            <div className="flex flex-col gap-2">
              <h3 className="text-lg font-semibold">
                {product.name}
              </h3>
              <p className="text-gray-600">
                Category: {product.category}
              </p>
              <p className="text-gray-600">
                Brand: {product.brand}
              </p>

              <p className="text-green-600 font-semibold mt-2">
                {discountPercent}% OFF
              </p>

              <p className="text-xl font-bold">
                ₹ {totalAmount}
                <span className="text-gray-400 line-through ml-2 text-sm">
                  ₹ {product.price}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SECTION - PRICE DETAILS */}
        <div style={{padding: "3%" }} className="bg-white p-6 rounded-lg shadow h-fit">
          <h2 className="text-lg font-semibold mb-4">
            Price Details
          </h2>

          <div className="flex justify-between mb-2">
            <span>MRP</span>
            <span>₹ {product.price}</span>
          </div>

          <div className="flex justify-between mb-2 text-green-600">
            <span>Discount</span>
            <span>- ₹ {discountAmount}</span>
          </div>

          <div className="flex justify-between mb-2">
            <span>Platform Fee</span>
            <span>₹ {platformFee}</span>
          </div>

          <hr className="my-3" />

          <div className="flex justify-between font-bold text-lg">
            <span>Total Amount</span>
            <span>₹ {totalAmount}</span>
          </div>

          <button style={{ background: "#EB4235" }} className="mt-6 w-full hover:bg-yellow-500 text-white font-semibold py-2 rounded transition">
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}

export default OrderSummary;