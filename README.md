# Uridium DeFi Staking Protocol

Uridium is a local-first DeFi staking dApp built with Solidity, Truffle, Ganache, MetaMask and React. A user deposits `mUSDT`, the protocol tracks stake on-chain, a reward manager distributes `URI`, and the user can later withdraw principal while keeping rewards.

## Why This Project Matters

This project is designed as a portfolio-grade Web3 app. It combines:

- OpenZeppelin ERC20 token standards
- Solidity smart contracts with role-based controls
- On-chain metrics dashboard
- On-chain event feed
- Truffle migrations and automated tests
- React + Redux + Web3 frontend integration

## Stack

- Solidity `0.8.20`
- OpenZeppelin Contracts `ERC20`
- Truffle
- Ganache
- MetaMask
- React 17
- Redux
- Web3.js
- Tailwind CSS

## Smart Contracts

- `Tether.sol`: mock staking token (`mUSDT`) implemented with OpenZeppelin `ERC20`
- `URI.sol`: reward token (`URI`) implemented with OpenZeppelin `ERC20`
- `DecentralBank.sol`: protocol core that stores stakes, manages roles, emits events and distributes rewards

## Protocol Flow

1. User approves `mUSDT` spending with `approve`
2. User deposits with `depositTokens`
3. Protocol records stake and increases TVL
4. Reward manager executes `issueTokens`
5. User receives `URI`
6. User withdraws principal with `unstakeTokens`

## Roles

- `owner`: can pause the protocol and assign the reward manager
- `rewardManager`: can distribute rewards with `issueTokens`
- `staker`: can approve, deposit, withdraw and receive rewards

## On-Chain Metrics

The frontend reads these values directly from the blockchain:

- USDT Wallet
- URI Rewards
- Your Stake
- Protocol TVL
- Rewards Issued
- Protocol Status

## Events

The frontend activity feed consumes:

- `TokensDeposited`
- `TokensUnstaked`
- `RewardIssued`

## Local Setup

1. Install Node.js
2. Install dependencies:

```bash
npm install
```

3. Start Ganache at `http://127.0.0.1:7545`
4. Deploy contracts:

```bash
truffle migrate --reset
```

5. Start the frontend:

```bash
npm start
```

## Run Tests

```bash
truffle test .\test\uridiumFinance.tests.js
```

## Demo Flow

1. Connect MetaMask to Ganache
2. Use the customer account that receives `100 mUSDT`
3. Deposit `9 mUSDT`
4. Switch to the owner or reward manager
5. Execute `Airdrop`
6. Switch back to the customer account
7. Show the earned `1 URI`
8. Withdraw stake and show that principal returns while rewards remain

## Portfolio Notes

This repo demonstrates:

- migration from manual token logic to OpenZeppelin ERC20
- smart contract access control
- emergency pause design
- on-chain analytics and events in the UI
- automated protocol testing

## Screenshots

Add screenshots to `docs/screenshots/` before publishing your GitHub repo or LinkedIn post.
