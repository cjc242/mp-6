export function getEnv(name: string): string {
    const value = process.env[name];
    if (!value) {
        throw new Error(`${name} environment variable is undefined`);
    }
    return value;
}

export function appUrl(path: string): URL {
    return new URL(path, getEnv("GITHUB_REDIRECT_URI"));
}