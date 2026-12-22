import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';

const TSX_BASIC = `import React from 'react';
import { RiflePeer } from 'riflejs';
import 'riflejs/dist/RiflePeer.css';

export default function ChatRoom() {
  return (
    <div style={{ padding: '2rem' }}>
      <RiflePeer
        title="Player 1 Node"
        customId="player-one"
      />
    </div>
  );
}`;

const JSX_BASIC = `import React from 'react';
import { RiflePeer } from 'riflejs';
import 'riflejs/dist/RiflePeer.css';

export default function ChatRoom() {
  return (
    <div style={{ padding: '2rem' }}>
      <RiflePeer
        title="Player 1 Node"
        customId="player-one"
      />
    </div>
  );
}`;

const TSX_HOOK = `import React, { useState } from 'react';
import { useRiflePeer, RifleMessage } from 'riflejs';

export function CustomPeerWidget() {
  const [target, setTarget] = useState<string>('');
  const [text, setText] = useState<string>('');

  const {
    peerId,
    status,
    messages,
    connect,
    sendMessage,
    disconnect,
  } = useRiflePeer('custom-ts-id');

  return (
    <div>
      <p>My Peer ID: {peerId} ({status})</p>

      <input
        value={target}
        onChange={(e) => setTarget(e.target.value)}
        placeholder="Remote Peer ID"
      />
      <button onClick={() => connect(target)}>Connect</button>
      <button onClick={disconnect}>Disconnect</button>

      <ul>
        {messages.map((msg: RifleMessage) => (
          <li key={msg.id}>
            <strong>{msg.sender}:</strong> {msg.text}
          </li>
        ))}
      </ul>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type message..."
      />
      <button onClick={() => { sendMessage(text); setText(''); }}>
        Send
      </button>
    </div>
  );
}`;

const JSX_HOOK = `import React, { useState } from 'react';
import { useRiflePeer } from 'riflejs';

export function CustomPeerWidget() {
  const [target, setTarget] = useState('');
  const [text, setText] = useState('');

  const {
    peerId,
    status,
    messages,
    connect,
    sendMessage,
    disconnect,
  } = useRiflePeer('custom-js-id');

  return (
    <div>
      <p>My Peer ID: {peerId} ({status})</p>

      <input
        value={target}
        onChange={(e) => setTarget(e.target.value)}
        placeholder="Remote Peer ID"
      />
      <button onClick={() => connect(target)}>Connect</button>
      <button onClick={disconnect}>Disconnect</button>

      <ul>
        {messages.map((msg) => (
          <li key={msg.id}>
            <strong>{msg.sender}:</strong> {msg.text}
          </li>
        ))}
      </ul>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type message..."
      />
      <button onClick={() => { sendMessage(text); setText(''); }}>
        Send
      </button>
    </div>
  );
}`;

