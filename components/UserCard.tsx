import Image from "next/image";
import { GitHubUser } from "@/types";

export default function UserCard({ user }: { user: GitHubUser }) {
    return (
        <div className="flex flex-col items-center bg-white rounded-xl p-6 w-80 shadow">
            <Image
                src={user.avatarUrl}
                alt={`${user.login}'s avatar`}
                width={120}
                height={120}
                className="rounded-full"
            />
            <h2 className="text-2xl font-semibold mt-4">{user.name ?? user.login}</h2>
            <p className="text-gray-600">@{user.login}</p>
            <p className="mt-2">Public repos: {user.publicRepos}</p>
            <a
                href={user.profileUrl}
                target="_blank"
                className="mt-2 text-blue-600 underline"
            >
                View GitHub profile
            </a>
        </div>
    );
}