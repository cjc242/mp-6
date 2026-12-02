import { NextResponse } from "next/server";
import { getAuthUrl } from "@/lib/github";
import { cookieOptions } from "@/lib/cookieOptions";

export async function GET() {
    const state = crypto.randomUUID();

    const res = NextResponse.redirect(getAuthUrl(state));
    res.cookies.set("oauth_state", state, cookieOptions(10 * 60));
    return res;
}