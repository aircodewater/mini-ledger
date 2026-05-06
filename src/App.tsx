import { Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from '@/components/AppLayout';
import { AddRecordPage } from '@/pages/AddRecordPage';
import { HomePage } from '@/pages/HomePage';
import { RecordsPage } from '@/pages/RecordsPage';
import { StatsPage } from '@/pages/StatsPage';

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="records" element={<RecordsPage />} />
        <Route path="add" element={<AddRecordPage />} />
        <Route path="stats" element={<StatsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
