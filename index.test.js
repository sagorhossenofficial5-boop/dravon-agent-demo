const { test } = require("node:test");
const assert = require("node:assert/strict");
const { hello, greet } = require("./index");

test("hello() returns a greeting", () => {
  assert.equal(hello(), "Hello!");
});

test("greet(name) returns a personalized greeting", () => {
  assert.equal(greet("Sagor"), "Hello, Sagor!");
});
