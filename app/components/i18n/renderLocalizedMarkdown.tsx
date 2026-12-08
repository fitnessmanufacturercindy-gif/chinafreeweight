import type { ReactNode } from "react";
import { canLinkToBlogPath } from "../../resources/blog-links";

export function renderLocalizedInlineMarkdown(text: string, publicPath: string): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link && !canLinkToBlogPath(link[2], publicPath)) return link[1];
    if (link) return <a key={`${index}-${link[2]}`} href={link[2]}>{link[1]}</a>;
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
    return part;
  });
}

function parseTableRow(line: string) {
  return line.replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim());
}

export function renderLocalizedMarkdown(markdown: string, publicPath: string): ReactNode[] {
  const format = (text: string) => renderLocalizedInlineMarkdown(text, publicPath);
  const lines = markdown.split("\n");
  const output: ReactNode[] = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index].trim();
    if (!line) { index += 1; continue; }
    if (line.startsWith("### ")) {
      output.push(<h3 key={`h3-${index}`}>{format(line.slice(4))}</h3>);
      index += 1;
      continue;
    }
    if (line.startsWith("| ") && /^\|?\s*:?-+/.test(lines[index + 1]?.trim() ?? "")) {
      const headers = parseTableRow(line);
      index += 2;
      const rows: string[][] = [];
      while (index < lines.length && lines[index].trim().startsWith("|")) {
        rows.push(parseTableRow(lines[index].trim()));
        index += 1;
      }
      output.push(
        <div className="localized-table-wrap" key={`table-${index}`}>
          <table><thead><tr>{headers.map((header) => <th scope="col" key={header}>{format(header)}</th>)}</tr></thead>
            <tbody>{rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{format(cell)}</td>)}</tr>)}</tbody>
          </table>
        </div>
      );
      continue;
    }
    if (line.startsWith("- ")) {
      const items: string[] = [];
      while (index < lines.length && lines[index].trim().startsWith("- ")) {
        items.push(lines[index].trim().slice(2));
        index += 1;
      }
      output.push(<ul className="localized-checklist" key={`ul-${index}`}>{items.map((item) => <li key={item}>{format(item)}</li>)}</ul>);
      continue;
    }
    if (/^\d+\. /.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^\d+\. /.test(lines[index].trim())) {
        items.push(lines[index].trim().replace(/^\d+\. /, ""));
        index += 1;
      }
      output.push(<ol key={`ol-${index}`}>{items.map((item) => <li key={item}>{format(item)}</li>)}</ol>);
      continue;
    }
    const paragraph = [line];
    index += 1;
    while (index < lines.length && lines[index].trim() && !/^(### |\| |- |\d+\. )/.test(lines[index].trim())) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    output.push(<p key={`p-${index}`}>{format(paragraph.join(" "))}</p>);
  }
  return output;
}
