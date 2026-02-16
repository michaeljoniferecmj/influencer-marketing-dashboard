# CI/CD Setup Guide - Influencer Marketing Dashboard

## 🎯 Overview

This guide will help you set up automated testing and deployment for your Influencer Marketing Dashboard using GitHub Actions and your Pipeline Monitor at https://pipeline.shuakipie.dev/

## 📊 What's Included

### GitHub Actions Workflows

```
.github/
├── workflows/
│   ├── pr-check.yml       # Quality checks on every PR
│   ├── ci.yml            # Continuous Integration (lint, test, build)
│   └── monitor-sync.yml  # Syncs workflow data to Pipeline Monitor
├── pull_request_template.md  # PR template
└── dependabot.yml        # Automated dependency updates
```

### Workflow Features

#### 1. **PR Quality Check** (`pr-check.yml`)

Runs automatically when you open or update a Pull Request:

- ✅ **Code Quality**: ESLint + Prettier + TypeScript checks
- 🏗️ **Build & Test**: Ensures your app builds successfully
- 🔒 **Security Scan**: NPM audit + secret detection
- 💬 **PR Comment**: Posts results summary as a comment

#### 2. **CI Pipeline** (`ci.yml`)

Runs on push to `main` or `develop`:

- 🔍 Linting and formatting validation
- 🧪 Test execution
- 🏗️ Production build
- 🔒 Security audit
- 📊 Sends metrics to Pipeline Monitor

#### 3. **Monitor Sync** (`monitor-sync.yml`)

Automatically sends workflow data to your Pipeline Monitor dashboard

---

## 🚀 Step-by-Step Setup

### Step 1: Install Prettier

```bash
npm install --save-dev prettier
```

### Step 2: Format Your Code (First Time)

```bash
# Format all files
npm run format

# Verify everything looks good
npm run format:check
```

### Step 3: Commit and Push CI/CD Configuration

```bash
git add .
git commit -m "chore: add CI/CD configuration with GitHub Actions"
git push origin main
```

### Step 4: Configure GitHub Secrets

Go to: `https://github.com/YOUR_USERNAME/YOUR_REPO/settings/secrets/actions`

Add the following secret:

| Secret Name           | Value                                                  | Description                       |
| --------------------- | ------------------------------------------------------ | --------------------------------- |
| `MONITOR_WEBHOOK_URL` | `https://pipeline.shuakipie.dev/api/webhooks/workflow` | Your Pipeline Monitor webhook URL |

> **Note:** `GITHUB_TOKEN` is automatically provided by GitHub Actions.

### Step 5: Test the CI/CD Pipeline

Create a test Pull Request:

```bash
# Create a feature branch
git checkout -b test/cicd-setup

# Make a small change
echo "# CI/CD Test" >> TEST.md

# Commit and push
git add TEST.md
git commit -m "test: verify CI/CD pipeline"
git push origin test/cicd-setup
```

Then:

1. Go to GitHub and create a Pull Request from `test/cicd-setup` to `main`
2. Watch the automated checks run!
3. Check your Pipeline Monitor at https://pipeline.shuakipie.dev/

### Step 6: Configure Pipeline Monitor (Optional)

If you haven't set up your Pipeline Monitor yet:

1. **Access your monitor**: https://pipeline.shuakipie.dev/
2. **Configure GitHub webhook** (for real-time updates):
   - Go to: `https://github.com/YOUR_USERNAME/YOUR_REPO/settings/hooks`
   - Click "Add webhook"
   - Payload URL: `https://pipeline.shuakipie.dev/api/webhooks/github`
   - Content type: `application/json`
   - Events: Select "Workflow runs" and "Workflow jobs"
   - Click "Add webhook"

---

## 📝 Available NPM Scripts

Your `package.json` now includes these scripts:

```json
{
  "scripts": {
    "dev": "next dev -p 3063", // Development server
    "build": "next build", // Production build
    "start": "next start", // Start production server
    "lint": "eslint", // Run ESLint
    "lint:fix": "eslint --fix", // Auto-fix linting issues
    "format": "prettier --write ...", // Format all files
    "format:check": "prettier --check ...", // Check formatting
    "type-check": "tsc --noEmit", // TypeScript validation
    "test": "echo \"No tests yet\"", // Tests (placeholder)
    "test:coverage": "echo \"No tests yet\"" // Test coverage (placeholder)
  }
}
```

