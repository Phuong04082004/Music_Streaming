import MainLayout from '@/components/layout/MainLayout';
import { AdminPanel } from '@/components/admin/AdminPanel';

export default function Admin() {
  return (
    <MainLayout>
      <div className="p-6">
        <AdminPanel />
      </div>
    </MainLayout>
  );
}
