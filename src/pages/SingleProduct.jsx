import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { getSingleProduct } from "../features/products/productsThunks";
import Loader from "../components/common/Loader";
import { addToCart, getCart } from "../features/cart/cartThunks";
const SingleProduct = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [addToCartLoading, setAddToCartLoading] = useState(false);
    const [error, setError] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const { cart } = useSelector((state) => state.cart);

    useEffect(() => {
        setLoading(true);
        dispatch(getSingleProduct(id))
            .unwrap()
            .then((data) => {
                setProduct(data);
                setError(null);
            })
            .catch((err) => {
                setError(err);
                setProduct(null);
            })
            .finally(() => setLoading(false));
    }, [dispatch, id]);


    // Check if product is already in cart
    const isInCart = cart?.products?.some(
        (p) => p.productId._id === product?._id
    );

    const handleAddToCart = async () => {

        if (isInCart) {
            navigate("/cart");
            return;
        }

        try {
            setAddToCartLoading(true);
            await dispatch(addToCart({ productId: product._id, quantity: quantity })).unwrap();
            await dispatch(getCart());
        } catch (err) {
            console.error("Failed to add to cart:", err);
        } finally {
            setAddToCartLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen text-xl font-bold text-textPrimary">
                <Loader width="w-10" height="h-10" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center h-screen text-red-500 text-lg">
                {error}
            </div>
        );
    }

    if (!product) return null;

    const { name, description, price, stock, image, category } = product;

    return (
        <div className="min-h-screen p-6 md:p-10 bg-accentPrimary border-2 border-white  rounded-3xl mx-2 md:mx-10 mt-2 " >
            <div className="grid md:grid-cols-2 gap-12">
                {/* Left: Gallery */}
                <div className="flex flex-col gap-4">
                    <img
                        src={image}
                        alt={name}
                        className="rounded-3xl w-full h-[400px] object-cover shadow-md"
                    />
                    {/* <div className="flex gap-3">
                        {images?.map((img, i) => (
                            <img
                                key={i}
                                src={img}
                                alt={`thumb-${i}`}
                                className="w-20 h-20 object-cover rounded-xl border border-gray-200 hover:border-[2px] hover:border-[#6551F3] cursor-pointer"
                            />
                        ))}
                    </div> */}
                </div>

                {/* Right: Info */}
                <div className="flex flex-col justify-between">
                    <div>
                        <h1
                            className="text-3xl font-semibold font-playfair mb-2 text-textPrimary"

                        >
                            {name}
                        </h1>
                        <p className="text-base font-medium mb-6 text-textPrimary" >
                            {description}
                        </p>
                        <p className="text-2xl font-bold mb-6 text-textPrimary" >
                            &#8377;{price}
                        </p>
                    </div>

                    <div className="flex flex-col gap-4">
                        {/* Quantity */}
                        <div className="flex items-center gap-4">
                            <button
                                disabled={quantity <= 1}
                                onClick={() => setQuantity((q) => q - 1)}
                                className="px-4 py-2 rounded-full border border-gray-300 bg-white disabled:opacity-50"
                            >
                                -
                            </button>
                            <span className="text-lg font-semibold">{quantity}</span>
                            <button
                                disabled={quantity >= stock}
                                onClick={() => setQuantity((q) => q + 1)}
                                className="px-4 py-2 bg-white  rounded-full border border-gray-300 disabled:opacity-50"
                            >
                                +
                            </button>
                            <span className="ml-2 text-sm text-gray-500">({stock} in stock)</span>
                        </div>

                        {/* Buttons */}
                        <div className="flex flex-col md:flex-row gap-4">
                            <button
                            disabled={isInCart==""}
                                onClick={() =>handleAddToCart()}
                                className="w-full py-3 rounded-2xl font-semibold bg-white text-textPrimary disabled:bg-slate-400"

                            >
                                {isInCart ? "Added" :"Add tocart"}
                            </button>
                            <button
                                onClick={() => navigate("/cart")}
                                className="w-full py-3 rounded-2xl font-semibold bg-textPrimary text-white"

                            >
                                Go to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SingleProduct;
