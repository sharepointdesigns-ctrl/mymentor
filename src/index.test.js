'use strict';

const { greet } = require('./index');

describe('greet', () => {
  test('returns a welcome message with the given name', () => {
    expect(greet('Alice')).toBe('Hello, Alice! Welcome to MyMentor.');
  });

  test('throws an error when name is not provided', () => {
    expect(() => greet()).toThrow('Name is required');
  });
});
