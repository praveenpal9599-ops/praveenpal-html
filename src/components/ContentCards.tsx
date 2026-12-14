import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { services, problems, testimonials, featuredServices, type FeaturedService, type Project, type Service, type Testimonial } from '../data/site';
import { publicAsset } from '../lib/runtime';
import { Reveal, SectionHeading, TextLink } from './Primitives';
import { SystemVisual } from './SystemVisual';
export function ServiceCard({service,index}:{service:Service;index:number}) { return <Link className={`service-card ${index===0?'service-featured':''}`} to={`/services/${service.slug}`}><div className="card-top"><span className="eyebrow">0{index+1} / {service.category}</span><ArrowUpRight size={23} aria-hidden="true"/></div><h3>{service.title}</h3><p>{service.description}</p>{index===0&&<SystemVisual motif="web" label="Connected intelligence system"/>}<span className="text-link">Explore the practice <ArrowRight size={17} aria-hidden="true"/></span></Link>; }
export function ServicesGrid() { return <div className="services-grid">{services.map((s,i)=><ServiceCard key={s.slug} service={s} index={i}/>)}</div>; }
export function CaseStudyCard({project,compact=false}:{project:Project;compact?:boolean}) { return <Link to={`/work/${project.slug}`} className={`case-card ${compact?'case-compact':''}`}><div className="case-image"><SystemVisual motif={project.motif} color={project.color} image={project.image} label={project.image?`${project.name} project`:`Original concept illustration for ${project.name}`}/><span className="case-category"><span className="status-dot"/>{project.category}</span><span className="case-arrow"><ArrowUpRight size={22} aria-hidden="true"/></span></div><div className="case-copy"><h3>{project.name}</h3>{!compact&&<p>{project.description}</p>}<div className="tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div></div></Link>; }
export function FeaturedServiceCard({service}:{service:FeaturedService}) { return <Link to={`/services/${service.slug}`} className="case-card case-compact"><div className="case-image"><SystemVisual motif={service.motif} label={`${service.title} illustration`}/><span className="case-category"><span className="status-dot"/>{service.category}</span><span className="case-arrow"><ArrowUpRight size={22} aria-hidden="true"/></span></div><div className="case-copy"><h3>{service.title}</h3><div className="tags">{service.tags.map(tag=><span key={tag}>{tag}</span>)}</div></div></Link>; }
export function WorkCarousel() { const track=useRef<HTMLDivElement>(null); function move(direction:number) { const el=track.current;if(el)el.scrollBy({left:direction*(el.clientWidth*.6),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}); } return <><SectionHeading eyebrow="Selected Services" title={<>Intelligent solutions.<br/>Exceptional experiences.</>} description="We bring ideas to life through AI-powered innovation, custom software, mobile applications, product design, and performance-driven marketing — helping businesses build smarter digital products and grow with confidence." link={{to:'/work',label:'Explore our work'}}/><div className="work-track" ref={track} tabIndex={0} aria-label="Services; scroll horizontally to explore">{featuredServices.map(s=><FeaturedServiceCard key={s.slug} service={s}/>)}</div><div className="carousel-controls"><span className="eyebrow">Explore / {String(featuredServices.length).padStart(2,'0')} Services</span><div><button className="icon-button" aria-label="Previous service" onClick={()=>move(-1)}><ArrowLeft size={20}/></button><button className="icon-button" aria-label="Next service" onClick={()=>move(1)}><ArrowRight size={20}/></button></div></div></>; }
export function ProblemCard({problem}:{problem:typeof problems[number];index?:number}) { return <details className="problem-card"><summary><h3>{problem.title}</h3><ChevronDown size={22} aria-hidden="true"/></summary><div className="problem-body"><p>{problem.description}</p><TextLink to={`/services/${problem.service}`}>Explore a path forward</TextLink></div></details>; }
export function ProblemList() { return <div className="problem-list">{problems.map((p,i)=><ProblemCard key={p.title} problem={p} index={i}/>)}</div>; }
export function ClientLogoMarquee({title='Trusted by teams building what comes next.'}:{title?:string}) {
    const logos = [
        {
            src: '/images/green_vision_logo.png',
            alt: 'Green Vision',
        },
        {
            src: '/images/ingenious-results.png',
            alt: 'Ingenious Results',
        },
        {
            src: '/images/Logo1.png',
            alt: 'Client Logo',
        },
        {
            src: '/images/seajoblogo-green.png',
            alt: 'Sea Job',
        },
        {
            src: '/images/Simone-Fortier-logo-FINAL-scaled.png',
            alt: 'Simone Fortier',
        },
        {
            src: '/images/youmeschool.png',
            alt: 'YouMe School',
        },
    ];

    return (
        <div className="logo-section">
            <p className="eyebrow">{title}</p>

            <div
                className="logo-marquee"
                aria-label="Our clients"
            >
                <div className="logo-track">

                    {/* First set */}
                    <div className="logo-set">
                        {logos.map((logo, index) => (
                            <span className="client-logo" key={index}>
                                <img
                                    src={publicAsset(logo.src)}
                                    alt={logo.alt}
                                />
                            </span>
                        ))}
                    </div>

                    {/* Duplicate set for seamless marquee */}
                    <div
                        className="logo-set"
                        aria-hidden="true"
                    >
                        {logos.map((logo, index) => (
                            <span className="client-logo" key={index}>
                                <img
                                    src={publicAsset(logo.src)}
                                    alt=""
                                />
                            </span>
                        ))}
                    </div>

                </div>
            </div>
        </div>
    );
}
// Quotes longer than this many characters are shortened, with a Read more / Read less toggle.
const QUOTE_LIMIT=150;
function shorten(text:string,limit:number){if(text.length<=limit)return text;const cut=text.slice(0,limit);const space=cut.lastIndexOf(' ');return (space>limit*.6?cut.slice(0,space):cut).replace(/[\s,;:.!?-]+$/,'')+'…';}
function initialsOf(name:string){const people=name.split('&').map(p=>p.trim()).filter(Boolean);const words=people.length>1?people.map(p=>p.split(/\s+/)[0]):name.split(/\s+/).filter(w=>/^[A-Za-z]/.test(w));return ((words[0]?.[0]??'')+(words.length>1?words[words.length-1][0]:'')).toUpperCase();}
function TestimonialItem({t}:{t:Testimonial}) {
  const [expanded,setExpanded]=useState(false),[photoFailed,setPhotoFailed]=useState(false);
  const long=t.quote.length>QUOTE_LIMIT;
  return <article className="testimonial-card">
    <header className="testimonial-person">
      {t.photo&&!photoFailed?<img className="testimonial-avatar" src={publicAsset(t.photo)} alt={t.name} loading="lazy" onError={()=>setPhotoFailed(true)}/>:<span className="testimonial-avatar" aria-hidden="true">{initialsOf(t.name)}</span>}
      <div><h3>{t.name}</h3><p>{t.role}</p></div>
    </header>
    <div className="testimonial-body">
      <blockquote>“{expanded||!long?t.quote:shorten(t.quote,QUOTE_LIMIT)}”</blockquote>
      {long&&<button type="button" className="testimonial-more" aria-expanded={expanded} onClick={()=>setExpanded(v=>!v)}>{expanded?'Read less':'Read more'}<ChevronDown size={16} aria-hidden="true"/></button>}
    </div>
    <p className="testimonial-context">{t.context}</p>
  </article>;
}
export function TestimonialSlider() {
  const track=useRef<HTMLDivElement>(null);
  const [view,setView]=useState({ratio:.3,progress:0,atStart:true,atEnd:false});
  useEffect(()=>{
    const el=track.current;if(!el)return;
    const update=()=>{const max=el.scrollWidth-el.clientWidth;setView({ratio:Math.min(1,el.clientWidth/el.scrollWidth),progress:max>0?el.scrollLeft/max:0,atStart:el.scrollLeft<=2,atEnd:el.scrollLeft>=max-2});};
    update();el.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);
    return()=>{el.removeEventListener('scroll',update);window.removeEventListener('resize',update);};
  },[]);
  function move(direction:number){const el=track.current;const card=el?.querySelector<HTMLElement>('.testimonial-card');if(!el||!card)return;const gap=parseFloat(getComputedStyle(el).columnGap)||0;el.scrollBy({left:direction*(card.offsetWidth+gap),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
  return <div className="testimonials">
    <SectionHeading eyebrow="Client stories" title={<>The relationship,<br/>in our client's words.</>} description="When you are accountable for the result, it is difficult to find a partner willing to carry the same weight. These leaders found one."/>
    <Reveal><div className="testimonial-track" ref={track} tabIndex={0} role="region" aria-label="Client testimonials; scroll horizontally for more">{testimonials.map((t,i)=><TestimonialItem key={i} t={t}/>)}</div>
    <div className="testimonial-controls">
      <div className="testimonial-progress" aria-hidden="true"><span style={{width:`${view.ratio*100}%`,left:`${view.progress*(1-view.ratio)*100}%`}}/></div>
      <div className="testimonial-buttons"><button className="testimonial-nav" aria-label="Previous testimonial" disabled={view.atStart} onClick={()=>move(-1)}><ChevronLeft size={20}/></button><button className="testimonial-nav" aria-label="Next testimonial" disabled={view.atEnd} onClick={()=>move(1)}><ChevronRight size={20}/></button></div>
    </div></Reveal>
  </div>;
}
