import axios from "axios";
import { useParams } from "react-router-dom";
import { server } from "../../../server";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Loader } from "../../components";
import { Link } from "react-router-dom";
import styles from "../../styles/styles";
import { useDispatch } from "react-redux";
import { loadSeller } from "../../redux/actions/user";

function SellerActivationPage() {
  const { activation_token } = useParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = () => {
    if (activation_token) {
      const activationEmail = async () => {
        setLoading(true);
        try {
          const res = await axios.post(
            `${server}/shop/activation`,
            {
              activation_token,
            },
            { withCredentials: true },
          );

          if (res.data.success) {
            dispatch(loadSeller())
              .then(() => {
                navigate("/dashboard");
                toast.success("Welcome to the MultiMart");
              })
              .catch((error) =>
                toast.error(error.response?.data?.message || error.message),
              );
          }
        } catch (error) {
          setError(true);
          toast.error(error.response?.data?.message || error.message);
        } finally {
          setLoading(false);
        }
      };
      activationEmail();
    }
  };
  return (
    <>
      {loading ? (
        <Loader />
      ) : !error ? (
        <div className="flex flex-col w-full h-screen items-center justify-center text-2xl text-accent">
          <div
            className={`${styles.button} text-white p-3 shadow-2xl shadow-accent`}
            onClick={handleSubmit}
          >
            Click Here to Activate Account
          </div>
        </div>
      ) : (
        <div className="flex flex-col w-full h-screen items-center justify-center text-2xl text-accent whitespace-pre-wrap">
          <p className="whitespace-pre-wrap p-3 text-center">
            Your Email Verification Code Has Expired. Try Login Again!
          </p>
          <Link to={"/shop-login"}>
            <div
              className={`${styles.button} text-white p-3 shadow-2xl shadow-accent`}
            >
              Login To Shop
            </div>
          </Link>
        </div>
      )}
    </>
  );
}

export default SellerActivationPage;
