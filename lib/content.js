// Markdown content engine. Drop a .md file into content/days or content/resources and it renders.
// Frontmatter (---) becomes metadata; the body is rendered by <Markdown>.
import fs from "fs";
import path from "path";
import matter from "gray-matter";

const ROOT = path.join(process.cwd(), "content");

// github-slugger-compatible enough for plain headings (matches rehype-slug ids for the TOC).
export function slugify(text) {
  return String(text)
    .trim()
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

function readDoc(dir, slug) {
  const file = path.join(ROOT, dir, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  return { slug, meta: data, body: content, toc: extractToc(content) };
}

// Build a table of contents from the `##` headings in the markdown body.
export function extractToc(markdown) {
  const toc = [];
  const re = /^##\s+(.+?)\s*$/gm;
  let m;
  while ((m = re.exec(markdown))) {
    const label = m[1].replace(/[#*`]/g, "").trim();
    toc.push({ id: slugify(label), label });
  }
  return toc;
}

export function listDocs(dir) {
  const d = path.join(ROOT, dir);
  if (!fs.existsSync(d)) return [];
  return fs
    .readdirSync(d)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const slug = f.replace(/\.md$/, "");
      const { data } = matter(fs.readFileSync(path.join(d, f), "utf8"));
      return { slug, meta: data };
    });
}

export const getDayDoc = (slug) => readDoc("days", slug);
export const getResourceDoc = (slug) => readDoc("resources", slug);
export const listResources = () => listDocs("resources");
