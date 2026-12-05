# Grafana MCP setup

The project uses the official [Grafana MCP server](https://github.com/grafana/mcp-grafana) in read-only stdio mode. Both clients start the published [`grafana/mcp-grafana:2.5.0` image](https://hub.docker.com/r/grafana/mcp-grafana/tags) with `--disable-write`.

Start the Shop API monitoring stack as described in the neighboring `shop-api/README.md`. In the shell that starts Codex or Claude Code, set `GRAFANA_SERVICE_ACCOUNT_TOKEN` without echoing or saving its value:

```bash
read -rs 'GRAFANA_SERVICE_ACCOUNT_TOKEN?Grafana service-account token: '
echo
export GRAFANA_SERVICE_ACCOUNT_TOKEN
```

Start or restart the client from that shell so it inherits the variable. In Codex's VS Code extension, restart the extension and start a new chat; in Claude Code, restart the client and check `/mcp`.

The running Grafana container is on Docker network `shop-api_default` with service alias `grafana`. The MCP container joins that network and uses `http://grafana:3000`. `localhost` inside the MCP container would point to the MCP container, not to Grafana or the Mac. The `-e GRAFANA_SERVICE_ACCOUNT_TOKEN` Docker option forwards the variable from the client environment without putting its value in either MCP configuration file.

The connection definitions are in [`.codex/config.toml`](../../.codex/config.toml) and [`.mcp.json`](../../.mcp.json). Docker must be running and the monitoring stack must still be attached to `shop-api_default` when a client starts the MCP server. Confirm connection with a read-only Grafana tool after restarting the client.
