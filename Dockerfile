# Keep the image version aligned with @playwright/test in package-lock.json.
FROM mcr.microsoft.com/playwright:v1.65.1-noble

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

RUN mkdir -p /app/reports /app/custom-report /app/allure-results /app/allure-report /app/test-results \
    && chmod +x /app/docker-entrypoint.sh

ENV CI=true
ENV PLAYWRIGHT_BROWSERS_PATH=/ms-playwright

ENTRYPOINT ["/bin/sh", "/app/docker-entrypoint.sh"]
CMD ["all"]
