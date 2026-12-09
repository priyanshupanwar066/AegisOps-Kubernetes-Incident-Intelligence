# AegisOps-Kubernetes-Incident-Intelligence

# 🚀 AegisOps
### AI-Powered Incident Intelligence, Risk-Aware Remediation and Recovery Validation for Kubernetes-Based Cloud Applications

AegisOps is a Kubernetes-focused incident management prototype designed to detect application and infrastructure incidents, collect monitoring evidence, identify probable root causes, evaluate remediation risks, and validate application recovery.

The project demonstrates a controlled incident-response workflow by combining observability tools with rule-based incident intelligence and human-approved Kubernetes remediation.

---

## 📌 Project Overview

Modern cloud-native applications run across distributed Kubernetes environments. When failures occur, identifying the root cause and safely restoring application health can be challenging.

AegisOps addresses this challenge through an integrated workflow that connects monitoring, centralized logging, incident detection, probable Root Cause Analysis (RCA), risk-aware remediation, and recovery validation.

The project uses **Cartix**, a MERN-based e-commerce application, as its sample Kubernetes workload.

## 🎯 Key Features

- **Kubernetes Monitoring:** Monitors application and infrastructure health.
- **Metrics Collection:** Uses Prometheus to collect monitoring metrics.
- **Visualization:** Grafana dashboards provide visibility into system health.
- **Centralized Logging:** Grafana Alloy collects logs and Kubernetes events, while Loki stores and supports log queries.
- **Incident Detection:** Identifies incidents using predefined detection rules.
- **Root Cause Analysis:** Evaluates collected evidence to determine probable incident causes.
- **Risk-Aware Remediation:** Evaluates remediation requests before execution.
- **Human Approval:** Keeps remediation actions under controlled human approval.
- **Controlled Scaling:** Supports Kubernetes deployment scaling with configured replica limits.
- **Recovery Validation:** Checks deployment readiness and application HTTP health after remediation.

## 🏗️ System Architecture

```text
             Cartix Application
                     |
                     v
              Kubernetes (K3s)
                     |
          +----------+----------+
          |                     |
          v                     v
     Prometheus             Grafana Alloy
     (Metrics)              (Logs & Events)
          |                     |
          v                     v
       Grafana                 Loki
     (Dashboard)          (Log Storage)
          |                     |
          +----------+----------+
                     |
                     v
              AegisOps Service
                     |
          +----------+----------+
          |                     |
          v                     v
    Incident Detection    Evidence Analysis
          |                     |
          +----------+----------+
                     |
                     v
            Probable Root Cause
                Analysis
                     |
                     v
             Risk Evaluation
                     |
                     v
              Human Approval
                     |
                     v
          Controlled Remediation
                     |
                     v
           Recovery Validation
```

## 🔄 Incident Response Workflow

1. **Monitoring:** Collect application metrics, logs, and Kubernetes events.
2. **Evidence Collection:** Retrieve relevant monitoring evidence.
3. **Incident Detection:** Identify incidents using predefined rules.
4. **Root Cause Analysis:** Analyze available evidence to determine probable causes.
5. **Risk Evaluation:** Evaluate the proposed remediation action.
6. **Human Approval:** Require approval before executing controlled remediation.
7. **Remediation:** Execute the permitted Kubernetes deployment scaling action.
8. **Recovery Validation:** Verify deployment replica health and application HTTP availability.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Cloud Platform | AWS |
| Containerization | Docker |
| Orchestration | Kubernetes / K3s |
| Application | Cartix MERN Application |
| Backend | Node.js, Express.js, TypeScript |
| Metrics Monitoring | Prometheus |
| Visualization | Grafana |
| Log Collection | Grafana Alloy |
| Log Storage | Loki |
| Health Monitoring | Blackbox Exporter |

## 📂 Project Structure

```text
AegisOps/
│
├── src/
│   └── index.ts
│
├── dist/
├── node_modules/
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

*Note: The structure above represents the AegisOps service repository. Deployment manifests and monitoring configurations may be maintained separately.*

## ⚙️ Getting Started

### Prerequisites

- Node.js and npm
- Kubernetes cluster (K3s or another supported Kubernetes environment)
- Docker
- kubectl
- Prometheus and Grafana monitoring environment
- Loki and Grafana Alloy

### Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd AegisOps
```

### Install Dependencies

```bash
npm install
```

### Run in Development Mode

```bash
npm run dev
```

### Build the Application

```bash
npm run build
```

### Start the Application

```bash
npm start
```

Configure the required environment variables and Kubernetes access according to your deployment environment before running the service.

## 📸 Screenshots & Demonstration

Add actual project screenshots in this section.

| Component | Screenshot |
|---|---|
| Grafana Monitoring Dashboard | Add Grafana screenshot |
| Prometheus Metrics | Add Prometheus screenshot |
| Loki Logs and Kubernetes Events | Add Loki screenshot |
| AegisOps Health Endpoint | Add API screenshot |
| Incident Detection and RCA | Add incident response screenshot |
| Remediation Approval | Add approval screenshot |
| Recovery Validation | Add validation screenshot |

### 🎥 Project Demo

Add your screen-recorded project walkthrough here.

**Demo Video:** Add video link

## 🔐 Security Considerations

- Remediation actions are controlled through approval and policy checks.
- Kubernetes actions should follow least-privilege access principles.
- Never commit AWS credentials, private keys, Kubernetes configuration files, access tokens, or environment secrets.
- Configure environment-specific permissions before deployment.

## 🚀 Future Enhancements

- LLM-assisted Root Cause Analysis grounded in monitoring evidence.
- Service dependency graph and incident correlation.
- Persistent incident and audit storage.
- Authentication and role-based access control.
- Additional guarded remediation actions such as restart and rollback.
- Expanded failure-scenario testing and recovery performance evaluation.

## 🎓 Academic Project

**Project:** AegisOps  
**Course:** MCA Semester III – Capstone Project  
**University:** Bennett University  
**Course Code:** 2025CSET703

**Developed By:**
- Priyanshu
- Atul Panwar

**Project Guide:** Mr. Avishek Sinha

---

## ⭐ Project Objective

AegisOps demonstrates how observability, evidence-based incident analysis, risk-aware remediation, human approval, and recovery validation can work together to improve Kubernetes incident management.

**Building safer and more reliable cloud-native operations.**
