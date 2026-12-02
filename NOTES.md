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