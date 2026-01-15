"use client";

import { useState, useEffect } from "react";
import { getTimeRemaining } from "@/utils/ethers";

export default function CountdownTimer({ unlockTime, showIfClaimed = false, isClaimed = false }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isClaimable, setIsClaimable] = useState(false);

  useEffect(() => {
    const updateTimer = () => {
      const remaining = getTimeRemaining(unlockTime);
      setTimeLeft(remaining);
      setIsClaimable(remaining.days === 0 && remaining.hours === 0 && remaining.minutes === 0 && remaining.seconds === 0);
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [unlockTime]);

  if (isClaimed && !showIfClaimed) {
    return (
      <div className="text-center">
        <div className="text-2xl font-bold text-green-500">✓ Claimed</div>
      </div>
    );
  }

  if (isClaimable) {
    return (
      <div className="text-center">
        <div className="text-2xl font-bold text-yellow-500">⚡ Ready to Claim!</div>
      </div>
    );
  }

  return (
    <div className="text-center">
      <div className="text-sm text-gray-400 mb-2">Time Remaining</div>
      <div className="grid grid-cols-4 gap-2">
        <div className="bg-gray-800 rounded-lg p-2">
          <div className="text-xl font-bold text-blue-400">{timeLeft.days}</div>
          <div className="text-xs text-gray-400">Days</div>
        </div>
        <div className="bg-gray-800 rounded-lg p-2">
          <div className="text-xl font-bold text-blue-400">{timeLeft.hours}</div>
          <div className="text-xs text-gray-400">Hours</div>
        </div>
        <div className="bg-gray-800 rounded-lg p-2">
          <div className="text-xl font-bold text-blue-400">{timeLeft.minutes}</div>
          <div className="text-xs text-gray-400">Mins</div>
        </div>
        <div className="bg-gray-800 rounded-lg p-2">
          <div className="text-xl font-bold text-blue-400">{timeLeft.seconds}</div>
          <div className="text-xs text-gray-400">Secs</div>
        </div>
      </div>
    </div>
  );
}
