# CloudOps Todo Application

A containerized React Todo application built to demonstrate a GitOps delivery workflow using Docker, CircleCI, Amazon EKS, and Argo CD.

## Architecture

![EKS GitOps architecture](architecture.gif)

## Features

- Add, edit, and delete Todo items
- Multi-stage Docker build
- Nginx production image
- CircleCI image build and push workflow
- Manifest-repository update for GitOps deployment
- Argo CD-ready continuous delivery path to Amazon EKS

## Tech Stack

- React and React Bootstrap
- Docker and Nginx
- CircleCI
- Amazon EKS
- Argo CD and GitOps

## Run Locally

```bash
npm install
npm start
```

## Test and Build

```bash
npm test -- --watchAll=false
npm run build
docker build -t todo-app .
```

## CircleCI Configuration

Configure these environment variables in CircleCI:

```text
DOCKER_USERNAME
DOCKER_PASSWORD
GITHUB_USERNAME
GITHUB_EMAIL
GITHUB_MANIFEST_REPO
GITHUB_PERSONAL_TOKEN
```

`GITHUB_MANIFEST_REPO` should use the `owner/repository` format. The pipeline builds and pushes a versioned Docker image, updates the Kubernetes deployment image tag in the manifest repository, and lets Argo CD synchronize the change to the cluster.
