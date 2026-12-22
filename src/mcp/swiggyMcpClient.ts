import type { McpServerId, McpToolName, McpTraceEntry } from '../types';

/**
 * Official Swiggy MCP Server Endpoints (Streamable HTTP + OAuth 2.1):
 * - Food MCP:      https://mcp.swiggy.com/food
 * - Instamart MCP: https://mcp.swiggy.com/im
 *
 * This client layer defaults to deterministic SIMULATED mode so local
 * campus-challenge demos never fail due to OAuth token expiry or network latency.
 * Switch `mode` to 'live' with a valid OAuth 2.1 Bearer token to send the same
 * JSON-RPC 2.0 `tools/call` envelopes to Swiggy's production MCP endpoints.
 */
export const SWIGGY_MCP_ENDPOINTS: Record<McpServerId, string> = {
  food: 'https://mcp.swiggy.com/food',
  im: 'https://mcp.swiggy.com/im',
};

export interface McpClientConfig {
  mode: 'simulated' | 'live';
  oauthBearerToken?: string;
}

export const DEFAULT_MCP_CONFIG: McpClientConfig = {
  mode: 'simulated',
};

let seqCounter = 1;

function formatNowTime(): string {
  const d = new Date();
  return d.toLocaleTimeString('en-IN', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function makeLatency(base: number): number {
  const jitter = (seqCounter * 37) % 68;
  return base + jitter;
}

export function createMcpTrace(params: {
  server: McpServerId;
  tool: McpToolName;
  summary: string;
  args: Record<string, unknown>;
  result: Record<string, unknown>;
  baseLatencyMs?: number;
}): McpTraceEntry {
  const { server, tool, summary, args, result, baseLatencyMs = 140 } = params;
  const endpoint = SWIGGY_MCP_ENDPOINTS[server];
  const callId = `mcp_${String(seqCounter++).padStart(3, '0')}`;

  return {
    id: `${callId}_${Date.now()}`,
    timestamp: formatNowTime(),
    server,
    endpoint,
    tool,
    method: 'tools/call',
    status: 'ok',
    latencyMs: makeLatency(baseLatencyMs),
    summary,
    requestPayload: {
      jsonrpc: '2.0',
      id: callId,
      method: 'tools/call',
      params: {
        name: tool,
        arguments: args,
      },
      _meta: {
        transport: 'streamable-http',
        endpoint,
        auth: 'OAuth 2.1 Bearer (simulated)',
      },
    },
    responsePayload: {
      jsonrpc: '2.0',
      id: callId,
      result: {
        content: [{ type: 'json', json: result }],
        isError: false,
      },
    },
  };
}

/**
 * Reference implementation snippet shown in the MCP Inspector "Architecture" tab
 * explaining how production calls connect to mcp.swiggy.com/food & /im.
 */
export const LIVE_MCP_ARCHITECTURE_SNIPPET = `// Production Streamable HTTP + OAuth 2.1 invocation
const res = await fetch("https://mcp.swiggy.com/food", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Accept": "application/json, text/event-stream",
    "Authorization": \`Bearer \${oauthToken}\`
  },
  body: JSON.stringify({
    jsonrpc: "2.0",
    id: "mcp_001",
    method: "tools/call",
    params: {
      name: "get_bill_breakdown",
      arguments: { cart_id: "sqd_4821", coupon: "SQUAD100" }
    }
  })
});`;

