"use client";

import { useState, useEffect } from "react";
import { ethers } from "ethers";

export default function WalletConnect() {
  const [account, setAccount] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isWrongNetwork, setIsWrongNetwork] = useState(false);

  const MANTLE_CHAIN_ID = 5003;

  useEffect(() => {
    checkWalletConnection();
    if (window.ethereum) {
      window.ethereum.on("accountsChanged", handleAccountsChanged);
      window.ethereum.on("chainChanged", handleChainChanged);
    }
    return () => {
      if (window.ethereum) {
        window.ethereum.removeListener("accountsChanged", handleAccountsChanged);
        window.ethereum.removeListener("chainChanged", handleChainChanged);
      }
    };
  }, []);

  const checkWalletConnection = async () => {
    try {
      if (window.ethereum) {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const accounts = await provider.listAccounts();
        if (accounts.length > 0) {
          setAccount(accounts[0].address);
          await checkNetwork();
        }
      }
    } catch (error) {
      console.error("Error checking wallet:", error);
    }
  };

  const checkNetwork = async () => {
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const network = await provider.getNetwork();
      setIsWrongNetwork(Number(network.chainId) !== MANTLE_CHAIN_ID);
    } catch (error) {
      console.error("Error checking network:", error);
    }
  };

  const handleAccountsChanged = (accounts) => {
    setAccount(accounts.length > 0 ? accounts[0] : null);
  };

  const handleChainChanged = () => {
    checkNetwork();
  };

  const connectWallet = async () => {
    setIsConnecting(true);
    try {
      if (!window.ethereum) {
        alert("MetaMask is not installed!");
        return;
      }

      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });
      setAccount(accounts[0]);
      await checkNetwork();
    } catch (error) {
      console.error("Error connecting wallet:", error);
    } finally {
      setIsConnecting(false);
    }
  };

  const switchToMantle = async () => {
    try {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: "0x138b" }], // 5003 in hex
      });
      setIsWrongNetwork(false);
    } catch (error) {
      if (error.code === 4902) {
        // Chain not added, add it
        try {
          await window.ethereum.request({
            method: "wallet_addEthereumChain",
            params: [
              {
                chainId: "0x138b",
                chainName: "Mantle Testnet",
                nativeCurrency: { name: "MNT", symbol: "MNT", decimals: 18 },
                rpcUrls: ["https://rpc.testnet.mantle.xyz"],
                blockExplorerUrls: ["https://testnet.mantlescan.xyz"],
              },
            ],
          });
          setIsWrongNetwork(false);
        } catch (addError) {
          console.error("Error adding chain:", addError);
        }
      }
    }
  };

  return (
    <div className="flex items-center gap-3">
      {!account ? (
        <button
          onClick={connectWallet}
          disabled={isConnecting}
          className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold disabled:opacity-50 transition"
        >
          {isConnecting ? "Connecting..." : "Connect Wallet"}
        </button>
      ) : isWrongNetwork ? (
        <button
          onClick={switchToMantle}
          className="px-6 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-semibold transition"
        >
          Switch to Mantle
        </button>
      ) : (
        <div className="flex items-center gap-2 bg-gray-900 rounded-lg px-4 py-2">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span className="text-sm text-gray-300">
            {account.slice(0, 6)}...{account.slice(-4)}
          </span>
        </div>
      )}
    </div>
  );
}
