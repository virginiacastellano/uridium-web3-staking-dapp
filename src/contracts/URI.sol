// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract URI is ERC20 {
    uint256 private constant INITIAL_SUPPLY = 1000000 * 10 ** 18;

    constructor() ERC20("Uridium", "URI") {
        _mint(msg.sender, INITIAL_SUPPLY);
    }
}
