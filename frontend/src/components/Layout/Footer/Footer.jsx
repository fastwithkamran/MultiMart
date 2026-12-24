import { Link } from "react-router-dom";
import emailjs from "@emailjs/browser";
import {
  footerExploreLinks,
  footerSupportLinks,
  footerCategoriesLinks,
} from "../../../static/data";
import {
  AiFillGithub,
  AiFillGoogleSquare,
  AiFillLinkedin,
  AiFillProduct,
} from "react-icons/ai";
import {
  FaCcVisa,
  FaCcMastercard,
  FaCcStripe,
  FaCcPaypal,
} from "react-icons/fa";
import { useState } from "react";
import { toast } from "react-toastify";

const SERVICE_ID = "service_mr4uykg";
const SUBSCRIBER_TEMPLATE_ID = "template_gfsugyd";
const PUBLIC_KEY = "5WkCRMPT8pzEX5l5y";

function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user_email = email.trim();
    if (!user_email) return;

    setStatus(true);
    try {
      // 1. Send subscriber email to inbox via EmailJS
      await emailjs.send(
        SERVICE_ID,
        SUBSCRIBER_TEMPLATE_ID,
        { email: user_email },
        { publicKey: PUBLIC_KEY },
      );

      setEmail("");
      toast.success("Subscribed to MultiMart!");
    } catch (err) {
      toast.error(err);
      setStatus(false);
    }
  };

  return (
    <div className="bg-black text-white">
      {/* Subscribe now section */}
      <div className="md:flex md:justify-between md:items-center sm:px-12 px-4 bg-blue-800 py-7">
        <h1 className="lg:text-4xl text-3xl md:mb-0 mb-6 lg:leading-normal font-semibold md:w-2/5">
          <span className="text-green-400">
            Subscribe
            <span className="text-white ml-2">
              us to get news, events and offers
            </span>
          </span>
        </h1>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Enter your email..."
            className="text-gray-800 bg-white sm:w-72 w-full sm:mr-5 mr-1 lg:mb-0 mb-4 py-2.5 rounded px-2 focus:outline-none"
          />
          <button
            type="submit"
            disabled={status}
            className={` ${status ? "bg-gray-700" : "cursor-pointer bg-green-700 hover:bg-red-800"}  duration-300 px-5 py-2.5 rounded-md text-white md:w-auto w-full`}
          >
            Submit
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 sm:px-8 px-5 pt-5 pb-16 justify-items-center">
        {/* Shop logo and description */}
        <ul className="px-5 mt-8 flex flex-col items-center text-center">
          <img
            src="/favicon.png"
            alt="Logo"
            className="invert-100 h-10 object-cover"
          />
          <p className="mt-4 text-sm">
            Embrace Your E-commerce Journey with MultiMart!
          </p>
        </ul>

        {/* Explore section */}
        <ul className="flex flex-col mt-6 sm:items-start items-center">
          <h1 className="mb-1 font-semibold">Explore</h1>
          {footerExploreLinks.map((link) => (
            <li key={link.name}>
              <Link
                to={link.link}
                className="text-gray-400 hover:text-teal-400 duration-300 text-sm cursor-pointer leading-6"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <ul className="flex flex-col mt-6 sm:items-start items-center">
          <h1 className="mb-1 font-semibold">Categories</h1>
          {footerCategoriesLinks.map((link) => (
            <li key={link.name}>
              <Link
                to={link.link}
                className="text-gray-400 hover:text-teal-400 duration-300 text-sm cursor-pointer leading-6"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <ul className="flex flex-col mt-6 sm:items-start items-center">
          <h1 className="mb-1 font-semibold">Support</h1>
          {footerSupportLinks.map((link) => (
            <li key={link.name}>
              <Link
                to={link.link}
                className="text-gray-400 hover:text-teal-400 duration-300 text-sm cursor-pointer leading-6"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 text-center pt-2 text-gray-400 text-sm pb-8 justify-items-center items-center">
        <div className="order-1 flex mt-3.5 gap-3">
          <a
            target="_blank"
            href="https://github.com/fastwithkamran"
            rel="noopener noreferrer"
          >
            <AiFillGithub size={25} className="cursor-pointer" />
          </a>
          <a
            target="_blank"
            href="https://www.linkedin.com/in/fastwithkamran"
            rel="noopener noreferrer"
          >
            <AiFillLinkedin size={25} className="cursor-pointer" />
          </a>
          <a
            target="_blank"
            href="https://www.google.com/search?q=fastwithkamran"
            rel="noopener noreferrer"
          >
            <AiFillGoogleSquare size={25} className="cursor-pointer" />
          </a>
          <a
            target="_blank"
            href="https://multi-mart-fastwithkamran.vercel.app"
            rel="noopener noreferrer"
          >
            <AiFillProduct size={25} className="cursor-pointer" />
          </a>
        </div>

        <span className="order-3 md:order-2 flex">
          © 2026
          <a
            target="_blank"
            href="https://fastwithkamran.vercel.app"
            rel="noopener noreferrer"
            className="ml-1 text-blue-300 font-semibold cursor-pointer"
          >
            fastwithkamran
          </a>
        </span>

        <div
          className="order-2 md:order-3 flex gap-3"
          aria-label="payment cards"
        >
          <FaCcVisa size={32} title="Visa" />
          <FaCcMastercard size={32} title="MasterCard" />
          <FaCcStripe size={32} title="Stripe" />
          <FaCcPaypal size={32} title="Paypal" />
        </div>
      </div>
    </div>
  );
}

export default Footer;
