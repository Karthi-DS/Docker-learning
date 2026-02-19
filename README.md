# Docker Learning Project

This is a comprehensive Docker learning project that demonstrates containerization concepts using a simple Node.js/Express application.

## Table of Contents

- [Overview](#overview)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Application Details](#application-details)
- [Docker Commands Reference](#docker-commands-reference)
- [Docker Concepts](#docker-concepts)

## Overview

This project teaches fundamental Docker concepts through hands-on examples. It includes a sample Node.js application that is containerized using Docker, along with documentation of essential Docker commands and concepts.

## Project Structure

```
.
├── README.md
├── commands.txt          # Docker commands reference
├── concepts.txt          # Docker concepts explanation
└── sample-app/
    ├── app.js            # Express.js application
    ├── Dockerfile        # Docker image configuration
    └── package.json      # Node.js dependencies
```

## Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop) installed on your machine
- Basic understanding of command line operations

## Quick Start

### 1. Build the Docker Image

Navigate to the project directory and build the Docker image:

```
bash
cd sample-app
docker build -t sample-app .
```

### 2. Run the Container

Run the container and map port 3000:

```
bash
docker run -d -p 3000:3000 --name my-app sample-app
```

### 3. Test the Application

Open your browser and visit:

```
http://localhost:3000
```

You should see: `Hello developer...`

### 4. View Logs

```
bash
docker logs my-app
```

### 5. Stop and Remove the Container

```
bash
docker stop my-app
docker rm my-app
```

## Application Details

### Sample App (Express.js)

A simple Express.js web server that:

- Listens on port 3000
- Returns "Hello developer..." on the root route `/`

**Key Files:**

- `app.js`: Main application file
- `package.json`: Dependencies (Express 5.2.1)
- `Dockerfile`: Container configuration

### Dockerfile Explanation

```
dockerfile
FROM node:lts-alpine3.22          # Base image (Node.js LTS on Alpine Linux)

COPY package.json /app/            # Copy package.json first (for caching)
COPY app.js /app/                 # Copy application file

WORKDIR /app                      # Set working directory

RUN npm install                   # Install dependencies

CMD [ "node", "app.js" ]          # Start the application
```

## Docker Commands Reference

### Container Management

| Command | Description |
|---------|-------------|
| `docker ps` | Show running containers |
| `docker ps -a` | Show all containers |
| `docker start containerId` | Start an existing container |
| `docker stop containerId` | Stop a running container |
| `docker logs containerId` | View container logs |
| `docker rm containerId` | Remove a container |

### Image Management

| Command | Description |
|---------|-------------|
| `docker images` | List local Docker images |
| `docker pull image` | Pull latest image from registry |
| `docker pull image:tag` | Pull image with specific tag |
| `docker build -t name:tag .` | Build an image from Dockerfile |

### Running Containers

| Command | Description |
|---------|-------------|
| `docker run image:tag` | Run container (implicitly pulls if needed) |
| `docker run -d image:tag` | Run container in detached mode |
| `docker run -p hostPort:containerPort image:tag` | Run with port mapping |
| `docker run --name containerName -d -p hostPort:containerPort image:tag` | Run with custom name and port mapping |

## Docker Concepts

### Containerization
- Solves compatibility issues for developers and teams
- Bundles services (PostgreSQL, Redis, etc.) together
- A running instance of an image is called a container

### Docker Hub
- Public registry for Docker images
- Provides official images for various services
- Default registry for `docker pull` commands

### Port Binding
- By default, containers run in an isolated Docker network
- Port binding exposes container ports to the host machine
- Format: `-p hostPort:containerPort`

### Docker Registries
- Services that provide storage for Docker images
- Contains collections of repositories
- Examples: Docker Hub, Google Container Registry, AWS ECR

### Docker Repository
- Collection of related images with the same name
- Different versions (tags) of the same image
- Example: `node:latest`, `node:18-alpine`, `node:20`

### Dockerfile
- Text file containing instructions to build a Docker image
- Uses simple syntax to define the image steps
- Each instruction creates a layer in the image

### Base Image
- The foundation image your image is built upon
- Specified in the `FROM` instruction
- Examples: `node:lts-alpine`, `python:3.9`, `ubuntu:22.04`

## Learning Path

This project is designed for beginners learning Docker. Here's a suggested learning path:

1. **Start**: Understand the basic Docker concepts in `concepts.txt`
2. **Practice**: Try the commands in `commands.txt`
3. **Build**: Modify the sample app and rebuild the container
4. **Experiment**: Add more features to the application
5. **Deploy**: Learn about Docker Compose for multi-container applications

## Additional Resources

- [Docker Official Documentation](https://docs.docker.com/)
- [Docker Hub](https://hub.docker.com/)
- [Node.js Docker Best Practices](https://nodejs.org/en/docs/guides/nodejs-docker-webapp/)


