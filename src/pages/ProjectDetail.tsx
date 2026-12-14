import { Link, useParams } from 'react-router-dom';
import { publicAsset } from '../lib/runtime';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { projects, type Project } from '../data/site';
import { Container, HeroSection, SectionHeading, CTASection, Reveal } from '../components/Primitives';
import { SystemVisual } from '../components/SystemVisual';
import { CaseStudyCard } from '../components/ContentCards';
import NotFound from './NotFound';
function MoreWork({p}:{p:Project}){return <><section className="section section-border"><Container><SectionHeading eyebrow="More work" title="Keep exploring." link={{to:'/work',label:'All work'}}/><div className="work-grid">{projects.filter(x=>x.slug!==p.slug).slice(0,2).map(x=><CaseStudyCard key={x.slug} project={x}/>)}</div></Container></section></>;}

/** Full case study (projects with `caseStudy` data), modelled on a long-form editorial layout. */
function CaseStudyPage({p}:{p:Project}){
  const cs=p.caseStudy!;
  return <>
    <HeroSection eyebrow={`Work / ${p.name}`} title={cs.headline} description={p.description}/>
    <Container>
      <Link to="/work" className="cs-back"><ArrowLeft size={16} aria-hidden="true"/>View all work</Link>
      <Reveal className="cs-banner">
        <SystemVisual motif={p.motif} image={p.image?.replace('cover-card','cover-wide')} label={`${p.name}: website and app overview`}/>
      </Reveal>
      <div className="cs-tagline"><span className="case-category"><span className="status-dot"/>{p.category}</span><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div>
    </Container>
    <section className="section cs-body"><Container><div className="cs-layout">
      <article className="cs-main">
        {cs.intro.map(t=><p key={t} className="cs-lead">{t}</p>)}
        <h2>The decision</h2>
        <p>{cs.decision}</p>
        <h2>What was designed &amp; built</h2>
        {cs.built.map(b=><div key={b.heading} className="cs-built">
          <div className="cs-built-head"><h3>{b.heading}</h3>{b.link&&<a href={b.link.href} target="_blank" rel="noopener noreferrer">{b.link.label}<ArrowUpRight size={15} aria-hidden="true"/></a>}</div>
          <ul>{b.items.map(i=><li key={i.lead}><strong>{i.lead}</strong> {i.text}</li>)}</ul>
        </div>)}
      </article>
      <aside className="cs-engagement" aria-label="Engagement details">
        <h3>Engagement</h3>
        <dl>{cs.engagement.map(e=><div key={e.label}><dt>{e.label}</dt><dd>{e.value}</dd></div>)}</dl>
        <div className="cs-links">{cs.links.map(l=><a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}<ArrowUpRight size={16} aria-hidden="true"/></a>)}</div>
        <Link to="/contact" className="button">Work with me<ArrowUpRight size={16} aria-hidden="true"/></Link>
      </aside>
    </div></Container></section>
    {cs.gallery&&<section className="section section-border cs-gallery-section"><Container>
      <SectionHeading eyebrow={cs.galleryHeading?.eyebrow??"Inside the app"} title={cs.galleryHeading?.title??"A closer look."} description={cs.galleryHeading?.description}/>
      {cs.galleryStyle==="browser"
        ?<div className="cs-gallery is-browser">{cs.gallery.map(g=><figure key={g.src}><div className="cs-browser"><div className="cs-browser-bar" aria-hidden="true"><i/><i/><i/></div><img src={publicAsset(g.src)} alt={`${p.name}: ${g.caption}`} loading="lazy"/></div><figcaption>{g.caption}</figcaption></figure>)}</div>
        :<div className="cs-gallery" style={{["--cols" as string]:String(Math.min(cs.gallery.length,5))}}>{cs.gallery.map(g=><figure key={g.src}><div className="cs-phone"><img src={publicAsset(g.src)} alt={`${p.name} app: ${g.caption}`} loading="lazy"/></div><figcaption>{g.caption}</figcaption></figure>)}</div>}
    </Container></section>}
    <section className="section section-border"><Container>
      <SectionHeading eyebrow="Outcomes" title={cs.deliveredTitle??"What shipped."}/>
      <div className="cs-stats">{cs.stats.map(st=><Reveal key={st.label}><strong>{st.value}</strong><span>{st.label}</span></Reveal>)}</div>
    </Container></section>
    <MoreWork p={p}/>
    <CTASection title={cs.ctaTitle??"Have a product like this in mind?"}/>
  </>;
}

export default function ProjectDetail(){const {slug}=useParams();const p=projects.find(x=>x.slug===slug);if(!p)return <NotFound/>;if(p.caseStudy)return <CaseStudyPage p={p}/>;return <><HeroSection eyebrow={`Work / ${p.name}`} title={p.title} description={p.description}/><Container><div className="project-banner"><SystemVisual motif={p.motif} color={p.color} label={`${p.name} conceptual project illustration`}/><span className="placeholder-tag">Original concept visual · project image to be added</span></div><div className="project-meta"><div><p className="eyebrow">Project theme</p><h2>{p.name}</h2></div><div><p className="eyebrow">Industry</p><p>{p.category}</p></div><div><p className="eyebrow">Focus</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div></div></Container><section className="section"><Container><SectionHeading eyebrow="01 / The challenge" title="Understand the moving parts." description={p.challenge}/><SectionHeading eyebrow="02 / A possible direction" title="Give the system a clear shape." description={p.direction}/><div className="project-outcome"><p className="eyebrow">03 / Verified outcomes</p><h3>The full story belongs here.</h3><p>Project scope, approved screenshots, delivery details and measured outcomes will be added after verification.</p></div></Container></section><section className="section"><Container><SectionHeading title="Explore another perspective." link={{to:'/work',label:'All project themes'}}/><div className="work-grid">{projects.filter(x=>x.slug!==p.slug).slice(0,2).map(x=><CaseStudyCard key={x.slug} project={x}/>)}</div></Container></section><CTASection/></>;}
