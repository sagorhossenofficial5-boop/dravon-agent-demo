// Demo app: a tiny greeter module.
// The coding-agent demo task adds greet(name) here.
function hello() {
  return "Hello!";
}

function greet(name) {
  return `Hello, ${name}!`;
}

module.exports = { hello, greet };
