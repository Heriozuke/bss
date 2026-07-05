import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { getSupabaseClient } from '@/lib/supabase';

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
    const supabase = getSupabaseClient();
    
    if (supabase) {
      const { data, error } = await supabase
        .from('site_content')
        .select('content')
        .eq('id', 1)
        .single();
      
      if (error) {
        // PGRST116: Row not found (no data). In this case, we populate it with local data.json
        if (error.code === 'PGRST116') {
          ensureFileExists();
          const localData = JSON.parse(fs.readFileSync(contentFilePath, 'utf-8'));
          
          const { error: insertError } = await supabase
            .from('site_content')
            .insert({ id: 1, content: localData });
          
          if (insertError) {
            console.error('Error inserting default data to Supabase:', insertError);
          } else {
            console.log('Successfully initialized Supabase site_content with data.json');
          }
          return NextResponse.json(localData);
        }
        throw error;
      }
      
      return NextResponse.json(data.content);
    }

    // Fallback to local data.json if Supabase is not configured
    ensureFileExists();
    const fileContent = fs.readFileSync(contentFilePath, 'utf-8');
    return NextResponse.json(JSON.parse(fileContent));
  } catch (error: any) {
    console.error('GET /api/content error:', error);
    return NextResponse.json(
      { error: 'Failed to read content', details: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const updatedContent = await request.json();
    const supabase = getSupabaseClient();

    if (supabase) {
      const { error } = await supabase
        .from('site_content')
        .upsert({ id: 1, content: updatedContent, updated_at: new Date().toISOString() });

      if (error) throw error;
      return NextResponse.json({ success: true, message: 'Content updated successfully in Supabase' });
    }

    // Fallback to local data.json if Supabase is not configured
    ensureFileExists();
    fs.writeFileSync(contentFilePath, JSON.stringify(updatedContent, null, 2), 'utf-8');
    return NextResponse.json({ success: true, message: 'Content updated successfully in local file' });
  } catch (error: any) {
    console.error('POST /api/content error:', error);
    return NextResponse.json(
      { error: 'Failed to update content', details: error.message },
      { status: 500 }
    );
  }
}
