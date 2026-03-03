import { useState, useMemo } from "react";

const DATA = {"kpis":{"spend":145789.13,"leads":3169,"purchases":278,"impressions":5936219,"clicks":73254,"reach":3942688,"cpl":46.0,"cpa":524.42,"ctr":1.23,"cpm":24.56,"campaigns":47,"adsets":311,"ads":1600},"campaigns":[{"name":"Venda-PreVenda_Quente","spend":20746.64,"impressions":455992,"clicks":2976,"leads":26,"purchases":57,"cpl":797.95,"cpa":363.98,"ctr":0.65,"cpm":45.5},{"name":"Lead-Comercial-Lote_Quente_ABO_Teste02","spend":18586.73,"impressions":817602,"clicks":13671,"leads":293,"purchases":4,"cpl":63.44,"cpa":4646.68,"ctr":1.67,"cpm":22.73},{"name":"Lead-Comercial-Lote1_Quente_ABO","spend":13157.19,"impressions":506703,"clicks":7306,"leads":549,"purchases":4,"cpl":23.97,"cpa":3289.3,"ctr":1.44,"cpm":25.97},{"name":"Lead-ListadeEspera_Quente","spend":9395.77,"impressions":292990,"clicks":3934,"leads":482,"purchases":69,"cpl":19.49,"cpa":136.17,"ctr":1.34,"cpm":32.07},{"name":"Venda-Checkout-Lote_Quente_ABO_Teste02","spend":6968.74,"impressions":150891,"clicks":2217,"leads":5,"purchases":17,"cpl":1393.75,"cpa":409.93,"ctr":1.47,"cpm":46.18},{"name":"Lead-Lote1_ListadeEspera_Advantage_CBO","spend":6465.46,"impressions":214245,"clicks":4401,"leads":298,"purchases":4,"cpl":21.7,"cpa":1616.37,"ctr":2.05,"cpm":30.18},{"name":"Lead-Comercial-Lote_Frio_ABO_Teste03","spend":6191.43,"impressions":218902,"clicks":8499,"leads":155,"purchases":1,"cpl":39.94,"cpa":6191.43,"ctr":3.88,"cpm":28.28},{"name":"Venda-ReaberturaPreVenda_Quente","spend":5989.44,"impressions":138342,"clicks":1069,"leads":15,"purchases":28,"cpl":399.3,"cpa":213.91,"ctr":0.77,"cpm":43.29},{"name":"Lead-Lote1_ListadeEspera_FrioLL_CBO","spend":5583.93,"impressions":183408,"clicks":2707,"leads":283,"purchases":0,"cpl":19.73,"cpa":0,"ctr":1.48,"cpm":30.45},{"name":"Venda-Checkout-Lote1_Quente_ABO_TesteCriativos","spend":5095.69,"impressions":107198,"clicks":1515,"leads":19,"purchases":20,"cpl":268.19,"cpa":254.78,"ctr":1.41,"cpm":47.54},{"name":"Venda-Checkout-Lote1_Quente_ABO","spend":4185.2,"impressions":106733,"clicks":2468,"leads":6,"purchases":6,"cpl":697.53,"cpa":697.53,"ctr":2.31,"cpm":39.21},{"name":"Lead-Comercial-Lote1_Frio_LAL_CBO","spend":3537.4,"impressions":145551,"clicks":2248,"leads":184,"purchases":0,"cpl":19.23,"cpa":0,"ctr":1.54,"cpm":24.3},{"name":"Lead-Lote1_ListadeEspera_Quente_CBO","spend":3530.95,"impressions":119195,"clicks":1680,"leads":131,"purchases":0,"cpl":26.95,"cpa":0,"ctr":1.41,"cpm":29.62},{"name":"Venda-Checkout-Lote_Frio_ABO_Teste03","spend":2900.32,"impressions":153885,"clicks":2206,"leads":1,"purchases":2,"cpl":2900.32,"cpa":1450.16,"ctr":1.43,"cpm":18.85},{"name":"Lead-Lote1_ListadeEspera_Quente_CBO_TestePublicos","spend":2728.4,"impressions":104649,"clicks":1299,"leads":131,"purchases":3,"cpl":20.83,"cpa":909.47,"ctr":1.24,"cpm":26.07}],"adsets":[{"name":"01.BaseRMKT_Advantage","campaign":"Lead-Lote1_ListadeEspera_Advantage_CBO","spend":6465.46,"leads":298,"purchases":4,"cpl":21.7,"cpa":1616.37,"ctr":2.05},{"name":"05.LL1RMKT","campaign":"Lead-Lote1_ListadeEspera_FrioLL_CBO","spend":4097.58,"leads":205,"purchases":0,"cpl":19.99,"cpa":0,"ctr":1.46},{"name":"01.BaseIG007_IG","campaign":"Lead-Lote1_ListadeEspera_Quente_CBO","spend":3491.2,"leads":130,"purchases":0,"cpl":26.86,"cpa":0,"ctr":1.42},{"name":"03.RMKTGeral_Auto","campaign":"Lead-Comercial-Lote1_Quente_ABO","spend":2847.09,"leads":129,"purchases":2,"cpl":22.07,"cpa":1423.55,"ctr":1.96},{"name":"01.BaseIG090_IG","campaign":"Lead-ListadeEspera_Quente_ABO","spend":2519.67,"leads":114,"purchases":3,"cpl":22.1,"cpa":839.89,"ctr":1.14},{"name":"05.Env365D_IG","campaign":"Lead-Comercial-Lote1_Quente_ABO","spend":2048.95,"leads":99,"purchases":0,"cpl":20.7,"cpa":0,"ctr":1.38},{"name":"06.Seguidores_IG","campaign":"Lead-Comercial-Lote1_Quente_ABO","spend":1831.12,"leads":95,"purchases":0,"cpl":19.27,"cpa":0,"ctr":0.99},{"name":"03.LL1Env007_IG","campaign":"Lead-Comercial-Lote1_Frio_LAL_CBO","spend":1701.19,"leads":83,"purchases":0,"cpl":20.5,"cpa":0,"ctr":1.38},{"name":"03.PixelListaIG090_IG_Iphone","campaign":"Lead-Comercial-Lote_Quente_ABO_Teste02","spend":4730.25,"leads":83,"purchases":1,"cpl":56.99,"cpa":4730.25,"ctr":1.48},{"name":"04.Env003D_Auto","campaign":"Lead-Comercial-Lote1_Quente_ABO","spend":2051.53,"leads":79,"purchases":0,"cpl":25.97,"cpa":0,"ctr":1.31},{"name":"03.IG007_Auto","campaign":"Lead-ListadeEspera_Quente","spend":1369.6,"leads":75,"purchases":33,"cpl":18.26,"cpa":41.5,"ctr":1.36},{"name":"00.BaseGeral_Auto","campaign":"Lead-ListadeEspera_Quente","spend":547.01,"leads":73,"purchases":9,"cpl":7.49,"cpa":60.78,"ctr":2.87},{"name":"02.ListaDeEspera_Auto","campaign":"Lead-Comercial-Lote1_Quente_ABO","spend":1541.61,"leads":68,"purchases":2,"cpl":22.67,"cpa":770.8,"ctr":1.32},{"name":"06.PixelListaIG090_IG_Iphone","campaign":"Lead-Comercial-Lote_Quente_ABO_Teste02","spend":3722.89,"leads":68,"purchases":2,"cpl":54.75,"cpa":1861.45,"ctr":1.81},{"name":"03.IG007_IG","campaign":"Lead-ListadeEspera_Quente","spend":1474.3,"leads":65,"purchases":10,"cpl":22.68,"cpa":147.43,"ctr":1.12},{"name":"02.LL1CompradoresGeral_IG","campaign":"Lead-Comercial-Lote1_Frio_LAL_CBO","spend":811.71,"leads":57,"purchases":0,"cpl":14.24,"cpa":0,"ctr":1.95},{"name":"04.PixelListaIG090_IG_Iphone","campaign":"Lead-Comercial-Lote_Quente_ABO_Teste02","spend":2768.74,"leads":53,"purchases":0,"cpl":52.24,"cpa":0,"ctr":1.54},{"name":"06.IG365Seguidores_IG","campaign":"Lead-ListadeEspera_Quente","spend":1444.46,"leads":51,"purchases":0,"cpl":28.32,"cpa":0,"ctr":1.19},{"name":"01.BaseIG007_IG","campaign":"Lead-Lote1_ListadeEspera_Quente_CBO_TestePublicos","spend":1017.46,"leads":48,"purchases":3,"cpl":21.2,"cpa":339.15,"ctr":1.48},{"name":"04.IG030_Auto","campaign":"Lead-ListadeEspera_Quente","spend":1112.62,"leads":47,"purchases":0,"cpl":23.67,"cpa":0,"ctr":1.22}],"creatives":[{"code":"SDALE006","name":"CaracaMeuDiferencaDoEventoPresencial","spend":13614.82,"leads":602,"purchases":2,"cpl":22.62,"appearances":92,"impressions":359848},{"code":"SDALE084","name":"3DiasMaisImportantesDigital_VozIA","spend":9277.03,"leads":373,"purchases":5,"cpl":24.87,"appearances":60,"impressions":356283},{"code":"SDALE068","name":"JaEstouArrumandoMala_VozIA","spend":4976.34,"leads":273,"purchases":2,"cpl":18.23,"appearances":32,"impressions":168620},{"code":"SDAL1152","name":"2loteFinchJoel_Depoimento","spend":12383.55,"leads":232,"purchases":2,"cpl":53.38,"appearances":22,"impressions":397174},{"code":"SDALE004","name":"OQueSDATeFazSentir_Samuel_Teatro","spend":5600.85,"leads":220,"purchases":31,"cpl":25.46,"appearances":61,"impressions":159448},{"code":"SDALE083","name":"PlateiaCenasSDA","spend":5904.77,"leads":191,"purchases":4,"cpl":30.92,"appearances":52,"impressions":243251},{"code":"SDALE037","name":"JaImaginouGrandesPlayersMercado_VozIA","spend":2279.89,"leads":143,"purchases":12,"cpl":15.94,"appearances":16,"impressions":84904},{"code":"SDAL1106","name":"1loteliberado_Samuel (estático)","spend":3668.97,"leads":134,"purchases":0,"cpl":27.38,"appearances":27,"impressions":172797},{"code":"SDAL1138","name":"PrimeirosConfirmados_IngressoDisputado (estático)","spend":9138.98,"leads":124,"purchases":6,"cpl":73.7,"appearances":18,"impressions":463086},{"code":"SDALE003","name":"EuTenhoQueFazerSDA_Samuel_Pesadelo","spend":1953.21,"leads":104,"purchases":13,"cpl":18.78,"appearances":33,"impressions":49516},{"code":"SDALE073","name":"BanheiraGelo_Samuel","spend":2472.8,"leads":97,"purchases":0,"cpl":25.49,"appearances":14,"impressions":92079},{"code":"SDALE042","name":"SDAEstaChegando (estático)","spend":1089.66,"leads":53,"purchases":0,"cpl":20.56,"appearances":18,"impressions":34543}],"publicos":[{"name":"00.BaseGeral_Auto","tipo":"REMARKETING LISTAS","desc":"Leads Mapa Escala + Lista Espera 2025 + Leads Comercial + SDA Geral","leads":73,"cpl":7.49,"purchases":9,"cpa":60.78,"temp":"hot"},{"name":"01.RemarketingSDA_Auto","tipo":"REMARKETING SDA","desc":"Remarketing SDA geral (compradores + lista espera)","leads":26,"cpl":15.55,"purchases":7,"cpa":57.74,"temp":"hot"},{"name":"03.IG007_Auto","tipo":"IG QUENTE 7D","desc":"Visitou Perfil + Salvou Post + Direct + Envolvimento 7D","leads":75,"cpl":18.26,"purchases":33,"cpa":41.5,"temp":"hot"},{"name":"01.BaseRMKT_Advantage","tipo":"RMKT ADVANTAGE+","desc":"Compradores SDA 2022-2025 + Page View + Listas + VV 50%","leads":298,"cpl":21.7,"purchases":4,"cpa":1616.37,"temp":"hot"},{"name":"01.BaseIG090_IG","tipo":"IG QUENTE 90D","desc":"Envolvimento + Visitou Perfil + Salvou Post + Direct 90D","leads":114,"cpl":22.1,"purchases":3,"cpa":839.89,"temp":"warm"},{"name":"05.Env365D_IG","tipo":"IG 365D","desc":"Envolvimento Instagram 365 dias","leads":99,"cpl":20.7,"purchases":0,"cpa":0,"temp":"warm"},{"name":"06.Seguidores_IG","tipo":"SEGUIDORES","desc":"Seguidores do Instagram","leads":95,"cpl":19.27,"purchases":0,"cpa":0,"temp":"warm"},{"name":"03.RMKTGeral_Auto","tipo":"RMKT SITE","desc":"Page View 180D (Pixel Samuel + Segredos)","leads":129,"cpl":22.07,"purchases":2,"cpa":1423.55,"temp":"warm"},{"name":"02.ListaDeEspera_Auto","tipo":"LISTA ESPERA 2026","desc":"Lista de Espera SDA 2026","leads":68,"cpl":22.67,"purchases":2,"cpa":770.81,"temp":"warm"},{"name":"05.LL1RMKT","tipo":"LAL 1% RMKT","desc":"Lookalike 1% Remarketing SDA","leads":205,"cpl":19.99,"purchases":0,"cpa":0,"temp":"cold"},{"name":"02.LL1CompradoresGeral_IG","tipo":"LAL 1% COMPRADORES","desc":"Lookalike 1% Compradores SDA","leads":57,"cpl":14.24,"purchases":0,"cpa":0,"temp":"cold"},{"name":"03.LL1Env007_IG","tipo":"LAL 1% ENV 7D","desc":"Lookalike 1% Envolvimento IG 7D","leads":83,"cpl":20.5,"purchases":0,"cpa":0,"temp":"cold"},{"name":"03.PixelListaIG090_iPhone","tipo":"SNIPER + IG90D iPhone","desc":"Sniper Qualificados + ICP + IG 90D | iPhone Only","leads":83,"cpl":56.99,"purchases":1,"cpa":4730.25,"temp":"warm"},{"name":"05.Env007D_IG_video","tipo":"IG 7D VENDA","desc":"Envolvimento 7D para venda direta (vídeo)","leads":7,"cpl":1168.06,"purchases":20,"cpa":408.82,"temp":"hot"},{"name":"03.RemarketingSDA_video","tipo":"RMKT VENDA","desc":"Remarketing SDA para venda direta","leads":4,"cpl":303.58,"purchases":16,"cpa":75.89,"temp":"hot"},{"name":"02.RemarketingSDA_Reab","tipo":"RMKT REABERTURA","desc":"Remarketing SDA reabertura pré-venda","leads":6,"cpl":112.61,"purchases":13,"cpa":51.97,"temp":"hot"}],"waste":{"total_amount":12160.11,"total_ads":30,"worst":[{"name":"SDALE010 Teaser2025","spend":1992.36},{"name":"SDAPV058 InscricoesAbertas_Samuel","spend":741.86},{"name":"SDAPV052 MaiorEspetaculodoDigital","spend":651.88},{"name":"SDAL1152 2loteFinchJoel","spend":622.5},{"name":"SDAPV062 PreVendaInscricao","spend":575.95},{"name":"SDAPV061 VelocidadeImplementacao","spend":452.59},{"name":"SDAPV055 VoceVaiSerLembrado","spend":443.57},{"name":"SDALE011 JaSentiuAEnergia","spend":406.53}]}};

