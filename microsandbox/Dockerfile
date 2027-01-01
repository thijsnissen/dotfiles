FROM debian:latest

SHELL ["/bin/bash", "-euo", "pipefail", "-c"]

RUN export DEBIAN_FRONTEND=noninteractive; \
    apt-get update; \
    apt-get install -y --no-install-recommends \
      ca-certificates chromium curl docker-cli docker-compose docker.io fd-find git \
      libnss3-tools perl ripgrep unzip zip zsh; \
    apt-get clean && rm -rf /var/lib/apt/lists/*

RUN --mount=type=bind,source=.,target=/root/.dotfiles,ro \
    export PROFILE="${HOME}/.zshrc"; \
    touch "${PROFILE}"; \
    /root/.dotfiles/bin/dotfiles load --unsafe --steps sdkman nvm

RUN source "${HOME}/.nvm/nvm.sh"; \
    npm install -g @earendil-works/pi-coding-agent

RUN mkdir -p "${HOME}/.sbt"; \
    for suffix in jfrog new new-artifactory; do \
      ln -s "${HOME}/.sbt/.artifactory-credentials" "${HOME}/.sbt/.artifactory-credentials-${suffix}"; \
    done

RUN echo "alias wsbt='WARNINGS_AS_ERRORS=true sbt'" >> "${HOME}/.zshrc"

ENV JAVA_HOME=/root/.sdkman/candidates/java/current
ENV WEB_BROWSE_BROWSER_BIN=/usr/bin/chromium

# https://raw.githubusercontent.com/superradcompany/microsandbox/v0.8.7/scripts/msb-trust/msb-trust.sh
COPY microsandbox/msb-trust.sh /usr/local/bin/msb-trust.sh
