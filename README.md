# 🌱 Uridium — dApp DeFi de staking

[![Tests de contratos](https://github.com/virginiacastellano/uridium-web3-staking-dapp/actions/workflows/test.yml/badge.svg)](https://github.com/virginiacastellano/uridium-web3-staking-dapp/actions/workflows/test.yml)

![Solidity](https://img.shields.io/badge/Solidity-0.8.20-363636?style=flat-square&logo=solidity)
![OpenZeppelin](https://img.shields.io/badge/OpenZeppelin-v5-4E5EE4?style=flat-square&logo=openzeppelin&logoColor=white)
![Truffle](https://img.shields.io/badge/Truffle-Ganache-5E464D?style=flat-square)
![React](https://img.shields.io/badge/React-Redux-20232A?style=flat-square&logo=react)
![Web3.js](https://img.shields.io/badge/Web3.js-F16822?style=flat-square&logo=web3dotjs&logoColor=white)

Uridium es una aplicación descentralizada de **staking**: depositás tokens en un contrato inteligente, el protocolo los registra en la blockchain, recibís recompensas en un token propio (**URI**) y cuando querés retirás tu depósito completo, quedándote con las recompensas.

## 💡 Mi idea

Es un proyecto personal que inventé para **aprender cómo funciona un protocolo DeFi de punta a punta**: desde los contratos en Solidity hasta una interfaz web conectada a MetaMask que lee todo directamente de la blockchain.

Quería entender en la práctica cosas que en la teoría parecen simples: cómo se mueven los tokens entre contratos, cómo se controla quién puede hacer qué, cómo se frena un protocolo ante una emergencia y cómo un frontend escucha lo que pasa en la cadena en tiempo real.

## ⚙️ Cómo funciona

```mermaid
sequenceDiagram
    actor U as Usuaria
    participant T as mUSDT (token)
    participant B as DecentralBank
    participant R as URI (recompensa)
    actor M as Reward manager

    U->>T: approve(DecentralBank, monto)
    U->>B: depositTokens(monto)
    B->>T: transfiere mUSDT de la usuaria al banco
    M->>B: issueTokens()
    B->>R: envía URI a cada staker
    U->>B: unstakeTokens()
    B->>T: devuelve el depósito completo
```

## 📜 Contratos

| Contrato | Qué hace |
|---|---|
| `Tether.sol` | Token de prueba **mUSDT** (ERC-20 de OpenZeppelin) que se deposita en el protocolo |
| `URI.sol` | Token de recompensa **URI** (ERC-20 de OpenZeppelin) |
| `DecentralBank.sol` | El corazón del protocolo: guarda los depósitos, maneja los roles, emite eventos y reparte recompensas |

## 👥 Roles

- **Owner:** puede pausar el protocolo y designar al reward manager.
- **Reward manager:** reparte las recompensas con `issueTokens`.
- **Staker:** deposita, retira y recibe recompensas.

## 🖥️ Frontend

Una app en React + Redux + Web3.js que se conecta a MetaMask y muestra todo leído directamente de la blockchain: tu saldo de mUSDT, tus recompensas, cuánto tenés depositado, el total depositado en el protocolo (TVL), las recompensas repartidas y si el protocolo está activo o pausado. También tiene un feed de actividad que escucha los eventos `TokensDeposited`, `TokensUnstaked` y `RewardIssued`.

## 🔐 Seguridad

En la revisión de 2026 le hice estas mejoras al contrato principal:

- **Checks-Effects-Interactions en `unstakeTokens`:** el saldo se pone en cero *antes* de devolver los tokens, y no después.
- **`SafeERC20` de OpenZeppelin** en todas las transferencias, para que una transferencia fallida nunca pase desapercibida.
- **Salida garantizada:** con el protocolo pausado se bloquean los depósitos y las recompensas, pero cada usuaria **siempre puede retirar** su dinero.

### Limitaciones conocidas

Lo dejo por escrito porque es parte de aprender:

- `issueTokens` recorre a todos los stakers en un solo llamado. Con muchísimos usuarios se quedaría sin gas; en producción habría que repartir por lotes o usar un modelo donde cada usuaria reclame su recompensa.
- La recompensa es un porcentaje fijo del depósito y no depende del tiempo. Un protocolo real calcula recompensas por bloque o por segundo.
- El owner es una sola cuenta. En producción conviene una multifirma.

## ▶️ Cómo correrlo

1. Instalá Node.js y las dependencias:

```bash
npm install
```

2. Levantá Ganache en `http://127.0.0.1:7545`.
3. Desplegá los contratos:

```bash
truffle migrate --reset
```

4. Iniciá el frontend:

```bash
npm start
```

5. Conectá MetaMask a Ganache e importá la segunda cuenta, que recibe 100 mUSDT al desplegar.

## 🧪 Tests

```bash
truffle test
```

Cubren el despliegue, los roles, el ciclo completo de depósito, recompensa y retiro, la pausa de emergencia y la contabilidad del protocolo. Corren automáticamente en GitHub Actions con cada cambio.

## 🚀 Próximos pasos

- Migrar de Truffle (discontinuado) a Foundry o Hardhat.
- Recompensas calculadas en función del tiempo.
- Desplegar en la testnet Sepolia y publicar el frontend.
