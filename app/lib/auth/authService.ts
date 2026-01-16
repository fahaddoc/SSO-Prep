import {auth, signIn, signOut} from '../../api/auth/[...nextauth]/route';
import {Session} from '../../types/user';

// "use server";
export async function loginWithSSO(provider:string): Promise<void> {
    await signIn(provider);
}

// "use server";
export async function logout(): Promise<void> {
   await signOut();
}

export async function getSession(): Promise<Session | null>{
    const session = await auth();
    return session as Session | null;
}