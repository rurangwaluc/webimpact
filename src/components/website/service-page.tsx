import { getAllPublishedSeoPages } from "@/lib/cms/seo-pages-service";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
type Props={title:string;heading:string;description:string;slug:string;image?:string;problems:string[];builds:{title:string;text:string}[];outcomes:string[];process:string[][];related?:{title:string;href:string;description:string}[]};
export async function ServicePage({title,heading,description,slug,image,problems,builds,outcomes,process,related=[]}:Props){
 const published=related.length?await getAllPublishedSeoPages():[]; const links=related.filter(item=>published.some(page=>"/"+page.slug===item.href&&page.section_content?.trim()));
return <main className="wil-site w4-page wil-final-service">
<JsonLd data={{"@context":"https://schema.org","@type":"Service",name:title,description,url:"https://webimpact-peach.vercel.app/services/"+slug,provider:{"@type":"Organization",name:"WebImpact Lab"},areaServed:"Rwanda"}}/>
<section className="wil-site-hero wil-final-detail-hero"><div className="wil-site-container"><nav className="wil-site-breadcrumb"><Link href="/">Home</Link> / <Link href="/services">Solutions</Link> / {title}</nav><div className="w4-hero"><div><h1>{heading}</h1><p>{description}</p><ul className="w4-list">{outcomes.slice(0,4).map(v=><li key={v}>{v}</li>)}</ul><Link href="/contact" className="wil-site-button">Book a consultation →</Link></div>{image?<img src={image} className="w4-hero-image" alt="Illustration of business technology"/>:<div className="w4-brand-art" aria-hidden="true"><span/><span/><span/></div>}</div></div></section>
<section className="wil-site-container wil-site-section"><h2>What we can build for your business</h2><div className="wil-site-grid">{builds.map(b=><article className="wil-site-card" key={b.title}><h3>{b.title}</h3><p>{b.text}</p></article>)}</div></section>
<section className="wil-site-band"><div className="wil-site-container wil-site-section"><h2>Challenges we help solve</h2><ul className="w4-list">{problems.map(p=><li key={p}>{p}</li>)}</ul></div></section>
<section className="wil-site-container wil-site-section"><h2>How we work</h2><div className="w4-process">{process.map(([n,t,d])=><article key={n}><h3>{t}</h3><p>{d}</p></article>)}</div></section>
{links.length>0&&<section className="wil-site-container wil-site-section"><h2>Related solutions</h2><div className="wil-site-grid">{links.map(item=><Link key={item.href} href={item.href} className="wil-site-card"><h3>{item.title}</h3><p>{item.description}</p></Link>)}</div></section>}<section className="wil-site-cta"><div className="wil-site-container"><h2>Let's talk about your business.</h2><Link href="/contact" className="wil-site-button">Let's talk →</Link></div></section></main>
}
