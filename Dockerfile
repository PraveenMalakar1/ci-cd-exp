# Packages the dist/ made by `npm run build`; run that first, on Linux.
# Debian-based to match the CI runner: dist/ holds native modules built for glibc, not Alpine.
FROM node:24-slim@sha256:57701ab7c5e907b8a28c043c4ae5dad66156fc2016bc05602f07d688cf2c0202
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1
# Docker sets HOSTNAME to the container ID; Next listens on it, so make it all interfaces.
ENV HOSTNAME=0.0.0.0
WORKDIR /app
COPY dist/ ./
# Reported by /health, so a deploy can confirm which version is live.
ARG COMMIT_SHA=unknown
ENV COMMIT_SHA=$COMMIT_SHA
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s \
  CMD ["node", "-e", "fetch(`http://127.0.0.1:${process.env.PORT || 3000}/health`).then(r => process.exit(r.ok ? 0 : 1), () => process.exit(1))"]
CMD ["node", "server.js"]
