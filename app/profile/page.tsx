import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import UserCard from "@/components/UserCard";
import { GitHubUser } from "@/types";

export default async function Profile() {
    const cookieStore = await cookies();
    const userCookie = cookieStore.get("user")?.value;

    if (!userCookie) {
        redirect("/");
    }

    const user: GitHubUser = JSON.parse(userCookie);

    return (
        <div className="flex flex-col items-center bg-blue-200 p-4 min-h-screen">
            <h1 className="text-4xl font-semibold p-4">Your Profile</h1>
            <UserCard user={user} />
            <a
                href="/api/auth/logout"
                className="mt-6 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800"
            >
                Sign out
            </a>
        </div>
    );
}