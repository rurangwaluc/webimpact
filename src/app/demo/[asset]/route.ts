import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { isLocalCmsPreview } from "@/lib/supabase/admin";
export async function GET(_request:Request,{params}:{params:Promise<{asset:string}>}){
 const {asset}=await params;
 if(!isLocalCmsPreview()||! /^(meridian|forma|northline|atlas|perspective|studio)\.png$/.test(asset)) return new Response(null,{status:404});
 const bytes=await readFile(join(process.cwd(),"demo-assets",asset));
 return new Response(new Uint8Array(bytes),{headers:{"Content-Type":"image/png","Cache-Control":"no-store","X-Robots-Tag":"noindex"}});
}