---

## 🔄 PR Workflow

### Creating a Pull Request

```bash
# 1. Create feature branch from main
git checkout main
git pull origin main
git checkout -b feature/add-new-client

# 2. Make your changes
# ... edit files ...

# 3. Format and check your code
npm run format
npm run lint
npm run type-check
npm run build

# 4. Commit and push
git add .
git commit -m "feat: add new client configuration"
git push origin feature/add-new-client

# 5. Create PR on GitHub
# The PR template will auto-load with a checklist
```

### What Happens Next

1. **Automated Checks Run**:
   - Code quality (ESLint, Prettier, TypeScript)
   - Build verification
   - Security scan

2. **PR Comment Posted**:

   ```
   🚀 PR Quality Check Results

   | Check | Status |
   |-------|--------|
   | Code Quality | ✅ success |
   | Build & Test | ✅ success |
   | Security Scan | ✅ success |

   [View full pipeline →]
   [Monitor dashboard →]
   ```

3. **Review and Merge**:
   - If all checks pass ✅ → Ready to merge
   - If checks fail ❌ → Fix issues and push again

---

## 🧪 Adding Tests (Recommended)

Currently, tests are placeholder. Here's how to add real testing:

### Option 1: Jest + React Testing Library (Recommended for Next.js)

```bash
# Install dependencies
npm install --save-dev jest @testing-library/react @testing-library/jest-dom jest-environment-jsdom

# Create jest.config.js
cat > jest.config.js << 'EOF'
const nextJest = require('next/jest')

const createJestConfig = nextJest({
  dir: './',
})

const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testEnvironment: 'jest-environment-jsdom',
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
  },
}

module.exports = createJestConfig(customJestConfig)
EOF

# Create jest.setup.js
echo "import '@testing-library/jest-dom'" > jest.setup.js

# Update package.json scripts
# Replace the test scripts with:
# "test": "jest",
# "test:coverage": "jest --coverage",
# "test:watch": "jest --watch"
```

### Option 2: Vitest (Modern, faster alternative)

```bash
# Install dependencies
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom jsdom

# Create vitest.config.ts
cat > vitest.config.ts << 'EOF'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './vitest.setup.ts',
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './'),
    },
  },
})
EOF

# Update package.json scripts
# "test": "vitest run",
# "test:coverage": "vitest run --coverage",
# "test:watch": "vitest"
```

### Example Test

Create `__tests__/components/MetricCard.test.tsx`:

```typescript
import { render, screen } from '@testing-library/react';
import MetricCard from '@/components/MetricCard';

describe('MetricCard', () => {
  it('renders metric value and label', () => {
    render(<MetricCard label="Total Posts" value="1,234" />);

    expect(screen.getByText('Total Posts')).toBeInTheDocument();
    expect(screen.getByText('1,234')).toBeInTheDocument();
  });
});
```

---

## 🔒 Security Best Practices

### What the CI/CD Pipeline Checks

1. **NPM Audit**: Scans for known vulnerabilities in dependencies
2. **Secret Detection**: Uses TruffleHog to find accidentally committed secrets
3. **TypeScript**: Catches type errors before runtime

### Manual Security Checks

```bash
# Check for vulnerable dependencies
npm audit

# Fix automatically if possible
npm audit fix

# Check for secrets in git history
git log -p | grep -i "api.key\|password\|secret"
```

### Protected Files (Already in .gitignore)

- `.env*` - Environment variables
- `google-credentials.json` - Google API credentials
- `*.pem` - Private keys

---

## 📊 Pipeline Monitor Dashboard

Your monitor at **https://pipeline.shuakipie.dev/** will show:

- ✅ Workflow status (success/failure)
- ⏱️ Build duration
- 📈 Trends over time
- 🔔 Real-time notifications
- 📊 Job-level details

