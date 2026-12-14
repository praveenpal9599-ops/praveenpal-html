import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { projects } from '../data/site';
import { Container, HeroSection, SectionHeading, CTASection } from '../components/Primitives';
import { CaseStudyCard } from '../components/ContentCards';
/** One-line, manually scrollable filter strip with arrow buttons that appear when there is more to see. */
function FilterStrip({categories,count,filter,onSelect}:{categories:string[];count:(c:string)=>number;filter:string;onSelect:(c:string)=>void}){
  const ref=useRef<HTMLDivElement>(null);const [edges,setEdges]=useState({start:false,end:false});
  const update=()=>{const el=ref.current;if(!el)return;setEdges({start:el.scrollLeft>4,end:el.scrollLeft+el.clientWidth<el.scrollWidth-4});};
  useEffect(()=>{const el=ref.current;if(!el)return;update();const ro=new ResizeObserver(update);ro.observe(el);Array.from(el.children).forEach(c=>ro.observe(c));document.fonts?.ready.then(update);return()=>ro.disconnect();},[categories.length]);
  const scrollBy=(dir:number)=>{const el=ref.current;if(el)el.scrollBy({left:dir*el.clientWidth*0.7,behavior:'smooth'});};
  return <div className={`filter-strip${edges.start?' has-start':''}${edges.end?' has-end':''}`}>
    <button type="button" className="filter-arrow is-prev" aria-label="Scroll filters left" onClick={()=>scrollBy(-1)} tabIndex={edges.start?0:-1}><ChevronLeft size={18} aria-hidden="true"/></button>
    <div ref={ref} className="filter-tabs" role="group" aria-labelledby="work-filter-label" onScroll={update}>{categories.map(c=><button key={c} type="button" className={filter===c?'active':''} aria-pressed={filter===c} onClick={e=>{onSelect(c);e.currentTarget.scrollIntoView({behavior:'smooth',block:'nearest',inline:'nearest'});}}>{c}<span className="filter-count" aria-hidden="true">{count(c)}</span></button>)}</div>
    <button type="button" className="filter-arrow is-next" aria-label="Scroll filters right" onClick={()=>scrollBy(1)} tabIndex={edges.end?0:-1}><ChevronRight size={18} aria-hidden="true"/></button>
  </div>;
}
export default function Work(){const [filter,setFilter]=useState('All Work');const categories=['All Work',...new Set(projects.map(p=>p.category))];const shown=projects.filter(p=>filter==='All Work'||p.category===filter);return <><HeroSection eyebrow="Work" title={<>Selected work.<br/>Real products, real users.</>} description="Case studies from apps, portals and websites I’ve designed, from loyalty and e-commerce to healthcare, education and travel."/><section className="section work-section"><Container><div className="work-filter"><p className="work-filter-label" id="work-filter-label">Filter by industry</p><FilterStrip categories={categories} count={c=>c==='All Work'?projects.length:projects.filter(p=>p.category===c).length} filter={filter} onSelect={setFilter}/></div><p className="visually-hidden" aria-live="polite">{shown.length} projects shown.</p><div className="work-grid">{shown.map(p=><CaseStudyCard key={p.slug} project={p}/>)}</div></Container></section><section className="section section-border"><Container><SectionHeading eyebrow="Beyond the case studies" title="200+ projects across eight years." description="Plus dashboards, TV/living room apps, brand systems, marketing sites and more for clients like Sunkind, Merrakii, Intex, Hamptons, Shipclues and Accliive." link={{to:'/experience',label:'See my experience'}}/></Container></section><CTASection title="Like what you see? Let’s talk."/></>;}
