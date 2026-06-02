export default function FAQPage() {
  const faqs = [
    {
      question: "How long does delivery take?",
      answer:
        "Most orders are delivered within 3-7 business days depending on your location.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept UPI, Credit Cards, Debit Cards, Net Banking, and Wallet payments.",
    },
    {
      question: "Can I return a product?",
      answer:
        "Yes, products can be returned within 7 days of delivery if they meet our return policy.",
    },
    {
      question: "How can I track my order?",
      answer:
        "You can track your order from your account dashboard once it has been shipped.",
    },
    {
      question: "Is Cash on Delivery available?",
      answer:
        "Yes, Cash on Delivery is available for selected products and locations.",
    },
  ];

  return (
    <main className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-5xl font-bold mb-10 text-center">
        Frequently Asked Questions
      </h1>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <details
            key={index}
            className="bg-[#1A1A1A] border border-gray-800 rounded-xl p-5"
          >
            <summary className="cursor-pointer text-xl font-semibold">
              {faq.question}
            </summary>

            <p className="mt-4 text-gray-400">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </main>
  );
}