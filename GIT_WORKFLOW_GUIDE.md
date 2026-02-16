# Git Branch Workflow & Pull Request Guide

## Overview

This guide covers the professional Git workflow using feature branches and pull requests.

---

## 🌳 Basic Workflow Structure

```
main (production-ready code)
  ↑
  PR (review & merge)
  ↑
feature/your-feature-name (your work)
```

---

## 📋 Step-by-Step Workflow

### 1. **Start with Updated Main Branch**

```bash
# Make sure you're on main
git checkout main

# Pull latest changes
git pull origin main
```

### 2. **Create a Feature Branch**

```bash
# Create and switch to new branch
git checkout -b feature/add-new-client

# Or use the newer syntax
git switch -c feature/add-new-client
```

**Branch Naming Conventions:**

- `feature/` - New features (e.g., `feature/analytics-dashboard`)
- `fix/` - Bug fixes (e.g., `fix/login-error`)
- `hotfix/` - Urgent production fixes (e.g., `hotfix/critical-security-patch`)
- `refactor/` - Code refactoring (e.g., `refactor/api-services`)
- `docs/` - Documentation (e.g., `docs/api-guide`)
- `test/` - Adding tests (e.g., `test/user-authentication`)

### 3. **Make Your Changes**

```bash
# Edit files as needed
# ... make your code changes ...

# Check what changed
git status

# See detailed changes
git diff
```

### 4. **Stage and Commit Changes**

```bash
# Stage specific files
git add config/clients.ts

# Or stage all changes
git add .

# Commit with descriptive message
git commit -m "Add Keystone Cosmetics client configuration"
```

**Commit Message Best Practices:**

```bash
# ✅ GOOD - Clear, specific, imperative mood
git commit -m "Add authentication middleware for API routes"
git commit -m "Fix dashboard loading spinner not appearing"
git commit -m "Refactor Google Sheets service for better error handling"

# ❌ BAD - Vague or poorly formatted
git commit -m "updates"
git commit -m "fixed stuff"
git commit -m "WIP"
```

**Detailed Commit Message Format:**

```bash
git commit -m "Add Keystone Cosmetics client configuration

- Added client metadata and branding
- Configured Google Sheets integration
- Set up Drive folder mapping
- Added client-specific benchmarks"
```

### 5. **Push Feature Branch to GitHub**

```bash
# First time pushing this branch
git push -u origin feature/add-new-client

# Subsequent pushes (after first time)
git push
```

### 6. **Create Pull Request on GitHub**

**Option A: Via GitHub Web Interface**

1. Go to your repository on GitHub
2. Click "Pull requests" tab
3. Click "New pull request"
4. Select: `base: main` ← `compare: feature/add-new-client`
5. Fill in PR details (see template below)
6. Click "Create pull request"

**Option B: Via Command Line (GitHub CLI)**

```bash
# Install GitHub CLI first: https://cli.github.com/

# Create PR from command line
gh pr create --title "Add Keystone Cosmetics client" --body "Description of changes"

# Or interactive mode
gh pr create
```

### 7. **Pull Request Template**

```markdown
## Description

Brief description of what this PR does

## Changes Made

- Added Keystone Cosmetics client configuration
- Updated client types
- Added new slide templates

## Testing

- [ ] Tested locally
- [ ] All existing clients still work
- [ ] New client dashboard loads correctly

## Screenshots (if applicable)

[Add screenshots]

## Related Issues

Closes #123
```

### 8. **Review Process**

```bash
# If reviewer requests changes:
# 1. Make the changes in your feature branch
git add .
git commit -m "Address PR feedback: update client logo size"
git push

# The PR automatically updates!

# If you need to update from main (if main changed while you were working):
git checkout main
git pull origin main
git checkout feature/add-new-client
git merge main
# Or use rebase (cleaner history):
git rebase main
```

### 9. **Merge Pull Request**

**Option A: GitHub Web Interface**

- Click "Merge pull request" button
- Choose merge strategy (see below)
- Confirm merge

**Option B: Command Line**

```bash
# Merge via GitHub CLI
gh pr merge 123

# Or manual merge
git checkout main
git pull origin main
git merge feature/add-new-client
git push origin main
```

**Merge Strategies:**

- **Merge commit** (default): Keeps all commits + creates merge commit
- **Squash and merge**: Combines all commits into one (cleaner history)
- **Rebase and merge**: Replays commits on top of main (linear history)

### 10. **Cleanup**

```bash
# After PR is merged, delete the feature branch

# Delete local branch
git branch -d feature/add-new-client

# Delete remote branch
git push origin --delete feature/add-new-client

# Or delete via GitHub web interface after merge
```

---

## 🎯 Best Practices

### Branch Management

- ✅ Create a new branch for each feature/fix
- ✅ Keep branches short-lived (merge within days, not weeks)
- ✅ Delete branches after merging
- ✅ Always branch from updated `main`
- ❌ Don't work directly on `main`
- ❌ Don't create branches from other feature branches

### Commits

