import styles from "../../styles/styles";

function CheckoutSteps({ active }) {
  return (
    <div className="w-full mt-5">
      <div className="flex justify-center items-center flex-wrap gap-y-3 p-1">
        {/* Step 1 */}
        <div className={`${styles.normalFlex}`}>
          <div className={`${styles.cart_button}`}>
            <span className={`${styles.cart_button_text}`}>Shipping</span>
          </div>
          <div
            className={`${active > 1 ? "w-5 md:w-20 h-1.5 bg-accent!" : "w-5 md:w-20 h-1.5 bg-accent-soft!"}`}
          />
        </div>

        {/* Step 2 */}
        <div className={`${styles.normalFlex}`}>
          <div
            className={`${active > 1 ? `${styles.cart_button}` : `${styles.cart_button} bg-accent-soft!`}`}
          >
            <span
              className={`${active > 1 ? `${styles.cart_button_text}` : `${styles.cart_button_text} text-accent!`}`}
            >
              Payment
            </span>
          </div>
          <div
            className={`${active > 2 ? "w-5 md:w-20 h-1.5 bg-accent!" : "w-5 md:w-20  h-1.5 bg-accent-soft!"}`}
          />
        </div>

        {/* Step 3 */}
        <div className={`${styles.normalFlex}`}>
          <div
            className={`${
              active > 2
                ? `${styles.cart_button}`
                : `${styles.cart_button} bg-accent-soft!`
            }`}
          >
            <span
              className={`${active > 2 ? `${styles.cart_button_text}` : `${styles.cart_button_text} text-accent!`}`}
            >
              Success
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutSteps;
