// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "forge-std/Script.sol";
import "../EarlyBaseTierNFT.sol";

contract DeployScript is Script {
    function run() external {
        // Get deployer private key from environment
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");

        // Base URI for metadata (update with your IPFS/hosting URL)
        string memory baseURI = vm.envOr("BASE_URI", string("https://earlybase.app/api/metadata/"));

        vm.startBroadcast(deployerPrivateKey);

        // Deploy the contract
        EarlyBaseTierNFT nft = new EarlyBaseTierNFT(baseURI);

        console.log("EarlyBaseTierNFT deployed to:", address(nft));

        vm.stopBroadcast();
    }
}
