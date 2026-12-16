FROM quay.io/ukhomeofficedigital/hof-nodejs:24.23.0_1-alpine@sha256:64faaac7c1a06035f39330835ffce0f20abf222ccb51d66db779f776ee1489db

USER root

# Setup nodejs group & nodejs user
RUN addgroup --system nodejs --gid 998 && \
  adduser --system nodejs --uid 999 --home /app/ && \
  chown -R 999:998 /app/

USER 999

WORKDIR /app
