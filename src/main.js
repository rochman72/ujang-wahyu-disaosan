import { initChart } from "./chart/chart.js";
import { generate } from "./engine.js";

initChart();

document
  .getElementById("generate")
  .onclick=generate;

setInterval(generate,15000);