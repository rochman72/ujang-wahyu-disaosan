export function detectSwings(c){
  let swings=[];

  for(let i=2;i<c.length-2;i++){
    if(
      c[i].high>c[i-1].high &&
      c[i].high>c[i-2].high &&
      c[i].high>c[i+1].high &&
      c[i].high>c[i+2].high
    ){
      swings.push({type:"SH",price:c[i].high});
    }

    if(
      c[i].low<c[i-1].low &&
      c[i].low<c[i-2].low &&
      c[i].low<c[i+1].low &&
      c[i].low<c[i+2].low
    ){
      swings.push({type:"SL",price:c[i].low});
    }
  }
  return swings;
}