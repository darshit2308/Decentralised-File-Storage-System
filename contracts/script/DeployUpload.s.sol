// SPDX-License-Identifier: MIT
pragma solidity ^0.8.26;

import "../lib/forge-std/src/Script.sol";
import {Upload} from '../src/Upload.sol';

/// @notice This script deploys the Upload contract
contract DeployUpload is Script {
    function run() external {
        // Start broadcasting Transactions
        vm.startBroadcast();
        Upload upload = new Upload(); // creating an instance of the Upload contract
        console.log("Deployed the Upload contract at ", address(upload));
        vm.stopBroadcast();


    }
}