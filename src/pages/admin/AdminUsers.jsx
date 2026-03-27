import { useState, useEffect } from 'react';
import { authApi } from '../../services/api';

const statusMap = {
  user: { label: 'عميل', color: 'bg-gray-100 text-gray-700' },
  admin: { label: 'مدير', color: 'bg-rose-100 text-rose-700' },
};

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Create getUsers endpoint in backend
    // For now, we'll just show placeholder
    setLoading(false);
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">المستخدمين</h2>

      <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
        <p className="text-gray-400 mb-4">قائمة المستخدمين ستتوفر قريباً</p>
        <p className="text-sm text-gray-300">يجب إنشاء endpoint لاسترجاع قائمة المستخدمين</p>
      </div>
    </div>
  );
}
