---
description: Push the application to GitHub
---

1. Initialize Git (if not already done)
```bash
git init
```

2. Add all files to staging
```bash
git add .
```

3. Commit the changes
```bash
git commit -m "Initial commit"
```

4. Rename the branch to main
```bash
git branch -M main
```

5. Add the remote repository
```bash
git remote add origin https://github.com/torch95/byte-count.git
```

6. Push to GitHub
```bash
git push -u origin main
```
