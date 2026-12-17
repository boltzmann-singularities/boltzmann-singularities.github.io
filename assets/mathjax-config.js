// Shared TeX support. MathJax leaves pre/code blocks as verbatim source.
window.MathJax = {
  tex: {
    inlineMath: [['\\(', '\\)'], ['$', '$']],
    displayMath: [['\\[', '\\]'], ['$$', '$$']],
    processEscapes: true
  },
  output: {
    // Keep short inline formulas on one line.
    linebreaks: { inline: false }
  },
  svg: {
    fontCache: 'global'
  }
};
