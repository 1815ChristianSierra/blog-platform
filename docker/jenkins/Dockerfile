FROM jenkins/jenkins:lts-jdk21

USER root

# Herramientas que usarán los pipelines: Docker CLI + Compose (hablan con el
# Docker del equipo por el socket) y Node 22 (mismo que el proyecto). Git ya viene.
RUN apt-get update \
 && apt-get install -y --no-install-recommends ca-certificates curl gnupg \
 && install -m 0755 -d /etc/apt/keyrings \
 && curl -fsSL https://download.docker.com/linux/debian/gpg -o /etc/apt/keyrings/docker.asc \
 && echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/debian $(. /etc/os-release && echo $VERSION_CODENAME) stable" > /etc/apt/sources.list.d/docker.list \
 && curl -fsSL https://deb.nodesource.com/setup_22.x | bash - \
 #&& apt-get install -y --no-install-recommends docker-ce-cli docker-compose-plugin nodejs \
 && apt-get install -y --no-install-recommends docker-ce-cli docker-compose-plugin docker-buildx-plugin nodejs \
 && rm -rf /var/lib/apt/lists/*

USER jenkins

# Plugins instalados al construir la imagen (no desde la interfaz)
COPY plugins.txt /usr/share/jenkins/ref/plugins.txt
RUN jenkins-plugin-cli --plugin-file /usr/share/jenkins/ref/plugins.txt