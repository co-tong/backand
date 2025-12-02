FROM python:3.14-slim

# 환경 변수 설정
ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1 \
    PIP_NO_CACHE_DIR=1 \
    PIP_DISABLE_PIP_VERSION_CHECK=1 \
    POETRY_VIRTUALENVS_CREATE=false \
    POETRY_VERSION=1.8.3

# 시스템 패키지 업데이트 및 필수 도구 설치
RUN apt-get update && apt-get install -y \
    git \
    curl \
    build-essential \
    vim \
    wget \
    # Node.js 설치를 위한 사전 요구사항
    ca-certificates \
    gnupg

# Node.js 20.x LTS 설치 (commitlint, husky용)
# 참고: https://github.com/nodesource/distributions
RUN mkdir -p /etc/apt/keyrings \
    && curl -fsSL https://deb.nodesource.com/gpgkey/nodesource-repo.gpg.key \
    | gpg --dearmor -o /etc/apt/keyrings/nodesource.gpg \
    && echo "deb [signed-by=/etc/apt/keyrings/nodesource.gpg] https://deb.nodesource.com/node_20.x nodistro main" \
    | tee /etc/apt/sources.list.d/nodesource.list \
    && apt-get update \
    && apt-get install -y nodejs

# 작업 디렉토리 설정
WORKDIR /workspace

# vscode 사용자 생성 (선택사항이지만 권한 문제 방지)
# 참고: https://code.visualstudio.com/remote/advancedcontainers/add-nonroot-user
ARG USERNAME=vscode
ARG USER_UID=1000
ARG USER_GID=$USER_UID

RUN groupadd --gid $USER_GID $USERNAME \
    && useradd --uid $USER_UID --gid $USER_GID -m $USERNAME \
    && apt-get update \
    && apt-get install -y sudo \
    && echo $USERNAME ALL=\(root\) NOPASSWD:ALL > /etc/sudoers.d/$USERNAME \
    && chmod 0440 /etc/sudoers.d/$USERNAME \
    && rm -rf /var/lib/apt/lists/*

# vscode 사용자로 전환
USER $USERNAME

# uv 설치    
RUN curl -LsSf https://astral.sh/uv/install.sh | sh

# path 추가
ENV PATH="/home/$USERNAME/.local/bin:$PATH"

RUN uv python install 3.14

# 컨테이너 시작 시 실행될 명령 (기본값, 오버라이드 가능)
CMD ["/bin/bash"]