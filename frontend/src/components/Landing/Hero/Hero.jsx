import styles from "../../../styles/styles";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div
      className={`relative min-h-[70vh] md:min-h-[80vh] w-full flex md:items-center`}
    >
      {/* For desktop */}
      <img
        src="/hero_img.webp"
        fetchPriority="high"
        alt="Hero Image"
        className="absolute inset-0 w-full h-full object-cover object-right hidden md:block"
      />

      {/* For mobile devices */}
      <img
        src="/mobile_hero_img.webp"
        fetchPriority="high"
        alt="Hero Image"
        className="absolute inset-0 w-full h-full object-cover object-right md:hidden"
      />
      <div className="mt-10 md:mt-0 z-10 w-[90%] sm:w-[55%] text-left items-start p-3">
        <h1 className="text-[35px] leading-[1.2] md:text-[60px] text-slate-700 font-medium capitalize">
          Everything You Need, From Sellers You Trust.
        </h1>
        <p className="pt-5 text-[16px] font-poppins font-normal text-black max-w-125">
          Shop curated tech, home decor, and everyday essentials in one place,
          with fast shipping and secure checkout.
        </p>
        <Link to={"/products"} className="inline-block">
          <div className={`${styles.button} mt-5 p-3`}>
            <span className="text-white font-poppins text-[18px]">
              Shop Now
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default Hero;