- ✅ Make small, focused commits
- ✅ Write clear commit messages
- ✅ Commit working code (don't break tests)
- ✅ Use present tense, imperative mood ("Add feature" not "Added feature")
- ❌ Don't commit secrets, API keys, or passwords
- ❌ Don't make huge commits with unrelated changes

### Pull Requests

- ✅ Keep PRs small and focused (easier to review)
- ✅ Write clear PR descriptions
- ✅ Link to related issues
- ✅ Request reviews from team members
- ✅ Respond to review comments promptly
- ❌ Don't create massive PRs (hard to review)
- ❌ Don't merge without review (if on a team)

### Code Review

- ✅ Review code thoughtfully
- ✅ Test the changes locally
- ✅ Be constructive in feedback
- ✅ Approve when satisfied
- ❌ Don't approve without actually reviewing

---

## 🔄 Common Workflows

### Workflow 1: Simple Feature

```bash
git checkout main
git pull origin main
git checkout -b feature/new-filter
# ... make changes ...
git add .
git commit -m "Add country filter to dashboard"
git push -u origin feature/new-filter
# Create PR on GitHub
# Get review, merge, delete branch
```

### Workflow 2: Bug Fix

```bash
git checkout main
git pull origin main
git checkout -b fix/login-error
# ... fix the bug ...
git add .
git commit -m "Fix authentication token expiration issue"
git push -u origin fix/login-error
# Create PR, get urgent review, merge
```

### Workflow 3: Hotfix (Critical Production Bug)

```bash
git checkout main
git pull origin main
git checkout -b hotfix/critical-data-leak
# ... fix critical issue ...
git add .
git commit -m "Fix data exposure in API endpoint"
git push -u origin hotfix/critical-data-leak
# Create PR, immediate review, fast merge
```

---

## 🚨 Common Issues & Solutions

### Issue: Forgot to Create Branch

```bash
# You made changes on main by mistake
# Solution: Create branch from current state
git checkout -b feature/my-feature
# Now main and feature/my-feature are the same
# Reset main to match remote
git checkout main
git reset --hard origin/main
# Your changes are safe in feature/my-feature
```

### Issue: Need to Update Branch with Latest Main

```bash
git checkout main
git pull origin main
git checkout feature/my-feature
git merge main
# Resolve any conflicts, then:
git push
```

### Issue: Merge Conflicts

```bash
# When merging, Git shows conflicts
# 1. Open conflicted files (marked with <<<<<<<, =======, >>>>>>>)
# 2. Manually resolve conflicts
# 3. Stage resolved files
git add conflicted-file.ts
# 4. Complete merge
git commit
git push
```

### Issue: Want to Undo Last Commit (Not Pushed)

```bash
# Keep changes, undo commit
git reset --soft HEAD~1

# Discard changes AND commit
git reset --hard HEAD~1
```

### Issue: Already Pushed but Need to Undo

```bash
# Create a new commit that reverses changes
git revert HEAD
git push
```

---

## 🛠️ Useful Commands

### Check Status

```bash
git status                    # See current changes
git log --oneline            # See commit history
git branch                   # List local branches
git branch -a                # List all branches (including remote)
git remote -v                # See remote repository URLs
```

### View Changes

```bash
git diff                     # See unstaged changes
git diff --staged            # See staged changes
git show HEAD                # See last commit
git log --graph --oneline    # Visual commit history
```

### Branch Operations

```bash
git branch feature/new       # Create branch (don't switch)
git checkout -b feature/new  # Create and switch
git switch feature/new       # Switch to branch (newer syntax)
git branch -d feature/old    # Delete local branch
git checkout -               # Switch to previous branch
```

### Sync with Remote

```bash
git fetch origin             # Download remote changes (don't merge)
git pull origin main         # Fetch and merge remote main
git push origin main         # Push to remote main
git push -u origin feature   # Push new branch and set upstream
```

---

## 📊 Workflow Diagram

```
┌─────────────────────────────────────────────────────────┐
│ 1. Start: Update main                                   │
│    git checkout main && git pull origin main            │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│ 2. Create Feature Branch                                │
│    git checkout -b feature/my-feature                   │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│ 3. Make Changes & Commit                                │
│    [edit files]                                         │
│    git add . && git commit -m "descriptive message"     │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│ 4. Push to GitHub                                       │
│    git push -u origin feature/my-feature                │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│ 5. Create Pull Request (GitHub Web/CLI)                 │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│ 6. Code Review & Discussion                             │
│    - Reviewers comment                                  │
│    - You make updates                                   │
│    - Reviewers approve                                  │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│ 7. Merge to Main                                        │
│    [Click merge button or gh pr merge]                  │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│ 8. Cleanup                                              │
│    git branch -d feature/my-feature                     │
│    git push origin --delete feature/my-feature          │
└─────────────────────────────────────────────────────────┘
```

---

## 🎓 Quick Reference Card

```bash
# Start new feature
git checkout main && git pull && git checkout -b feature/name

# Save work
git add . && git commit -m "message" && git push

# Create PR
gh pr create  # or use GitHub web interface

# Update branch from main
git checkout main && git pull && git checkout - && git merge main

# Cleanup after merge
git branch -d feature/name && git push origin --delete feature/name
```

---

## 🔗 Additional Resources

- [GitHub Flow Guide](https://guides.github.com/introduction/flow/)
- [Git Documentation](https://git-scm.com/doc)
- [GitHub CLI](https://cli.github.com/)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Oh Shit, Git!?!](https://ohshitgit.com/) - Fixing common mistakes

---

**Pro Tip:** Create a `.github/pull_request_template.md` file in your repository to automatically populate PR descriptions with a template!
