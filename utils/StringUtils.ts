export function toDashSeparated(input: string): string {
    return input.trim().replace(/\s+/g, "-");
}

export function getQueryParams(): Record<string, string> {
    const params = new URLSearchParams(window.location.search);
    const result: Record<string, string> = {};

    params.forEach((value, key) => {
        result[key] = value;
    });

    return result;
}