'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CreateSnippetPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    type: 'note',
    tags: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Перетворюємо рядок тегів у масив
    const tagsArray = formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag !== '');

    const response = await fetch('http://127.0.0.1:3000/snippets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...formData,
        tags: tagsArray,
      }),
    });

    if (response.ok) {
      router.push('/');
      router.refresh();
    } else {
      alert('Помилка при збереженні!');
    }
  };

  return (
    <main className="container mx-auto p-4 max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Створити новий сніпет</h1>
      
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
            className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Зберегти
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
    </main>
  );
}