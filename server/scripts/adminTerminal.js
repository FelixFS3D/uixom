const readline = require('readline');
const { Writable } = require('stream');

module.exports = () => {
  if (!process.stdin.isTTY || !process.stdout.isTTY) {
    throw new Error('Run this command in an interactive terminal; do not pass passwords as arguments or environment variables.');
  }

  let hidden = false;
  const output = new Writable({
    write(chunk, encoding, callback) {
      if (!hidden) process.stdout.write(chunk, encoding);
      callback();
    },
  });
  const rl = readline.createInterface({ input: process.stdin, output, terminal: true });
  const question = (prompt) => new Promise((resolve) => rl.question(prompt, resolve));
  const passwordQuestion = async (prompt) => {
    process.stdout.write(prompt);
    hidden = true;
    try {
      return await question('');
    } finally {
      hidden = false;
      process.stdout.write('\n');
    }
  };

  return { question, passwordQuestion, close: () => rl.close() };
};
