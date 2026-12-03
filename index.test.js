const { test } = require("node:test");
const assert = require("node:assert/strict");
const { hello } = require("./index");

test("hello() returns a greeting", () => {
  assert.equal(hello(), "Hello!");
});
