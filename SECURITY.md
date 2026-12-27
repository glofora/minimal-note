# Security policy

Please report issues affecting the latest main branch through [GitHub private reporting](https://github.com/glofora/minimal-note/security/advisories/new). If unavailable, open a public issue asking for a private contact without disclosing the vulnerability.

Include the commit, browser version, affected feature, expected behavior and impact. Use fictional notes. Keep real backups, tokens, screenshots of personal data and reproduction details out of public issues.

## Maintainer checklist

- In [repository settings](https://github.com/glofora/minimal-note/settings/security_analysis), verify private vulnerability reporting, dependency graph, Dependabot alerts and security updates, secret scanning and push protection.
- Use the repository CodeQL workflow as advanced setup. Check for conflicting default setup before enabling it.
- Review the first Security workflow run. Require passing checks on main through a branch ruleset after verifying the job names.
- Keep the static site on a dedicated HTTPS origin. Serve only the built dist directory. Keep credentials out of client code, logs and backups.
