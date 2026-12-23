# L4-1 — Real ESLint Security Failure (`no-eval`, PR #7)

- **Executed on:** GitHub Actions `ubuntu-latest` ([Run #50677971817](https://github.com/nebyu11/ssd-lab-portfolio-DBU-00951-17/actions/runs/50677971817) | [PR #7](https://github.com/nebyu11/ssd-lab-portfolio-DBU-00951-17/pull/7))
- **Tools:** `eslint@8.56.0` + `eslint-plugin-security@1.7.1` (`npx eslint . --max-warnings=0`)
- **Result:** Job **FAILED** (`exit code 1`, `no-eval` error on `eval()`)

```text
$ npx eslint . --max-warnings=0

/home/runner/work/ssd-lab-portfolio-DBU-00951-17/ssd-lab-portfolio-DBU-00951-17'
[command]/usr/bin/git version
git version 2.56.1
##[endgroup]
Temporarily overriding HOME='/home/runner/work/_temp/1eaeb734-3aa8-4742-a7fc-c225abf1e4e4' before making global git config changes
Adding repository directory to the temporary git global config as a safe directory
[command]/usr/bin/git config --global --add safe.directory /home/runner/work/ssd-lab-portfolio-DBU-00951-17/ssd-lab-portfolio-DBU-00951-17
Deleting the contents of '/home/runner/work/ssd-lab-portfolio-DBU-00951-17/ssd-lab-portfolio-DBU-00951-17'
##[group]Initializing the repository
[command]/usr/bin/git init /home/runner/work/ssd-lab-portfolio-DBU-00951-17/ssd-lab-portfolio-DBU-00951-17
hint: Using 'master' as the name for the initial branch. This default branch name
hint: will change to "main" in Git 3.0. To configure the initial branch name
hint: to use in all of your new repositories, which will suppress this warning,
hint: call:
hint:
hint: 	git config --global init.defaultBranch <name>
hint:
hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
hint: 'development'. The just-created branch can be renamed via this command:
hint:
hint: 	git branch -m <name>
hint:
hint: Disable this message with "git config set advice.defaultBranchName false"
Initialized empty Git repository in /home/runner/work/ssd-lab-portfolio-DBU-00951-17/ssd-lab-portfolio-DBU-00951-17/.git/
[command]/usr/bin/git remote add origin https://github.com/nebyu11/ssd-lab-portfolio-DBU-00951-17
##[endgroup]
##[group]Disabling automatic garbage collection
[command]/usr/bin/git config --local gc.auto 0
##[endgroup]
##[group]Setting up auth
[command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
[command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
[command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
[command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
[command]/usr/bin/git config --local --name-only --get-regexp ^includeIf\.gitdir:
[command]/usr/bin/git submodule foreach --recursive git config --local --show-origin --name-only --get-regexp remote.origin.url
[command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
##[endgroup]
##[group]Fetching the repository
[command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +286b98eee92237dacea06f793c515d0ed45ad2d5:refs/remotes/pull/7/merge
From https://github.com/nebyu11/ssd-lab-portfolio-DBU-00951-17
* [new ref]         286b98eee92237dacea06f793c515d0ed45ad2d5 -> pull/7/merge
##[endgroup]
##[group]Determining the checkout info
##[endgroup]
[command]/usr/bin/git sparse-checkout disable
[command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
##[group]Checking out the ref
[command]/usr/bin/git checkout --progress --force refs/remotes/pull/7/merge
Note: switching to 'refs/remotes/pull/7/merge'.

You are in 'detached HEAD' state. You can look around, make experimental
changes and commit them, and you can discard any commits you make in this
state without impacting any branches by switching back to a branch.

If you want to create a new branch to retain commits you create, you may
do so (now or later) by using -c with the switch command. Example:

git switch -c <new-branch-name>

Or undo this operation with:

git switch -

Turn off this advice by setting config variable advice.detachedHead to false

HEAD is now at 286b98e Merge a923f1d58c7985612df0c7b16d596e457a361c1e into 82e6b2958d7da11fd1986da72d41be4c3b4129d2
##[endgroup]
[command]/usr/bin/git log -1 --format=%H
286b98eee92237dacea06f793c515d0ed45ad2d5
##[group]Run actions/setup-node@v4
with:
node-version: 20
always-auth: false
check-latest: false
token: ***
##[endgroup]
Attempting to download 20...
(node:2352) [DEP0040] DeprecationWarning: The `punycode` module is deprecated. Please use a userland alternative instead.
(Use `node --trace-deprecation ...` to show where the warning was created)
Acquiring 20.20.2 - x64 from https://github.com/actions/node-versions/releases/download/20.20.2-23521894959/node-20.20.2-linux-x64.tar.gz
Extracting ...
[command]/usr/bin/tar xz --strip 1 --warning=no-unknown-keyword --overwrite -C /home/runner/work/_temp/dd6f2647-95f8-455b-ae58-09fd3d3385b0 -f /home/runner/work/_temp/3a74a4ec-08cf-4333-93b8-7cb09826f741
Adding to the cache ...
##[group]Environment details
node: v20.20.2
npm: 10.8.2
yarn: 1.22.22
##[endgroup]
##[group]Run npm install eslint@8.56.0 eslint-plugin-security@1.7.1 --no-audit --no-fund
^[[36;1mnpm install eslint@8.56.0 eslint-plugin-security@1.7.1 --no-audit --no-fund^[[0m
^[[36;1mnpx eslint . --max-warnings=0^[[0m
shell: /usr/bin/bash -e {0}
##[endgroup]
npm warn deprecated inflight@1.0.6: This module is not supported, and leaks memory. Do not use it. Check out lru-cache if you want a good and tested way to coalesce async requests by a key value, which is much more comprehensive and powerful.
npm warn deprecated rimraf@3.0.2: Rimraf versions prior to v4 are no longer supported
npm warn deprecated glob@7.2.3: Old versions of glob are not supported, and contain widely publicized security vulnerabilities, which have been fixed in the current version. Please update. Support for old versions may be purchased (at exorbitant rates) by contacting i@izs.me
npm warn deprecated @humanwhocodes/config-array@0.11.14: Use @eslint/config-array instead
npm warn deprecated @humanwhocodes/object-schema@2.0.3: Use @eslint/object-schema instead
npm warn deprecated eslint@8.56.0: This version is no longer supported. Please see https://eslint.org/version-support for other options.

added 102 packages in 3s

/home/runner/work/ssd-lab-portfolio-DBU-00951-17/ssd-lab-portfolio-DBU-00951-17/labs/lab4/app.js
##[warning]  4:18  warning  eval with argument of type MemberExpression  security/detect-eval-with-expression
##[error]  4:18  error    eval can be harmful                          no-eval

✖ 2 problems (1 error, 1 warning)

##[error]Process completed with exit code 1.
```
