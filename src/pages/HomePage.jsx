import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import productService from '../service/product.service';

const HomePage = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const itemsPerPage = 3;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const data = await productService.getProduct();
        setProducts(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Failed to fetch products:', error);
        setProducts([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const totalPages = Math.ceil(products.length / itemsPerPage);
  const startIndex = currentPage * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProducts = products.slice(startIndex, endIndex);

  const handleNextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const formatPrice = (price) => {
    return `₹ ${(price * 80).toFixed(0)}`; // Convert to INR
  };

  const getImageUrl = (imagePath) => {
    if (!imagePath) return '/img/cart1.png'; // fallback image
    if (imagePath.startsWith('http')) return imagePath;
    return `http://localhost:5000${imagePath}`;
  };

  return (
    <section>
      <div className="container">
        <img src="/img/hero-img.png" alt="" />
      </div>
      <div className="container mx-auto text-center py-20">
        <p className="text-sm text-gray-500 mb-4">First Look</p>

        <h1 className="text-5xl font-bold mb-6">NIKE AIR MAX PULSE</h1>

        <p className="text-gray-500 max-w-xl mx-auto mb-8">
          Extreme comfort. Hyper durable. Max volume. Introducing the Air Max
          Pulse — designed to push you past your limits and help you go to the
          max.
        </p>

        <div className="flex justify-center gap-4">
          <button className="px-6 py-2 rounded-full bg-black text-white hover:bg-gray-800 transition">
            Notify Me
          </button>

          <button className="px-6 py-2 rounded-full border border-black hover:bg-black hover:text-white transition">
            Shop Air Max
          </button>
        </div>
      </div>
      <section>
        <div className="container">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-[22px] text-[#111111] font-medium">
              Best of Air Max
            </h2>
            <div className="flex items-center gap-3">
              <p className="text-[15px] text-[#111111] font-medium">Shop</p>
              <img 
                className="cursor-pointer" 
                src="/svg/left.svg" 
                alt="Previous" 
                onClick={handlePrevPage}
                style={{ opacity: currentPage === 0 ? 0.5 : 1, cursor: currentPage === 0 ? 'not-allowed' : 'pointer' }}
              />
              <img 
                className="cursor-pointer" 
                src="/svg/right.svg" 
                alt="Next" 
                onClick={handleNextPage}
                style={{ opacity: currentPage === totalPages - 1 ? 0.5 : 1, cursor: currentPage === totalPages - 1 ? 'not-allowed' : 'pointer' }}
              />
            </div>
          </div>
          <div className="grid grid-cols-3 mb-28.5">
            {currentProducts.map((product) => (
              <div 
                key={product.id} 
                className="max-w-110.5 cursor-pointer hover:opacity-80 transition"
                onClick={() => navigate(`/products/${product.id}`)}
              >
                <img src={getImageUrl(product.image)} alt={product.name} />
                <div className="flex justify-between items-center mt-5 pr-4">
                  <h2 className="text-[15px] text-[#111111] font-medium">
                    {product.name}
                  </h2>
                  <h2 className="text-[15px] text-[#111111] font-medium">
                    {formatPrice(product.price)}
                  </h2>
                </div>
                <p className="text-[15px] text-[#757575]">{product.category}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section>
        <div className="container">
          <h2 className="text-[22px] text-[#111111] font-medium mb-6">
            Featured
          </h2>
          <div className="mb-12">
            <img src="/img/step.png" alt="" />
          </div>
          <h1 className="text-[#111111] text-[60px] font-medium m-auto max-w-210.5 mb-6">
            STEP INTO WHAT FEELS GOOD
          </h1>
          <p className="max-w-119 m-auto text-[15px] text-[#111111] mb-7.5">
            Cause everyone should know the feeling of running in that perfect
            pair.
          </p>
          <div className="flex justify-center mb-21">
            <button className="w-38.25 h-9.75 bg-[#111111] rounded-[30px] text-[15px] text-[#FFFFFF] font-medium duration-200 cursor-pointer m-auto hover:bg-[#111111cf]">
              Find Your Shoe
            </button>
          </div>
        </div>
      </section>
      <section>
        <div className="container pb-34.5">
          <h2 className="text-[22px] text-[#111111] font-medium mb-6">
            Gear Up
          </h2>
          <div className="flex justify-between items-center pl-103.5 pr-12 mb-3">
            <div className="flex items-center gap-3">
              <p className="text-[15px] text-[#111111] font-medium">
                Shop Men's
              </p>
              <img className="cursor-pointer" src="/svg/left.svg" alt="" />
              <img className="cursor-pointer" src="/svg/right.svg" alt="" />
            </div>
            <div className="flex items-center gap-3">
              <p className="text-[15px] text-[#111111] font-medium">
                Shop Women's
              </p>
              <img className="cursor-pointer" src="/svg/left.svg" alt="" />
              <img className="cursor-pointer" src="/svg/right.svg" alt="" />
            </div>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex gap-3">
              <div>
                <img src="/img/card1.png" alt="" />
                <div className="flex justify-between items-center mt-5 pr-4">
                  <h2 className="text-[15px] text-[#111111] font-medium">
                    Nike Dri-FIT ADV TechKnit Ultra
                  </h2>
                  <h2 className="text-[15px] text-[#111111] font-medium">
                    ₹ 3 895
                  </h2>
                </div>
                <p className="text-[15px] text-[#757575]">
                  Men's Short-Sleeve <br />
                  Running Top
                </p>
              </div>
              <div>
                <img src="/img/card2.png" alt="" />
                <div className="flex justify-between items-center mt-5 pr-4">
                  <h2 className="text-[15px] text-[#111111] font-medium">
                    Nike Dri-FIT Challenger
                  </h2>
                  <h2 className="text-[15px] text-[#111111] font-medium">
                    ₹ 2 495
                  </h2>
                </div>
                <p className="text-[15px] text-[#757575]">
                  Men's 18cm (approx.) 2- <br />
                  in-1 Versatile Shorts
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div>
                <img src="/img/card3.png" alt="" />
                <div className="flex justify-between items-center mt-5 pr-4">
                  <h2 className="text-[15px] text-[#111111] font-medium">
                    Nike Dri-FIT ADV Run Division
                  </h2>
                  <h2 className="text-[15px] text-[#111111] font-medium">
                    ₹ 5 295
                  </h2>
                </div>
                <p className="text-[15px] text-[#757575]">
                  Women's Long-Sleeve <br />
                  Running Top
                </p>
              </div>
              <div>
                <img src="/img/card4.png" alt="" />
                <div className="flex justify-between items-center mt-5 pr-4">
                  <h2 className="text-[15px] text-[#111111] font-medium">
                    Nike Fast
                  </h2>
                  <h2 className="text-[15px] text-[#111111] font-medium">
                    ₹ 3 795
                  </h2>
                </div>
                <p className="text-[15px] text-[#757575]">
                  Women's Mid-Rise 7/8 Running <br />
                  Leggings with Pockets
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="container">
          <h2 className="text-[22px] text-[#111111] font-medium mb-6">
            Don't Miss
          </h2>
          <div className="mb-12">
            <img src="/img/flight.png" alt="" />
          </div>
          <h1 className="text-[#111111] text-[60px] font-medium m-auto max-w-139 mb-6">
            FLIGHT ESSENTIALS
          </h1>
          <p className="max-w-139 m-auto text-[15px] text-[#111111] mb-7.5">
            Your built-to-last, all-week wears—but with style only Jordan Brand
            can deliver.
          </p>
          <div className="flex justify-center mb-21">
            <button className="w-20.25 h-9.75 bg-[#111111] rounded-[30px] text-[15px] text-[#FFFFFF] font-medium duration-200 cursor-pointer m-auto hover:bg-[#111111cf]">
              Shop
            </button>
          </div>
        </div>
      </section>
      <section>
        <h2 className="text-[22px] text-[#111111] font-medium mb-6">
          The Essentials
        </h2>
        <div className="mb-21">
          <img src="/img/mwk.png" alt="" />
        </div>
        <div className="w-full bg-white pb-14">
          <div className="container mx-auto px-58">
            <div className="grid grid-cols-4 gap-8">
              <div className="flex flex-col gap-4">
                <h4 className="font-medium text-black text-[16px] mb-2">
                  Icons
                </h4>
                <ul className="flex flex-col gap-3 text-[#757575] text-[15px]">
                  <li>
                    <a href="#" className="hover:text-black transition-colors">
                      Air Force 1
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-black transition-colors">
                      Huarache
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-black transition-colors">
                      Air Max 90
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-black transition-colors">
                      Air Max 95
                    </a>
                  </li>
                </ul>
              </div>
              <div className="flex flex-col gap-4">
                <h4 className="font-medium text-black text-[16px] mb-2">
                  Shoes
                </h4>
                <ul className="flex flex-col gap-3 text-[#757575] text-[15px]">
                  <li>
                    <a href="#" className="hover:text-black transition-colors">
                      All Shoes
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-black transition-colors">
                      Custom Shoes
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-black transition-colors">
                      Jordan Shoes
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-black transition-colors">
                      Running Shoes
                    </a>
                  </li>
                </ul>
              </div>
              <div className="flex flex-col gap-4">
                <h4 className="font-medium text-black text-[16px] mb-2">
                  Clothing
                </h4>
                <ul className="flex flex-col gap-3 text-[#757575] text-[15px]">
                  <li>
                    <a href="#" className="hover:text-black transition-colors">
                      All Clothing
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-black transition-colors">
                      Modest Wear
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-black transition-colors">
                      Hoodies & Pullovers
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-black transition-colors">
                      Shirts & Tops
                    </a>
                  </li>
                </ul>
              </div>
              <div className="flex flex-col gap-4">
                <h4 className="font-medium text-black text-[16px] mb-2">
                  Kids'
                </h4>
                <ul className="flex flex-col gap-3 text-[#757575] text-[15px]">
                  <li>
                    <a href="#" className="hover:text-black transition-colors">
                      Infant & Toddler Shoes
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-black transition-colors">
                      Kids' Shoes
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-black transition-colors">
                      Kids' Jordan Shoes
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-black transition-colors">
                      Kids' Basketball Shoes
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
};

export default HomePage;
