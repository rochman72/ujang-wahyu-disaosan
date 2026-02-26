export default async function handler(req,res){

  const tf=req.query.tf||"15min";
  const key=process.env.TWELVE_DATA_KEY;

  const r=await fetch(
    `https://api.twelvedata.com/time_series?symbol=XAU/USD&interval=${tf}&outputsize=200&apikey=${key}`
  );

  const d=await r.json();

  const candles=d.values.map(v=>({
    open:+v.open,
    high:+v.high,
    low:+v.low,
    close:+v.close
  })).reverse();

  res.status(200).json(candles);
}