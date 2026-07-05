# Org admin: publish to `jfrog/boost-demo`

This demo is ready to push. Creating repos in the `jfrog` org requires org-owner permissions.

## Option A — create empty repo, push local copy

Someone with `CreateRepository` on the `jfrog` org runs:

```bash
gh repo create jfrog/boost-demo --private \
  --description "Forkable Boost token-savings demo for SE/CS/TSM"
```

Then from this directory:

```bash
git remote set-url origin https://github.com/jfrog/boost-demo.git
git push -u origin main
```

## Option B — mirror from staging

Content is currently on **`yahav-ohana/boost-demo`** (private staging).

```bash
gh repo create jfrog/boost-demo --private \
  --description "Forkable Boost token-savings demo for SE/CS/TSM"

git clone --bare https://github.com/yahav-ohana/boost-demo.git /tmp/boost-demo-bare
cd /tmp/boost-demo-bare
git push --mirror https://github.com/jfrog/boost-demo.git
cd .. && rm -rf /tmp/boost-demo-bare

# optional cleanup
gh repo delete yahav-ohana/boost-demo
```

## Grant access

Add the **Solution Engineering**, **Customer Success**, and **TSM** teams (or individual users) with read access so they can clone/fork per org policy.
