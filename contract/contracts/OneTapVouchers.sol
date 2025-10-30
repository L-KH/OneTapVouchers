// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title OneTapVouchers
 * @dev Cash-like, offline-first vouchers using commit-reveal scheme
 * Issuers pre-fund escrow and commit code hashes. Merchants redeem by revealing codes.
 */
contract OneTapVouchers {
    struct Batch {
        address issuer;
        uint256 faceValue; // in wei
        uint256 expiresAt; // unix timestamp
        uint256 funded; // total escrowed HBAR
        uint256 redeemed; // total paid out
        bool merchantAllowlistOn;
    }

    mapping(uint256 => Batch) public batches;
    mapping(uint256 => mapping(bytes32 => bool)) public committed; // hash(code) => true if registered
    mapping(uint256 => mapping(bytes32 => bool)) public used; // hash(code) => true if redeemed
    mapping(uint256 => mapping(address => bool)) public merchantAllowed; // optional allowlist
    
    uint256 public nextBatchId = 1;

    event BatchCreated(
        uint256 indexed batchId,
        address indexed issuer,
        uint256 faceValue,
        uint256 expiresAt,
        bool merchantAllowlistOn
    );
    
    event EscrowFunded(
        uint256 indexed batchId,
        uint256 amount,
        uint256 totalFunded
    );
    
    event CommitmentsAdded(
        uint256 indexed batchId,
        uint256 count
    );
    
    event MerchantAllowlistUpdated(
        uint256 indexed batchId,
        address merchant,
        bool allowed
    );
    
    event Redeemed(
        uint256 indexed batchId,
        address indexed merchant,
        bytes32 codeHash,
        uint256 value
    );
    
    event Withdrawn(
        uint256 indexed batchId,
        address indexed issuer,
        uint256 amount
    );

    /**
     * @dev Create a new voucher batch
     * @param faceValue Value per voucher in wei
     * @param expiresAt Unix timestamp when batch expires
     * @param merchantAllowlistOn Whether to restrict redemption to allowed merchants
     * @return batchId The ID of the created batch
     */
    function createBatch(
        uint256 faceValue,
        uint256 expiresAt,
        bool merchantAllowlistOn
    ) external returns (uint256 batchId) {
        require(faceValue > 0, "Face value must be greater than 0");
        require(expiresAt > block.timestamp, "Expiry must be in the future");
        
        batchId = nextBatchId++;
        
        batches[batchId] = Batch({
            issuer: msg.sender,
            faceValue: faceValue,
            expiresAt: expiresAt,
            funded: 0,
            redeemed: 0,
            merchantAllowlistOn: merchantAllowlistOn
        });
        
        emit BatchCreated(batchId, msg.sender, faceValue, expiresAt, merchantAllowlistOn);
    }

    /**
     * @dev Fund the escrow for a batch
     * @param batchId The batch to fund
     */
    function fundBatch(uint256 batchId) external payable {
        require(batches[batchId].issuer != address(0), "Batch does not exist");
        require(msg.sender == batches[batchId].issuer, "Only issuer can fund batch");
        require(msg.value > 0, "Must send HBAR to fund batch");
        
        batches[batchId].funded += msg.value;
        
        emit EscrowFunded(batchId, msg.value, batches[batchId].funded);
    }

    /**
     * @dev Add code commitments to a batch
     * @param batchId The batch to add commitments to
     * @param commitments Array of keccak256(code) hashes
     */
    function addCommitments(uint256 batchId, bytes32[] memory commitments) external {
        require(batches[batchId].issuer != address(0), "Batch does not exist");
        require(msg.sender == batches[batchId].issuer, "Only issuer can add commitments");
        require(commitments.length > 0, "Must provide at least one commitment");
        
        for (uint256 i = 0; i < commitments.length; i++) {
            require(commitments[i] != bytes32(0), "Invalid commitment");
            require(!committed[batchId][commitments[i]], "Commitment already exists");
            committed[batchId][commitments[i]] = true;
        }
        
        emit CommitmentsAdded(batchId, commitments.length);
    }

    /**
     * @dev Set merchant allowlist status
     * @param batchId The batch to modify
     * @param merchant The merchant address
     * @param allowed Whether the merchant is allowed
     */
    function setMerchantAllowed(uint256 batchId, address merchant, bool allowed) external {
        require(batches[batchId].issuer != address(0), "Batch does not exist");
        require(msg.sender == batches[batchId].issuer, "Only issuer can manage allowlist");
        require(batches[batchId].merchantAllowlistOn, "Allowlist not enabled for this batch");
        
        merchantAllowed[batchId][merchant] = allowed;
        
        emit MerchantAllowlistUpdated(batchId, merchant, allowed);
    }

    /**
     * @dev Redeem a voucher by revealing the code
     * @param batchId The batch containing the voucher
     * @param code The original code (preimage)
     */
    function redeem(uint256 batchId, string memory code) external {
        Batch storage batch = batches[batchId];
        require(batch.issuer != address(0), "Batch does not exist");
        require(block.timestamp <= batch.expiresAt, "Batch has expired");
        
        bytes32 codeHash = keccak256(bytes(code));
        require(committed[batchId][codeHash], "Code not committed");
        require(!used[batchId][codeHash], "Code already redeemed");
        
        if (batch.merchantAllowlistOn) {
            require(merchantAllowed[batchId][msg.sender], "Merchant not allowed");
        }
        
        require(
            batch.funded - batch.redeemed >= batch.faceValue,
            "Insufficient escrow funds"
        );
        
        used[batchId][codeHash] = true;
        batch.redeemed += batch.faceValue;
        
        // Transfer face value to merchant
        payable(msg.sender).transfer(batch.faceValue);
        
        emit Redeemed(batchId, msg.sender, codeHash, batch.faceValue);
    }

    /**
     * @dev Withdraw remaining escrow after batch expiry
     * @param batchId The batch to withdraw from
     */
    function withdrawRemainder(uint256 batchId) external {
        Batch storage batch = batches[batchId];
        require(batch.issuer != address(0), "Batch does not exist");
        require(msg.sender == batch.issuer, "Only issuer can withdraw");
        require(block.timestamp > batch.expiresAt, "Batch not yet expired");
        
        uint256 remainder = batch.funded - batch.redeemed;
        require(remainder > 0, "No funds to withdraw");
        
        batch.funded = batch.redeemed;
        
        payable(batch.issuer).transfer(remainder);
        
        emit Withdrawn(batchId, batch.issuer, remainder);
    }

    /**
     * @dev Get batch details
     * @param batchId The batch ID
     * @return issuer The batch issuer
     * @return faceValue Value per voucher
     * @return expiresAt Expiry timestamp
     * @return funded Total funded amount
     * @return redeemed Total redeemed amount
     * @return merchantAllowlistOn Whether allowlist is enabled
     */
    function getBatch(uint256 batchId) external view returns (
        address issuer,
        uint256 faceValue,
        uint256 expiresAt,
        uint256 funded,
        uint256 redeemed,
        bool merchantAllowlistOn
    ) {
        Batch memory batch = batches[batchId];
        return (
            batch.issuer,
            batch.faceValue,
            batch.expiresAt,
            batch.funded,
            batch.redeemed,
            batch.merchantAllowlistOn
        );
    }

    /**
     * @dev Check if a code is committed for a batch
     * @param batchId The batch ID
     * @param code The code to check
     * @return true if the code is committed
     */
    function isCodeCommitted(uint256 batchId, string memory code) external view returns (bool) {
        bytes32 codeHash = keccak256(bytes(code));
        return committed[batchId][codeHash];
    }

    /**
     * @dev Check if a code has been used
     * @param batchId The batch ID
     * @param code The code to check
     * @return true if the code has been redeemed
     */
    function isCodeUsed(uint256 batchId, string memory code) external view returns (bool) {
        bytes32 codeHash = keccak256(bytes(code));
        return used[batchId][codeHash];
    }
}
