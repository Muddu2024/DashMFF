export const PLANS = {
  'Rapid-25K': { family:'Rapid', label:'Rapid 25K', size:25000, target:1500, maxLoss:1000, dailyLoss:null, consistency:50, fundedConsistency:null, minDays:2, minis:3, micros:30, split:90, drawdown:'intraday', evalNews:true, fundedNews:false, payoutBuffer:1100, payoutCycle:'daily' },
  'Rapid-50K': { family:'Rapid', label:'Rapid 50K', size:50000, target:3000, maxLoss:2000, dailyLoss:null, consistency:50, fundedConsistency:null, minDays:2, minis:5, micros:50, split:90, drawdown:'intraday', evalNews:true, fundedNews:false, payoutBuffer:2100, payoutCycle:'daily' },
  'Rapid-100K': { family:'Rapid', label:'Rapid 100K', size:100000, target:6000, maxLoss:3000, dailyLoss:null, consistency:50, fundedConsistency:null, minDays:2, minis:10, micros:100, split:90, drawdown:'intraday', evalNews:true, fundedNews:false, payoutBuffer:3100, payoutCycle:'daily' },
  'Flex-25K': { family:'Flex', label:'Flex 25K', size:25000, target:1500, maxLoss:750, dailyLoss:null, consistency:50, fundedConsistency:null, minDays:2, minis:3, micros:30, split:90, drawdown:'eod', evalNews:true, fundedNews:true, payoutBuffer:0, payoutCycle:'5 winning days' },
  'Flex-50K': { family:'Flex', label:'Flex 50K', size:50000, target:3000, maxLoss:2000, dailyLoss:null, consistency:50, fundedConsistency:null, minDays:2, minis:5, micros:50, split:80, drawdown:'eod', evalNews:true, fundedNews:true, payoutBuffer:0, payoutCycle:'5 winning days' },
  'Pro-50K': { family:'Pro', label:'Pro 50K', size:50000, target:3000, maxLoss:2000, dailyLoss:null, consistency:50, fundedConsistency:null, minDays:2, minis:3, micros:30, split:80, drawdown:'eod', evalNews:false, fundedNews:false, payoutBuffer:2100, payoutCycle:'14 days' },
  'Pro-100K': { family:'Pro', label:'Pro 100K', size:100000, target:6000, maxLoss:3000, dailyLoss:null, consistency:50, fundedConsistency:null, minDays:2, minis:5, micros:50, split:80, drawdown:'eod', evalNews:false, fundedNews:false, payoutBuffer:3100, payoutCycle:'14 days' },
  'Builder-50K': { family:'Builder', label:'Builder 50K', size:50000, target:3000, maxLoss:2000, dailyLoss:1000, consistency:null, fundedConsistency:null, minDays:1, minis:4, micros:40, split:80, drawdown:'eod', evalNews:true, fundedNews:true, payoutBuffer:0, payoutCycle:'5 winning days' },
  'Core-50K': { family:'Core', label:'Core 50K', size:50000, target:3000, maxLoss:2000, dailyLoss:null, consistency:50, fundedConsistency:40, minDays:2, minis:5, micros:50, split:80, drawdown:'eod', evalNews:true, fundedNews:true, payoutBuffer:1500, payoutCycle:'5 winning days' }
};

export function money(n){ const v=Number(n||0); return v.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}); }
export function pct(n){ return `${Math.round(Number(n||0))}%`; }
export function pnlRows(account){ return (account?.journal||[]).filter(r=>r.pnl!=='' && r.pnl!==null && !Number.isNaN(Number(r.pnl))).map(r=>({...r,pnl:Number(r.pnl)})); }
export function totalPnl(account){ return pnlRows(account).reduce((s,r)=>s+r.pnl,0); }
export function bestDay(account){ const wins=pnlRows(account).filter(r=>r.pnl>0); return wins.length?Math.max(...wins.map(r=>r.pnl)):0; }
export function tradingDays(account){ return pnlRows(account).length; }
export function consistency(account, plan){
  const total=Math.max(0,totalPnl(account)); const best=bestDay(account); const limit=plan.consistency ?? plan.fundedConsistency;
  if(!limit) return {required:false,pass:true,best,total,ratio:0,needed:0,safeToday:Infinity};
  const ratio=total>0 ? best/total*100 : 0;
  const pass= total>0 && ratio <= limit;
  const needed=Math.max(0, Math.ceil(best/(limit/100)-total));
  const safeToday = Math.max(0, Math.floor((limit/100*total - best)/(1-limit/100)));
  return {required:true,pass,best,total,ratio,needed,safeToday};
}
export function eligibility(account, plan){
  const c=consistency(account, plan); const total=totalPnl(account); const days=tradingDays(account);
  return [
    {label:'Profit target met', pass: total>=plan.target, detail:`${money(total)} / ${money(plan.target)}`},
    {label:`Minimum ${plan.minDays} trading day${plan.minDays>1?'s':''}`, pass: days>=plan.minDays, detail:`${days} day${days===1?'':'s'}`},
    {label:'Consistency rule passing', pass:c.pass, detail:c.required ? `${pct(c.ratio)} best-day share` : 'Not required'}
  ];
}
export function drawdown(account, plan){
  const total=totalPnl(account); const start=plan.size; const balance=start+total;
  const high=Math.max(start, ...pnlRows(account).reduce((arr,r,i,rows)=>{arr.push(start+rows.slice(0,i+1).reduce((s,x)=>s+x.pnl,0));return arr;},[]));
  const floor = plan.drawdown==='intraday' ? Math.min(start, high-plan.maxLoss) : Math.min(start, balance-plan.maxLoss);
  const buffer=balance-floor; const risk=buffer<=0?'Breach':buffer<plan.maxLoss*0.25?'High':buffer<plan.maxLoss*0.5?'Medium':'Low';
  return {balance, high, floor, buffer, risk};
}
export function capStatus(account, plan, contracts=0, type='mini'){
  const cap=type==='micro'?plan.micros:plan.minis; const ratio=cap?contracts/cap:0;
  return {cap, ratio, warn: ratio>=1?'Limit reached':ratio>=0.8?'Approaching limit':'Safe'};
}
export function evStats(rows=pnlRows({journal:[]})){
  const wins=rows.filter(r=>r.pnl>0), losses=rows.filter(r=>r.pnl<0); const wr=rows.length?wins.length/rows.length:0;
  const aw=wins.length?wins.reduce((s,r)=>s+r.pnl,0)/wins.length:0; const al=losses.length?Math.abs(losses.reduce((s,r)=>s+r.pnl,0)/losses.length):0;
  const ev=wr*aw-(1-wr)*al; const grossWin=wins.reduce((s,r)=>s+r.pnl,0); const grossLoss=Math.abs(losses.reduce((s,r)=>s+r.pnl,0));
  const pf=grossLoss?grossWin/grossLoss:(grossWin?Infinity:0); const mean=rows.length?rows.reduce((s,r)=>s+r.pnl,0)/rows.length:0; const variance=rows.length?rows.reduce((s,r)=>s+(r.pnl-mean)**2,0)/rows.length:0;
  return {winRate:wr,avgWin:aw,avgLoss:al,ev,profitFactor:pf,sharpeLike: Math.sqrt(variance)?mean/Math.sqrt(variance):0};
}
export function projection(account, plan){ const rows=pnlRows(account); const avg=rows.length?totalPnl(account)/rows.length:0; const left=plan.target-totalPnl(account); return avg>0?Math.ceil(left/avg):null; }
