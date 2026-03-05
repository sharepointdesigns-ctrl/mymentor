'use strict';

function greet(name) {
  if (!name) throw new Error('Name is required');
  return `Hello, ${name}! Welcome to MyMentor.`;
}

module.exports = { greet };
