import { useEffect, useRef, useState } from "react";
import styles from "../../../styles/styles.js";
import { Link } from "react-router";
import { categoriesData } from "../../../static/data.jsx";
import {
  AiOutlineHeart,
  AiOutlineSearch,
  AiOutlineShoppingCart,
} from "react-icons/ai";
import { IoIosArrowDown, IoIosArrowForward } from "react-icons/io";
import { BiMenuAltLeft } from "react-icons/bi";
import { CgProfile } from "react-icons/cg";
import DropDown from "./Navbar/DropDown.jsx";
import Navbar from "./Navbar/Navbar.jsx";
import { useSelector } from "react-redux";
import Cart from "./Navbar/Cart.jsx";
import WishList from "./Navbar/WishList.jsx";
import { RxCross1 } from "react-icons/rx";

const Header = ({ activePage }) => {
  const { isAuthenticated, user } = useSelector((state) => state.user);
  const { isSeller } = useSelector((state) => state.seller);
  const { allProducts } = useSelector((state) => state.product);
  const { cart } = useSelector((state) => state.cart);

  const [searchTerm, setSearchTerm] = useState("");
  const [searchData, setSearchData] = useState("");
  const [active, setActive] = useState(false);
  const [dropDown, setDropDown] = useState(false);
  const [open, setOpen] = useState(false);
  const [openSearch, setOpenSearch] = useState(false);
  const searchRef = useRef(null);
  const [openCart, setOpenCart] = useState(false);
  const [openWishList, setOpenWishList] = useState(false);

  const { wishlist } = useSelector((state) => state.wishlist);

  // for sticky navbar
  useEffect(() => {
    const onScroll = () => setActive(window.scrollY > 70);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const fetchProducts = () => {
      const data = allProducts?.map((product) => product).slice(0, 5);
      setSearchData(data);
    };

    fetchProducts();
  }, [allProducts]);

  const handleSearchChange = (e) => {
    const term = e.target.value;
    setSearchTerm(term);

    const filteredProducts = allProducts.filter((product) =>
      product?.name?.toLowerCase().includes(term.toLowerCase()),
    );

    setSearchData(filteredProducts);
  };

  // search bar listener
  useEffect(() => {
    if (!openSearch) return;

    const handleOutsideClick = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setOpenSearch(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  });

  return (
    <>
      {/* Large Screen Header */}
      <div className="w-full hidden md:block">
        {/* Header */}
        <div className="h-fit flex items-center justify-between bg-slate-100 px-3">
          <div>
            <Link to="/" className="flex flex-col text-center">
              <p className="text-2xl text-slate-600 font-extrabold">
                MULTI <span className="font-medium">MART</span>
              </p>
              <p className="text-sm font-normal">YOUR EVERYDAY MARKETPLACE</p>
            </Link>
          </div>
          {/* Search Box */}
          <div className="w-[50%] relative" ref={searchRef}>
            <input
              type="text"
              placeholder="Search Product"
              value={searchTerm}
              onChange={handleSearchChange}
              onClick={() => setOpenSearch(!openSearch)}
              className="h-10 w-full px-2 border-blue-600 border-2 rounded-md"
            />
            <AiOutlineSearch
              size={30}
              className="absolute right-2 top-1.5 cursor-pointer"
            />
            {openSearch && searchData.length !== 0 ? (
              <div className="absolute h-min bg-slate-50 shadow-sm-2 z-50 p-4">
                {searchData &&
                  searchData.map((product, index) => {
                    return (
                      <Link key={index} to={`/product/${product._id}`}>
                        <div className="w-full flex items-start py-3">
                          <img
                            src={product.images[0].url}
                            alt="Product image"
                            className="w-10 h-10 mr-2.5"
                          />
                          <h1>{product.name}</h1>
                        </div>
                      </Link>
                    );
                  })}
              </div>
            ) : null}
          </div>

          {/* Seller Button */}
          <div className={`${styles.button}`}>
            <Link to={isSeller ? "/dashboard" : "/shop-create"}>
              <h1 className="text-amber-50 flex items-center p-3">
                {isSeller ? "Go Dashboard" : "Become Seller"}
                <IoIosArrowForward className="ml-1" />
              </h1>
            </Link>
          </div>
        </div>

        {/* Navbar */}
        <div
          className={`${active === true ? "shadow-sm fixed top-0 left-0 z-50" : null} transition hidden md:flex items-center justify-between w-full bg-blue-700 h-16`}
        >
          {/* All Categories */}
          <div className="relative h-14 mt-2.5 w-64 ml-5 cursor-pointer">
            <BiMenuAltLeft size={30} className="absolute top-3 left-2" />
            <button
              className={`h-full w-full flex justify-between items-center pl-10 bg-white font-sans text-lg font-medium select-none rounded-t-md`}
              onClick={() => setDropDown(!dropDown)}
            >
              All Categories
            </button>
            <IoIosArrowDown
              size={20}
              className="absolute right-2 top-5"
              onClick={() => setDropDown(!dropDown)}
            />

            {dropDown && (
              <DropDown
                categoriesData={categoriesData}
                setDropDown={setDropDown}
              />
            )}
          </div>

          {/* navItems */}
          <div className={`${styles.normalFlex}`}>
            <Navbar active={activePage} />
          </div>

          {/* icons */}
          <div className="flex">
            {/* heart icon for favourites */}
            <div className={`${styles.normalFlex}`}>
              <div
                className="relative cursor-pointer mr-3.5"
                onClick={() => setOpenWishList(true)}
              >
                <AiOutlineHeart size={30} className="text-amber-50" />
                <span className="absolute right-0 top-0 rounded-full bg-green-400 w-4 h-4 p-0 m-0 text-white font-mono text-sm text-center leading-tight">
                  {wishlist && wishlist.length}
                </span>
              </div>
            </div>

            {/* shopping cart icon */}
            <div className={`${styles.normalFlex}`}>
              <div
                className="relative cursor-pointer mr-3.5"
                onClick={() => setOpenCart(true)}
              >
                <AiOutlineShoppingCart size={30} className="text-amber-50" />
                <span className="absolute right-0 top-0 rounded-full bg-green-400 w-4 h-4 p-0 m-0 text-white font-mono text-sm text-center leading-tight">
                  {cart && cart.length}
                </span>
              </div>
            </div>

            {/* profile icon */}
            <div className={`${styles.normalFlex}`}>
              <div className="relative cursor-pointer mr-3.5">
                {isAuthenticated ? (
                  <Link to={"/profile"}>
                    <img
                      alt="Image"
                      src={`${user.avatar.url}`}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  </Link>
                ) : (
                  <Link to={"/login"}>
                    <CgProfile size={30} className="text-amber-50" />
                  </Link>
                )}
              </div>
            </div>

            {/* Cart Popup */}
            {openCart ? <Cart setOpenCart={setOpenCart} /> : null}

            {/* WishList Popup */}
            {openWishList ? (
              <WishList setOpenWishList={setOpenWishList} />
            ) : null}
          </div>
        </div>
      </div>

      {/* Mobile Screen Header */}
      <div
        className={`${active === true ? "shadow-sm fixed top-0 left-0 z-10" : null} transition items-center justify-between h-16
         w-full bg-white z-50 top-0 left-0 shadow-sm md:hidden`}
      >
        <div className="pt-1.5 w-full flex items-center justify-between">
          <div>
            <BiMenuAltLeft
              size={40}
              className="ml-4"
              onClick={() => setOpen(true)}
            />
          </div>
          <div>
            <Link to="/" className="flex flex-col text-center">
              <p className="text-2xl text-slate-600 font-extrabold">
                MULTI <span className="font-medium">MART</span>
              </p>
              <p className="text-[12px] font-normal">
                YOUR EVERYDAY MARKETPLACE
              </p>
            </Link>
          </div>
          <div>
            <div className="relative mr-5" onClick={() => setOpenCart(true)}>
              <AiOutlineShoppingCart size={30} />
              <span className="absolute right-0 top-0 rounded-full bg-green-400 w-4 h-4 p-0 m-0 text-white font-mono text-sm text-center leading-tight">
                {cart && cart.length}
              </span>
            </div>
          </div>
        </div>

        {/* Header sidebar */}
        <div>
          {open && (
            <div className="fixed w-full bg-black/60 z-20 h-full top-0 left-0">
              <div className="w-[60%] fixed bg-white h-screen top-0 left-0 z-10 overflow-y-scroll">
                <div className="w-full justify-between flex pr-3">
                  <div
                    className="relative mr-4"
                    onClick={() => setOpenWishList(true) || setOpen(false)}
                  >
                    <AiOutlineHeart size={30} className="mt-5 ml-3" />

                    <span className="absolute right-0 top-0 mt-5 rounded-full bg-green-400 w-4 h-4 p-0 m-0 text-white font-mono text-sm text-center leading-tight">
                      {wishlist && wishlist.length}
                    </span>
                  </div>
                  <RxCross1
                    size={30}
                    className="ml-4 mt-5"
                    onClick={() => setOpen(false)}
                  />
                </div>

                {/* Search Box */}
                <div className="my-8 w-[92%] m-auto h-8">
                  <div
                    className="relative"
                    onClick={() => setOpenSearch(!openSearch)}
                  >
                    <input
                      type="text"
                      placeholder="Search Product"
                      value={searchTerm}
                      onChange={handleSearchChange}
                      className="h-10 w-full px-2 border-blue-600 border-2 rounded-md"
                    />
                    <AiOutlineSearch
                      size={30}
                      className="absolute right-2 top-1.5 cursor-pointer "
                    />
                    {openSearch && searchData.length !== 0 ? (
                      <div className="absolute h-min bg-slate-50 shadow-sm-2 z-9 p-4">
                        {searchData &&
                          searchData.map((product, index) => {
                            return (
                              <Link
                                key={index}
                                to={`/product/${product._id}`}
                                onClick={() => setOpen(false)}
                              >
                                <div className="w-full flex items-start py-3">
                                  <img
                                    src={product.images[0].url}
                                    alt="Product image"
                                    className="w-10 h-10 mr-2.5"
                                  />
                                  <h1>{product.name}</h1>
                                </div>
                              </Link>
                            );
                          })}
                      </div>
                    ) : null}
                  </div>
                </div>

                {/* Nav Items */}
                <Navbar active={activePage} />

                {/* Become Seller Button */}
                <div className={`${styles.button} w-[60%] ml-5 rounded-sm!`}>
                  <Link to={"/shop-create"}>
                    <h1 className="text-amber-50 flex items-center whitespace-nowrap p-5">
                      {isSeller ? "Go Dashboard" : "Become Seller"}
                      <IoIosArrowForward className="ml-1" />
                    </h1>
                  </Link>
                </div>
                <div className="flex w-full justify-center mt-10">
                  {!isAuthenticated ? (
                    <>
                      <Link
                        to={"/login"}
                        className="text-[18px] pr-1 text-black/60"
                      >
                        Login /
                      </Link>
                      <Link
                        to={"/sign-up"}
                        className="text-[18px] text-black/60"
                      >
                        Sign up
                      </Link>
                    </>
                  ) : (
                    <>
                      <div>
                        <Link to={"/profile"}>
                          <img
                            alt="Image"
                            src={`${user.avatar.url}`}
                            className="w-14 h-14 rounded-full object-cover border-2 border-green-400"
                          />
                        </Link>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Cart Popup */}
          {openCart ? <Cart setOpenCart={setOpenCart} /> : null}

          {/* WishList Popup */}
          {openWishList ? <WishList setOpenWishList={setOpenWishList} /> : null}
        </div>
      </div>
    </>
  );
};

export default Header;
