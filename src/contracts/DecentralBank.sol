// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {IERC20} from '@openzeppelin/contracts/token/ERC20/IERC20.sol';
import {SafeERC20} from '@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol';
import './URI.sol';
import './Tether.sol';

contract DecentralBank {
    using SafeERC20 for IERC20;

    string public name = 'Uridium Finance';
    address public owner;
    address public rewardManager;
    bool public paused;
    Tether public tether;
    URI public uri;

    address[] public stakers;
    uint public totalStaked;
    uint public totalRewardsIssued;

    mapping(address => uint) public stakingBalance;
    mapping(address => bool) public hasStaked;
    mapping(address => bool) public isStaking;

    event TokensDeposited(address indexed staker, uint256 amount, uint256 totalStakedByUser);
    event TokensUnstaked(address indexed staker, uint256 amount);
    event RewardIssued(address indexed recipient, uint256 amount);
    event RewardManagerUpdated(address indexed newRewardManager);
    event Paused(address indexed account);
    event Unpaused(address indexed account);

    modifier onlyOwner() {
        require(msg.sender == owner, 'Only owner can perform this action');
        _;
    }

    modifier onlyRewardAdmin() {
        require(
            msg.sender == owner || msg.sender == rewardManager,
            'Only reward admin can perform this action'
        );
        _;
    }

    modifier whenNotPaused() {
        require(!paused, 'Protocol is paused');
        _;
    }

    constructor(URI _uri, Tether _tether) {
        uri = _uri;
        tether = _tether;
        owner = msg.sender;
        rewardManager = msg.sender;
        paused = false;
    }

    function setRewardManager(address _rewardManager) public onlyOwner {
        require(_rewardManager != address(0), 'Reward manager cannot be zero');
        rewardManager = _rewardManager;
        emit RewardManagerUpdated(_rewardManager);
    }

    function pause() public onlyOwner {
        paused = true;
        emit Paused(msg.sender);
    }

    function unpause() public onlyOwner {
        paused = false;
        emit Unpaused(msg.sender);
    }

    function depositTokens(uint _amount) public whenNotPaused {
        require(_amount > 0, 'amount cannot be 0');

        IERC20(address(tether)).safeTransferFrom(msg.sender, address(this), _amount);

        stakingBalance[msg.sender] = stakingBalance[msg.sender] + _amount;
        totalStaked = totalStaked + _amount;

        if(!hasStaked[msg.sender]) {
            stakers.push(msg.sender);
        }

        isStaking[msg.sender] = true;
        hasStaked[msg.sender] = true;

        emit TokensDeposited(msg.sender, _amount, stakingBalance[msg.sender]);
    }

    /// @notice Withdraw the full stake. Allowed even while paused, so users can always exit.
    function unstakeTokens() public {
        uint balance = stakingBalance[msg.sender];

        require(balance > 0, 'Staking balance must be above 0');

        // Checks-Effects-Interactions: update state before the external call
        stakingBalance[msg.sender] = 0;
        totalStaked = totalStaked - balance;
        isStaking[msg.sender] = false;

        IERC20(address(tether)).safeTransfer(msg.sender, balance);

        emit TokensUnstaked(msg.sender, balance);
    }

    function issueTokens() public onlyRewardAdmin whenNotPaused {
        for (uint i=0; i<stakers.length; i++) {
            address recipient = stakers[i];
            uint reward = stakingBalance[recipient] / 9;

            if(reward > 0) {
                totalRewardsIssued = totalRewardsIssued + reward;
                IERC20(address(uri)).safeTransfer(recipient, reward);
                emit RewardIssued(recipient, reward);
            }
        }
    }
}
