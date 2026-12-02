import { NextRequest, NextResponse } from "next/server";
import { getAuthUrl } from "@/lib/github";
import { cookieOptions } from "@/lib/cookieOptions";
import { appUrl } from "@/lib/env";

export async function GET(req: NextRequest) {
    if (req.headers.get("host") !== appUrl("/").host) {
        return NextResponse.redirect(appUrl("/api/auth/login"));
    }

    const state = crypto.randomUUID();

    const res = NextResponse.redirect(getAuthUrl(state));
    res.cookies.set("oauth_state", state, cookieOptions(10 * 60));
    return res;
}