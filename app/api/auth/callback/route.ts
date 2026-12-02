import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getAccessToken, getGitHubUser } from "@/lib/github";
import { cookieOptions } from "@/lib/cookieOptions";
import { appUrl } from "@/lib/env";

export async function GET(req: NextRequest) {
    const url = new URL(req.url);
    const code = url.searchParams.get("code");
    const returnedState = url.searchParams.get("state");

    const cookieStore = await cookies();
    const storedState = cookieStore.get("oauth_state")?.value;

    if (!code || !returnedState || returnedState !== storedState) {
        return NextResponse.redirect(appUrl("/?error=state"));
    }

    const accessToken = await getAccessToken(code);
    if (accessToken === null) {
        return NextResponse.redirect(appUrl("/?error=token"));
    }

    const user = await getGitHubUser(accessToken);
    if (user === null) {
        return NextResponse.redirect(appUrl("/?error=user"));
    }

    const res = NextResponse.redirect(appUrl("/profile"));
    res.cookies.delete("oauth_state");
    res.cookies.set("user", JSON.stringify(user), cookieOptions(60 * 60));
    return res;
}