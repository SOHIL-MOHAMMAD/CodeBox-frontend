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
  is_trash: boolean;
  created_at: string;
  updated_at: string;
}

// 1. Paginated response structure define karo
export interface PaginatedResponse {
  results: Snippet[];
  count: number;
}

// 2. Union Type: Response ya array hoga ya paginated object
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
      credentials : 'include',
      cache: 'no-store'
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch snippets. Status: ${res.status}`);
    }

    // 3. Cast the response
    const data: ApiResponse = await res.json();
    return data;

  } catch (error) {
    console.error("API Fetch Failed:", error);
    // Error aane par empty array return karo taaki UI crash na ho
    return [];
  }
}