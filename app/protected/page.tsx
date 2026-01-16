'use client';

import {useEffect, useState} from "react";
import {Session} from "@/app/types/user";
import {getSession, logout} from "@/app/lib/auth/authService";

export default function Protected(){
    const [session,setSession] = useState<Session | null>(null);

    useEffect(()=>{
        async function fetchSession(){
            const currentSession = await getSession();
            return setSession(currentSession);
        }
        fetchSession();
    },[]);

    if (!session)
        return <div>Loading...</div>;

    return <div>
        <h1>welcome, {session?.user.name}!</h1>
        <form action={logout() as any}>
            <button className="flex text-white bg-red" type="submit">Logout</button>
        </form>
    </div>
}