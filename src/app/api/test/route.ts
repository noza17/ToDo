import {NextResponse} from 'next/server'

export async function POST(req : NextResponse) {
    const body = await req.json();
    console.log(body.name)

    return NextResponse.json({comment: `${body.name}って打たれたよ`})
}