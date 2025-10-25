import React, { useEffect } from 'react'
import Heading from '../common/Heading'
import ProductCard from '../common/ProductCard';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getProducts } from '../../features/products/productsThunks';

const products = [
    {
        id: 1,
        name: "Aura Armchair",
        manufacturer: "Loma",
        price: "$200",
        img: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 2,
        name: "Tranquil Bedframe",
        manufacturer: "Loma",
        price: "$150",
        img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 3,
        name: "Vogue Vanity",
        manufacturer: "Loma",
        price: "$100",
        img: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 4,
        name: "Bliss Recline",
        manufacturer: "Loma",
        price: "$120",
        img: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 5,
        name: "Regal Wardrobe",
        manufacturer: "Loma",
        price: "$300",
        img: "https://images.unsplash.com/photo-1511453672237-160985e35c14?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 6,
        name: "Harmony Coffee Table",
        manufacturer: "Loma",
        price: "$80",
        img: "https://images.unsplash.com/photo-1455656678494-4d1d281397d0?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 7,
        name: "Vista Lounge Bed",
        manufacturer: "Loma",
        price: "$400",
        img: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=800&q=80"   // Wide for feature item
    },
    {
        id: 8,
        name: "Graceful Bookshelf",
        manufacturer: "Loma",
        price: "$100",
        img: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 9,
        name: "Essence Sideboard",
        manufacturer: "Loma",
        price: "$80",
        img: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 10,
        name: "Luna Loveseat",
        manufacturer: "Loma",
        price: "$500",
        img: "https://images.unsplash.com/photo-1468436139062-f60a71c5c892?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 11,
        name: "Refined Console Table",
        manufacturer: "Loma",
        price: "$50",
        img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 12,
        name: "Celeste Chaise",
        manufacturer: "Loma",
        price: "$30",
        img: "https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 13,
        name: "Ember End Table",
        manufacturer: "Loma",
        price: "$30",
        img: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 14,
        name: "Prestige Patio Set",
        manufacturer: "Loma",
        price: "$150",
        img: "https://images.unsplash.com/photo-1465101178521-c1a9136a3be9?auto=format&fit=crop&w=400&q=80"
    },
    {
        id: 15,
        name: "Horizon Headboard",
        manufacturer: "Loma",
        price: "$120",
        img: "https://images.unsplash.com/photo-1416339306562-f3d12fefd36f?auto=format&fit=crop&w=400&q=80"
    }
];

const FeaturedProducts = () => {

    const dispatch = useDispatch();
  const { items: products, loading, error } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    dispatch(getProducts())


}, [dispatch])
    return (
        <section id='featured-products' className='flex flex-col gap-8 pl-5 md:pl-0 '>
            <div className="flex items-center justify-between w-full  ">

                <Heading text={"Featured Products"} className="text-[1.75rem] whitespace-nowrap" />
                <Link
                    to={"/shop"}
                    className='flex items-center  text-textPrimary/70 hover:text-textPrimary  transition-all duration-100 justify-between text-sm font-medium mr-5 md:mr-2 hover:border-2 hover:border-textPrimary/80 hover:rounded-full p-1 md:py-2 md:px-3 '>See all</Link>
            </div>
            <div className="flex overflow-x-auto scrollbar-hide gap-3 md:gap-5 ">
                {products.slice(0,5).map((item, idx) => (
                    <ProductCard item={item} key={item._id} />
                    
                ))}
            </div>
        </section>
    )
}

export default FeaturedProducts