const input = process.argv[2];

if (!input) {
    console.error('You have to provide an URL');
    process.exit(1);
}

try {
    const url = new URL(input);
    const searchParams = url.searchParams;

    const result = Object.fromEntries(searchParams.entries());
    console.log(result)
} catch {
    console.error('Incorrect URL');
}