### Interpreting Results

**Green (✅)**: All checks passed - safe to merge!
**Red (❌)**: Something failed - check logs
**Yellow (⚠️)**: Warnings or skipped steps

---

## 🔧 Troubleshooting

### Build Fails on CI but Works Locally

**Cause**: Missing environment variables or different Node versions

**Solution**:

```bash
# Test with same Node version as CI (20)
nvm use 20
npm ci  # Use exact versions from package-lock.json
npm run build
```

### Prettier Check Fails

**Cause**: Code not formatted

**Solution**:

```bash
npm run format
git add .
git commit -m "style: apply prettier formatting"
git push
```

### TypeScript Errors in CI

**Cause**: Type errors that might be ignored locally

**Solution**:

```bash
# Run the same check locally
npm run type-check

# Fix errors
# Then commit and push
```

### Monitor Not Receiving Updates

**Cause**: Missing or incorrect webhook URL

**Solution**:

1. Check the secret is set: `Settings → Secrets → MONITOR_WEBHOOK_URL`
2. Verify webhook URL is correct
3. Check monitor logs for incoming requests

---

## 🎓 Best Practices

### 1. Always Run Checks Before Pushing

```bash
# Create an alias for pre-push checks
alias pre-push='npm run lint && npm run type-check && npm run build'

# Use it before every push
pre-push && git push
```

### 2. Keep PRs Small

- ✅ Small PR: 50-300 lines → Easy to review
- ❌ Large PR: 1000+ lines → Hard to review, higher risk

### 3. Use Conventional Commits

```bash
# Format: type(scope): description

git commit -m "feat(clients): add Keystone Cosmetics configuration"
git commit -m "fix(dashboard): correct EMV calculation"
git commit -m "docs(readme): update setup instructions"
git commit -m "chore(deps): update dependencies"
```

Types:

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting, no code change
- `refactor`: Code restructuring
- `test`: Adding tests
- `chore`: Maintenance tasks

### 4. Review Your Own PR First

Before requesting review:

1. Read through your own changes on GitHub
2. Add comments explaining complex logic
3. Check the CI results
4. Test locally one more time

---

## 🚀 Next Steps

### Immediate Actions

- [ ] Install Prettier: `npm install --save-dev prettier`
- [ ] Format code: `npm run format`
- [ ] Add GitHub secret: `MONITOR_WEBHOOK_URL`
- [ ] Create test PR to verify setup
- [ ] Check Pipeline Monitor dashboard

### Future Enhancements

- [ ] Add real tests with Jest or Vitest
- [ ] Set up test coverage reporting
- [ ] Add E2E tests with Playwright or Cypress
- [ ] Configure automated deployments to Vercel
- [ ] Set up staging environment
- [ ] Add visual regression testing

---

## 📚 Related Documentation

- [GIT_WORKFLOW_GUIDE.md](./GIT_WORKFLOW_GUIDE.md) - Complete Git workflow
- [PR.md](./PR.md) - Pull request quick reference
- [PR_TEMPLATE.md](./PR_TEMPLATE.md) - PR template details
- [GitHub Actions Docs](https://docs.github.com/en/actions)
- [Pipeline Monitor](https://pipeline.shuakipie.dev/)

---

## 💡 Quick Reference

### Common Commands

```bash
# Development
npm run dev                 # Start dev server

# Code Quality
npm run lint               # Check for linting errors
npm run lint:fix           # Auto-fix linting errors
npm run format             # Format all files
npm run format:check       # Check if files are formatted
npm run type-check         # TypeScript validation

# Testing
npm run test               # Run tests
npm run test:coverage      # Run tests with coverage

# Build
npm run build              # Production build
```

### Workflow Triggers

| Workflow         | Trigger                      |
| ---------------- | ---------------------------- |
| PR Quality Check | PR opened/updated            |
| CI Pipeline      | Push to main/develop         |
| Monitor Sync     | After any workflow completes |

---

**Need Help?** Check the troubleshooting section or review the GitHub Actions logs in your repository.

**Monitor Dashboard:** https://pipeline.shuakipie.dev/
