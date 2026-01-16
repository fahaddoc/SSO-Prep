'use client';

import {loginWithSSO} from "@/app/lib/auth/authService";

export default function Home() {
  return (
      <div className="flex flex-col min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <h1>Authentication Practice</h1>
          <form action={loginWithSSO.bind(null, 'google') as any}>
              <button className="flex text-white bg-red" type="submit">Login with Google (SSO)</button>
          </form>
      </div>
  );
}
