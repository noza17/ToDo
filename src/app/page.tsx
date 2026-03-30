"use client";

import { useEffect } from "react";

export default function Home() {

  useEffect(() => {
    async function load() {
      await fetch('/api/todos', {
        method: 'GET'
      })
      const ref = await fetch('/api/todos')
      console.log(await ref.json())
    }
    load();
  }, [])

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">

    </div>
  );
}