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