import { Link } from "react-router-dom";

function ProductCard({ product }) {
  if (!product) return <p>Loading product...</p>;

  if (product.length === 0)
    return <p className="text-center w-full">No products found.</p>;

  return (
    <div className="w-full md:w-3/4 lg:w-4/5 grid 
                    grid-cols-1 
                    sm:grid-cols-2 
                    md:grid-cols-2 
                    lg:grid-cols-3 
                    xl:grid-cols-4 
                    gap-6">
      {product.map((p) => {
        const { id, name, price, image } = p;

        return (
          <Link to={`/singleproduct/${id}`} key={id}>
            <div className="bg-white border rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
              <img
                src={image}
                alt={name}
                className="w-full h-48 object-cover"
              />

              <div className="p-3 flex flex-col gap-2">
                <h3 className="font-semibold text-md">{name}</h3>
                <p className="font-bold text-black">₹ {price}</p>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export default ProductCard;