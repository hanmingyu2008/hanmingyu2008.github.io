// Preview the double-dollar math syntax supported by kramdown.
// Rules run before normal Markdown escaping, leaving code blocks/spans alone.
export default function mathMarkdown(md) {
  md.inline.ruler.before('escape', 'math_inline', (state, silent) => {
    const start = state.pos;
    if (state.src.slice(start, start + 2) !== '$$') return false;
    const end = state.src.indexOf('$$', start + 2);
    if (end < 0) return false;
    if (!silent) {
      const token = state.push('math_inline', 'math', 0);
      token.content = state.src.slice(start + 2, end);
    }
    state.pos = end + 2;
    return true;
  });
  md.block.ruler.before('fence', 'math_block', (state, startLine, endLine, silent) => {
    const start = state.bMarks[startLine] + state.tShift[startLine];
    const first = state.src.slice(start, state.eMarks[startLine]);
    if (!first.startsWith('$$')) return false;
    // A paragraph can begin with inline math and continue with ordinary text.
    // Do not swallow following paragraphs while looking for a block terminator.
    const inlineEnd = first.indexOf('$$', 2);
    if (inlineEnd >= 0 && first.slice(inlineEnd + 2).trim()) return false;
    let end = startLine;
    let source = first.slice(2);
    if (!source.trimEnd().endsWith('$$')) {
      for (end = startLine + 1; end < endLine; end++) {
        const line = state.src.slice(state.bMarks[end] + state.tShift[end], state.eMarks[end]);
        source += '\n' + line;
        if (line.trimEnd().endsWith('$$')) break;
      }
    }
    if (end >= endLine || !source.trimEnd().endsWith('$$')) return false;
    if (silent) return true;
    const token = state.push('math_block', 'math', 0);
    token.content = source.trimEnd().slice(0, -2).trim();
    token.map = [startLine, end + 1];
    state.line = end + 1;
    return true;
  }, {alt: ['paragraph', 'reference', 'blockquote', 'list']});
  const safe = tex => tex.replace(/<\/script/gi, '<\\/script');
  md.renderer.rules.math_inline = (tokens, i) => '<script type="math/tex">' + safe(tokens[i].content) + '</script>';
  md.renderer.rules.math_block = (tokens, i) => '<div class="math-block"><script type="math/tex; mode=display">' + safe(tokens[i].content) + '</script></div>\n';
}
