# 🏦 Formation DApp Banking - XRPL & EVM Sidechain

Bienvenue dans cette formation complète sur le développement d'applications décentralisées (DApp) bancaires utilisant XRPL et l'EVM Sidechain ! Ce projet est un monorepo qui vous permettra d'apprendre les concepts fondamentaux du Web3 et de la blockchain.

## 📋 Vue d'ensemble du projet

Ce projet contient **3 applications principales** :

1. **🏦 Lending Contract** - Smart contract Solidity pour un système bancaire décentralisé
2. **💻 Lending Frontend** - Interface utilisateur React pour interagir avec le contrat
3. **⚡ XRPL Introduction** - Introduction aux fonctionnalités de base de XRPL

## 🚀 Installation et démarrage

### Prérequis
- Node.js (version 16 ou supérieure)
- npm ou yarn
- MetaMask installé dans votre navigateur
- Un compte XRPL testnet (pour la partie XRPL)

### Installation
```bash
# 1. Installer les dépendances du monorepo
npm install

# 2. Aller dans le dossier du contrat
cd apps/lending-contract

# 3. Installer les dépendances spécifiques au contrat
npm install
```

## 📚 Guide étape par étape

### Phase 1 : Configuration du Smart Contract

#### 1.1 Configuration de l'environnement
```bash
cd apps/lending-contract
```

1. **Créer le fichier `.env`** :
   - Copier `.env.example` vers `.env`
   - Ajouter votre clé privée MetaMask (tutoriel : [Comment exporter votre clé privée](https://support.metamask.io/hc/en-us/articles/360015289632-How-to-export-an-account-s-private-key))

2. **Configurer Hardhat** :
   - Modifier `hardhat.config.ts`
   - Ajouter le réseau XRPL avec :
     - `chainId: 1440002`
     - `url: "https://rpc-evm-sidechain.xrpl.org"`
     - `accounts: [process.env.PRIVATE_KEY]`
   - 💡 **Solution disponible** : `hardhat.config.solution.txt`

#### 1.2 Déploiement du contrat
```bash
# Compiler le contrat (optionnel)
npm run compile

# Déployer sur l'EVM Sidechain
npm run deploy
```

**Résultat** : Le contrat sera déployé et vous obtiendrez une adresse de contrat que vous pourrez vérifier sur [https://evm-sidechain.xrpl.org/address/{CONTRACT_ADDRESS}](https://evm-sidechain.xrpl.org/address/{CONTRACT_ADDRESS})

### Phase 2 : Développement de l'Interface Utilisateur

#### 2.1 Configuration du frontend
```bash
cd apps/lending-frontend
```

#### 2.2 Fonctionnalités à implémenter

Le frontend contient plusieurs composants à compléter :

1. **`deposit.tsx`** - Interface de dépôt de fonds
2. **`lend.tsx`** - Interface d'emprunt
3. **`repay.tsx`** - Interface de remboursement
4. **`home.page.tsx`** - Fonction de retrait (TODO à compléter)

**Fichiers de solution disponibles** :
- `deposit.solution.txt`
- `lend.solution.txt`
- `repay.solution.txt`

#### 2.3 Lancement de l'application
```bash
npm run dev
```

### Phase 3 : Introduction à XRPL

#### 3.1 Configuration XRPL
```bash
cd apps/xrpl-intro
```

#### 3.2 Fonctionnalités à implémenter

Compléter les fonctions dans :
- `src/transactions/` - Transactions XRPL
- `src/wallets.ts` - Gestion des portefeuilles
- `src/client.ts` - Configuration du client XRPL
- `src/index.ts` - Fichier principal

**Fichiers de solution disponibles** :
- `src/client.solution.txt`
- `src/wallets.solution.txt`
- `src/transactions/*.solution.txt`

## 🎯 Objectifs d'apprentissage

### Smart Contracts (Solidity)
- ✅ Comprendre la structure d'un contrat bancaire décentralisé
- ✅ Gérer les dépôts, prêts et remboursements
- ✅ Implémenter des modificateurs et des événements
- ✅ Déployer sur l'EVM Sidechain de XRPL

### Frontend Web3 (React + TypeScript)
- ✅ Intégrer MetaMask avec React
- ✅ Interagir avec des smart contracts
- ✅ Gérer les états de transaction
- ✅ Créer une interface utilisateur moderne

### XRPL Development
- ✅ Comprendre les bases de XRPL
- ✅ Gérer les portefeuilles et transactions
- ✅ Utiliser l'API XRPL
- ✅ Explorer les fonctionnalités avancées (NFTs, Escrows)

## 🛠️ Structure du projet

```
evm-banking-kryptoshpere-2024/
├── apps/
│   ├── lending-contract/          # Smart contract Solidity
│   │   ├── contracts/
│   │   │   └── SimpleBank.sol     # Contrat principal
│   │   ├── scripts/
│   │   │   └── deploy.ts          # Script de déploiement
│   │   └── hardhat.config.ts      # Configuration Hardhat
│   │
│   ├── lending-frontend/          # Interface React
│   │   ├── src/
│   │   │   ├── pages/             # Pages de l'application
│   │   │   ├── shared/contexts/   # Contextes React
│   │   │   └── contracts/         # Types TypeScript générés
│   │   └── package.json
│   │
│   └── xrpl-intro/                # Introduction XRPL
│       ├── src/
│       │   ├── transactions/      # Transactions XRPL
│       │   ├── methods/           # Méthodes API
│       │   └── helpers/           # Fonctions utilitaires
│       └── package.json
│
├── package.json                   # Configuration monorepo
└── turbo.json                     # Configuration Turborepo
```

## 🔧 Commandes utiles

```bash
# Développement (depuis la racine)
npm run dev

# Installation des dépendances
npm install

# Compilation du contrat
cd apps/lending-contract && npm run compile

# Déploiement du contrat
cd apps/lending-contract && npm run deploy

# Lancement du frontend
cd apps/lending-frontend && npm run dev
```

## 📖 Ressources d'apprentissage

- [Documentation XRPL](https://xrpl.org/)
- [Documentation Hardhat](https://hardhat.org/docs)
- [Documentation MetaMask](https://docs.metamask.io/)
- [Documentation React](https://react.dev/)
- [EVM Sidechain Explorer](https://evm-sidechain.xrpl.org/)

## 🎓 Prochaines étapes

1. **Commencer par le contrat** : Suivez les étapes de configuration et déployez votre premier smart contract
2. **Développer l'interface** : Implémentez les composants React pour interagir avec le contrat
3. **Explorer XRPL** : Découvrez les fonctionnalités avancées de XRPL
4. **Tester et itérer** : Utilisez les réseaux de test pour valider vos implémentations

## 🆘 Aide et support

- Les fichiers `.solution.txt` contiennent les solutions complètes
- Chaque application a son propre README détaillé
- N'hésitez pas à consulter la documentation officielle des technologies utilisées

---

**Bon développement ! 🚀**

*Cette formation vous permettra de maîtriser les concepts fondamentaux du développement Web3 et de créer vos propres applications décentralisées.*