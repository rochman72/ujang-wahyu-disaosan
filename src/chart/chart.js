export function initChart(){
  new TradingView.widget({
    symbol:"OANDA:XAUUSD",
    interval:"15",
    container_id:"chart",
    autosize:true,
    theme:"dark"
  });
}