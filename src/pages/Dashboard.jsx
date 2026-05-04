import React from 'react';
import Terminal from '../components/Terminal';

export default function Dashboard() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">لوحة التحكم</h1>
      <p className="mb-4 text-zinc-300">مثال صفحة Dashboard تحتوي محاكي Terminal تجريبي.</p>
      <div className="mb-6">
        <Terminal />
      </div>
    </div>
  );
}
