# Prime Video Clone — Cloud-Native GitOps & Observability on AWS EKS

An end-to-end, production-style deployment of a **Prime Video Clone** on **Amazon EKS** using **Terraform**, **ArgoCD (GitOps)**, **NGINX Ingress**, and **Prometheus + Grafana** for full cluster observability—secured with **EC2 IAM Roles** (zero static AWS keys on the workstation).

---

## Architecture Overview

```text
GitHub Repository (k8s/ manifests)
        │
        ▼  (Auto-Sync + Self-Heal + Prune)
   ArgoCD (GitOps)
        │
        ▼
Amazon EKS Cluster (v1.31 · AL2023 Nodes)
  ├── default namespace     → Prime Video Clone (2 Pods + ClusterIP + Readiness Probe)
  ├── argocd namespace      → ArgoCD GitOps Control Plane
  ├── monitoring namespace  → Prometheus + Grafana (kube-prometheus-stack)
  └── ingress-nginx         → NGINX Ingress Controller + AWS Load Balancer
                                        │
                                        ▼
                       GoDaddy DNS → AWS Route 53
              ┌─────────────────────────┼─────────────────────────┐
              ▼                         ▼                         ▼
       swap1771.xyz           argocd.swap1771.xyz      grafana.swap1771.xyz
    (Prime Video App)            (ArgoCD UI)            (Grafana Dashboards)
```
## Screenshots
<img width="1920" height="1080" alt="Screenshot (21)" src="https://github.com/user-attachments/assets/da7f93fe-5609-457f-bdcf-55293badc632" />
<img width="1920" height="1080" alt="Screenshot (22)" src="https://github.com/user-attachments/assets/eaefb360-e57f-40e4-9270-ac0dd85ab624" />
<img width="1920" height="1080" alt="Screenshot (23)" src="https://github.com/user-attachments/assets/fba074bc-48dd-4ee9-adc3-2a4ceb053a03" />

    
