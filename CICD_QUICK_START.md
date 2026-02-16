# CI/CD Quick Start - 5 Minutes Setup ⚡

## 🎯 What You Get

Automated testing on every Pull Request:

- ✅ Code quality checks (ESLint, Prettier, TypeScript)
- 🏗️ Build verification
- 🔒 Security scanning
- 💬 Automatic PR comments with results
- 📊 Real-time monitoring at https://pipeline.shuakipie.dev/

---

## 🚀 5-Minute Setup

### Step 1: Install Prettier (30 seconds)

```bash
npm install --save-dev prettier
```

### Step 2: Format Your Code (1 minute)

```bash
npm run format
```

### Step 3: Commit Everything (1 minute)

```bash
git add .
git commit -m "chore: setup CI/CD with GitHub Actions"
git push origin main
```

### Step 4: Add GitHub Secret (2 minutes)

1. Go to: https://github.com/YOUR_USERNAME/influencer-marketing-dashboard-working/settings/secrets/actions
2. Click "New repository secret"
3. Name: `MONITOR_WEBHOOK_URL`
4. Value: `https://pipeline.shuakipie.dev/api/webhooks/workflow`
5. Click "Add secret"

### Step 5: Test It! (30 seconds)

```bash
# Create a test branch
git checkout -b test/cicd

# Make a small change
echo "# CI/CD Test" >> TEST.md

# Push it
git add TEST.md
git commit -m "test: verify CI/CD"
git push origin test/cicd
```

Then create a PR on GitHub and watch the magic! 🎉

---

## ✅ Verification Checklist

- [ ] Prettier installed
- [ ] Code formatted
- [ ] Changes committed and pushed
- [ ] `MONITOR_WEBHOOK_URL` secret added
- [ ] Test PR created
- [ ] GitHub Actions running (check "Actions" tab)
- [ ] PR comment with results appears
- [ ] Pipeline Monitor showing data

---

## 🎓 What Happens Now?

### On Every Pull Request:

1. **Automatic checks run**:
   - Code quality (lint, format, types)
   - Build verification
   - Security scan

2. **Results posted as PR comment**:

   ```
   🚀 PR Quality Check Results

   | Check | Status |
   | Code Quality | ✅ success |
   | Build & Test | ✅ success |
   | Security Scan | ✅ success |
   ```

3. **Monitor updated**: View at https://pipeline.shuakipie.dev/

### Your New Workflow:

```bash
# Create feature branch
git checkout -b feature/new-thing

# Make changes
# ... code ...

# Before pushing - run checks locally
npm run lint
npm run type-check
npm run build

# If all good, commit and push
git add .
git commit -m "feat: add new thing"
git push origin feature/new-thing

# Create PR → Automated checks run → Merge when green ✅
```

---

## 📚 Full Documentation

- **Complete guide**: [CICD_SETUP_GUIDE.md](./CICD_SETUP_GUIDE.md)
- **Git workflow**: [GIT_WORKFLOW_GUIDE.md](./GIT_WORKFLOW_GUIDE.md)
- **PR guide**: [PR.md](./PR.md)

---

## 🆘 Troubleshooting

### Checks failing?

```bash
# Run the same checks locally
npm run lint          # Fix linting errors
npm run format        # Auto-format code
npm run type-check    # Fix TypeScript errors
npm run build         # Fix build errors
```

### Monitor not updating?

1. Check secret is set correctly
2. Verify URL: `https://pipeline.shuakipie.dev/api/webhooks/workflow`
3. Wait a few minutes for first sync

---

**That's it!** You now have automated testing on every PR. 🎉

Check your Pipeline Monitor: https://pipeline.shuakipie.dev/
