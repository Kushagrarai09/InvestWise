const api = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";

async function getStocks() {
  try {
    const response = await fetch(`${api}/stocks`, { cache: "no-store" });
    if (!response.ok) return [];
    const result = await response.json();
    return result.data ?? [];
  } catch { return []; }
}

export default async function Home() {
  const stocks = await getStocks();
  return (
    <main style={{maxWidth: 1180, margin: "0 auto", padding: "36px 24px"}}>
      <header style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:48}}>
        <div><div style={{fontSize:25,fontWeight:800,letterSpacing:-1}}>◈ InvestWise</div><div className="muted" style={{fontSize:12}}>PORTFOLIO BUILDER</div></div>
        <a href="http://localhost:3001" style={{padding:"10px 15px",border:"1px solid #334155",borderRadius:10}}>Learn Investing ↗</a>
      </header>
      <section style={{marginBottom:30}}>
        <div className="muted" style={{fontSize:13}}>INDIAN EQUITY PORTFOLIO WORKSPACE</div>
        <h1 style={{fontSize:42,letterSpacing:-1,margin:"10px 0"}}>Understand every investment.</h1>
        <p className="muted" style={{maxWidth:650,lineHeight:1.7}}>Create portfolios, record transactions and understand your holdings. This starter version uses clearly labelled demonstration prices, not live exchange quotes.</p>
      </section>
      <section style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",gap:14,marginBottom:28}}>
        {[
          ["Portfolio tracking","Record buys and sells"],
          ["Holdings ledger","See positions derived from transactions"],
          ["Market catalogue","Explore seeded Indian equities"],
          ["Learning companion","Practice financial concepts"]
        ].map(([title,desc])=><div className="panel" key={title} style={{padding:20}}><div style={{fontWeight:700,marginBottom:8}}>{title}</div><div className="muted" style={{fontSize:13,lineHeight:1.5}}>{desc}</div></div>)}
      </section>
      <section className="panel" style={{padding:22}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}><h2 style={{fontSize:20,margin:0}}>Stock catalogue</h2><span className="muted" style={{fontSize:12}}>DEMO DATA</span></div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 100px",gap:12,padding:"10px 0",borderBottom:"1px solid #263244"}} className="muted"><span>Company</span><span>Sector</span><span>Sample price</span></div>
        {stocks.length ? stocks.map((s: any)=><div key={s.symbol} style={{display:"grid",gridTemplateColumns:"1fr 1fr 100px",gap:12,padding:"14px 0",borderBottom:"1px solid #1f2937",fontSize:14}}><div><strong>{s.symbol}</strong><div className="muted" style={{fontSize:12}}>{s.companyName}</div></div><span className="muted">{s.sector ?? "—"}</span><span>₹{s.demoPrice?.toLocaleString("en-IN") ?? "—"}</span></div>) : <p className="muted">API not connected yet. Start the API and seed the database to load the catalogue.</p>}
      </section>
      <p className="muted" style={{fontSize:12,marginTop:20}}>Educational software prototype. Not investment advice. Market prices shown here are illustrative demo values.</p>
    </main>
  );
}