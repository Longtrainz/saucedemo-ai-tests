# GitHub MCP setup

Connect Codex or Claude Code to GitHub to inspect the repository, workflow runs, logs, and report artifacts, and launch a workflow when requested. GitHub Actions runs the tests; MCP lets the assistant request a run and inspect its results.

The project uses GitHub's hosted MCP server at `https://api.githubcopilot.com/mcp/`, with the `repos,actions` toolsets. The token grants Actions read/write access and keeps Contents read-only. The global `X-MCP-Readonly` header is omitted so workflow launch tools can be exposed. Actions write tools can perform operations beyond launching tests; use only the operations authorized by the user. Token permissions still limit repository-content access.

## 1. Create a token

Sign in as the owner of the learning repository and [create a fine-grained personal access token](https://github.com/settings/personal-access-tokens/new).

- Select resource owner `Longtrainz` and only the `saucedemo-ai-tests` repository.
- Give it a descriptive name, such as `saucedemo-mcp`, and an expiration date.
- Set these repository permissions:

| Permission | Access                            |
| ---------- | --------------------------------- |
| Actions    | Read and write                    |
| Contents   | Read-only                         |
| Metadata   | Read-only; included automatically |

Keep the token private. Do not paste it into an AI chat, project configuration, or Git.

If upgrading an existing read-only token, edit its Actions permission to Read and write and save it. Keep the repository selection and Contents/Metadata permissions unchanged. If you regenerate or replace the token, supply the new value to the launching terminal again.

## 2. Supply the token to the client

The committed configurations reference the same environment variable:

| Client      | Configuration                                    | Token reference                             |
| ----------- | ------------------------------------------------ | ------------------------------------------- |
| Codex       | [`.codex/config.toml`](../../.codex/config.toml) | `bearer_token_env_var = "GITHUB_MCP_TOKEN"` |
| Claude Code | [`.mcp.json`](../../.mcp.json)                   | `Authorization: Bearer ${GITHUB_MCP_TOKEN}` |

From the project root in macOS Terminal using zsh:

```zsh
read -rs "GITHUB_MCP_TOKEN?Paste your GitHub token and press Enter: "
echo
export GITHUB_MCP_TOKEN
```

Paste the token and press Enter. Hidden input may show a key icon; the token and asterisks will not appear. The bare `echo` only adds a newline. `export` makes the variable available to processes launched from this terminal.

For **Codex in VS Code**, first quit all VS Code windows with `Cmd+Q`, then launch from this same terminal:

```zsh
code .
```

If `code` is unavailable, open the VS Code Command Palette, search for `shell command`, and select the command that installs `code` in PATH. For the current shell, `rehash` refreshes command lookup. Alternatively, run the launcher at its actual location; for an app in Downloads:

```zsh
"$HOME/Downloads/Visual Studio Code.app/Contents/Resources/app/bin/code" .
```

Then open a new Codex chat. Starting a new window while another VS Code process is running may reuse that process and its old environment.

For **Claude Code CLI**, launch it from the same terminal:

```zsh
claude
```

Approve the project MCP configuration if prompted and check `github` through `/mcp`.

### Variable lifetime

This sets the variable for the current shell and its child processes, not permanently for the Mac. Another terminal or an app opened from the Dock does not automatically receive it. Closing the terminal does not erase it from an already running client; for a future fresh launch, set it again in the launching terminal.

Putting a token in the project's `.env` does not automatically supply it to Codex or Claude Code. The commands above pass it directly without saving the secret in a file.

To check the current terminal without printing the token:

```zsh
if [[ -n "${GITHUB_MCP_TOKEN:-}" ]]; then
  echo "Token is set"
else
  echo "Token is missing"
fi
```

## 3. Verify read access

Ask the assistant:

```text
Use GitHub MCP to inspect the latest run of workflow tests for main
in Longtrainz/saucedemo-ai-tests.
Return the run URL, commit SHA, status/conclusion, and whether the
playwright-report artifact is available. If no run exists, say so.
Read only: do not change anything or rerun workflows.
If MCP is unavailable, report the error instead of using another tool.
```

A connection being configured does not prove it works. Confirm that actual GitHub MCP tools returned the result. The report artifact and successful test execution are separate facts; check the job result and logs before declaring a pass.

The [tests workflow](../../.github/workflows/tests.yml) runs on push or manual dispatch and uploads `playwright-report` with 14-day retention when not cancelled. Open the run's Artifacts section to download it; access may require GitHub sign-in. An expired or missing artifact is not evidence that the tests failed.

If authentication fails, check token expiry, repository access, and the environment of the launching client. Never print the variable or all environment variables to diagnose it.

## 4. Launch a workflow when requested

After changing MCP configuration, reload the client connection. For Codex in VS Code, quit the app and relaunch from the terminal that has `GITHUB_MCP_TOKEN` set, then open a new chat. In Claude Code, restart from that terminal and check `/mcp`.

The workflow already declares `workflow_dispatch`. Ask for one explicit launch:

```text
Through GitHub MCP, launch workflow tests.yml exactly once for branch main
in Longtrainz/saucedemo-ai-tests.
Resolve the remote branch SHA first, then return the new run's URL, ID,
actual SHA, and current status. Do not substitute a previous run.
If the tool response is unclear, inspect runs before attempting another dispatch.
Do not edit files, commit, push, rerun existing runs, or change Jira/Confluence.
If the launch tool is unavailable, report it; do not use another tool instead.
```

GitHub MCP currently provides workflow dispatch through `actions_run_trigger` with method `run_workflow`; discover the tool schema available in the client rather than assuming its prefix. A workflow being accepted or queued is not a test pass. Inspect that new run for the result. It runs code from the remote branch, not local uncommitted changes.

## Using CI evidence in the QA workflow

The coordinator checks GitHub MCP results for the exact committed implementation and passes the run URL, SHA, outcome, and report availability to `qa-planner` for authorized publication. This is part of [ORCHESTRATOR.md](../../ORCHESTRATOR.md), not a new agent.

After committing and pushing the task changes, ask:

```text
Read AGENTS.md and ORCHESTRATOR.md. Verify CI evidence only.
Identify the current HEAD SHA and check for uncommitted task changes.
Through GitHub MCP, inspect workflow tests for that exact SHA on main
in Longtrainz/saucedemo-ai-tests.
Return the run link, SHA, outcome, whether the test step actually ran,
and whether playwright-report is available and unexpired.
Do not use a successful run for a different SHA as validation.
If matching evidence is missing or the tested code differs, explain it.
Do not edit files, run local tests, commit, push, rerun workflows,
or change Jira or Confluence. Do not delegate to other agents.
```

The first connection check above may inspect the latest run; task completion needs a matching revision. Local results remain useful but do not prove CI execution. A clean review also does not prove that tests ran. Require CI before closing a task only when the user or Definition of done calls for it.

## References

- [GitHub MCP installation for Codex](https://github.com/github/github-mcp-server/blob/main/docs/installation-guides/install-codex.md)
- [GitHub MCP toolsets and read-only headers](https://github.com/github/github-mcp-server/blob/main/docs/remote-server.md)
- [GitHub workflow dispatch and token permissions](https://docs.github.com/en/rest/actions/workflows#create-a-workflow-dispatch-event)
- [Claude Code MCP configuration](https://code.claude.com/docs/en/mcp)
- [VS Code command-line setup on macOS](https://code.visualstudio.com/docs/setup/mac)
