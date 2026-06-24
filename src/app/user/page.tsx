"use client";

import { UserType } from "@/lib/user";
import useSWR from "swr";

async function delay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

const fetcher = async (url: string): Promise<UserType[]> => {
    await delay(1000);
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error("Failed to fetch user data");
    }
    return res.json();
};

export default function User() {
    const { data, error, isLoading } = useSWR("https://jsonplaceholder.typicode.com/users", fetcher);
    if (error) {
        return (
            <div className="grid place-content-center h-screen text-3xl text-red-500">
                Failed to load users.
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="grid place-content-center h-screen text-3xl text-amber-500">
                Loading...
            </div>
        );
    }

    return (
        <div className="grid grid-cols-5 gap-5 p-5">
            {data?.map((user) => (
                <div className="bg-amber-400 p-4 rounded-lg shadow-sm" key={user.id}>
                    <h2 className="font-bold text-lg">{user.name}</h2>
                    <p className="text-sm text-gray-700">@{user.username}</p>
                    <p className="text-xs text-gray-600 break-all">{user.email}</p>
                </div>
            ))}
        </div>
    );
}
