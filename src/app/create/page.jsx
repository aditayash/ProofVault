"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { ethers } from "ethers";
import CreateForm from "@/components/CreateForm";
import WalletConnect from "@/components/WalletConnect";

export default function CreatePage() {
  const router = useRouter();
  const [account, setAccount] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    checkAccount();
  }, []);

  const checkAccount = async () => {
    try {
      if (window.ethereum) {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const accounts = await provider.listAccounts();
        if (accounts.length > 0) {
          setAccount(accounts[0].address);
        }
      }
    } catch (error) {
      console.error("Error checking account:", error);
    }
  };

  if (!mounted) return null;

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
      {/* Navigation */}
      <nav className="border-b border-gray-700 bg-gray-900/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push("/")}
              className="text-gray-400 hover:text-white transition"
            >
              ← Back
            </button>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🔐</span>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
                ProofVault
              </h1>
            </div>
          </div>
          <WalletConnect />
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            Create Your Commitment
          </h2>
          <p className="text-lg text-gray-400">
            Lock your tokens and make a promise you'll keep
          </p>
        </div>

        {!account ? (
          <div className="bg-orange-500/20 border border-orange-500 rounded-lg p-6 text-center">
            <p className="text-orange-400 font-semibold mb-4">
              Please connect your wallet to create a commitment
            </p>
            <button
              onClick={checkAccount}
              className="px-6 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-semibold transition"
            >
              Refresh Connection
            </button>
          </div>
        ) : (
          <CreateForm
            onSuccess={() => {
              setTimeout(() => {
                router.push("/vault");
              }, 2000);
            }}
          />
        )}
      </div>
    </main>
  );
}
