import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const ingredients = searchParams.get('ingredients');
  const apiKey = process.env.NEXT_PUBLIC_SPOONACULAR_API_KEY;

  if (!ingredients) {
    return NextResponse.json({ error: 'Ingredients are required' }, { status: 400 });
  }

  const response = await fetch(
    `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${ingredients}&apiKey=${apiKey}`
  );

  const data = await response.json();

  return NextResponse.json(data);
}
