// 1. Snippet ka type define karein taaki frontend par aage mapping aasan ho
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
  tags_details: TagDetail[]; // Backend se tags_details array aayega
  is_favorite: boolean;
  is_trash: boolean;
  created_at: string;
  updated_at: string;
}

// 2. searchParams prop add kiya taaki filtering aur sorting kaam kare
export default async function FetchSnippet(
  searchParams?: { [key: string]: string | string[] | undefined }
): Promise<Snippet[]> {
  try {
    // 3. Query string build karne ka safe aur clean tareeka
    const query = new URLSearchParams();
    
    if (searchParams) {
      Object.entries(searchParams).forEach(([key, value]) => {
        // Agar value exist karti hai (undefined ya empty nahi hai), toh query me add karein
        if (value) {
          query.append(key, String(value));
        }
      });
    }

    const queryString = query.toString();
    const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000';
    
    // Agar query string hai, toh '?' ke saath add karein, varna sirf base URL rakhein
    const fetchUrl = `${baseUrl}/api/snippets/${queryString ? `?${queryString}` : ''}`;

    const res = await fetch(fetchUrl, {
      cache: 'no-store' // Hamesha latest database entries fetch karega
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch snippets. Status: ${res.status}`);
    }

    const data: Snippet[] = await res.json();
    return data;

  } catch (error) {
    console.error("Error fetching snippets:", error);
    return []; 
  }
}