function CodeTabs({ tsxCode, jsxCode }) {
  const [lang, setLang] = useState('tsx');
  const [copied, setCopied] = useState(false);
  const activeCode = lang === 'tsx' ? tsxCode : jsxCode;

  const copy = () => {
    navigator.clipboard.writeText(activeCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div style={{ border: '1px solid #d5e0cc', borderRadius: '14px', overflow: 'hidden', margin: '1rem 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#eef3e8', padding: '8px 12px', borderBottom: '1px solid #d5e0cc' }}>
        <div style={{ display: 'flex', gap: '6px' }}>
          {['tsx', 'jsx'].map((tab) => (
            <button
              key={tab}
              onClick={() => setLang(tab)}
              style={{
                padding: '4px 12px',
                borderRadius: '8px',
                border: 'none',
                fontWeight: 700,
                fontSize: '12px',
                cursor: 'pointer',
                textTransform: 'uppercase',
                background: lang === tab ? '#2f5d3a' : 'transparent',
                color: lang === tab ? '#ffffff' : '#2f5d3a',
              }}
            >
              {tab}
            </button>
          ))}
        </div>
        <button
          onClick={copy}
          style={{
            padding: '4px 10px',
            borderRadius: '8px',
            border: '1px solid #d5e0cc',
            background: '#ffffff',
            color: '#2f5d3a',
            fontWeight: 600,
            fontSize: '12px',
            cursor: 'pointer',
          }}
        >
          {copied ? 'Copied!' : 'Copy Code'}
        </button>
      </div>
      <pre style={{ margin: 0, padding: '16px', background: '#1e2d22', color: '#eef3e8', overflowX: 'auto', fontSize: '13.5px', lineHeight: 1.55 }}>
        <code>{activeCode}</code>
      </pre>
    </div>
  );
}

function DocsApp() {
  return (
    <div style={{ minHeight: '100vh', background: '#f4f7f1', color: '#1e2d22', fontFamily: 'system-ui, -apple-system, sans-serif', lineHeight: 1.65 }}>
          <header style={{ background: '#2f5d3a', color: '#ffffff', padding: '2.5rem 1.5rem', textAlign: 'center', position: 'relative' }}>
        <a
          href="/"
          style={{
            position: 'absolute',
            top: '1.25rem',
            left: '1.25rem',
            background: 'rgba(255, 255, 255, 0.16)',
            color: '#ffffff',
            border: '1px solid rgba(255, 255, 255, 0.35)',
            padding: '6px 14px',
            borderRadius: '999px',
            textDecoration: 'none',
            fontWeight: 600,
            fontSize: '13px',
          }}
        >
          ← Back to RifleJS
        </a>
        <h1 style={{ margin: '0 0 0.5rem', fontSize: '2.2rem' }}>RifleJS Documentation</h1>
        <p style={{ margin: '0 auto', maxWidth: '600px', opacity: 0.9 }}>
          Everything you need to drop PeerJS-style WebRTC connections into your React TSX or JSX app.
        </p>
      </header>


      <main style={{ maxWidth: '820px', margin: '0 auto', padding: '2rem 1.25rem 4rem' }}>
        <section style={{ background: '#ffffff', border: '1px solid #d5e0cc', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.5rem' }}>
          <h2 style={{ marginTop: 0, color: '#2f5d3a' }}>1. How RifleJS Works</h2>
          <p>
            RifleJS wraps the browser&apos;s native <code>RTCPeerConnection</code> and{' '}
            <code>RTCDataChannel</code> APIs into two clean exports:
          </p>
          <ul>
            <li><strong><code>&lt;RiflePeer /&gt;</code></strong> — A ready-to-use Meadow-styled UI card with ID copying, connection controls, and live message history.</li>
            <li><strong><code>useRiflePeer()</code></strong> — A headless React hook if you want to build your own custom UI on top of RifleJS.</li>
          </ul>
        </section>

              <section style={{ background: '#ffffff', border: '1px solid #d5e0cc', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.5rem' }}>
          <h2 style={{ marginTop: 0, color: '#2f5d3a' }}>2. Installation</h2>
          <p style={{ marginBottom: '0.5rem' }}>
            <strong>Option A — Add directly to your <code>package.json</code>:</strong>
          </p>
          <pre style={{ background: '#1e2d22', color: '#eef3e8', padding: '12px 16px', borderRadius: '10px', overflowX: 'auto', marginBottom: '1rem' }}>
            <code>{`"dependencies": {
  "riflejs": "github:riflejss/riflejss.github.io"
}`}</code>
          </pre>
          <p style={{ marginBottom: '0.5rem' }}>
            <strong>Option B — Install via terminal:</strong>
          </p>
          <pre style={{ background: '#1e2d22', color: '#eef3e8', padding: '12px 16px', borderRadius: '10px', overflowX: 'auto' }}>
            <code>npm install github:riflejss/riflejss.github.io</code>
          </pre>
        </section>


        <section style={{ background: '#ffffff', border: '1px solid #d5e0cc', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.5rem' }}>
          <h2 style={{ marginTop: 0, color: '#2f5d3a' }}>3. Quick Start: Drop-In Component (TSX &amp; JSX)</h2>
          <p>Render <code>&lt;RiflePeer /&gt;</code> anywhere in your app. Switch tabs below for TypeScript (<code>.tsx</code>) or JavaScript (<code>.jsx</code>):</p>
          <CodeTabs tsxCode={TSX_BASIC} jsxCode={JSX_BASIC} />
        </section>

        <section style={{ background: '#ffffff', border: '1px solid #d5e0cc', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.5rem' }}>
          <h2 style={{ marginTop: 0, color: '#2f5d3a' }}>4. Custom UI with <code>useRiflePeer</code> Hook (TSX &amp; JSX)</h2>
          <p>Need full control over the markup? Call <code>useRiflePeer(customId?)</code> directly:</p>
          <CodeTabs tsxCode={TSX_HOOK} jsxCode={JSX_HOOK} />
        </section>

        <section style={{ background: '#ffffff', border: '1px solid #d5e0cc', borderRadius: '16px', padding: '1.5rem' }}>
          <h2 style={{ marginTop: 0, color: '#2f5d3a' }}>5. API Reference</h2>
          <h3><code>&lt;RiflePeer /&gt;</code> Props</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '1.5rem', fontSize: '14px' }}>
            <thead>
              <tr style={{ background: '#eef3e8', textAlign: 'left' }}>
                <th style={{ padding: '10px', border: '1px solid #d5e0cc' }}>Prop</th>
                <th style={{ padding: '10px', border: '1px solid #d5e0cc' }}>Type</th>
                <th style={{ padding: '10px', border: '1px solid #d5e0cc' }}>Default</th>
                <th style={{ padding: '10px', border: '1px solid #d5e0cc' }}>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ padding: '10px', border: '1px solid #d5e0cc' }}><code>customId</code></td>
                <td style={{ padding: '10px', border: '1px solid #d5e0cc' }}><code>string</code></td>
                <td style={{ padding: '10px', border: '1px solid #d5e0cc' }}>Auto-generated</td>
                <td style={{ padding: '10px', border: '1px solid #d5e0cc' }}>Optional fixed ID for this peer node.</td>
              </tr>
              <tr>
                <td style={{ padding: '10px', border: '1px solid #d5e0cc' }}><code>title</code></td>
                <td style={{ padding: '10px', border: '1px solid #d5e0cc' }}><code>string</code></td>
                <td style={{ padding: '10px', border: '1px solid #d5e0cc' }}><code>&quot;RifleJS P2P Node&quot;</code></td>
                <td style={{ padding: '10px', border: '1px solid #d5e0cc' }}>Header label shown at the top of the card.</td>
              </tr>
            </tbody>
          </table>

          <h3><code>useRiflePeer(customId?)</code> Return Values</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
            <thead>
              <tr style={{ background: '#eef3e8', textAlign: 'left' }}>
                <th style={{ padding: '10px', border: '1px solid #d5e0cc' }}>Property</th>
                <th style={{ padding: '10px', border: '1px solid #d5e0cc' }}>Type</th>
                <th style={{ padding: '10px', border: '1px solid #d5e0cc' }}>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ padding: '10px', border: '1px solid #d5e0cc' }}><code>peerId</code></td>
                <td style={{ padding: '10px', border: '1px solid #d5e0cc' }}><code>string</code></td>
                <td style={{ padding: '10px', border: '1px solid #d5e0cc' }}>Unique ID other peers use to connect to you.</td>
              </tr>
              <tr>
                <td style={{ padding: '10px', border: '1px solid #d5e0cc' }}><code>remoteId</code></td>
                <td style={{ padding: '10px', border: '1px solid #d5e0cc' }}><code>string</code></td>
                <td style={{ padding: '10px', border: '1px solid #d5e0cc' }}>The ID of the currently connected peer.</td>
              </tr>
              <tr>
                <td style={{ padding: '10px', border: '1px solid #d5e0cc' }}><code>status</code></td>
                <td style={{ padding: '10px', border: '1px solid #d5e0cc' }}><code>&apos;disconnected&apos; | &apos;connecting&apos; | &apos;connected&apos; | &apos;error&apos;</code></td>
                <td style={{ padding: '10px', border: '1px solid #d5e0cc' }}>Live WebRTC data channel connection state.</td>
              </tr>
              <tr>
                <td style={{ padding: '10px', border: '1px solid #d5e0cc' }}><code>messages</code></td>
                <td style={{ padding: '10px', border: '1px solid #d5e0cc' }}><code>RifleMessage[]</code></td>
                <td style={{ padding: '10px', border: '1px solid #d5e0cc' }}>Array of sent and received messages (<code>id</code>, <code>sender</code>, <code>text</code>, <code>timestamp</code>).</td>
              </tr>
              <tr>
                <td style={{ padding: '10px', border: '1px solid #d5e0cc' }}><code>connect(targetId)</code></td>
                <td style={{ padding: '10px', border: '1px solid #d5e0cc' }}><code>(id: string) =&gt; Promise&lt;void&gt;</code></td>
                <td style={{ padding: '10px', border: '1px solid #d5e0cc' }}>Initiates a WebRTC offer to another peer ID.</td>
              </tr>
              <tr>
                <td style={{ padding: '10px', border: '1px solid #d5e0cc' }}><code>sendMessage(text)</code></td>
                <td style={{ padding: '10px', border: '1px solid #d5e0cc' }}><code>(text: string) =&gt; void</code></td>
                <td style={{ padding: '10px', border: '1px solid #d5e0cc' }}>Sends a JSON message payload over the open data channel.</td>
              </tr>
              <tr>
                <td style={{ padding: '10px', border: '1px solid #d5e0cc' }}><code>disconnect()</code></td>
                <td style={{ padding: '10px', border: '1px solid #d5e0cc' }}><code>() =&gt; void</code></td>
                <td style={{ padding: '10px', border: '1px solid #d5e0cc' }}>Closes the active data channel and peer connection.</td>
              </tr>
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <DocsApp />
  </React.StrictMode>
);
