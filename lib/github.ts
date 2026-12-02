import { getEnv } from "@/lib/env";
import { GitHubUser } from "@/types";

const AUTHORIZE_URL = "https://github.com/login/oauth/authorize";
const TOKEN_URL = "https://github.com/login/oauth/access_token";
const USER_URL = "https://api.github.com/user";

export function getAuthUrl(state: string): string {
    const authUrl = new URL(AUTHORIZE_URL);
    authUrl.searchParams.set("client_id", getEnv("GITHUB_CLIENT_ID"));
    authUrl.searchParams.set("redirect_uri", getEnv("GITHUB_REDIRECT_URI"));
    authUrl.searchParams.set("response_type", "code");
    authUrl.searchParams.set("scope", getEnv("GITHUB_OAUTH_SCOPE"));
    authUrl.searchParams.set("state", state);
    return authUrl.toString();
}

export async function getAccessToken(code: string): Promise<string | null> {
    const res = await fetch(TOKEN_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
        },
        body: JSON.stringify({
            client_id: getEnv("GITHUB_CLIENT_ID"),
            client_secret: getEnv("GITHUB_CLIENT_SECRET"),
            code: code,
            redirect_uri: getEnv("GITHUB_REDIRECT_URI"),
        }),
    });

    if (res.status >= 299) {
        return null;
    }

    const data = await res.json();
    return data.access_token ?? null;
}

export async function getGitHubUser(
    accessToken: string,
): Promise<GitHubUser | null> {
    const res = await fetch(USER_URL, {
        headers: {
            Authorization: `Bearer ${accessToken}`,
            Accept: "application/vnd.github+json",
            "User-Agent": "cs391-oauth-app",
        },
    });

    if (res.status >= 299) {
        return null;
    }

    const data = await res.json();
    return {
        login: data.login,
        name: data.name,
        avatarUrl: data.avatar_url,
        profileUrl: data.html_url,
        publicRepos: data.public_repos,
    };
}