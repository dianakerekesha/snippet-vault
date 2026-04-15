"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '../../../lib/api';
import { Snippet } from '../../../types/snippet';

interface EditSnippetFormProps {
  snippet: Snippet;
}

export default function EditSnippetForm({ snippet }: EditSnippetFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: snippet.title,
    content: snippet.content,
    type: snippet.type,
    tags: snippet.tags.join(', '),
  });
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const tagsArray = formData.tags
      .split(',')
      .map((tag) => tag.trim())
      .filter((tag) => tag !== '');

    try {
      setIsSaving(true);
      await api.updateSnippet(snippet._id, {
        title: formData.title,
        content: formData.content,
        type: formData.type,
        tags: tagsArray,
      });
      router.push('/');
      router.refresh();
    } catch (err) {
      setError('Помилка при збереженні змін.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      {error && <p className="mb-4 text-red-600">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-xl border shadow-sm">
        <div>
          <label className="block text-sm font-medium mb-1">Заголовок</label>
          <input
            required
            className="w-full p-2 border rounded-lg"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="Наприклад: Налаштування MongoDB"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Тип</label>
          <select
            className="w-full p-2 border rounded-lg"
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
          >
            <option value="note">Нотатка</option>
            <option value="command">Команда терміналу</option>
            <option value="link">Посилання</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Контент</label>
          <textarea
            required
            rows={5}
            className="w-full p-2 border rounded-lg font-mono text-sm"
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            placeholder="Вставте код або текст тут..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Теги (через кому)</label>
          <input
            className="w-full p-2 border rounded-lg"
            value={formData.tags}
            onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
            placeholder="react, ts, backend"
          />
        </div>

        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={isSaving}
            className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-60"
          >
            {isSaving ? 'Зберігаємо...' : 'Зберегти зміни'}
          </button>
          <button
            type="button"
            onClick={() => router.push('/')}
            className="flex-1 bg-gray-100 text-gray-600 py-2 rounded-lg font-semibold hover:bg-gray-200 transition"
          >
            Скасувати
          </button>
        </div>
      </form>
    </>
  );
}
