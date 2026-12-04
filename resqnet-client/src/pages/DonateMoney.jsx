import React, { useState } from "react";
import axios from "axios";
import { Button, Label, TextInput } from "flowbite-react";
import { BASE_URL } from "../api/apiservice";
import { toast } from "react-toastify";

const RAZORPAY_SCRIPT_ID = "razorpay-checkout-js";

const loadRazorpayScript = () =>
  new Promise((resolve) => {
    if (typeof window === "undefined") {
      resolve(false);
      return;
    }

    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const existingScript = document.getElementById(RAZORPAY_SCRIPT_ID);
    if (existingScript) {
      existingScript.addEventListener("load", () => resolve(true));
      existingScript.addEventListener("error", () => resolve(false));
      return;
    }

    const script = document.createElement("script");
    script.id = RAZORPAY_SCRIPT_ID;
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

const DonateMoney = () => {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const handleDonate = async (event) => {
    event.preventDefault();

    const numericAmount = Number(amount);

    if (!numericAmount || numericAmount <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }

    setLoading(true);

    try {
      const scriptLoaded = await loadRazorpayScript();

      if (!scriptLoaded) {
        throw new Error("Failed to load Razorpay Checkout");
      }

      const { data } = await axios.post(`${BASE_URL}/api/razorpay/create-order`, {
        amount: numericAmount,
      });

      const options = {
        key: data.key_id,
        amount: data.amount,
        currency: data.currency,
        name: "ResQNet",
        description: "Disaster relief donation",
        order_id: data.order_id,
        handler: async (response) => {
          try {
            await axios.post(`${BASE_URL}/api/razorpay/verify-payment`, {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });

            toast.success("Donation successful! Thank you for your generosity.");
            setAmount("");
          } catch (error) {
            const message =
              error?.response?.data?.message ||
              error?.message ||
              "Payment verification failed";
            toast.error(message);
          }
        },
        prefill: {
          name: "",
          email: "",
          contact: "",
        },
        theme: {
          color: "#0f766e",
        },
        modal: {
          ondismiss: () => {
            toast.info("Payment cancelled");
          },
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Unable to start payment";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row justify-center md:justify-between">
      <div className="w-full md:w-1/2 p-4 md:pr-8">
        <img src="/svg.svg" alt="Donation illustration" className="w-full" />
      </div>
      <div className="w-full md:w-1/2 p-4">
        <div className="max-w-md mx-auto">
          <h2 className="text-2xl font-bold mb-4">Donate Money</h2>
          <form onSubmit={handleDonate} className="flex flex-col gap-4">
            <div>
              <Label htmlFor="amount">Amount:</Label>
              <TextInput
                type="number"
                id="amount"
                min="1"
                step="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter donation amount"
              />
            </div>
            <Button color="success" type="submit" disabled={loading}>
              {loading ? "Processing..." : "Donate"}
            </Button>
          </form>
          <Button
            color="primary"
            className="flex items-center mb-4 mt-4"
            onClick={() => window.history.back()}
            type="button"
          >
            Back
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DonateMoney;
