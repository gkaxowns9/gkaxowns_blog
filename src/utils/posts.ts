import { parseMarkdown, type Post } from './postParser';

// Eagerly load all markdown posts using Vite's import.meta.glob
export function getAllPosts(): Post[] {
  // Vite import.meta.glob loads markdown files as raw strings
  const publicModules = import.meta.glob(['/public/posts/*.md', '../../public/posts/*.md'], { query: '?raw', eager: true }) as Record<string, { default: string }>;
  const srcModules = import.meta.glob('../posts/*.md', { query: '?raw', eager: true }) as Record<string, { default: string }>;
  const modules = { ...srcModules, ...publicModules };
  
  const seenFileNames = new Set<string>();
  const posts: Post[] = [];

  for (const path in modules) {
    const fileName = path.split('/').pop() || '';
    if (!fileName || seenFileNames.has(fileName)) continue;
    seenFileNames.add(fileName);

    const rawContent = modules[path].default || '';
    
    if (rawContent) {
      const parsedPost = parseMarkdown(fileName, rawContent);
      posts.push(parsedPost);
    }
  }

  // Sort posts by date (newest first). Dates are ISO 8601 local time strings.
  const toTime = (dateStr: string) => {
    const time = new Date(dateStr).getTime();
    return isNaN(time) ? 0 : time;
  };
  return posts.sort((a, b) => toTime(b.date) - toTime(a.date));
}
