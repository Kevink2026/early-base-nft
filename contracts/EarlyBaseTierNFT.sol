// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC1155/ERC1155.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Strings.sol";

/**
 * @title EarlyBaseTierNFT
 * @dev ERC-1155 NFT contract for Early Base tiers
 *
 * Token IDs:
 * 1 - Insider Trader (0-30 days)
 * 2 - Unemployed Base Bro (31-90 days)
 * 3 - Serial Butt Sniffer (91-180 days)
 * 4 - Part-time Amazon Driver (181-360 days)
 * 5 - Chillhouse Staker (361+ days)
 */
contract EarlyBaseTierNFT is ERC1155, Ownable {
    using Strings for uint256;

    string public name = "Early Base Tier NFT";
    string public symbol = "EARLYBASED";

    // Base URI for metadata
    string private _baseURI;

    // Track if an address has minted a specific tier
    mapping(address => mapping(uint256 => bool)) public hasMinted;

    // Tier names for reference
    mapping(uint256 => string) public tierNames;

    event TierMinted(address indexed to, uint256 indexed tierId, string tierName);

    constructor(string memory baseURI_) ERC1155(baseURI_) Ownable(msg.sender) {
        _baseURI = baseURI_;

        // Initialize tier names
        tierNames[1] = "Insider Trader";
        tierNames[2] = "Unemployed Base Bro";
        tierNames[3] = "Serial Butt Sniffer";
        tierNames[4] = "Part-time Amazon Driver";
        tierNames[5] = "Chillhouse Staker";
    }

    /**
     * @dev Mint a tier NFT
     * @param to Address to mint to
     * @param tierId Tier ID (1-5)
     * @param amount Amount to mint (usually 1)
     * @param data Additional data
     */
    function mint(
        address to,
        uint256 tierId,
        uint256 amount,
        bytes memory data
    ) external {
        require(tierId >= 1 && tierId <= 5, "Invalid tier ID");
        require(!hasMinted[to][tierId], "Already minted this tier");

        hasMinted[to][tierId] = true;
        _mint(to, tierId, amount, data);

        emit TierMinted(to, tierId, tierNames[tierId]);
    }

    /**
     * @dev Admin mint function (for airdrops, etc.)
     */
    function adminMint(
        address to,
        uint256 tierId,
        uint256 amount,
        bytes memory data
    ) external onlyOwner {
        require(tierId >= 1 && tierId <= 5, "Invalid tier ID");
        _mint(to, tierId, amount, data);
        emit TierMinted(to, tierId, tierNames[tierId]);
    }

    /**
     * @dev Returns the URI for a token ID
     */
    function uri(uint256 tokenId) public view override returns (string memory) {
        require(tokenId >= 1 && tokenId <= 5, "Invalid token ID");
        return string(abi.encodePacked(_baseURI, tokenId.toString(), ".json"));
    }

    /**
     * @dev Update base URI
     */
    function setBaseURI(string memory newBaseURI) external onlyOwner {
        _baseURI = newBaseURI;
    }

    /**
     * @dev Check if address has minted a tier
     */
    function hasAddressMintedTier(address account, uint256 tierId) external view returns (bool) {
        return hasMinted[account][tierId];
    }

    /**
     * @dev Get all tiers minted by an address
     */
    function getTiersMintedBy(address account) external view returns (bool[5] memory) {
        bool[5] memory minted;
        for (uint256 i = 1; i <= 5; i++) {
            minted[i - 1] = hasMinted[account][i];
        }
        return minted;
    }
}
