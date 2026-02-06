'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

/**
 * NOTE: Đây là trang login MOCK để bạn có "đường chạy UI" ngay.
 * Khi làm thật: thay bằng Supabase Auth / SSO tuỳ trường.
 */
export default function LoginPage() {
  const [role, setRole] = useState('student');
  const router = useRouter();

  function onLogin(e) {
    e.preventDefault();
    // TODO: replace with real auth
    router.push(`/(dashboard)/${role}`);
  }

  return (
    <main style={{ padding: 24, maxWidth: 520, margin: '0 auto' }}>
      <h2>Login (Mock)</h2>
      <form onSubmit={onLogin} style={{ display: 'grid', gap: 12 }}>
        <label>
          Chọn vai trò:
          <select value={role} onChange={(e) => setRole(e.target.value)} style={{ marginLeft: 8 }}>
            <option value="student">student</option>
            <option value="faculty">faculty</option>
            <option value="dept">dept</option>
            <option value="training">training</option>
            <option value="qa">qa</option>
            <option value="tutor">tutor</option>
            <option value="admin">admin</option>
          </select>
        </label>
        <button
          type="submit"
          style={{ padding: 10, borderRadius: 10, border: '1px solid #ddd', cursor: 'pointer' }}
        >
          Login
        </button>
      </form>
    </main>
  );
}