const fmt = (v) => `R$${v.toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2})}`;
const fmtN = (v) => v.toLocaleString("pt-BR");
const TABS = ["Geral","Campanhas","Ad Sets","Criativos","Públicos","Alerta"];
const TC = {hot:"#FF6B35",warm:"#FFB800",cold:"#4EA8DE"};
const TL = {hot:"QUENTE",warm:"MORNO",cold:"FRIO"};

function useIsMobile() {
  const [w, setW] = useState(window.innerWidth);
  React.useEffect(() => {
    const h = () => setW(window.innerWidth);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return w < 768;
}

function CPL({v}) {
  const c = v<20?"#00E676":v<35?"#FFD700":v<60?"#FF9800":"#FF5252";
  return <span style={{background:c+"22",color:c,padding:"2px 8px",borderRadius:16,fontSize:11,fontWeight:700,fontFamily:"monospace",whiteSpace:"nowrap"}}>{fmt(v)}</span>;
}

function Bar({v,max,color="#FFD700",w=80}) {
  const p = max>0?Math.min(v/max*100,100):0;
  return <div style={{width:w,height:6,background:"#1A1A2E",borderRadius:3,overflow:"hidden",flexShrink:0}}>
    <div style={{width:`${p}%`,height:"100%",background:color,borderRadius:3}} />
  </div>;
}

function KPI({label,value,sub,accent,mobile}) {
  return <div style={{
    background:"linear-gradient(135deg,#0D0D1A,#1A1A2E)",border:`1px solid ${accent||"#FFD700"}33`,
    borderRadius:12,padding:mobile?"14px 16px":"18px 22px",position:"relative",overflow:"hidden",minWidth:0,
  }}>
    <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:accent||"#FFD700"}} />
    <div style={{fontSize:mobile?9:11,color:"#888",textTransform:"uppercase",letterSpacing:1,marginBottom:4,fontFamily:"monospace"}}>{label}</div>
    <div style={{fontSize:mobile?20:26,fontWeight:800,color:"#FFF",lineHeight:1.1}}>{value}</div>
    {sub && <div style={{fontSize:mobile?10:12,color:accent||"#FFD700",marginTop:4,fontFamily:"monospace"}}>{sub}</div>}
  </div>;
}

