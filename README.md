# CI/CD experiment

A small Node HTTP app used to try out a CI/CD pipeline. No dependencies.

    npm run lint
    npm test
    npm run build
    npm start      # http://localhost:3000

## Pipeline

Every pull request runs lint and test, then build, then builds the container
image and smoke-tests it. A push to `main` also publishes that tested image,
then deploys it to Render:

    ghcr.io/praveenmalakar1/ci-cd-exp:sha-<full commit>   # use this to deploy or roll back
    ghcr.io/praveenmalakar1/ci-cd-exp:latest

To build the image locally:

    npm run build
    docker build -t app .
    docker run --rm -p 3000:3000 app

## Deploying to Render

The `deploy` job is skipped until these are set in the repository's
**Settings > Secrets and variables > Actions**:

- Secret `RENDER_DEPLOY_HOOK_URL`: from the Render service's Settings page
- Variable `RENDER_URL`: the service's address, such as `https://my-app.onrender.com`

The job passes only once `/health` on the live site reports the new commit.
To roll back, use Rollback in the Render dashboard, or revert the commit.
