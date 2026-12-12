const courses = [
  {level:"BEGINNER",time:"45 min",title:"How the Indian stock market works",desc:"Understand shares, exchanges, indices, brokers and the role of SEBI.",lessons:["What is a share?","Primary vs secondary markets","NSE and BSE","What is an index?"]},
  {level:"BEGINNER",time:"60 min",title:"Reading a stock quote",desc:"Learn price, OHLC, volume, bid, ask, market cap and liquidity.",lessons:["Last traded price","Open, high, low and close","Volume and liquidity","Market capitalisation"]},
  {level:"INTERMEDIATE",time:"90 min",title:"Fundamental analysis essentials",desc:"Understand the financial measures used to study a company.",lessons:["Revenue and profit","EPS and P/E ratio","ROE and ROCE","Debt-to-equity"]},
  {level:"INTERMEDIATE",time:"75 min",title:"Portfolio construction and risk",desc:"Explore diversification, allocation, volatility and drawdowns.",lessons:["Asset allocation","Sector concentration","Volatility","Maximum drawdown"]},
  {level:"PRACTICAL",time:"50 min",title:"Investment returns explained",desc:"Learn the difference between absolute return, CAGR and XIRR.",lessons:["Cost basis","Realized vs unrealized P&L","CAGR","XIRR and cash flows"]},
  {level:"PRACTICAL",time:"40 min",title:"Practice without real money",desc:"Use a virtual portfolio to test ideas and learn from outcomes.",lessons:["Virtual cash","Simulated orders","Reviewing performance","Learning from mistakes"]}
];
export default function LearnHome() {
  return <main style={{maxWidth:1100,margin:"0 auto",padding:"38px 24px"}}>
    <header style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:65}}>
      <div><div style={{fontWeight:800,fontSize:25}}>◈ InvestWise <span style={{color:"#64748b"}}>Learn</span></div><div style={{fontSize:11,color:"#64748b",letterSpacing:2}}>INVESTING KNOWLEDGE HUB</div></div>
      <a href="http://localhost:3000" style={{background:"#172033",color:"white",padding:"11px 15px",borderRadius:9,fontSize:13}}>Open Portfolio Builder ↗</a>
    </header>
    <div style={{maxWidth:760,marginBottom:40}}><div style={{color:"#2563eb",fontWeight:700,fontSize:12,letterSpacing:1}}>LEARN AT YOUR OWN PACE</div><h1 style={{fontSize:48,lineHeight:1.08,letterSpacing:-2,margin:"12px 0"}}>Make sense of the market before you invest.</h1><p style={{fontSize:17,color:"#64748b",lineHeight:1.7}}>A structured learning path from stock market basics to portfolio analysis. Learn concepts, practice with examples and test your understanding.</p></div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(290px,1fr))",gap:18}}>
      {courses.map((c,i)=><article key={c.title} style={{background:"white",border:"1px solid #e2e8f0",borderRadius:16,padding:22,boxShadow:"0 8px 24px rgba(15,23,42,.04)"}}>
        <div style={{display:"flex",justifyContent:"space-between",fontSize:11,fontWeight:700,color:"#2563eb"}}><span>{c.level}</span><span style={{color:"#64748b"}}>{c.time}</span></div>
        <h2 style={{fontSize:21,margin:"14px 0 8px"}}>{c.title}</h2><p style={{color:"#64748b",fontSize:14,lineHeight:1.6}}>{c.desc}</p>
        <div style={{borderTop:"1px solid #e2e8f0",paddingTop:14,marginTop:16}}>{c.lessons.map((l,j)=><div key={l} style={{display:"flex",gap:10,margin:"9px 0",fontSize:13,color:"#475569"}}><span style={{color:"#2563eb"}}>{String(j+1).padStart(2,"0")}</span>{l}</div>)}</div>
      </article>)}
    </div>
    <p style={{color:"#64748b",fontSize:12,marginTop:30}}>Educational content only. This application does not provide personalized investment advice or execute trades.</p>
  </main>;
}