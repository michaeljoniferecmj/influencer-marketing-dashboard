# Pull Request Quick Guide

## 🚀 How to Create a Pull Request

### Method 1: GitHub Web Interface (Easiest)

1. **Push your branch to GitHub**

   ```bash
   git push -u origin feature/your-branch-name
   ```

2. **Go to your GitHub repository**
   - You'll see a yellow banner: "Compare & pull request"
   - Click the button

3. **Fill in PR details**
   - Title: Clear, concise summary
   - Description: Use the template below
   - Reviewers: Add team members (if applicable)

4. **Create pull request**
   - Click "Create pull request" button
   - Wait for review and approval
   - Merge when approved

---

### Method 2: GitHub CLI (Fastest)

```bash
# Install GitHub CLI first: https://cli.github.com/

# Interactive PR creation
gh pr create

# Quick PR creation
gh pr create --title "Add new feature" --body "Description here"

# With all details
gh pr create \
  --title "Add Keystone Cosmetics client" \
  --body "Added client configuration, branding, and benchmarks" \
  --assignee @me \
  --label "enhancement"
```

---

## 📝 PR Description Template (Copy & Paste)

```markdown
## What does this PR do?

Brief description of the changes

## Changes Made

- Added X feature
- Fixed Y bug
- Updated Z configuration

## Testing

- [ ] Tested locally
- [ ] All existing features work
- [ ] No console errors

## Screenshots

[Add if UI changes]

## Related Issues

Closes #123
```

---

## ✅ PR Best Practices

### Good PR Titles

✅ "Add country filter to influencer dashboard"
✅ "Fix authentication token expiration bug"
✅ "Refactor Google Sheets API service"
✅ "Update documentation for client setup"

❌ "updates"
❌ "fixed stuff"
❌ "WIP"

### PR Size

- **Small PR** (100-300 lines): ✅ Easy to review, quick to merge
- **Medium PR** (300-500 lines): ⚠️ Acceptable, but consider splitting
- **Large PR** (500+ lines): ❌ Hard to review, high risk

**Tip:** If your PR is getting large, split it into multiple smaller PRs!

### What Makes a Good PR?

✅ **DO:**

- Focus on ONE feature or bug fix
- Write clear description
- Include testing steps
- Add screenshots for UI changes
- Link related issues
- Respond to review comments quickly
- Keep it small and focused

❌ **DON'T:**

- Mix multiple unrelated changes
- Submit without testing
- Ignore review feedback
- Make PRs with 1000+ line changes
- Leave PRs open for weeks

---

## 🔄 PR Workflow Cheat Sheet

```bash
# 1. Create and switch to feature branch
git checkout -b feature/new-dashboard

# 2. Make your changes
# ... edit files ...

# 3. Commit changes
git add .
git commit -m "Add analytics dashboard with EMV metrics"

# 4. Push to GitHub
git push -u origin feature/new-dashboard

# 5. Create PR (choose one method)
# Web: Go to GitHub and click "Compare & pull request"
# CLI: gh pr create

# 6. After PR is merged, cleanup
git checkout main
git pull origin main
git branch -d feature/new-dashboard
```

---

## 🎯 Common PR Commands

### View PR Status

```bash
# List all PRs
gh pr list

# View specific PR
gh pr view 123

# Check PR status
gh pr status

# View PR diff
gh pr diff 123
```

### Update Your PR

```bash
# Make changes based on review feedback
git add .
git commit -m "Address review feedback: update error handling"
git push

# PR automatically updates!
```

### Merge PR

```bash
# Via CLI
gh pr merge 123

# With options
gh pr merge 123 --squash --delete-branch
```

---

## 🔍 PR Review Checklist

### As PR Author

- [ ] Code works locally
- [ ] Tests pass
- [ ] No console errors/warnings
- [ ] Code is clean and readable
- [ ] Documentation updated (if needed)
- [ ] Commits are logical and well-described
- [ ] PR description is clear

### As Reviewer

- [ ] Understand what the PR does
- [ ] Code follows project standards
- [ ] No obvious bugs or issues
- [ ] Tests are adequate
- [ ] Performance considerations addressed
- [ ] No security vulnerabilities
- [ ] Documentation is sufficient

---

## 🚨 Troubleshooting

### "Merge conflicts" error

```bash
# Update your branch with latest main
git checkout main
git pull origin main
git checkout feature/your-branch
git merge main

# Resolve conflicts in your editor
# Then commit and push
git add .
git commit -m "Resolve merge conflicts"
git push
```

### "This branch is out-of-date" warning

```bash
# Click "Update branch" button on GitHub
# Or manually:
git checkout main
git pull origin main
git checkout feature/your-branch
git merge main
git push
```

### Need to make changes after creating PR

```bash
# Just commit and push to the same branch
git add .
git commit -m "Update based on feedback"
git push

# PR updates automatically!
```

---

## 📊 PR Merge Strategies

### 1. **Merge Commit** (Default)

```
Keeps all commits + creates a merge commit
Use when: You want full commit history
```

### 2. **Squash and Merge** (Recommended)

```
Combines all commits into one
Use when: You want clean history
Good for: Feature branches with many small commits
```

### 3. **Rebase and Merge**

```
Replays commits on top of main
Use when: You want linear history
Good for: Clean, sequential commits
```

---

## 💡 Pro Tips

1. **Draft PRs**: Create draft PR for work-in-progress

   ```bash
   gh pr create --draft
   ```

2. **Auto-link Issues**: Use keywords in PR description

   ```
   Closes #123
   Fixes #456
   Resolves #789
   ```

3. **Request Reviews**: Tag teammates

   ```bash
   gh pr create --reviewer @username
   ```

4. **Add Labels**: Organize PRs

   ```bash
   gh pr create --label "bug,priority-high"
   ```

5. **Set up Auto-merge**: Merge automatically after approval
   - Click "Enable auto-merge" on GitHub

---

## 🎓 Quick Reference

| Action          | Command                                  |
| --------------- | ---------------------------------------- |
| Create PR (CLI) | `gh pr create`                           |
| Create PR (web) | Push branch, then click banner on GitHub |
| List PRs        | `gh pr list`                             |
| View PR         | `gh pr view 123`                         |
| Merge PR        | `gh pr merge 123`                        |
| Check PR status | `gh pr status`                           |
| Update PR       | Make changes, `git push` (automatic)     |
| Close PR        | `gh pr close 123`                        |
| Reopen PR       | `gh pr reopen 123`                       |

---

## 📚 Related Files

- `GIT_WORKFLOW_GUIDE.md` - Complete Git workflow guide
- `PR_TEMPLATE.md` - Full PR template
- `.github/pull_request_template.md` - Auto-loaded PR template (if set up)

---

**Remember:** Good PRs are small, focused, well-tested, and clearly described! 🎯
