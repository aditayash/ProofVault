// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title ProofVault
 * @dev On-chain commitment vault
 */
contract ProofVault {

    struct Commitment {
        address user;
        string goal;
        uint256 amount;
        uint256 unlockTime;
        bool claimed;
    }

    uint256 public commitmentCount;
    mapping(uint256 => Commitment) public commitments;

    event CommitmentCreated(
        uint256 indexed id,
        address indexed user,
        uint256 amount,
        uint256 unlockTime
    );

    event CommitmentClaimed(
        uint256 indexed id,
        address indexed user,
        uint256 amount
    );

    // 🟢 Create a commitment by locking ETH/MNT
    function createCommitment(
        string calldata goal,
        uint256 durationDays
    ) external payable {
        require(msg.value > 0, "Must lock some value");
        require(durationDays > 0 && durationDays <= 365, "Invalid duration");

        uint256 unlockTime = block.timestamp + (durationDays * 1 days);

        commitments[commitmentCount] = Commitment({
            user: msg.sender,
            goal: goal,
            amount: msg.value,
            unlockTime: unlockTime,
            claimed: false
        });

        emit CommitmentCreated(
            commitmentCount,
            msg.sender,
            msg.value,
            unlockTime
        );

        commitmentCount++;
    }

    // 🟣 Claim locked funds after unlock time
    function claimCommitment(uint256 id) external {
        Commitment storage c = commitments[id];

        require(c.user == msg.sender, "Not your commitment");
        require(!c.claimed, "Already claimed");
        require(block.timestamp >= c.unlockTime, "Still locked");

        c.claimed = true;

        (bool success, ) = msg.sender.call{value: c.amount}("");
        require(success, "Transfer failed");

        emit CommitmentClaimed(id, msg.sender, c.amount);
    }

    // 🔍 Helper: check if commitment is claimable
    function isClaimable(uint256 id) external view returns (bool) {
        Commitment memory c = commitments[id];
        return (
            !c.claimed &&
            block.timestamp >= c.unlockTime
        );
    }

    // 🔍 Helper: get commitment details
    function getCommitment(uint256 id)
        external
        view
        returns (
            address user,
            string memory goal,
            uint256 amount,
            uint256 unlockTime,
            bool claimed
        )
    {
        Commitment memory c = commitments[id];
        return (
            c.user,
            c.goal,
            c.amount,
            c.unlockTime,
            c.claimed
        );
    }
}
