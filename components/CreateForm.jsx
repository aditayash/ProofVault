"use client";

import { useState } from "react";
import { ethers } from "ethers";
import { createCommitment } from "@/utils/ethers";
import { COMMITMENT_DURATIONS, COMMITMENT_CATEGORIES } from "@/utils/constants";

export default function CreateForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    goal: "",
    category: "📚 Learning",
    durationDays: 30,
    amount: "0.01",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    setIsLoading(true);

    try {
      if (!window.ethereum) {
        throw new Error("MetaMask not found");
      }

      if (!formData.goal.trim()) {
        throw new Error("Please enter a commitment goal");
      }

      if (parseFloat(formData.amount) <= 0) {
        throw new Error("Amount must be greater than 0");
      }

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();

      await createCommitment(
        signer,
        formData.goal,
        parseInt(formData.durationDays),
        formData.amount
      );

      setSuccess(true);
      setFormData({
        goal: "",
        category: "📚 Learning",
        durationDays: 30,
        amount: "0.01",
      });

      setTimeout(() => {
        onSuccess && onSuccess();
      }, 2000);
    } catch (err) {
      setError(err.message || "Failed to create commitment");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-gray-800/50 p-8 rounded-lg border border-gray-700">
      {/* Category Selection */}
      <div>
        <label className="block text-sm font-semibold text-white mb-3">
          Category
        </label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
        >
          {COMMITMENT_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Goal Input */}
      <div>
        <label className="block text-sm font-semibold text-white mb-3">
          Your Commitment Goal
        </label>
        <input
          type="text"
          name="goal"
          value={formData.goal}
          onChange={handleChange}
          placeholder="e.g., Complete 50 pages of a book..."
          maxLength={100}
          className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition"
        />
        <p className="text-xs text-gray-400 mt-1">
          {formData.goal.length}/100 characters
        </p>
      </div>

      {/* Duration Selection */}
      <div>
        <label className="block text-sm font-semibold text-white mb-3">
          Lock Duration
        </label>
        <div className="grid grid-cols-4 gap-2">
          {COMMITMENT_DURATIONS.map((days) => (
            <button
              key={days}
              type="button"
              onClick={() =>
                setFormData((prev) => ({ ...prev, durationDays: days }))
              }
              className={`py-2 rounded-lg font-semibold transition ${
                formData.durationDays === days
                  ? "bg-blue-600 text-white border border-blue-500"
                  : "bg-gray-700 text-gray-300 border border-gray-600 hover:border-blue-500"
              }`}
            >
              {days}d
            </button>
          ))}
        </div>
      </div>

      {/* Amount Input */}
      <div>
        <label className="block text-sm font-semibold text-white mb-3">
          Amount to Lock (MNT)
        </label>
        <input
          type="number"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          placeholder="0.01"
          step="0.001"
          min="0"
          className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition"
        />
        <p className="text-xs text-gray-400 mt-1">
          Minimum: 0.001 MNT | Maximum: depends on wallet
        </p>
      </div>

      {/* Summary */}
      <div className="bg-blue-600/10 border border-blue-500/50 rounded-lg p-4">
        <p className="text-sm text-gray-300">
          <span className="font-semibold">Summary:</span> Lock{" "}
          <span className="text-blue-400 font-bold">{formData.amount} MNT</span>{" "}
          for{" "}
          <span className="text-blue-400 font-bold">
            {formData.durationDays} days
          </span>
          . After that time, return to claim your tokens if you complete your goal!
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-500/20 border border-red-500 text-red-400 text-sm p-3 rounded">
          {error}
        </div>
      )}

      {/* Success Message */}
      {success && (
        <div className="bg-green-500/20 border border-green-500 text-green-400 text-sm p-3 rounded">
          ✓ Commitment created successfully! Redirecting...
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-bold rounded-lg disabled:opacity-50 transition text-lg"
      >
        {isLoading ? "Creating Commitment..." : "Lock & Commit"}
      </button>
    </form>
  );
}
