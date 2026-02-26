import { detectSwings } from "../../libs/smc.js";

export function buildSignal(candles){

  const swings = detectSwings(candles);

  const last = candles[candles.length-1];
  const price = last.close;

  const hi = Math.max(...candles.slice(-20).map(c=>c.high));
  const lo = Math.min(...candles.slice(-20).map(c=>c.low));

  const range = hi-lo;

  const oteBuy=[lo+range*0.618, lo+range*0.79];
  const oteSell=[hi-range*0.79, hi-range*0.618];

  let bos=null;
  if(swings.length>=2){
    let a=swings.at(-1);
    let b=swings.at(-2);
    if(a.type==="SH"&&a.price>b.price) bos="BUY";
    if(a.type==="SL"&&a.price<b.price) bos="SELL";
  }

  let signal="WAIT";

  if(price>=oteBuy[0] && price<=oteBuy[1]){
    signal = bos==="BUY" ? "ENTRY AMAN ✅" : "BANZAII 🚀";
  }
  else if(price>=oteSell[0] && price<=oteSell[1]){
    signal = bos==="SELL" ? "ENTRY AMAN ✅" : "BANZAII 🚀";
  }
  else if(bos){
    signal="HIGH RISK ⚠️";
  }

  const rr=((hi-price)/(price-lo)).toFixed(2);
  const prob=Math.min(95,(bos?40:10)+30);
  const wr=Math.floor(prob*0.8);

  return{
    signal,
    entry:price.toFixed(2),
    sl:lo.toFixed(2),
    tp:hi.toFixed(2),
    rr,
    prob,
    wr
  };
}