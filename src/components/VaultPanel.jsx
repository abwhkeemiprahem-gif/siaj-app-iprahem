import React, { useEffect, useState } from 'react';
import { db } from '../lib/firebaseClient';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { getAuth, signInAnonymously } from 'firebase/auth';

/* Crypto helpers (same approach as before) */
function generateId() { return Math.random().toString(36).slice(2,9); }
async function generateKey() { return crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt','decrypt']); }
async function encryptText(key, text) {
  const enc = new TextEncoder();
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = await crypto.subtle.encrypt({ name:'AES-GCM', iv }, key, enc.encode(text));
  const buf = new Uint8Array(ciphertext);
  const combined = new Uint8Array(iv.byteLength + buf.byteLength);
  combined.set(iv,0); combined.set(buf, iv.byteLength);
  return btoa(String.fromCharCode(...combined));
}
async function decryptText(key, dataB64) {
  const combined = Uint8Array.from(atob(dataB64), c => c.charCodeAt(0));
  const iv = combined.slice(0,12);
  const data = combined.slice(12);
  const dec = await crypto.subtle.decrypt({ name:'AES-GCM', iv }, key, data);
  return new TextDecoder().decode(dec);
}

/* Firebase helpers */
async function ensureAuth() {
  try {
    const auth = getAuth();
    if (!auth.currentUser) {
      await signInAnonymously(auth);
    }
    return auth.currentUser?.uid || null;
  } catch (e) {
    console.warn('ensureAuth error', e);
    return null;
  }
}
async function saveVaultToFirestore(userId, items) {
  if (!userId) return;
  try { await setDoc(doc(db, 'vaults', userId), { items, updatedAt: Date.now() }); }
  catch(e){ console.error('saveVaultToFirestore failed', e); }
}
async function loadVaultFromFirestore(userId) {
  if (!userId) return [];
  try { const snap = await getDoc(doc(db,'vaults',userId)); return snap.exists()? (snap.data().items || []) : []; }
  catch(e){ console.error('loadVaultFromFirestore failed', e); return []; }
}

export default function VaultPanel({ initialItems = [], onSave }) {
  const [items, setItems] = useState(initialItems);
  const [keyObj, setKeyObj] = useState(null);
  const [newName, setNewName] = useState('');
  const [newSecret, setNewSecret] = useState('');

  useEffect(() => {
    let mounted = true;
    (async () => {
      // determine if configured for Firebase (simple check)
      const apiKey = import.meta.env.VITE_FIREBASE_API_KEY || '';
      const hasFirebase = apiKey && !apiKey.includes('PLACEHOLDER');
      if (hasFirebase) {
        const uid = await ensureAuth();
        if (uid) {
          const remoteItems = await loadVaultFromFirestore(uid);
          if (mounted && remoteItems && remoteItems.length) setItems(remoteItems);
        }
      } else {
        // fallback load from localStorage
        try {
          const local = localStorage.getItem('vault_items');
          if (local) setItems(JSON.parse(local));
        } catch(e){/* ignore */ }
      }
    })();

    // generate ephemeral crypto key (demo)
    let cancelled = false;
    (async () => {
      try {
        const k = await generateKey();
        if (!cancelled) setKeyObj(k);
      } catch(e){ console.warn('generateKey failed', e); }
    })();

    return () => { mounted = false; cancelled = true; };
  }, []);

  const persistItems = async (nextItems) => {
    try {
      const apiKey = import.meta.env.VITE_FIREBASE_API_KEY || '';
      const hasFirebase = apiKey && !apiKey.includes('PLACEHOLDER');
      if (hasFirebase) {
        const uid = await ensureAuth();
        if (uid) await saveVaultToFirestore(uid, nextItems);
      } else {
        localStorage.setItem('vault_items', JSON.stringify(nextItems));
      }
    } catch(e){ console.error('persistItems failed', e); }
  };

  const addItem = async () => {
    if (!newName) return;
    const id = generateId();
    let secret = newSecret || '';
    if (keyObj && secret) secret = await encryptText(keyObj, secret);
    const it = { id, name: newName, secret, encrypted: Boolean(secret && keyObj) };
    const next = [it, ...items];
    setItems(next);
    setNewName(''); setNewSecret('');
    if (onSave) onSave(next);
    persistItems(next);
  };

  const removeItem = (id) => {
    const next = items.filter(i => i.id !== id);
    setItems(next);
    if (onSave) onSave(next);
    persistItems(next);
  };

  const decryptItem = async (it) => {
    if (!it.encrypted || !keyObj) return alert('No encryption or key missing');
    try { const plain = await decryptText(keyObj, it.secret); alert('Decrypted: ' + plain); }
    catch(e){ alert('Decrypt failed: ' + e.message); }
  };

  const copySecret = async (it) => {
    try {
      const plain = it.encrypted ? await decryptText(keyObj, it.secret) : (it.secret || '');
      await navigator.clipboard.writeText(plain);
      alert('Copied to clipboard');
    } catch(e){ alert('Copy failed: ' + e.message); }
  };

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(items,null,2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob); const a = document.createElement('a');
    a.href = url; a.download = 'vault-export.json'; a.click(); URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <input className="p-2 bg-black/30 rounded" placeholder="Name" value={newName} onChange={e => setNewName(e.target.value)} />
        <input className="p-2 bg-black/30 rounded" placeholder="Secret" value={newSecret} onChange={e => setNewSecret(e.target.value)} />
      </div>
      <div className="flex gap-2">
        <button onClick={addItem} className="px-3 py-2 bg-cyber-blue text-black rounded">Add</button>
        <button onClick={exportJSON} className="px-3 py-2 bg-white/5 rounded">Export JSON</button>
      </div>

      <div className="mt-4 space-y-3">
        {items.length === 0 && <div className="text-zinc-400">No items in vault.</div>}
        {items.map(it => (
          <div key={it.id} className="p-3 bg-black/20 rounded flex items-start justify-between">
            <div>
              <div className="font-medium">{it.name}</div>
              <div className="text-xs text-zinc-400">{it.encrypted ? 'Encrypted' : (it.secret ? 'Plain' : 'Empty')}</div>
            </div>
            <div className="flex gap-2">
              <button className="px-2 py-1 bg-white/5 rounded" onClick={() => decryptItem(it)}>Decrypt</button>
              <button className="px-2 py-1 bg-white/5 rounded" onClick={() => copySecret(it)}>Copy</button>
              <button className="px-2 py-1 bg-white/5 rounded" onClick={() => removeItem(it.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
