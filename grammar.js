/**
 * @file language that transpiles to JavaScript and uses pipes
 * @author Ethan Marks <ethmarks.dev@gmail.com>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

export default grammar({
  name: "pypescript",

  extras: ($) => [/\s/, $.comment],
  word: ($) => $.ident,

  rules: {
    // idk if i'm supposed to name the rules with the structural name of the
    // pattern (e.g. "block") or the pypescript-specific name (e.g. "tank"). im
    // going to do the latter because i don't think it really matters

    source_file: ($) => repeat($._expr),

    comment: ($) => token(seq("%", /.*/)),

    _expr: ($) => choice($.pype, $._atom),

    _atom: ($) =>
      choice($.tank, $.paren, $.valve, $.keyword, $.ident, $.num, $.string),

    pype: ($) =>
      choice(
        prec.right(1, seq($._expr, "<|", $._expr)),
        prec.left(2, seq($._expr, "|>", $._expr)),
        prec.left(3, seq($._expr, ">>", $._expr)),
      ),

    tank: ($) => seq("{", repeat($._expr), "}"),
    paren: ($) => seq("(", $._expr, ")"),

    ident: ($) => /[a-zA-Z_][a-zA-Z0-9_]*/,
    valve: ($) => token(seq("$", /[a-zA-Z_][a-zA-Z0-9_]*/)),

    // i think it'd be nice if "it" and "that" were highlighted differently
    // from other idents
    keyword: ($) => choice("it", "that"),

    num: ($) => /\d+(\.\d+)?/,
    string: ($) => /"([^"\\]|\\.)*"/,
  },
});