/* Mobile card for table rows */
function MobileCard({item, fields, index}) {
  return <div style={{
    background: index%2===0?"#0D0D1A":"#10102A",border:"1px solid #FFFFFF0A",
    borderRadius:12,padding:14,marginBottom:8,
  }}>
    {fields.map((f,i) => (
      <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"4px 0",
        borderBottom:i<fields.length-1?"1px solid #FFFFFF08":"none"}}>
        <span style={{fontSize:10,color:"#888",textTransform:"uppercase",letterSpacing:0.5}}>{f.label}</span>
        <span style={{fontSize:12,fontWeight:600,color:"#E0E0E0",textAlign:"right",maxWidth:"65%",
          overflow:"hidden",textOverflow:"ellipsis",whiteSpace:f.wrap?"normal":"nowrap"}}>
          {f.render ? f.render(item[f.key],item) : item[f.key]}
        </span>
      </div>
    ))}
  </div>;
}

function SortableSection({columns,data,defaultSort,defaultDir="desc",mobile}) {
  const [sortKey,setSortKey]=useState(defaultSort||columns[0].key);
  const [sortDir,setSortDir]=useState(defaultDir);
  const sorted=useMemo(()=>[...data].sort((a,b)=>{
    const va=a[sortKey]??0,vb=b[sortKey]??0;
    return sortDir==="asc"?(va>vb?1:-1):(va<vb?1:-1);
  }),[data,sortKey,sortDir]);
  const toggle=(k)=>{if(sortKey===k)setSortDir(d=>d==="asc"?"desc":"asc");else{setSortKey(k);setSortDir("desc");}};

  if (mobile) {
    return <div>
      {/* Sort pills */}
      <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:12,overflowX:"auto",paddingBottom:4}}>
        {columns.filter(c=>c.sortable!==false).map(col=>(
          <button key={col.key} onClick={()=>toggle(col.key)} style={{
            padding:"5px 12px",border:"none",borderRadius:20,cursor:"pointer",fontSize:10,fontWeight:700,
            background:sortKey===col.key?"#FFD700":"#1A1A2E",color:sortKey===col.key?"#0D0D1A":"#888",
            whiteSpace:"nowrap",fontFamily:"monospace",
          }}>{col.label}{sortKey===col.key?(sortDir==="asc"?" ↑":" ↓"):""}</button>
        ))}
      </div>
      {sorted.map((row,i)=><MobileCard key={i} item={row} fields={columns} index={i} />)}
    </div>;
  }

  return <div style={{overflowX:"auto",WebkitOverflowScrolling:"touch"}}>
    <table style={{width:"100%",borderCollapse:"separate",borderSpacing:"0 3px",fontSize:13,fontFamily:"monospace",minWidth:700}}>
      <thead><tr>
        {columns.map(col=><th key={col.key} onClick={()=>col.sortable!==false&&toggle(col.key)} style={{
          padding:"8px 10px",textAlign:col.align||"left",color:"#888",fontSize:10,textTransform:"uppercase",
          letterSpacing:1,cursor:col.sortable!==false?"pointer":"default",userSelect:"none",whiteSpace:"nowrap",
          borderBottom:"1px solid #FFD70033",position:"sticky",top:0,background:"#08081A",zIndex:1,
        }}>{col.label}{sortKey===col.key?(sortDir==="asc"?" ↑":" ↓"):""}</th>)}
      </tr></thead>
      <tbody>{sorted.map((row,i)=><tr key={i} style={{background:i%2===0?"#0D0D1A":"#12122A"}}>
        {columns.map(col=><td key={col.key} style={{
          padding:"8px 10px",color:"#E0E0E0",textAlign:col.align||"left",
          whiteSpace:col.nowrap?"nowrap":"normal",maxWidth:col.maxW||"auto",overflow:"hidden",textOverflow:"ellipsis",
        }}>{col.render?col.render(row[col.key],row):row[col.key]}</td>)}
      </tr>)}</tbody>
    </table>
  </div>;
}

