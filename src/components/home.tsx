'use client';
import {useEffect,useRef,useState} from 'react';
import {X} from 'lucide-react';
import {useApp} from './context';
import shared from './home-dashboard.module.css';
import s from './home-profit-style.module.css';
import {PmEmergingDemand} from './pm-emerging-demand';
import {GrowthGoalChart} from './home-growth-goal-chart';
import {HomeSearchInterest} from './home-search-interest';
import {HomeReviewList} from './reviews';
import {HomeCompetitorBenchmark} from './home-competitor-benchmark';
import {HomeGrowthChat} from './home-growth-chat';
import snapshot from '../../public/data/growth-performance.json';

export {Activity} from './home-activity';
const fmt=(n:number)=>Intl.NumberFormat('en-US',{notation:'compact',maximumFractionDigits:1}).format(n);
export function Home(){
 const {lang,records}=useApp();const ko=lang==='ko',t=(en:string,kr:string)=>ko?kr:en;
 const [d,setD]=useState(snapshot);
 const dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>{let live=true;fetch('/data/growth-performance.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(v=>{if(live&&v?.months?.length&&v?.channels?.length)setD(v)}).catch(()=>{});return()=>{live=false}},[]);
 const months=[...d.months].sort((a,b)=>a.period.localeCompare(b.period)),latest=months.at(-1)!;
 const channels=d.channels.filter(c=>typeof c[2]==='number'&&Number.isFinite(c[2])&&c[2]>0).sort((a,b)=>Number(b[2])-Number(a[2]));
 const search=Number(channels.find(c=>c[0]==='Search')?.[2]??0);
 const channelTotal=channels.reduce((sum,c)=>sum+Number(c[2]),0);
 const channelLabels:Record<string,[string,string]>={Search:['Search','검색'],Direct:['Direct','직접 방문'],Referrals:['Referrals','추천 링크'],Email:['Email','이메일'],Social:['Social','소셜 미디어'],'Generative AI':['Generative AI','생성형 AI'],'Paid search':['Paid search','유료 검색'],Affiliate:['Affiliate','제휴'],Display:['Display','디스플레이']};
 // Acquisition target is a proposed planning target, not a company-reported KPI.
 const visitBaseline=Number((d as any).baselineVisits??months.at(-2)?.visits??latest.visits);
 const visitTarget=Number((d as any).targets?.visits??Math.round(visitBaseline*1.3));
 const visitGoal=((visitTarget/visitBaseline-1)*100).toFixed(1);
 const bounce=typeof d.engagement?.bounceRate==='number'&&Number.isFinite(d.engagement.bounceRate)?d.engagement.bounceRate:null;
 const insight={title:t('User acquisition','사용자 유입'),value:fmt(latest.visits),goal:'+'+visitGoal+'%',source:d.source};
 return <div className={shared.home+' '+s.home} data-overview-shell>
 <header className={s.heading}><h1>{t('Growth overview','성장 개요')}</h1></header>
 <div className={s.top} data-overview-grid>
  <PmEmergingDemand/>
  <section className={s.card} data-acquisition-mix>
   <div className={s.head}><h2>{t('Acquisition mix','유입 채널 구성')}</h2><div className={s.summaryMeta}><a className={s.summarySource} href={d.source} target="_blank" rel="noreferrer" title={t('Channel distribution source: Vaneform','유입 채널 비중 출처: Vaneform')}><img src="/brands/vaneform.png" width={12} height={12} alt="" aria-hidden="true"/>Vaneform</a><a className={s.period} href={d.source} target="_blank" rel="noreferrer" title={t('External traffic estimate: Vaneform','외부 트래픽 추정치: Vaneform')}>{d.period.replace('-','.')} {t('Est.','추정')}</a></div></div>
   <div className={s.channelHero}><strong>{search.toFixed(1)}%</strong><span>{t('Search traffic','검색 유입')}</span></div>
   <div className={s.channelList}>
    {channels.map(([en,kr,value])=>{const name=String(en),label=channelLabels[name];return <div className={s.channelRow} key={name}><span>{label?t(label[0],label[1]):t(name,String(kr))}</span><div className={s.channelTrack} aria-hidden="true"><i style={{width:Math.min(100,Number(value))+'%'}}/></div><strong>{Number(value).toFixed(1)}%</strong></div>})}
   </div>
    <div className={s.channelTotal}><span>{t('Total','전체 유입')}</span><strong>{Number(channelTotal.toFixed(1))}%</strong></div>
  </section>
  <section className={s.pattern+' '+s.kpiGoal} data-growth-pattern aria-label={t('Growth metrics','성장 지표')}>
   <div className={s.patternHead}><h2>{insight.title}</h2><div className={s.summaryMeta}><a className={s.summarySource} href={(d as any).crosscheck||d.source} target="_blank" rel="noreferrer" title={t('Traffic and engagement source','트래픽 및 참여도 출처')}>{Boolean((d as any).crosscheck)&&<img src="/brands/similarweb.png" width={12} height={12} alt="" aria-hidden="true"/>}{(d as any).crosscheck?'Similarweb':'Vaneform'}</a><a className={s.period} href={d.source} target="_blank" rel="noreferrer" title={latest.period+' | Vaneform | '+t('External traffic estimate','외부 트래픽 추정치')}>{latest.period.replace('-','.')} {t('Est.','추정')}</a></div></div>
   {/* First KPI slide = measured series + proposed target (GrowthGoalChart). Never swap it for a static bar; a store install tier (5M+, 10M+) is not a target. Rule: factory AGENTS.md "Store-metric Overview rules". */}
   <div className={s.kpiHeadline}><div className={s.kpiValue} aria-live="polite">{insight.value}</div></div><GrowthGoalChart months={months} target={visitTarget} targetLabel={Intl.NumberFormat("en-US",{notation:"compact",maximumFractionDigits:1}).format(visitTarget)} goal={insight.goal} ko={ko}/>
  </section>
 </div>
 <div className={s.bottom}><HomeReviewList/><section className={s.roadmapSlot}><HomeCompetitorBenchmark ko={ko}/></section><HomeGrowthChat search={search} bounce={bounce}/></div>
 <dialog ref={dialog} className={s.dialog} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}><div className={s.dialogHead}><strong>{t('Performance details','성장 실적 상세')}</strong><button aria-label={t('Close','닫기')} onClick={()=>dialog.current?.close()}><X size={19}/></button></div><HomeSearchInterest records={records} lang={lang}/></dialog>
 </div>;
}
