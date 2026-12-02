import { NextResponse } from "next/server";
import { appUrl } from "@/lib/env";

export async function GET() {
    const res = NextResponse.redirect(appUrl("/"));
    res.cookies.delete("user");
    return res;
}