export default function Dashboard() {
  const [tab,setTab]=useState(0);
  const m = useIsMobile();
  const d = DATA;
  const maxLC = Math.max(...d.campaigns.map(c=>c.leads));
  const maxLA = Math.max(...d.adsets.map(a=>a.leads));
  const maxLCr = Math.max(...d.creatives.map(c=>c.leads));
  const px = m ? "12px" : "28px";

  return <div style={{minHeight:"100vh",background:"#08081A",color:"#E0E0E0",fontFamily:"'Outfit',system-ui,sans-serif"}}>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700;800;900&display=swap" rel="stylesheet"/>

    {/* HEADER */}
    <div style={{background:"linear-gradient(135deg,#0D0D1A,#1A1A2E 50%,#2D1B00)",borderBottom:"2px solid #FFD700",padding:m?"16px 12px 10px":"22px 28px 14px"}}>
      <div style={{display:"flex",alignItems:"center",gap:m?10:16}}>
        <div style={{width:m?36:48,height:m?36:48,borderRadius:10,background:"linear-gradient(135deg,#FFD700,#FF8C00)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:m?16:22,fontWeight:900,color:"#0D0D1A",flexShrink:0}}>S</div>
        <div style={{minWidth:0}}>
          <h1 style={{margin:0,fontSize:m?18:28,fontWeight:900,color:"#FFD700",letterSpacing:-0.5,whiteSpace:"nowrap"}}>SDA AO VIVO 2026</h1>
          <div style={{fontSize:m?9:12,color:"#888",fontFamily:"monospace",letterSpacing:0.5,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
            CONTA 04 • act_377480853270622 • {d.kpis.campaigns} campanhas • {fmtN(d.kpis.ads)} anúncios
          </div>
        </div>
      </div>
      {/* TABS */}
      <div style={{display:"flex",gap:m?2:4,marginTop:m?10:14,overflowX:"auto",WebkitOverflowScrolling:"touch",paddingBottom:2,msOverflowStyle:"none",scrollbarWidth:"none"}}>
        {TABS.map((t,i)=><button key={i} onClick={()=>setTab(i)} style={{
          padding:m?"6px 12px":"8px 20px",border:"none",borderRadius:"8px 8px 0 0",cursor:"pointer",
          background:tab===i?"#FFD700":"transparent",color:tab===i?"#0D0D1A":"#888",
          fontWeight:tab===i?800:500,fontSize:m?11:13,fontFamily:"'Outfit',sans-serif",
          whiteSpace:"nowrap",flexShrink:0,transition:"all 0.2s",
        }}>{t}</button>)}
      </div>
    </div>

    <div style={{padding:`16px ${px}`,maxWidth:1400,margin:"0 auto"}}>

      {/* ===== VISÃO GERAL ===== */}
      {tab===0 && <div>
        <div style={{display:"grid",gridTemplateColumns:m?"repeat(2,1fr)":"repeat(auto-fit,minmax(180px,1fr))",gap:m?8:14,marginBottom:m?20:32}}>
          <KPI mobile={m} label="Investimento" value={fmt(d.kpis.spend)} accent="#FFD700"/>
          <KPI mobile={m} label="Leads" value={fmtN(d.kpis.leads)} sub={`CPL: ${fmt(d.kpis.cpl)}`} accent="#00E676"/>
          <KPI mobile={m} label="Compras" value={fmtN(d.kpis.purchases)} sub={`CPA: ${fmt(d.kpis.cpa)}`} accent="#FF6B35"/>
          <KPI mobile={m} label="Impressões" value={fmtN(d.kpis.impressions)} sub={`CPM: ${fmt(d.kpis.cpm)}`} accent="#4EA8DE"/>
          <KPI mobile={m} label="Cliques" value={fmtN(d.kpis.clicks)} sub={`CTR: ${d.kpis.ctr}%`} accent="#AB47BC"/>
          <KPI mobile={m} label="Alcance" value={fmtN(d.kpis.reach)} accent="#78909C"/>
        </div>

        <h2 style={{color:"#FFD700",fontSize:m?15:18,fontWeight:800,margin:"0 0 12px",borderBottom:"1px solid #FFD70033",paddingBottom:8}}>Top 5 Campanhas por Leads</h2>
        <div style={{display:"flex",flexDirection:"column",gap:m?8:12,marginBottom:m?20:32}}>
          {d.campaigns.filter(c=>c.leads>0).sort((a,b)=>b.leads-a.leads).slice(0,5).map((c,i)=>(
            <div key={i} style={{background:"linear-gradient(90deg,#0D0D1A,#1A1A2E)",border:"1px solid #FFD70022",borderRadius:12,padding:m?"12px 14px":"16px 20px"}}>
              <div style={{display:"flex",alignItems:"center",gap:m?8:14,marginBottom:m?8:0,flexWrap:"wrap"}}>
                <div style={{width:m?28:36,height:m?28:36,borderRadius:8,background:i===0?"#FFD700":i===1?"#C0C0C0":i===2?"#CD7F32":"#333",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:m?12:16,color:i<3?"#0D0D1A":"#888",flexShrink:0}}>#{i+1}</div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontWeight:700,fontSize:m?12:14,color:"#FFF",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:m?"normal":"nowrap"}}>{c.name}</div>
                  <div style={{fontSize:m?9:11,color:"#888",fontFamily:"monospace"}}>Invest: {fmt(c.spend)} • CTR: {c.ctr}%</div>
                </div>
              </div>
              <div style={{display:"flex",gap:m?12:24,flexWrap:"wrap",marginTop:m?4:8,alignItems:"center"}}>
                <div style={{textAlign:"center"}}><div style={{fontSize:m?18:22,fontWeight:800,color:"#00E676"}}>{c.leads}</div><div style={{fontSize:9,color:"#888"}}>LEADS</div></div>
                <CPL v={c.cpl}/>
                <div style={{textAlign:"center"}}><div style={{fontSize:m?18:22,fontWeight:800,color:"#FF6B35"}}>{c.purchases}</div><div style={{fontSize:9,color:"#888"}}>COMPRAS</div></div>
              </div>
            </div>
          ))}
        </div>

        <h2 style={{color:"#FFD700",fontSize:m?15:18,fontWeight:800,margin:"0 0 12px",borderBottom:"1px solid #FFD70033",paddingBottom:8}}>Performance por Público</h2>
        <div style={{display:"grid",gridTemplateColumns:m?"1fr":"repeat(auto-fill,minmax(320px,1fr))",gap:10,marginBottom:24}}>
          {d.publicos.sort((a,b)=>{if(a.purchases!==b.purchases)return b.purchases-a.purchases;return a.cpl-b.cpl;}).slice(0,m?6:9).map((p,i)=>(
            <div key={i} style={{background:"#0D0D1A",border:`1px solid ${TC[p.temp]}44`,borderRadius:12,padding:m?12:16,borderLeft:`4px solid ${TC[p.temp]}`}}>
              <div style={{marginBottom:6}}>
                <span style={{background:TC[p.temp]+"22",color:TC[p.temp],padding:"2px 8px",borderRadius:10,fontSize:9,fontWeight:700,fontFamily:"monospace"}}>{TL[p.temp]} • {p.tipo}</span>
              </div>
              <div style={{fontWeight:700,fontSize:m?12:13,color:"#FFF",marginBottom:2}}>{p.name}</div>
              <div style={{fontSize:m?10:11,color:"#888",marginBottom:8,lineHeight:1.4}}>{p.desc}</div>
              <div style={{display:"flex",gap:10,flexWrap:"wrap",alignItems:"center"}}>
                <span style={{color:"#00E676",fontWeight:800,fontSize:16}}>{p.leads}<span style={{fontSize:9,color:"#888"}}> leads</span></span>
                <CPL v={p.cpl}/>
                {p.purchases>0&&<span style={{color:"#FF6B35",fontWeight:800,fontSize:16}}>{p.purchases}<span style={{fontSize:9,color:"#888"}}> vendas</span></span>}
              </div>
            </div>
          ))}
        </div>
      </div>}

      {/* ===== CAMPANHAS ===== */}
      {tab===1 && <div>
        <h2 style={{color:"#FFD700",fontSize:m?16:20,fontWeight:800,margin:"0 0 14px"}}>Campanhas SDA2026</h2>
        <SortableSection mobile={m} defaultSort="leads" columns={[
          {key:"name",label:"Campanha",sortable:false,maxW:280,wrap:true,render:v=><span style={{color:"#FFF",fontWeight:600,fontSize:12}}>{v}</span>},
          {key:"spend",label:"Invest.",align:"right",nowrap:true,render:v=><span style={{color:"#FFD700"}}>{fmt(v)}</span>},
          {key:"leads",label:"Leads",align:"right",render:(v)=><div style={{display:"flex",alignItems:"center",justifyContent:"flex-end",gap:6}}><Bar v={v} max={maxLC} color="#00E676" w={m?40:60}/><span style={{fontWeight:700,color:"#00E676"}}>{v}</span></div>},
          {key:"cpl",label:"CPL",align:"right",nowrap:true,render:v=>v>0?<CPL v={v}/>:<span style={{color:"#555"}}>-</span>},
          {key:"purchases",label:"Compras",align:"right",render:v=><span style={{fontWeight:700,color:v>0?"#FF6B35":"#555"}}>{v}</span>},
          {key:"cpa",label:"CPA",align:"right",nowrap:true,render:v=>v>0?<span style={{color:"#FF6B35"}}>{fmt(v)}</span>:<span style={{color:"#555"}}>-</span>},
          {key:"ctr",label:"CTR",align:"right",nowrap:true,render:v=>`${v}%`},
          {key:"cpm",label:"CPM",align:"right",nowrap:true,render:v=>fmt(v)},
        ]} data={d.campaigns}/>
      </div>}

      {/* ===== AD SETS ===== */}
      {tab===2 && <div>
        <h2 style={{color:"#FFD700",fontSize:m?16:20,fontWeight:800,margin:"0 0 14px"}}>Ad Sets</h2>
        <SortableSection mobile={m} defaultSort="leads" columns={[
          {key:"name",label:"Ad Set",sortable:false,maxW:220,wrap:true,render:v=><span style={{color:"#FFF",fontWeight:600,fontSize:12}}>{v}</span>},
          {key:"campaign",label:"Campanha",sortable:false,maxW:200,wrap:true,render:v=><span style={{fontSize:11,color:"#888"}}>{v?.substring(0,40)}</span>},
          {key:"spend",label:"Invest.",align:"right",nowrap:true,render:v=><span style={{color:"#FFD700"}}>{fmt(v)}</span>},
          {key:"leads",label:"Leads",align:"right",render:(v)=><div style={{display:"flex",alignItems:"center",justifyContent:"flex-end",gap:6}}><Bar v={v} max={maxLA} color="#00E676" w={m?40:50}/><span style={{fontWeight:700,color:"#00E676"}}>{v}</span></div>},
          {key:"cpl",label:"CPL",align:"right",nowrap:true,render:v=>v>0?<CPL v={v}/>:<span style={{color:"#555"}}>-</span>},
          {key:"purchases",label:"Compras",align:"right",render:v=><span style={{fontWeight:700,color:v>0?"#FF6B35":"#555"}}>{v}</span>},
          {key:"cpa",label:"CPA",align:"right",nowrap:true,render:v=>v>0?<span style={{color:"#FF6B35"}}>{fmt(v)}</span>:<span style={{color:"#555"}}>-</span>},
          {key:"ctr",label:"CTR",align:"right",nowrap:true,render:v=>`${v}%`},
        ]} data={d.adsets}/>
      </div>}

      {/* ===== CRIATIVOS ===== */}
      {tab===3 && <div>
        <h2 style={{color:"#FFD700",fontSize:m?16:20,fontWeight:800,margin:"0 0 6px"}}>Criativos (agrupados)</h2>
        <p style={{color:"#888",fontSize:m?11:13,marginBottom:16}}>Soma de todos os Ad Sets onde cada criativo rodou</p>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {d.creatives.map((c,i)=>(
            <div key={i} style={{
              background:i<3?"linear-gradient(90deg,#1A1200,#0D0D1A)":"#0D0D1A",
              border:`1px solid ${i<3?"#FFD70044":"#FFFFFF11"}`,borderRadius:12,padding:m?"12px 14px":"14px 18px",
            }}>
              <div style={{display:"flex",alignItems:"center",gap:m?8:14,marginBottom:8}}>
                <div style={{width:m?30:38,height:m?30:38,borderRadius:8,
                  background:i===0?"linear-gradient(135deg,#FFD700,#FF8C00)":i===1?"linear-gradient(135deg,#C0C0C0,#888)":i===2?"linear-gradient(135deg,#CD7F32,#8B4513)":"#222",
                  display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,color:i<3?"#0D0D1A":"#666",fontSize:m?11:14,flexShrink:0,
                }}>#{i+1}</div>
                <div style={{minWidth:0,flex:1}}>
                  <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:2}}>
                    <span style={{background:"#FFD70022",color:"#FFD700",padding:"1px 6px",borderRadius:4,fontSize:9,fontWeight:700,fontFamily:"monospace"}}>{c.code}</span>
                    <span style={{fontSize:9,color:"#666",fontFamily:"monospace"}}>{c.appearances}x</span>
                  </div>
                  <div style={{fontWeight:600,fontSize:m?11:13,color:"#FFF",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:m?"normal":"nowrap"}}>{c.name}</div>
                </div>
              </div>
              <div style={{display:"flex",gap:m?10:20,flexWrap:"wrap",alignItems:"center"}}>
                <div><div style={{fontSize:9,color:"#888"}}>INVEST</div><div style={{fontWeight:700,color:"#FFD700",fontFamily:"monospace",fontSize:m?11:13}}>{fmt(c.spend)}</div></div>
                <div style={{display:"flex",alignItems:"center",gap:4}}><Bar v={c.leads} max={maxLCr} color="#00E676" w={m?30:50}/><span style={{fontWeight:800,color:"#00E676",fontSize:m?16:18}}>{c.leads}</span><span style={{fontSize:9,color:"#888"}}>leads</span></div>
                <CPL v={c.cpl}/>
                {c.purchases>0&&<div><span style={{fontWeight:800,color:"#FF6B35",fontSize:m?16:18}}>{c.purchases}</span><span style={{fontSize:9,color:"#888"}}> vendas</span></div>}
              </div>
            </div>
          ))}
        </div>
      </div>}

      {/* ===== PÚBLICOS ===== */}
      {tab===4 && <div>
        <h2 style={{color:"#FFD700",fontSize:m?16:20,fontWeight:800,margin:"0 0 14px"}}>Públicos & Targeting</h2>
        {["hot","warm","cold"].map(temp=>(
          <div key={temp} style={{marginBottom:24}}>
            <h3 style={{color:TC[temp],fontSize:m?13:15,fontWeight:800,margin:"0 0 10px",display:"flex",alignItems:"center",gap:8,borderBottom:`2px solid ${TC[temp]}33`,paddingBottom:6}}>
              <span style={{width:10,height:10,borderRadius:5,background:TC[temp]}}/>PÚBLICO {TL[temp]}
            </h3>
            <div style={{display:"grid",gridTemplateColumns:m?"1fr":"repeat(auto-fill,minmax(340px,1fr))",gap:10}}>
              {d.publicos.filter(p=>p.temp===temp).sort((a,b)=>{if(a.purchases!==b.purchases)return b.purchases-a.purchases;return a.cpl-b.cpl;}).map((p,i)=>(
                <div key={i} style={{background:"#0D0D1A",borderRadius:12,padding:m?14:18,border:`1px solid ${TC[temp]}33`,borderLeft:`5px solid ${TC[temp]}`}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:4,flexWrap:"wrap",gap:4}}>
                    <span style={{fontWeight:800,color:"#FFF",fontSize:m?12:14}}>{p.name}</span>
                    <span style={{background:TC[temp]+"22",color:TC[temp],padding:"2px 8px",borderRadius:10,fontSize:9,fontWeight:700,fontFamily:"monospace"}}>{p.tipo}</span>
                  </div>
                  <div style={{fontSize:m?10:12,color:"#999",marginBottom:10,lineHeight:1.4}}>{p.desc}</div>
                  <div style={{display:"grid",gridTemplateColumns:p.purchases>0?"1fr 1fr 1fr 1fr":"1fr 1fr",gap:6,textAlign:"center"}}>
                    <div><div style={{fontSize:m?18:20,fontWeight:800,color:"#00E676"}}>{p.leads}</div><div style={{fontSize:8,color:"#666"}}>LEADS</div></div>
                    <div><CPL v={p.cpl}/><div style={{fontSize:8,color:"#666",marginTop:3}}>CPL</div></div>
                    {p.purchases>0&&<div><div style={{fontSize:m?18:20,fontWeight:800,color:"#FF6B35"}}>{p.purchases}</div><div style={{fontSize:8,color:"#666"}}>VENDAS</div></div>}
                    {p.purchases>0&&p.cpa>0&&<div><div style={{fontSize:m?12:14,fontWeight:700,color:p.cpa<200?"#00E676":"#FF6B35",fontFamily:"monospace"}}>{fmt(p.cpa)}</div><div style={{fontSize:8,color:"#666",marginTop:2}}>CPA</div></div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>}

      {/* ===== DESPERDÍCIO ===== */}
      {tab===5 && <div>
        <div style={{background:"linear-gradient(135deg,#2D0000,#1A1A2E)",border:"2px solid #FF525244",borderRadius:14,padding:m?16:24,marginBottom:20}}>
          <h2 style={{color:"#FF5252",fontSize:m?18:22,fontWeight:900,margin:"0 0 8px"}}>Alerta de Desperdício</h2>
          <div style={{display:"flex",gap:m?16:32,flexWrap:"wrap"}}>
            <div>
              <div style={{fontSize:m?24:36,fontWeight:900,color:"#FF5252"}}>{fmt(d.waste.total_amount)}</div>
              <div style={{fontSize:m?10:12,color:"#FF8A80"}}>gastos sem NENHUM lead ou compra</div>
            </div>
            <div>
              <div style={{fontSize:m?24:36,fontWeight:900,color:"#FF8A80"}}>{d.waste.total_ads}</div>
              <div style={{fontSize:m?10:12,color:"#FF8A80"}}>anúncios com desperdício total</div>
            </div>
          </div>
        </div>

        <h3 style={{color:"#FF8A80",fontSize:m?13:16,fontWeight:800,marginBottom:10}}>Piores anúncios (zero conversões)</h3>
        <div style={{display:"flex",flexDirection:"column",gap:6}}>
          {d.waste.worst.map((w,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:m?8:16,background:"#0D0D1A",border:"1px solid #FF525222",borderRadius:10,padding:m?"10px 12px":"12px 16px"}}>
              <div style={{flex:1,minWidth:0}}><div style={{fontWeight:700,color:"#FFF",fontSize:m?11:13,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{w.name}</div></div>
              <div style={{display:"flex",alignItems:"center",gap:6,flexShrink:0}}>
                <Bar v={w.spend} max={d.waste.worst[0].spend} color="#FF5252" w={m?50:100}/>
                <span style={{fontWeight:800,color:"#FF5252",fontFamily:"monospace",fontSize:m?11:14,minWidth:m?70:100,textAlign:"right"}}>{fmt(w.spend)}</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{background:"#0D1A00",border:"1px solid #00E67644",borderRadius:12,padding:m?14:20,marginTop:20}}>
          <h3 style={{color:"#00E676",fontSize:m?14:16,fontWeight:800,marginBottom:8}}>Ação Recomendada</h3>
          <ul style={{margin:0,padding:"0 0 0 18px",color:"#B2DFDB",fontSize:m?11:13,lineHeight:2}}>
            <li>Pausar imediatamente os 30 anúncios sem conversão</li>
            <li>Redirecionar R$12.160 para ad sets com CPL abaixo de R$25</li>
            <li>Priorizar: 00.BaseGeral_Auto (CPL R$7,49) e 03.IG007_Auto (33 vendas)</li>
            <li>Escalar criativos SDALE006 e SDALE003</li>
          </ul>
        </div>
      </div>}
    </div>

    <div style={{textAlign:"center",padding:"20px 12px",borderTop:"1px solid #FFD70022",marginTop:24}}>
      <span style={{fontSize:m?9:11,color:"#555",fontFamily:"monospace"}}>SDA AO VIVO 2026 • Dashboard Conta 04 • Dez/2025 - Mar/2026 • {fmtN(d.kpis.ads)} anúncios</span>
    </div>
  </div>;
}
