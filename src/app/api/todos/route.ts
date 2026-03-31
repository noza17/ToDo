import { NextResponse } from 'next/server';


export function GET() {
    const todo = [
        {
            id: 1,
            title: 'Todo 1',
            memo: 'This is memo',
            completed: false,
        },
        {
            id: 2,
            title: 'Todo 2',
            memo: 'This is another memo',
            completed: false,
        },
    ]
    return NextResponse.json(todo);
}

export async function POST (req : Request) {
    const body = await req.json();

    console.log(body.name);
    return NextResponse.json({comment: `${body.name} さんこんにちは`});
}