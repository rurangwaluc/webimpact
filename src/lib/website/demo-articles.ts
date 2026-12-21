import "server-only";
import {isLocalCmsPreview} from "@/lib/supabase/admin";
import type {BlogPost} from "@/lib/cms/blog";
const examples=[
 ["inventory","A practical guide to modern inventory management","Business Systems","/blog/business-systems.webp","Start by documenting stock movements, then define who records stock receipts and sales. Reconcile actual stock regularly."],
 ["commerce","Build an online commerce experience customers can use","Web Development","/blog/software-development-rwanda.webp","Organize products with clear descriptions and useful categories. Make contact and checkout steps easy to find."],
 ["automation","How automation can support daily business operations","Automation","/blog/business-automation.webp","Identify repetitive tasks, define approval rules, and test changes on realistic examples before launch."],
] as const;
export function demoArticles():BlogPost[]{
 if(!isLocalCmsPreview())return [];
 return examples.map(([slug,title,category,cover_image_url,content])=>({id:"demo-"+slug,slug:"demo-"+slug,title,category,cover_image_url,content,excerpt:content,author_name:"WebImpact Lab — demonstration",status:"draft",is_featured:false,meta_title:null,meta_description:null,seo_title:null,seo_description:null,focus_keyword:null,support_keywords:null,search_intent:null,target_reader:null,canonical_url:null,og_title:null,og_description:null,reading_time_minutes:1,noindex:true,published_at:null,created_at:"",updated_at:""}));
}
