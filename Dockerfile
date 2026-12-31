# Packages the dist/ made by `npm run build`; run that first.
FROM node:24-alpine@sha256:deb5d6677935319519001805859a80efb24b45a7e9e291f574809f3b938eba6f
ENV NODE_ENV=production
WORKDIR /app
COPY dist/ ./
# Reported by /health, so a deploy can confirm which version is live.
ARG COMMIT_SHA=unknown
ENV COMMIT_SHA=$COMMIT_SHA
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
  CMD wget -q -O /dev/null "http://127.0.0.1:${PORT:-3000}/health" || exit 1
CMD ["node", "src/server.js"]
