import { buildSignal } from "./strategy/signalEngine.js";

let lastRun=0;

export async function generate(){

  const now=Date.now();
  if(now-lastRun<4000){
    document.getElementById("warning").innerText=
      "⚠️ Jangan spam generate";
    return;
  }

  lastRun=now;

  const tf=document.getElementById("tf").value;

  const res=await fetch(`/api/candles?tf=${tf}`);
  const candles=await res.json();

  const result=buildSignal(candles);

  document.getElementById("signal").innerText=result.signal;
  document.getElementById("entry").innerText=result.entry;
  document.getElementById("sl").innerText=result.sl;
  document.getElementById("tp").innerText=result.tp;
  document.getElementById("rr").innerText=result.rr;
  document.getElementById("prob").innerText=result.prob+"%";
  document.getElementById("wr").innerText=result.wr+"%";
}