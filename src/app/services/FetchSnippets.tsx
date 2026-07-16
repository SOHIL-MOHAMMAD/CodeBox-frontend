export interface TagDetail {
  id: number;
  name: string;
}

export interface Snippet {
  id: number;
  title: string;
  description: string;
  language: string;
  code: string;
  tags_details: TagDetail[];
  is_favorite: boolean;
  is_trashed: boolean;
  created_at: string;
  updated_at: string;
}

export interface PaginatedResponse {
  results: Snippet[];
  count: number;
}

// Union Type
export type ApiResponse = Snippet[] | PaginatedResponse;

export default async function FetchSnippet(
  searchParams?: { [key: string]: string | string[] | undefined }
): Promise<ApiResponse> {
  try {
    const query = new URLSearchParams();
    if (searchParams) {
      Object.entries(searchParams).forEach(([key, value]) => {
        if (value) query.append(key, String(value));
      });
    }

    const queryString = query.toString();
    const fetchUrl = `/api/snippets${queryString ? `?${queryString}` : ''}`;

    const res = await fetch(fetchUrl, {
      method: 'GET',
      headers: { 
        'Content-Type': 'application/json',
      },
      // Important: Next.js proxy route ke liye credentials zaroori hain
      credentials: 'include', 
      cache: 'no-store'
    });

    if (!res.ok) {
      // Error hone par null return karo, taaki UI handle kar sake
      return { results: [], count: 0 };
    }

    return await res.json();

  } catch (error) {
    console.error("API Fetch Failed:", error);
    // Crash hone se bachane ke liye safe empty object return karo
    return { results: [], count: 0 };
  }
}