"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ethers } from "ethers";
import CommitmentCard from "@/components/CommitmentCard";
import WalletConnect from "@/components/WalletConnect";
import { getCommitmentCount, getCommitment } from "@/utils/ethers";

export default function VaultPage() {
  const router = useRouter();
  const [account, setAccount] = useState(null);
  const [commitments, setCommitments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [filter, setFilter] = useState("all"); // all, active, claimed

  useEffect(() => {
    setMounted(true);
    initializeVault();
  }, []);

  const initializeVault = async () => {
    try {
      if (window.ethereum) {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const accounts = await provider.listAccounts();
        if (accounts.length > 0) {
          const addr = accounts[0].address;
          setAccount(addr);
          await loadCommitments(addr);
        }
      }
    } catch (error) {
      console.error("Error initializing vault:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadCommitments = async (userAddress) => {
    try {
      const count = await getCommitmentCount();
      const loadedCommitments = [];

      for (let i = 0; i < count; i++) {
        try {
          const commitment = await getCommitment(i);
          // Only load commitments belonging to the user
          if (commitment.user.toLowerCase() === userAddress.toLowerCase()) {
            loadedCommitments.push({
              ...commitment,
              id: i,
            });
          }
        } catch (error) {
          console.error(`Error loading commitment ${i}:`, error);
        }
      }

      loadedCommitments.sort((a, b) => b.id - a.id);
      setCommitments(loadedCommitments);
    } catch (error) {
      console.error("Error loading commitments:", error);
    }
  };

  const handleClaimSuccess = async () => {
    // Reload commitments after successful claim
    if (account) {
      await loadCommitments(account);
    }
  };

  const filteredCommitments = commitments.filter((c) => {
    if (filter === "active") return !c.claimed;
    if (filter === "claimed") return c.claimed;
    return true;
  });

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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-4xl font-bold text-white">Your Vault</h2>
            <p className="text-gray-400 mt-2">
              {account
                ? `${filteredCommitments.length} ${filter} commitment${
                    filteredCommitments.length !== 1 ? "s" : ""
                  }`
                : "Connect your wallet to view commitments"}
            </p>
          </div>
          <button
            onClick={() => router.push("/create")}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition"
          >
            + New Commitment
          </button>
        </div>

        {!account ? (
          <div className="bg-orange-500/20 border border-orange-500 rounded-lg p-8 text-center">
            <p className="text-orange-400 font-semibold text-lg mb-4">
              Please connect your wallet to view your commitments
            </p>
            <button
              onClick={initializeVault}
              className="px-6 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-semibold transition"
            >
              Connect Wallet
            </button>
          </div>
        ) : (
          <>
            {/* Filter Tabs */}
            <div className="flex gap-4 mb-8 border-b border-gray-700 pb-4">
              {["all", "active", "claimed"].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 font-semibold transition capitalize ${
                    filter === f
                      ? "text-blue-400 border-b-2 border-blue-400"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {f === "all" && `All (${commitments.length})`}
                  {f === "active" && `Active (${commitments.filter(c => !c.claimed).length})`}
                  {f === "claimed" && `Claimed (${commitments.filter(c => c.claimed).length})`}
                </button>
              ))}
            </div>

            {/* Commitments Grid */}
            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-gray-400 text-lg">Loading commitments...</p>
              </div>
            ) : filteredCommitments.length === 0 ? (
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-12 text-center">
                <p className="text-gray-400 text-lg mb-4">
                  {filter === "all"
                    ? "No commitments yet. Create your first one!"
                    : `No ${filter} commitments.`}
                </p>
                {filter === "all" && (
                  <button
                    onClick={() => router.push("/create")}
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition"
                  >
                    Create Commitment
                  </button>
                )}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCommitments.map((commitment) => (
                  <CommitmentCard
                    key={commitment.id}
                    id={commitment.id}
                    commitment={commitment}
                    account={account}
                    onClaimSuccess={handleClaimSuccess}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
