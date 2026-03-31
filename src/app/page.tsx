"use client";

import { useEffect, useState } from "react";

type Todo = {
  id: number,
  title : string,
  memo: string,
  conmpleted: boolean,
}

export default function Home() {
  const [todo, setTodo] = useState<Todo[]>([]);
  const [value, setValue] = useState<string>('');
  const [comment, setComment] = useState<string>('ここに打たれた内容が入る');

  useEffect(() => {
    async function load() {
      await fetch('/api/todos', {
        method: 'GET'
      })
      const todos = await fetch('/api/todos')
      setTodo(await todos.json());
    }
    load();
  }, [])

  // const hendleClick = async () => {
  //   await fetch('/api/todos', {
  //     method: 'POST',
  //     headers: {
  //       'Content-Type' : 'application/json',
  //     },
  //     body: JSON.stringify({name: '太郎'})
  //   })

  //   console.log('クリックされました');
  // }

  const hendleClick = async () => {
    const res = await fetch('/api/test', {
      method: 'POST',
      headers: {
        'Content-type' : 'application/json',
      },
      body: JSON.stringify({name: value})
    })
    const data = await res.json();
    setComment(data.comment);
  }

  return (
    <div className="p-5">
      <div className="gap-5 grid grid-cols-4">
        {todo.map ((t)=> (
          <div key={t.id} className="p-5 bg-amber-50 text-black rounded-2xl text-center">
            <h1 className="font-black text-xl">{t.title}</h1>
            <p>{t.memo}</p>
            <button onClick={() => hendleClick()} className="bg-blue-700 p-2 px-5 rounded-2xl text-white hover:bg-blue-950">{t.conmpleted ? 'Yes' : 'No'}</button>
          </div>
        ))}
      </div>

      <div>
        <h1 className="font-black text-2xl">{comment}</h1>
        <input type="text" value={value} onChange={(e) => setValue(e.target.value)} placeholder="入力してください。" />
      </div>
    </div>
  );
}