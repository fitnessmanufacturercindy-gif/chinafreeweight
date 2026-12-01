import { canLinkToBlogPath } from "./blog-links";

export function inlineFormat(text: string, publicPath: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|\*[^*\n]+\*)/g);

  return parts.map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link && !canLinkToBlogPath(link[2], publicPath)) return link[1];
    if (link) {
      const external = /^https?:\/\//.test(link[2]);
      return (
        <a key={`${index}-${link[2]}`} href={link[2]} rel={external ? "noreferrer" : undefined}>
          {link[1]}
        </a>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }
    return part;
  });
}
