"use client";

import { useEffect, useState } from "react";
import CountdownTimer from "./CountdownTimer";
import { claimCommitment, formatEther } from "@/utils/ethers";
import { ethers } from "ethers";

export default function CommitmentCard({ commitment, id, account, onClaimSuccess }) {
  const [isClaiming, setIsClaiming] = useState(false);
  const [error, setError] = useState(null);
  const [isClaimable, setIsClaimable] = useState(false);

  useEffect(() => {
    const checkClaimable = () => {
      const unlockTime = Number(commitment.unlockTime);
      const now = Math.floor(Date.now() / 1000);
      setIsClaimable(!commitment.claimed && now >= unlockTime);
    };

    checkClaimable();
    const interval = setInterval(checkClaimable, 1000);
    return () => clearInterval(interval);
  }, [commitment]);

  const handleClaim = async () => {
    if (!window.ethereum) {
      setError("MetaMask not found");
      return;
    }

    setIsClaiming(true);
    setError(null);

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      await claimCommitment(signer, id);
      setIsClaiming(false);
      onClaimSuccess && onClaimSuccess();
    } catch (err) {
      setError(err.message || "Failed to claim commitment");
      setIsClaiming(false);
    }
  };

  const isOwner = account?.toLowerCase() === commitment.user?.toLowerCase();

  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg border border-gray-700 p-6 hover:border-blue-500 transition">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-white">{commitment.goal}</h3>
          <p className="text-sm text-gray-400 mt-1">ID: {id}</p>
        </div>
        {commitment.claimed && (
          <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-semibold">
            Claimed
          </span>
        )}
        {isClaimable && !commitment.claimed && (
          <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-xs font-semibold">
            Ready
          </span>
        )}
      </div>

      <div className="bg-gray-700/50 rounded-lg p-4 mb-4">
        <div className="text-sm text-gray-400 mb-1">Locked Amount</div>
        <div className="text-2xl font-bold text-blue-400">
          {formatEther(commitment.amount)} MNT
        </div>
      </div>

      <div className="mb-4">
        <CountdownTimer
          unlockTime={commitment.unlockTime}
          isClaimed={commitment.claimed}
          showIfClaimed={true}
        />
      </div>

      <div className="text-sm text-gray-400 mb-4">
        <p>Your: {isOwner ? "✓" : "✗"}</p>
      </div>

      {error && (
        <div className="bg-red-500/20 border border-red-500 text-red-400 text-sm p-2 rounded mb-3">
          {error}
        </div>
      )}

      {isOwner && !commitment.claimed && isClaimable && (
        <button
          onClick={handleClaim}
          disabled={isClaiming}
          className="w-full py-2 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white font-semibold rounded-lg disabled:opacity-50 transition"
        >
          {isClaiming ? "Claiming..." : "Claim Commitment"}
        </button>
      )}

      {!isOwner && (
        <div className="text-center text-sm text-gray-400 py-2 bg-gray-700/30 rounded">
          Not your commitment
        </div>
      )}

      {commitment.claimed && (
        <div className="text-center text-sm text-green-400 py-2 bg-green-500/10 rounded">
          Successfully claimed ✓
        </div>
      )}
    </div>
  );
}
