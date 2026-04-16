import { api } from "../../../lib/api";
import { Snippet } from "../../../types/snippet";
import EditSnippetForm from "./EditSnippetForm";

export default async function EditSnippetPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  try {
    const snippet = await api.getSnippet(id);

    return (
      <main className="container mx-auto p-4 max-w-2xl">
        <h1 className="text-2xl font-bold mb-6">Редагувати сніпет</h1>
        <EditSnippetForm snippet={snippet} />
      </main>
    );
  } catch (error) {
    return (
      <main className="container mx-auto p-4 max-w-2xl">
        <h1 className="text-2xl font-bold mb-6">Редагувати сніпет</h1>
        <p className="text-red-600">
          Не вдалося завантажити сніпет для редагування.
        </p>
      </main>
    );
  }
}
