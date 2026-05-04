import React from 'react';
import VaultPanel from '../components/VaultPanel';

export default function Vault() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">الخزنة</h1>
      <VaultPanel />
    </div>
  );
}
