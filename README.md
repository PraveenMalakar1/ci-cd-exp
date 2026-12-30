# CI/CD experiment

A small Node HTTP app used to try out a CI/CD pipeline. No dependencies.

    npm run lint
    npm test
    npm run build
    npm start      # http://localhost:3000

## Pipeline

Every pull request runs lint and test, then build, then builds the container
image and smoke-tests it. A push to `main` also publishes that tested image:

    ghcr.io/praveenmalakar1/ci-cd-exp:sha-<full commit>   # use this to deploy or roll back
    ghcr.io/praveenmalakar1/ci-cd-exp:latest

To build the image locally:

    npm run build
    docker build -t app .
    docker run --rm -p 3000:3000 app
