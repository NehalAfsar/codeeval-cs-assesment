import React from 'react';

// Custom lightweight syntax highlighter for Javascript, Python, and C
export default function CodeHighlighter({ code, language = 'javascript' }) {
  const highlightCode = (rawCode) => {
    const jsKeywords = [
      'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 
      'new', 'null', 'undefined', 'true', 'false', 'use strict', 'import', 'from', 'as'
    ];
    const pyKeywords = [
      'def', 'return', 'if', 'else', 'while', 'yield', 'is', 'not', 'None', 
      'try', 'except', 'import', 'from', 'in', 'and', 'or', 'for', 'as', 'lambda', 'pass', 'class'
    ];
    const cKeywords = [
      'int', 'char', 'short', 'double', 'struct', 'sizeof', 'return', 'void',
      'NULL', 'if', 'else', 'unsigned', 'main', 'free', 'malloc', 'realloc'
    ];

    const keywords = new Set([...jsKeywords, ...pyKeywords, ...cKeywords]);

    const builtins = new Set([
      'console', 'log', 'setTimeout', 'Promise', 'resolve', 'then', 'Set', 'Map', 'WeakMap',
      'print', 'len', 'list', 'dict', 'copy', 'deepcopy', 'StopIteration', 'next', 'send',
      'printf', 'scanf', 'malloc', 'realloc', 'free'
    ]);

    const escapeHtml = (text) => {
      return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    };

    // Tokenizer matching:
    // 1. Preprocessor directives
    // 2. Comments
    // 3. Strings
    // 4. Numbers
    // 5. Word identifiers
    // 6. Whitespaces
    // 7. Symbols / Operators
    const tokenRegex = /(#include|#define)|(\/\/.*|#.*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b\d+\b)|(\b[a-zA-Z_]\w*\b)|(\s+)|([^\w\s]+)/g;

    let resultHtml = '';
    let match;

    tokenRegex.lastIndex = 0;

    while ((match = tokenRegex.exec(rawCode)) !== null) {
      const [
        _,
        preprocessor,
        comment,
        stringToken,
        numberToken,
        wordToken,
        whitespaceToken,
        punctuationToken
      ] = match;

      if (preprocessor !== undefined) {
        resultHtml += `<span class="text-rose-400 font-semibold">${escapeHtml(preprocessor)}</span>`;
      } else if (comment !== undefined) {
        resultHtml += `<span class="text-slate-500 font-normal italic">${escapeHtml(comment)}</span>`;
      } else if (stringToken !== undefined) {
        resultHtml += `<span class="text-emerald-400 font-medium">${escapeHtml(stringToken)}</span>`;
      } else if (numberToken !== undefined) {
        resultHtml += `<span class="text-amber-500">${escapeHtml(numberToken)}</span>`;
      } else if (wordToken !== undefined) {
        if (keywords.has(wordToken)) {
          resultHtml += `<span class="text-purple-400 font-semibold">${escapeHtml(wordToken)}</span>`;
        } else if (builtins.has(wordToken)) {
          resultHtml += `<span class="text-blue-400">${escapeHtml(wordToken)}</span>`;
        } else {
          resultHtml += escapeHtml(wordToken);
        }
      } else if (whitespaceToken !== undefined) {
        resultHtml += escapeHtml(whitespaceToken);
      } else if (punctuationToken !== undefined) {
        resultHtml += escapeHtml(punctuationToken);
      }
    }

    // Fallback in case tokenization leaves any unmatched text (safety check)
    return resultHtml || escapeHtml(rawCode);
  };

  const lines = code.trim().split('\n');

  return (
    <div className="relative flex overflow-hidden rounded-xl border border-slate-800 bg-slate-950 font-mono text-sm leading-relaxed shadow-2xl">
      {/* Line Numbers Sidebar */}
      <div className="select-none border-r border-slate-900 bg-slate-950/80 px-3 py-4 text-right text-slate-600 w-11">
        {lines.map((_, i) => (
          <div key={i} className="h-6 text-xs">{i + 1}</div>
        ))}
      </div>

      {/* Code Area */}
      <div className="overflow-x-auto p-4 w-full">
        <pre className="text-slate-300">
          {lines.map((line, i) => (
            <code
              key={i}
              className="block h-6 whitespace-pre"
              dangerouslySetInnerHTML={{ __html: highlightCode(line) || '&nbsp;' }}
            />
          ))}
        </pre>
      </div>

      {/* Language Badge */}
      <div className="absolute top-2 right-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-900 px-2 py-0.5 rounded border border-slate-800/80">
        {language}
      </div>
    </div>
  );
}
