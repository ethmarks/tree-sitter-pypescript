/**
 * @file language that transpiles to JavaScript and uses pipes
 * @author Ethan Marks <ethmarks.dev@gmail.com>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

export default grammar({
  name: "pypescript",

  rules: {
    // TODO: add the actual grammar rules
    source_file: $ => "hello"
  }
});
