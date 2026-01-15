"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import WalletConnect from "@/components/WalletConnect";

export default function Home() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
      {/* Navigation */}
      <nav className="border-b border-gray-700 bg-gray-900/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🔐</span>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
              ProofVault
            </h1>
          </div>
          <WalletConnect />
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Put Money Where Your <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">Promise</span> Is
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Lock your tokens. Set your goals. Prove yourself. Unlock your future.
          </p>
          <p className="text-lg text-gray-400 mb-8">
            Make commitments that matter with on-chain accountability
          </p>
          <button
            onClick={() => router.push("/create")}
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-bold rounded-lg text-lg transition transform hover:scale-105"
          >
            Make Your First Commitment →
          </button>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg border border-gray-700 p-8 hover:border-blue-500 transition">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-bold text-white mb-3">Lock Your Commitment</h3>
            <p className="text-gray-400">
              Stake tokens on your goal. Whether it's learning, fitness, or savings, put real money behind your promise.
            </p>
          </div>

          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg border border-gray-700 p-8 hover:border-blue-500 transition">
            <div className="text-4xl mb-4">⏳</div>
            <h3 className="text-xl font-bold text-white mb-3">Wait Your Duration</h3>
            <p className="text-gray-400">
              Set your timeline: 7 days, 30 days, 365 days. The blockchain ensures fair accountability.
            </p>
          </div>

          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg border border-gray-700 p-8 hover:border-blue-500 transition">
            <div className="text-4xl mb-4">✨</div>
            <h3 className="text-xl font-bold text-white mb-3">Prove & Claim</h3>
            <p className="text-gray-400">
              After the deadline, claim your tokens back. You proved your commitment!
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-3 gap-8 mt-20 bg-gray-800/50 rounded-lg border border-gray-700 p-12">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-400">∞</div>
            <p className="text-gray-400 mt-2">Unlimited Commitments</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-400">24/7</div>
            <p className="text-gray-400 mt-2">Always Accessible</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-400">100%</div>
            <p className="text-gray-400 mt-2">On-Chain Verified</p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center bg-gradient-to-r from-blue-600/20 to-blue-500/20 border border-blue-500/50 rounded-lg p-12">
          <h3 className="text-2xl font-bold text-white mb-4">Ready to Prove Your Commitment?</h3>
          <p className="text-gray-300 mb-8">
            Create your first commitment today and join others who are putting their money where their promises are.
          </p>
          <Link href="/create">
            <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition">
              Start Creating →
            </button>
          </Link>
        </div>

        {/* Footer Links */}
        <div className="mt-20 grid md:grid-cols-2 gap-8">
          <Link href="/vault">
            <div className="bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg p-6 transition cursor-pointer">
              <h4 className="text-lg font-bold text-white mb-2">📦 My Vault</h4>
              <p className="text-gray-400">View and manage all your commitments</p>
            </div>
          </Link>
          <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
            <h4 className="text-lg font-bold text-white mb-2">🔗 About ProofVault</h4>
            <p className="text-gray-400">Deployed on Mantle testnet for accountability</p>
          </div>
        </div>
      </div>
    </main>
  );
}
