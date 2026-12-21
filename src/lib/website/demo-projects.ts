import "server-only";
import { isLocalCmsPreview } from "@/lib/supabase/admin";
import type { WorkProject } from "@/lib/cms/work";
const examples = [
 ["meridian","Meridian Business Suite","Business Systems","Connect inventory, sales and reporting in a single workspace."],
 ["forma","Forma Living","E-Commerce Websites","A furniture storefront designed for product discovery."],
 ["northline","Northline Advisory","Websites","A consultancy website that explains services clearly."],
 ["atlas","Atlas Distribution","Business Systems","A concept for warehouse visibility and stock movements."],
 ["perspective","The Daily Perspective","SaaS Platforms","An editorial publishing platform concept."],
 ["studio","Studio Vale","E-Commerce Websites","An online fashion storefront with a curated catalog."],
] as const;
export function demoProjects(): WorkProject[] {
 if (!isLocalCmsPreview()) return [];
 return examples.map(([id,title,project_type,summary])=>({
 id:"demo-"+id,slug:"demo-"+id,title,project_type,summary,client_name:null,
 problem:"Illustrative business challenge: disconnected processes or difficult customer navigation.",
 solution:summary,result:"Design demonstration only. No measured client results.",
 cover_image_url:"/demo/"+id+".png",live_url:null,is_featured:false,status:"published",published_at:null,
 created_at:"",updated_at:""
 }));
}
