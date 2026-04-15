export interface Snippet {
  _id: string;
  title: string;
  content: string;
  tags: string[];
  type: 'link' | 'note' | 'command';
  createdAt: string;
  updatedAt: string;
}

export interface SnippetsResponse {
  items: Snippet[];
  total: number;
  page: number;
  lastPage: number;
}