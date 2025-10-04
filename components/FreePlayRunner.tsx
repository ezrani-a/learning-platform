'use client';

import { useEffect, useRef, useState } from 'react';

export default function FreePlayRunner() {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [code, setCode] = useState<string>('// Write any JavaScript here\nconsole.log("Hello from Free Play!")');
  const [output, setOutput] = useState<string>('');
  const [isRunning, setIsRunning] = useState(false);
  const [iframeHtml, setIframeHtml] = useState<string>('');

  useEffect(() => {
    const handler = (event: MessageEvent) => {
      if (event.data && event.data.source === 'freeplay') {
        if (event.data.type === 'log') {
          setOutput(prev => prev + event.data.payload + '\n');
        } else if (event.data.type === 'done') {
          setIsRunning(false);
        }
      }
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, []);

  const run = () => {
    setOutput('');
    setIsRunning(true);
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"/></head><body>
<script>
  (function(){
    const send = (type, payload) => parent.postMessage({ source: 'freeplay', type, payload }, '*');
    const originalLog = console.log;
    console.log = function(){
      try { send('log', Array.from(arguments).map(String).join(' ')); } catch(e) {}
      originalLog.apply(console, arguments);
    };
    try {
      ${code.replace(/<\//g, '<\\/')} 
      send('done');
    } catch (e) {
      send('log', 'Error: ' + (e && e.message ? e.message : String(e)));
      send('done');
    }
  })();
<\/script>
</body></html>`;
    setIframeHtml(html);
  };

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-lg">Free Play (Run Your Code)</h3>
        <button className="btn-primary text-sm" onClick={run} disabled={isRunning}>
          {isRunning ? 'Running…' : 'Run'}
        </button>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full h-64 font-mono text-sm p-4 border rounded-lg"
          spellCheck={false}
        />
        <div className="bg-gray-900 text-white rounded-lg p-4 h-64 overflow-auto">
          <div className="text-gray-400 text-sm mb-2">Output</div>
          <pre className="whitespace-pre-wrap font-mono text-sm">{output || '//'}</pre>
        </div>
      </div>
      <iframe ref={iframeRef} sandbox="allow-scripts" className="hidden" srcDoc={iframeHtml} />
    </div>
  );
}


