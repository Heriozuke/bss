import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const contentFilePath = path.join(process.cwd(), 'data.json');

function ensureFileExists() {
  if (!fs.existsSync(contentFilePath)) {
    const dir = path.dirname(contentFilePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(contentFilePath, JSON.stringify({}, null, 2), 'utf-8');
  }
}

export async function GET() {
  try {
    ensureFileExists();
    const fileContent = fs.readFileSync(contentFilePath, 'utf-8');
    return NextResponse.json(JSON.parse(fileContent));
  } catch (error) {
    return NextResponse.json({ error: 'Failed to read content file' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    ensureFileExists();
    const updatedContent = await request.json();
    fs.writeFileSync(contentFilePath, JSON.stringify(updatedContent, null, 2), 'utf-8');
    return NextResponse.json({ success: true, message: 'Content updated successfully' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update content file' }, { status: 500 });
  }
}
