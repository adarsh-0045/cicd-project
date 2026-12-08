# Block 1: Node App and Dockerfile

## 1. Architecture Questions

### Which jobs run on GitHub-hosted runners and which on self-hosted runners?

GitHub-hosted runners typically perform CI tasks such as installing dependencies, running tests, building Docker images, and publishing images to a container registry.

Self-hosted runners typically perform CD tasks such as deploying the application to a private or self-managed Kubernetes cluster.

### Where does the image live between CI and CD?

The Docker image is stored in a container registry, from which the deployment pipeline can pull it.

### What triggers a rollback?

A failed deployment, unsuccessful rollout, or failed application health checks can trigger a rollback to a previous stable version when rollback logic is configured.

## 2. Docker Layer Caching

Docker reuses the cached npm ci layer because package.json and package-lock.json remain unchanged when only the application source code is modified.

## 3. Docker Image Details

- Image name: cicd-demo-app
- Image tag: local
- Base image: node:26.13.1-bookworm-slim
- Image size: [Enter actual image size]

## 4. Verification Results

- Automated tests: [Enter result]
- Docker image build: [Enter result]
- Docker health check: [Enter result]
- Health endpoint: [Enter HTTP status]
- Container user: [Enter whoami result]
# Block 2: Terraform and AWS EC2

## 1. Why does the security group use a self-referencing rule?

It allows communication between instances belonging to the same security group without exposing internal Kubernetes ports to the entire internet.

## 2. What does terraform.tfstate contain?

It contains resource IDs, IP addresses, infrastructure attributes and potentially sensitive information. Therefore, it should never be committed to GitHub.

## 3. What happens when user data changes?

Terraform plans to replace both EC2 instances because user_data_replace_on_change is set to true.

## 4. What should be improved for production?

- Restrict SSH and Kubernetes API access.
- Use encrypted remote Terraform state with locking.
- Use private subnets.
- Implement least-privilege IAM permissions.
- Enable HTTPS and monitoring.

## Infrastructure Details

- AWS region: us-east-1
- EC2 instances: 2
- Instance type: t3.medium
- Storage: 20 GB gp3 per instance
- Operating system: Ubuntu 26.04
- Infrastructure management: Terraform
- Authentication: SSH ED25519 key pair


# Block 3: k3s Cluster and Self-Hosted Runner

## Cluster Configuration

- Kubernetes distribution: k3s
- Pinned version: [Enter actual installed version]
- Server: adarsh-cicd-server
- Worker: adarsh-cicd-worker
- Runner label: k3s
- Cloud provider: AWS EC2

## Q1. Why does the worker join using the private IP?

The private IP allows communication within the AWS VPC, avoids unnecessary public internet traffic, and remains stable when the server is stopped and restarted.

## Q2. What is the purpose of the node token and CA certificate hash?

The node token authenticates joining nodes. The CA certificate hash allows a joining node to verify the identity of the cluster. An unauthorized person possessing the token could potentially join or compromise the cluster.

## Q3. What is the purpose of --tls-san?

It includes the server's public IP in the Kubernetes API server's TLS certificate. Without it, external kubectl connections could fail with an x509 certificate validation error.

## Q4. Why do we need a self-hosted runner?

The self-hosted runner executes deployment jobs on the cluster's server and can access its Kubernetes configuration. Unauthorized workflows could access cluster credentials, modify workloads or compromise the server.

## Q5. What improvements are needed for production?

- Use a private repository or isolated, restricted runners.
- Restrict SSH and Kubernetes API access.
- Give the deployment runner least-privilege Kubernetes RBAC permissions.
- Avoid using cluster-admin credentials for deployment jobs.
- Implement a highly available control plane.
- Use secure HTTPS ingress and centralized monitoring.

## Verification Results

- Server node status: [Actual result]
- Worker node status: [Actual result]
- Local kubectl connectivity: [Actual result]
- DNS and networking test: [Actual result]
- Traefik HTTP test: [Actual result]
- Self-hosted runner status: [Actual result]
- runner-check workflow: [Actual result]
:::