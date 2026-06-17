# PharmChain — Blockchain-enabled Pharmaceutical Supply Chain Prototype

PharmChain is a frontend prototype for the report topic **Blockchain-enabled Pharmaceutical Supply Chain Management to Prevent Counterfeit Drugs**. The project demonstrates how a permissioned blockchain-based pharmaceutical traceability system can be presented through a working user interface.

> Important: this version is a **frontend simulation prototype**. It uses structured mock data to simulate blockchain transactions, drug batches, ownership transfers, cold-chain events, recall cases, compliance reports, and AI alerts. It is not yet connected to a live Hyperledger Fabric network.

## 1. Main Features

- Multi-role dashboard for PharmaOrg, DistributorOrg, WholesaleOrg, HospitalOrg, RegulatorOrg, and Patient.
- Drug registry and batch management.
- Serialized unit tracking.
- Shipment and ownership transfer monitoring.
- IoT-based cold-chain monitoring dashboard.
- Drug verification and dispensing support.
- Recall management workflow.
- Document/hash verification simulation.
- Regulatory audit and compliance dashboard.
- PharmaShield AI Agent for counterfeit-risk scoring and anomaly alerts.
- Analytics dashboard for transaction volume, throughput, risk trends, and compliance indicators.
- English/Vietnamese user guide.

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend user interface |
| Vite | Development and build tool |
| TypeScript | Type-safe data models and component logic |
| TailwindCSS | Styling and responsive layout |
| Recharts | Charts for analytics, risk scores, and cold-chain trends |
| Mock data services | Simulated blockchain, IoT, AI, recall, and compliance data |

## 3. Project Structure

```text
blockchain-pharmaceutical-supply-chain/
├── README.md
├── package.json
├── index.html
├── src/
│   ├── App.tsx
│   ├── components/
│   ├── context/
│   ├── data/
│   │   └── mockData.ts
│   ├── pages/
│   ├── services/
│   │   ├── blockchainService.ts
│   │   ├── complianceService.ts
│   │   ├── pharmaShieldRiskEngine.ts
│   │   └── prototypeApiService.ts
│   ├── types/
│   └── utils/
└── chaincode/
    ├── README.md
    └── pseudo-chaincode/
```

## 4. How to Run

A production single-file build is already included in `dist/index.html`. You can open it for quick viewing, or run the development server using the commands below.


Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```