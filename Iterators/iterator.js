function range(start, end, step) {
  let current = start;

  return {
    next() {
      if (current > end) return { value: undefined, done: true }
      const value = current
      current += step
      return { value, done: false }
    },
    [Symbol.iterator]() {
      return this
    }
  }
}

for (const value of range(0, 10, 1)) {
  console.log(value);
}