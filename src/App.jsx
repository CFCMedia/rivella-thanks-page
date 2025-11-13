import React from "react";

export default function RivellaThankYouPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#EACAFC] to-[#FFB5D2] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-3xl bg-white/95 shadow-xl rounded-3xl p-6 md:p-10 border border-purple-100">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img
            src="https://i.postimg.cc/PrxjWXDZ/logo.webp"
            alt="Rivella Logo"
            className="h-12 w-auto md:h-16"
          />
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-purple-100">
            <span className="text-3xl">🎉</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-semibold text-[#454782]">
            Thank You For Your Purchase!
          </h1>
          <p className="mt-2 text-base md:text-lg text-gray-700">
            Welcome to the{" "}
            <span className="font-semibold text-[#492883]">Rivella</span>{" "}
            community.
          </p>
          <p className="mt-1 text-sm text-gray-600">
            Your order has been successfully received and is being processed.
          </p>
        </div>

        {/* Status + Email info */}
        <div className="grid gap-6 md:grid-cols-2 mb-8">
          <div className="rounded-2xl border border-gray-100 bg-gray-50/80 p-4">
            <h2 className="text-sm font-semibold text-gray-800 flex items-center gap-2">
              <span className="text-lg">✅</span> Order Confirmed
            </h2>
            <p className="mt-2 text-sm text-gray-700">
              Your order is now in our system and will be forwarded to our
              fulfillment center shortly. You’ve taken an important step toward
              improving your daily wellbeing.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-gray-50/80 p-4">
            <h2 className="text-sm font-semibold text-gray-800 flex items-center gap-2">
              <span className="text-lg">📧</span> Watch Your Inbox
            </h2>
            <p className="mt-2 text-sm text-gray-700">
              Keep an eye on your inbox (and spam/promotions folder) for two
              important emails:
            </p>
            <ul className="mt-3 space-y-2 text-sm text-gray-700">
              <li className="flex gap-2">
                <span className="mt-0.5">📦</span>
                <span>
                  <span className="font-semibold">Order confirmation</span> –
                  full purchase details, shipping info & tracking.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="mt-0.5">📱</span>
                <span>
                  <span className="font-semibold">Bonuses access email</span> –
                  how to claim your free ebooks.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* What happens next */}
        <div className="mb-8 rounded-2xl border border-purple-100 bg-purple-50/60 p-5">
          <h2 className="text-sm font-semibold text-[#492883] flex items-center gap-2">
            <span className="text-lg">⏱️</span> What Happens Next?
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-gray-800">
            <li>
              • Your order will typically be shipped within <b>24 hours</b>.
            </li>
            <li>
              • Tracking information becomes available usually within{" "}
              <b>3–5 business days</b>.
            </li>
            <li>
              • You'll receive email updates about your shipment and your free
              bonuses.
            </li>
          </ul>
        </div>

        {/* Bonus section */}
        <div className="mb-8 rounded-2xl border border-gray-100 bg-white p-5">
          <h2 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
            <span className="text-lg">🎁</span> Your Free Bonus
          </h2>
          <p className="mt-2 text-sm text-gray-700">Your order includes:</p>
          <ul className="mt-2 space-y-1 text-sm text-gray-800">
            <li>
              ✅ <b>3 bonus eBooks</b> – automatically sent to your email.
            </li>
          </ul>
        </div>

        {/* Help & contact */}
        <div className="mb-6 rounded-2xl border border-gray-100 bg-gray-50/80 p-5">
          <h2 className="text-sm font-semibold text-gray-900">
            Need help or have questions?
          </h2>
          <p className="mt-2 text-sm text-gray-700">
            Our support team is here for you. Reach out anytime:
          </p>
          <a
            href="mailto:help@tryrivella.com"
            className="mt-3 inline-flex items-center text-sm font-medium text-[#492883] underline underline-offset-4"
          >
            help@tryrivella.com
          </a>
        </div>

        {/* Signature */}
        <div className="text-center mb-4">
          <p className="text-sm text-gray-700">
            To your success and better days ahead,
          </p>
          <p className="mt-1 text-sm font-semibold text-[#454782]">
            The Rivella Team
          </p>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 pt-4 text-center">
          <p className="text-xs text-gray-500">
            © 2025 Rivella. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
