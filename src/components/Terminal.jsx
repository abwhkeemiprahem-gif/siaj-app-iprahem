import React, { useEffect, useRef } from 'react';
import { Terminal } from 'xterm';
import { FitAddon } from 'xterm-addon-fit';
import 'xterm/css/xterm.css';

export default function TerminalComponent({ onExecute }) {
  const containerRef = useRef(null);
  const termRef = useRef(null);

  useEffect(() => {
    const term = new Terminal({ cols: 80, rows: 20, cursorBlink: true });
    const fitAddon = new FitAddon();
    term.loadAddon(fitAddon);
    term.open(containerRef.current);
    fitAddon.fit();
    term.writeln('Welcome to the embedded terminal (demo). Type and press Enter.');
    term.write('$ ');

    term.onData(data => {
      if (data === '\r') {
        term.write('\r\n$ ');
      } else {
        term.write(data);
      }
    });

    termRef.current = term;
    return () => term.dispose();
  }, []);

  return <div ref={containerRef} className="w-full h-56 bg-black rounded" />;
}
