import { Header, Footer } from "../../components";
import { useState, useEffect } from "react";

function FAQPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Header activePage={5} />
      <Faq />
      <Footer />
    </>
  );
}

const Faq = () => {
  const [activeTab, setActiveTab] = useState(0);

  const toggleTab = (tab) => {
    if (activeTab === tab) setActiveTab(0);
    else setActiveTab(tab);
  };

  const faqs = [
    {
      question: "How do I track my order?",
      answer:
        "Open your Profile, go to Orders, and select the order you want to track. The order details page shows the current status and available tracking updates.",
    },
    {
      question: "How long does delivery take?",
      answer:
        "Most orders are processed within 1-2 business days. Delivery usually takes 2-7 additional business days, depending on the seller, destination, and shipping method.",
    },
    {
      question: "Can I cancel or change an order?",
      answer:
        "You can request a cancellation from the order details page before the seller ships the order. If it has already shipped, you may need to use the return or refund process.",
    },
    {
      question: "What payment methods are accepted?",
      answer:
        "Available payment methods are shown at checkout. They may include cards and other payment options supported by the store.",
    },
    {
      question: "How do refunds and returns work?",
      answer:
        "Contact the seller through your order details if an item is damaged, incorrect, or not as described. Approved refunds are returned using the original payment method within the applicable processing time.",
    },
    {
      question: "How can I become a seller?",
      answer:
        "Choose the Shop Create or Seller Registration option, complete the account and shop details, and submit the required information. You can then manage products and orders from the seller dashboard.",
    },
    {
      question: "How do I update my account or shop information?",
      answer:
        "Customers can update account details from their Profile. Sellers can update store details, contact information, and business settings from their Shop Settings page.",
    },
  ];

  return (
    <div>
      <div className="w-full my-8 p-5">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">FAQ</h2>
        <div className="mx-auto space-y-4">
          {faqs.map((faq, index) => {
            const tab = index + 1;
            const isActive = activeTab === tab;

            return (
              <div key={faq.question} className="border-b border-gray-200 pb-4">
                <button
                  type="button"
                  className="flex items-center justify-between w-full text-left"
                  onClick={() => toggleTab(tab)}
                  aria-expanded={isActive}
                >
                  <span className="text-lg font-medium text-gray-900">
                    {faq.question}
                  </span>
                  {isActive ? (
                    <svg
                      className="h-6 w-6 text-gray-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="h-6 w-6 text-gray-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  )}
                </button>

                {isActive && (
                  <div className="mt-4">
                    <p className="text-base text-gray-500">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
export default FAQPage;
