
"use client";

import Image from "next/image";
import { useState } from "react";

const amounts = [6400, 12800, 10000, 15000, 25000];

const purposes = ["General", "Zakat", "Sadaqah"];

export default function DonateHero() {
  const [frequency, setFrequency] = useState<"once" | "monthly">("once");
  const [amount, setAmount] = useState<number | "other">(6400);
  const [customAmount, setCustomAmount] = useState("");
  const [purpose, setPurpose] = useState("General");

  const selectedAmount =
    amount === "other" ? Number(customAmount) || 0 : amount;

  return (
    <section className="relative isolate min-h-[auto] overflow-hidden bg-[#073d29] px-6 py-12 sm:px-10 md:px-16 lg:flex lg:min-h-[580px] lg:items-center lg:px-20 lg:py-16 xl:px-24">
      {/* Background photograph */}
      <Image
        src="/images/sufi p6.jpg"
        alt="Students learning in a classroom"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Dark green overlay */}
      <div className="absolute inset-0 -z-0 bg-[#073d29]/65" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
        {/* Hero copy */}
        <div className="max-w-xl text-center lg:text-left">
          <p
            className="text-xs font-medium uppercase tracking-[0.22em] text-[#d2b166]"
            style={{ fontFamily: "var(--font-libre-franklin), sans-serif" }}
          >
            Make a Difference
          </p>

          <h1
            className="mt-3 text-4xl font-medium leading-[1.1] text-[#f5f2e9] sm:text-5xl lg:text-6xl"
            style={{ fontFamily: "var(--font-source-serif), serif" }}
          >
            Every Act of Giving
            <br />
            Creates <span className="text-[#d2b166]">Hope.</span>
          </h1>

          <p
            className="mx-auto mt-4 max-w-lg text-sm leading-7 text-white/85 sm:text-base sm:leading-8 lg:mx-0"
            style={{ fontFamily: "var(--font-libre-franklin), sans-serif" }}
          >
            Your generosity helps support communities through practical
            assistance and meaningful initiatives.
          </p>
        </div>

        {/* Donation panel */}
        <div className="mx-auto w-full max-w-[540px] overflow-hidden rounded-2xl bg-white shadow-2xl">
          <div className="px-6 pb-3 pt-5 text-center sm:px-8">
            <h2
              className="text-2xl font-medium text-[#073d29] sm:text-3xl"
              style={{ fontFamily: "var(--font-source-serif), serif" }}
            >
              Make Your Donation
            </h2>

            <p
              className="mt-2 text-sm text-gray-500"
              style={{ fontFamily: "var(--font-libre-franklin), sans-serif" }}
            >
              Choose your donation amount
            </p>
          </div>

          <div className="border-y border-gray-100 px-6 py-4 sm:px-8">
            {/* Frequency */}
            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setFrequency("once")}
                className={`rounded-full border px-6 py-2.5 text-sm font-medium transition ${
                  frequency === "once"
                    ? "border-[#073d29] bg-[#073d29] text-white"
                    : "border-gray-200 text-[#073d29] hover:border-[#073d29]"
                }`}
              >
                Give Once
              </button>

              <button
                type="button"
                onClick={() => setFrequency("monthly")}
                className={`rounded-full border px-6 py-2.5 text-sm font-medium transition ${
                  frequency === "monthly"
                    ? "border-[#073d29] bg-[#073d29] text-white"
                    : "border-gray-200 text-[#073d29] hover:border-[#073d29]"
                }`}
              >
                Give Monthly
              </button>
            </div>

            {/* Amounts */}
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {amounts.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => {
                    setAmount(value);
                    setCustomAmount("");
                  }}
                  className={`rounded-full border px-3 py-3 text-sm font-medium transition ${
                    amount === value
                      ? "border-[#073d29] bg-[#073d29] text-white"
                      : "border-gray-200 text-[#073d29] hover:border-[#073d29]"
                  }`}
                >
                  Rs. {value.toLocaleString("en-PK")}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setAmount("other")}
                className={`rounded-full border px-3 py-3 text-sm font-medium transition ${
                  amount === "other"
                    ? "border-[#073d29] bg-[#073d29] text-white"
                    : "border-gray-200 text-[#073d29] hover:border-[#073d29]"
                }`}
              >
                Other
              </button>
            </div>

            {amount === "other" && (
              <div className="mt-4">
                <label
                  htmlFor="customAmount"
                  className="text-sm font-medium text-[#073d29]"
                >
                  Enter amount (PKR)
                </label>
                <input
                  id="customAmount"
                  type="number"
                  min="1"
                  value={customAmount}
                  onChange={(event) => setCustomAmount(event.target.value)}
                  placeholder="Enter your amount"
                  className="mt-2 w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-[#073d29] outline-none focus:border-[#073d29]"
                />
              </div>
            )}

            {/* Purpose */}
            <div className="mt-3">
              <p className="text-sm font-medium text-[#073d29]">
                Choose a Cause
              </p>

              <div className="mt-3 grid grid-cols-3 gap-2">
                {purposes.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setPurpose(item)}
                    className={`rounded-full border px-2 py-3 text-xs font-medium transition sm:text-sm ${
                      purpose === item
                        ? "border-[#073d29] bg-[#073d29] text-white"
                        : "border-gray-200 text-[#073d29] hover:border-[#073d29]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Donate button */}
            <button
              type="button"
              disabled={selectedAmount <= 0}
              className="mt-4 w-full rounded-full bg-[#073d29] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0b593d] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Donate Now
            </button>

            <p className="mt-4 text-center text-xs leading-5 text-gray-500">
              {selectedAmount > 0
                ? `Your selected donation: Rs. ${selectedAmount.toLocaleString("en-PK")} · ${frequency === "once" ? "One-time" : "Monthly"} · ${purpose}`
                : "Please enter a valid donation amount."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
