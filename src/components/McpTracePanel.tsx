import React, { useMemo, useState } from 'react';
import {
  Activity,
  Check,
  ChevronDown,
  ChevronRight,
  Code2,
  Copy,
  Download,
  Lock,
  Radio,
  Server,
  Trash2,
  X,
} from 'lucide-react';
import type { McpServerId, McpTraceEntry } from '../types';
import { LIVE_MCP_ARCHITECTURE_SNIPPET } from '../mcp/swiggyMcpClient';

interface McpTracePanelProps {
  traces: McpTraceEntry[];
  onClear: () => void;
  onClose: () => void;
}

function syntaxHighlightJson(obj: unknown): string {
  return JSON.stringify(obj, null, 2);
}

export const McpTracePanel: React.FC<McpTracePanelProps> = ({ traces, onClear, onClose }) => {
  const [activeTab, setActiveTab] = useState<'trace' | 'arch'>('trace');
  const [filter, setFilter] = useState<'all' | McpServerId>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (filter === 'all') return traces;
    return traces.filter((t) => t.server === filter);
  }, [traces, filter]);

  const foodCount = traces.filter((t) => t.server === 'food').length;
  const imCount = traces.filter((t) => t.server === 'im').length;

  const avgLatency = useMemo(() => {
    if (traces.length === 0) return 0;
    return Math.round(traces.reduce((acc, t) => acc + t.latencyMs, 0) / traces.length);
  }, [traces]);

  const handleCopyJson = (entry: McpTraceEntry) => {
    const payload = JSON.stringify(
      { request: entry.requestPayload, response: entry.responsePayload },
      null,
      2
    );
    navigator.clipboard?.writeText(payload).catch(() => {});
    setCopiedId(entry.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const handleExportAll = () => {
    const blob = new Blob([JSON.stringify(traces, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `swiggy-squad-mcp-trace-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <aside className="mcp-panel" aria-label="Swiggy MCP Live Trace Inspector">
      <div className="mcp-header">
        <div className="mcp-title-row">
          <div className="mcp-title-group">
            <span className="mcp-live-dot" />
            <div>
              <h2 className="mcp-title">Swiggy MCP Live Trace</h2>
              <p className="mcp-subtitle">Streamable HTTP • OAuth 2.1 • Simulated Mode</p>
            </div>
          </div>
          <button
            type="button"
            className="mcp-icon-btn"
            onClick={onClose}
            title="Hide MCP Trace panel"
            aria-label="Hide MCP Trace panel"
          >
            <X size={16} />
          </button>
        </div>

        <div className="mcp-mode-bar">
          <div className="mcp-tabs">
            <button
              type="button"
              className={`mcp-tab ${activeTab === 'trace' ? 'active' : ''}`}
              onClick={() => setActiveTab('trace')}
            >
              <Activity size={13} />
              Live Log ({traces.length})
            </button>
            <button
              type="button"
              className={`mcp-tab ${activeTab === 'arch' ? 'active' : ''}`}
              onClick={() => setActiveTab('arch')}
            >
              <Code2 size={13} />
              MCP Client Spec
            </button>
          </div>
          <div className="mcp-stats-mini">
            <span>{avgLatency ? `${avgLatency}ms avg` : 'Idle'}</span>
          </div>
        </div>
      </div>

      {activeTab === 'trace' ? (
        <>
          <div className="mcp-toolbar">
            <div className="mcp-filter-pills">
              <button
                type="button"
                className={`mcp-filter-pill ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
              >
                All ({traces.length})
              </button>
              <button
                type="button"
                className={`mcp-filter-pill food ${filter === 'food' ? 'active' : ''}`}
                onClick={() => setFilter('food')}
              >
                /food ({foodCount})
              </button>
              <button
                type="button"
                className={`mcp-filter-pill im ${filter === 'im' ? 'active' : ''}`}
                onClick={() => setFilter('im')}
              >
                /im ({imCount})
              </button>
            </div>

            <div className="mcp-toolbar-actions">
              <button
                type="button"
                className="mcp-mini-btn"
                onClick={handleExportAll}
                disabled={traces.length === 0}
                title="Export trace JSON"
              >
                <Download size={13} />
              </button>
              <button
                type="button"
                className="mcp-mini-btn"
                onClick={onClear}
                disabled={traces.length === 0}
                title="Clear trace log"
              >
                <Trash2 size={13} />
              </button>
            </div>
          </div>

          <div className="mcp-trace-list">
            {filtered.length === 0 ? (
              <div className="mcp-empty">
                <Radio size={26} className="mcp-empty-icon" />
                <p className="mcp-empty-title">Listening for MCP tool calls…</p>
                <p className="mcp-empty-desc">
                  Interact with Swiggy Squad on the left to watch real-time{' '}
                  <code>mcp.swiggy.com/food</code> &amp; <code>/im</code> JSON-RPC 2.0 calls fire.
                </p>
              </div>
            ) : (
              filtered.map((entry, idx) => {
                const isExpanded = expandedId === entry.id || (expandedId === null && idx === 0);
                return (
                  <div
                    key={entry.id}
                    className={`mcp-entry ${entry.server} ${idx === 0 ? 'latest' : ''}`}
                  >
                    <button
                      type="button"
                      className="mcp-entry-head"
                      onClick={() => setExpandedId(isExpanded ? '__none__' : entry.id)}
                    >
                      <div className="mcp-entry-left">
                        <span className="mcp-chevron">
                          {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                        </span>
                        <span className={`mcp-server-badge ${entry.server}`}>
                          {entry.server === 'food' ? 'FOOD' : 'IM'}
                        </span>
                        <code className="mcp-tool-name">{entry.tool}</code>
                      </div>
                      <div className="mcp-entry-right">
                        <span className="mcp-latency">{entry.latencyMs}ms</span>
                        <span className="mcp-status-ok">200</span>
                      </div>
                    </button>

                    <div className="mcp-entry-meta">
                      <span className="mcp-summary">{entry.summary}</span>
                      <span className="mcp-time">{entry.timestamp}</span>
                    </div>

                    {isExpanded && (
                      <div className="mcp-entry-body">
                        <div className="mcp-payload-header">
                          <span className="mcp-endpoint-tag">{entry.endpoint}</span>
                          <button
                            type="button"
                            className="mcp-copy-btn"
                            onClick={() => handleCopyJson(entry)}
                          >
                            {copiedId === entry.id ? <Check size={12} /> : <Copy size={12} />}
                            {copiedId === entry.id ? 'Copied' : 'Copy JSON'}
                          </button>
                        </div>

                        <div className="mcp-json-block">
                          <div className="mcp-json-label req">REQUEST • JSON-RPC 2.0</div>
                          <pre>{syntaxHighlightJson(entry.requestPayload)}</pre>
                        </div>

                        <div className="mcp-json-block">
                          <div className="mcp-json-label res">RESPONSE • OK</div>
                          <pre>{syntaxHighlightJson(entry.responsePayload)}</pre>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </>
      ) : (
        <div className="mcp-arch-view">
          <div className="mcp-arch-card">
            <div className="mcp-arch-card-head">
              <Server size={15} />
              <span>Connected MCP Servers (Official Spec)</span>
            </div>
            <div className="mcp-server-row">
              <span className="mcp-server-badge food">FOOD</span>
              <div>
                <code>https://mcp.swiggy.com/food</code>
                <p>search_restaurants, get_menu, update_cart, apply_coupon, get_bill_breakdown, place_order</p>
              </div>
            </div>
            <div className="mcp-server-row">
              <span className="mcp-server-badge im">IM</span>
              <div>
                <code>https://mcp.swiggy.com/im</code>
                <p>instamart_search, instamart_update_cart (late-night add-ons)</p>
              </div>
            </div>
          </div>

          <div className="mcp-arch-card">
            <div className="mcp-arch-card-head">
              <Lock size={15} />
              <span>Why Simulated Mode for Demo?</span>
            </div>
            <p className="mcp-arch-text">
              Production Swiggy MCP uses <strong>Streamable HTTP + OAuth 2.1</strong>. This local
              prototype keeps the exact JSON-RPC 2.0 client contract in{' '}
              <code>src/mcp/swiggyMcpClient.ts</code> and runs deterministically offline so video
              walkthroughs never break on auth expiry or live network hiccups.
            </p>
          </div>

          <div className="mcp-arch-card">
            <div className="mcp-arch-card-head">
              <Code2 size={15} />
              <span>Client Invocation Contract</span>
            </div>
            <pre className="mcp-code-snippet">{LIVE_MCP_ARCHITECTURE_SNIPPET}</pre>
          </div>
        </div>
      )}
    </aside>
  );
};

