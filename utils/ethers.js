import { ethers } from "ethers";
import { ProofVaultABI } from "@/contracts/ProofVaultABI";
import { CONTRACT_ADDRESS, MANTLE_TESTNET } from "./constants";

export const getProvider = () => {
  return new ethers.JsonRpcProvider(MANTLE_TESTNET.rpcUrls[0]);
};

export const getContractInstance = (signerOrProvider) => {
  return new ethers.Contract(CONTRACT_ADDRESS, ProofVaultABI, signerOrProvider);
};

export const createCommitment = async (signer, goal, durationDays, amount) => {
  try {
    const contract = getContractInstance(signer);
    const tx = await contract.createCommitment(goal, durationDays, {
      value: ethers.parseEther(amount),
    });
    const receipt = await tx.wait();
    return receipt;
  } catch (error) {
    console.error("Error creating commitment:", error);
    throw error;
  }
};

export const claimCommitment = async (signer, commitmentId) => {
  try {
    const contract = getContractInstance(signer);
    const tx = await contract.claimCommitment(commitmentId);
    const receipt = await tx.wait();
    return receipt;
  } catch (error) {
    console.error("Error claiming commitment:", error);
    throw error;
  }
};

export const getCommitment = async (commitmentId) => {
  try {
    // Use browser provider if available, otherwise use RPC
    let provider;
    if (typeof window !== "undefined" && window.ethereum) {
      provider = new ethers.BrowserProvider(window.ethereum);
    } else {
      provider = getProvider();
    }
    const contract = getContractInstance(provider);
    const commitment = await contract.getCommitment(commitmentId);
    return {
      user: commitment[0],
      goal: commitment[1],
      amount: commitment[2],
      unlockTime: commitment[3],
      claimed: commitment[4],
    };
  } catch (error) {
    console.error("Error fetching commitment:", error);
    // Use browser provider if available, otherwise use RPC
    let provider;
    if (typeof window !== "undefined" && window.ethereum) {
      provider = new ethers.BrowserProvider(window.ethereum);
    } else {
      provider = getProvider();
    }
  }
};

export const isClaimable = async (commitmentId) => {
  try {
    const provider = getProvider();
    const contract = getContractInstance(provider);
    return await contract.isClaimable(commitmentId);
  } catch (error) {
    console.error("Error checking if claimable:", error);
    throw error;
  }
};

export const getCommitmentCount = async () => {
  try {
    // Use browser provider if available, otherwise use RPC
    let provider;
    if (typeof window !== "undefined" && window.ethereum) {
      provider = new ethers.BrowserProvider(window.ethereum);
    } else {
      provider = getProvider();
    }
    const contract = getContractInstance(provider);
    const count = await contract.commitmentCount();
    return Number(count);
  } catch (error) {
    console.error("Error fetching commitment count:", error);
    throw error;
  }
};

export const formatEther = (value) => {
  try {
    return ethers.formatEther(value);
  } catch (error) {
    console.error("Error formatting ether:", error);
    return "0";
  }
};

export const parseEther = (value) => {
  try {
    return ethers.parseEther(value.toString());
  } catch (error) {
    console.error("Error parsing ether:", error);
    return "0";
  }
};

export const truncateAddress = (address) => {
  return `${address?.slice(0, 6)}...${address?.slice(-4)}`;
};

export const formatDate = (timestamp) => {
  return new Date(Number(timestamp) * 1000).toLocaleDateString();
};

export const getTimeRemaining = (unlockTime) => {
  const now = Math.floor(Date.now() / 1000);
  const remaining = Number(unlockTime) - now;

  if (remaining <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };

  const days = Math.floor(remaining / (24 * 3600));
  const hours = Math.floor((remaining % (24 * 3600)) / 3600);
  const minutes = Math.floor((remaining % 3600) / 60);
  const seconds = remaining % 60;

  return { days, hours, minutes, seconds };
};
