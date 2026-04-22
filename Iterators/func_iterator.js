function* range(start, end, step) {
    let current = start
    while (current <= end) {
        yield current
        current += step
    }
}

for (const element of range(0, 10, 2)) {
    console.log(element);
}