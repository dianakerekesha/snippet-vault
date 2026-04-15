'use client';
import { api } from '../../lib/api';
import { useRouter } from 'next/navigation';

export default function DeleteButton({ id }: { id: string }) {
  const router = useRouter();

  const handleDelete = async () => {
    if (confirm('Видалити цей сніпет?')) {
      await api.deleteSnippet(id);
      router.refresh();
    }
  };

  return (
    <button onClick={handleDelete} className="text-red-500 hover:underline text-sm">
      Delete
    </button>
  );
}