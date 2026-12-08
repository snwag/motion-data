import React from 'react';
import {AbsoluteFill, Composition, registerRoot, useCurrentFrame, useVideoConfig, interpolate, Easing} from 'remotion';
import data from './data.json';
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const progress = (f,a,b) => interpolate(f,[a,b],[0,1],{easing:ease,extrapolateLeft:'clamp',extrapolateRight:'clamp'});
function DataStory({title,subtitle,accent,background,items}) {
 const f=useCurrentFrame(); const {durationInFrames}=useVideoConfig();
 const max=Math.max(1,...items.map(x=>x.value));
 const total=items.reduce((s,x)=>s+x.value,0);
 const intro=progress(f,0,30); const outro=1-progress(f,durationInFrames-20,durationInFrames-1);
 return <AbsoluteFill style={{background,color:'#F4F4EA',fontFamily:'Arial, sans-serif',padding:100,opacity:outro}}>
 <div style={{fontSize:24,letterSpacing:7,color:accent}}>URBAN SYSTEMS / 01</div>
 <div style={{opacity:intro,transform:`translateY(${(1-intro)*30}px)`,fontSize:90,fontWeight:800,marginTop:30}}>{title}</div>
 <div style={{fontSize:30,color:'#A8B9BA',marginTop:12}}>{subtitle}</div>
 <div style={{marginTop:65,width:1450}}>{items.map((item,i)=>{const p=progress(f,35+i*15,95+i*15);return <div key={i} style={{display:'flex',alignItems:'center',gap:30,height:115}}><div style={{width:220,fontSize:38}}>{item.label}</div><div style={{width:900,height:48,background:'#ffffff12'}}><div style={{width:900*item.value/max*p,height:48,background:accent}}/></div><div style={{fontSize:42,fontVariantNumeric:'tabular-nums',width:180,textAlign:'right'}}>{Math.round(item.value*p).toLocaleString('en-US')}</div></div>})}</div>
 <div style={{position:'absolute',bottom:75,left:100,right:100,borderTop:'1px solid #ffffff33',paddingTop:25,display:'flex',justifyContent:'space-between',fontSize:26}}><span>DEMO DATA / NOT REAL STATISTICS</span><span style={{color:accent}}>TOTAL {Math.round(total*progress(f,110,165)).toLocaleString('en-US')}k</span></div>
 </AbsoluteFill>;
}
registerRoot(()=> <Composition id="DataStory" component={DataStory} durationInFrames={240} fps={30} width={1920} height={1080} defaultProps={data}/>);
