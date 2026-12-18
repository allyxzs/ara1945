// Trilingual page (EN default, PT/ES selector, localStorage).
export const PAGINA = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Northeast Brazil Flavors Notebook · ara1945</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:radial-gradient(900px 520px at 88% -10%,#34d39933,transparent),radial-gradient(700px 420px at -10% 90%,#f59e0b22,transparent),#0b0f17;color:#e8edf5;min-height:100vh}header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;padding:22px clamp(16px,4vw,44px) 6px}h1{font-size:clamp(25px,4.2vw,42px);margin:0;letter-spacing:-.02em}h1 .num{color:#34d399}.sub{color:#9fb0c7;margin:6px 0 0;font-size:clamp(14px,2vw,17px);max-width:720px}.langs{display:flex;gap:6px;background:#141d2d;border:1px solid #26344c;border-radius:999px;padding:5px}.langs button{border:0;background:transparent;color:#9fb0c7;padding:7px 15px;border-radius:999px;cursor:pointer;font-weight:700}.langs button.on{background:#34d399;color:#0b0f17}main{padding:18px clamp(16px,4vw,44px) 34px;max-width:1180px;margin:0 auto}.card{background:linear-gradient(160deg,#16202fee,#101826ee);border:1px solid #26344c;padding:22px;box-shadow:0 18px 44px #0008;backdrop-filter:blur(6px)}.hero{text-align:center}.hero svg{max-width:100%;height:auto}.hero p{color:#34d399;font-weight:800;margin:8px 0 0;font-size:17px}.form{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px}label{display:flex;flex-direction:column;gap:7px;font-size:13px;font-weight:700;color:#9fb0c7;text-transform:uppercase;letter-spacing:.05em}input,select{background:#0d1420;border:1px solid #2b3c58;color:#e8edf5;border-radius:13px;padding:12px 13px;font-size:16px;width:100%}input[type=checkbox]{width:26px;height:26px;accent-color:#34d399}.actions{display:flex;flex-wrap:wrap;gap:11px;margin-top:18px}button.go{background:#34d399;color:#0b0f17;border:0;border-radius:999px;padding:13px 26px;font-size:16px;font-weight:800;cursor:pointer}button.ghost{background:transparent;color:#34d399;border:1.5px solid #34d399;border-radius:999px;padding:12px 22px;font-size:15px;font-weight:700;cursor:pointer}.note{margin-top:16px;background:#34d39914;border:1px solid #34d39955;border-radius:14px;padding:12px 15px;color:#d7e1ef;font-size:14px;text-align:left}h2{margin:0 0 14px;font-size:20px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:12px}.stat{background:#0d1420;border:1px solid #26344c;border-radius:16px;padding:14px;overflow-wrap:anywhere}.stat b{display:block;font-size:23px;color:#34d399}.stat span{font-size:12px;color:#9fb0c7;text-transform:uppercase;letter-spacing:.05em;font-weight:700}.warn{grid-column:1/-1;background:#2a1a12;border:1px solid #b4530955;border-radius:14px;padding:12px 15px;color:#fcd9b8}footer{padding:0 clamp(16px,4vw,44px) 26px;color:#7286a0;font-size:13px;text-align:center}.wrap{display:grid;grid-template-columns:minmax(270px,4fr) minmax(300px,7fr);gap:22px;align-items:stretch}.hero{border-radius:36px 14px 36px 14px;display:flex;flex-direction:column;justify-content:center}.card{border-radius:14px 30px 14px 30px}@media(max-width:760px){.wrap{grid-template-columns:1fr}}
</style></head><body>
<header><div><h1><span class="num">ara1945</span> <span id="t-title"></span></h1><p class="sub" id="t-subtitle"></p></div>
<nav class="langs" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<main><div class="wrap">
<section class="card hero"><svg viewBox="0 0 320 220" width="320" height="220" role="img" aria-label="clay pot"><path d="M118 38 q10-18 0-30 M160 42 q12-20 0-34 M202 38 q10-18 0-30" stroke="#34d399" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/><ellipse cx="160" cy="66" rx="98" ry="20" fill="#34d399"/><path d="M66 66 h188 l-22 96 q-4 22-30 22 h-84 q-26 0-30-22 z" fill="#1c1410" stroke="#34d399" stroke-width="4"/><path d="M84 104 q76 26 152 0 M92 140 q68 22 136 0" stroke="#f59e0b" stroke-width="5" fill="none" opacity=".8"/><circle cx="118" cy="122" r="7" fill="#34d399"/><circle cx="160" cy="130" r="7" fill="#f59e0b"/><circle cx="202" cy="122" r="7" fill="#34d399"/><path d="M96 196 h128" stroke="#f59e0b" stroke-width="7" stroke-linecap="round"/></svg><p id="t-hero"></p><div class="note" id="t-note"></div></section>
<section class="card"><form class="form" id="form"></form>
<div class="actions"><button class="go" id="run"></button><button class="ghost" id="demo"></button></div></section>
</div>
<section class="card" style="margin-top:22px;border-radius:22px"><h2 id="t-result"></h2><div class="grid" id="out"></div></section>
</main><footer id="t-footer"></footer>
<script>
var I18N={"en": {"title": "Northeast Brazil Flavors Notebook", "subtitle": "Acarajé, baião and sertão ingredients, scaled in a clay-pot notebook.", "hero": "Clay pot on the sertão stove", "run": "Scale the dish", "result": "Notebook entry", "note": "Regional recipes vary by family and town; quantities are a starting notebook, not a rule. Dried shrimp and palm oil are flagged, never hidden.", "demo": "Load demo", "footer": "Local and private · 127.0.0.1 only · zero dependencies", "f_dish": "Dish", "f_servings": "Servings", "f_heat": "Malagueta heat (0-5)", "opt_acaraje": "Acarajé", "opt_baiao_de_dois": "Baião de dois", "opt_carne_de_sol": "Carne de sol", "opt_vatapa": "Vatapá", "opt_moqueca_baiana": "Moqueca baiana", "opt_cuscuz_nordestino": "Cuscuz nordestino", "opt_escondidinho": "Escondidinho", "r_dish": "Dish", "r_region": "Region", "r_servings": "Servings", "r_ingredients_g": "Ingredients (g)", "r_pepper_g": "Malagueta pepper (g)", "r_total_g": "Total weight (g)", "r_pot_l": "Suggested pot (L)", "r_time_min": "Time (min)", "r_warnings": "Warnings", "w_palm_oil": "Contains dendê (palm oil): rich and traditional; reduce only if you accept a different flavor.", "w_dried_shrimp": "Dried shrimp inside: check shellfish allergies before serving.", "w_very_hot": "Heat 4-5 is serious malagueta territory; serve extra pepper on the side instead.", "w_big_pot": "Large batch: cook in two pots so the bottom does not scorch."}, "pt": {"title": "Northeast Brazil Flavors Notebook", "subtitle": "Acarajé, baião e ingredientes do sertão, escalados num caderno de panela de barro.", "hero": "Panela de barro no fogão do sertão", "run": "Escalar o prato", "result": "Anotação do caderno", "note": "Receitas regionais variam por família e cidade; as quantidades são um caderno de partida, não uma regra. Camarão seco e dendê são sinalizados, nunca escondidos.", "demo": "Carregar demo", "footer": "Local e privado · só 127.0.0.1 · zero dependências", "f_dish": "Prato", "f_servings": "Porções", "f_heat": "Pimenta malagueta (0-5)", "opt_acaraje": "Acarajé", "opt_baiao_de_dois": "Baião de dois", "opt_carne_de_sol": "Carne de sol", "opt_vatapa": "Vatapá", "opt_moqueca_baiana": "Moqueca baiana", "opt_cuscuz_nordestino": "Cuscuz nordestino", "opt_escondidinho": "Escondidinho", "r_dish": "Prato", "r_region": "Região", "r_servings": "Porções", "r_ingredients_g": "Ingredientes (g)", "r_pepper_g": "Pimenta malagueta (g)", "r_total_g": "Peso total (g)", "r_pot_l": "Panela sugerida (L)", "r_time_min": "Tempo (min)", "r_warnings": "Alertas", "w_palm_oil": "Contém dendê: rico e tradicional; reduza só se aceitar outro sabor.", "w_dried_shrimp": "Camarão seco dentro: confira alergia a frutos do mar antes de servir.", "w_very_hot": "Pimenta 4-5 é território sério de malagueta; sirva pimenta extra à parte.", "w_big_pot": "Lote grande: cozinhe em duas panelas para não pegar no fundo."}, "es": {"title": "Northeast Brazil Flavors Notebook", "subtitle": "Acarajé, baião e ingredientes del sertão, escalados en un cuaderno de olla de barro.", "hero": "Olla de barro en la cocina del sertão", "run": "Escalar el plato", "result": "Nota del cuaderno", "note": "Las recetas regionales varían por familia y ciudad; las cantidades son un cuaderno de partida, no una regla. El camarón seco y el aceite de palma se señalan, nunca se ocultan.", "demo": "Cargar demo", "footer": "Local y privado · solo 127.0.0.1 · cero dependencias", "f_dish": "Plato", "f_servings": "Porciones", "f_heat": "Picante malagueta (0-5)", "opt_acaraje": "Acarajé", "opt_baiao_de_dois": "Baião de dois", "opt_carne_de_sol": "Carne de sol", "opt_vatapa": "Vatapá", "opt_moqueca_baiana": "Moqueca baiana", "opt_cuscuz_nordestino": "Cuscuz nordestino", "opt_escondidinho": "Escondidinho", "r_dish": "Plato", "r_region": "Región", "r_servings": "Porciones", "r_ingredients_g": "Ingredientes (g)", "r_pepper_g": "Chile malagueta (g)", "r_total_g": "Peso total (g)", "r_pot_l": "Olla sugerida (L)", "r_time_min": "Tiempo (min)", "r_warnings": "Avisos", "w_palm_oil": "Contiene dendê (aceite de palma): rico y tradicional; reduce solo si aceptas otro sabor.", "w_dried_shrimp": "Camarón seco dentro: revisa alergias a mariscos antes de servir.", "w_very_hot": "Picante 4-5 es territorio serio de malagueta; sirve chile extra aparte.", "w_big_pot": "Lote grande: cocina en dos ollas para que no se pegue el fondo."}};
var FIELDS=[{"id": "dish", "type": "select", "options": ["acaraje", "baiao_de_dois", "carne_de_sol", "vatapa", "moqueca_baiana", "cuscuz_nordestino", "escondidinho"], "default": "baiao_de_dois"}, {"id": "servings", "type": "number", "options": null, "default": 6}, {"id": "heat", "type": "number", "options": null, "default": 2}];
var lang=localStorage.getItem("ara1945-lang")||"en";
if(!I18N[lang])lang="en";
function t(k){return I18N[lang][k]||k;}
function buildForm(){
  var f=document.getElementById("form");f.innerHTML="";
  FIELDS.forEach(function(fd){
    var lab=document.createElement("label");lab.textContent=t("f_"+fd.id);
    var inp;
    if(fd.type==="select"){inp=document.createElement("select");
      fd.options.forEach(function(o){var op=document.createElement("option");op.value=o;op.textContent=t("opt_"+o);inp.appendChild(op);});
      inp.value=fd.default;
    }else if(fd.type==="checkbox"){inp=document.createElement("input");inp.type="checkbox";inp.checked=!!fd.default;
    }else{inp=document.createElement("input");inp.type="number";inp.step="any";inp.value=fd.default;}
    inp.id="in-"+fd.id;lab.appendChild(inp);f.appendChild(lab);
  });
}
function applyLang(){
  document.documentElement.lang=lang==="pt"?"pt-BR":lang;
  ["title","subtitle","hero","note","result","footer"].forEach(function(k){
    document.getElementById("t-"+k).textContent=t(k);});
  document.getElementById("run").textContent=t("run");
  document.getElementById("demo").textContent=t("demo");
  document.querySelectorAll(".langs button").forEach(function(b){
    b.classList.toggle("on",b.dataset.lang===lang);});
  var vals={};FIELDS.forEach(function(fd){var el=document.getElementById("in-"+fd.id);
    if(el)vals[fd.id]=fd.type==="checkbox"?el.checked:el.value;});
  buildForm();
  FIELDS.forEach(function(fd){if(vals[fd.id]!==undefined){var el=document.getElementById("in-"+fd.id);
    if(fd.type==="checkbox")el.checked=vals[fd.id];else el.value=vals[fd.id];}});
}
function fmt(v){
  if(Array.isArray(v))return v.map(function(x){
    if(x&&typeof x==="object")return Object.keys(x).map(function(k){return k.replace(/_/g," ")+": "+x[k];}).join(", ");
    return t("w_"+x)!==("w_"+x)?t("w_"+x):String(x).replace(/_/g," ");}).join(" · ");
  if(v&&typeof v==="object")return Object.keys(v).map(function(k){return k.replace(/_/g," ")+": "+v[k];}).join(" · ");
  return String(v);
}
function render(data){
  var out=document.getElementById("out");out.innerHTML="";
  Object.keys(data).forEach(function(k){
    if(k==="warnings"&&(!data[k]||!data[k].length))return;
    var d=document.createElement("div");
    if(k==="warnings"){d.className="warn";d.textContent=t("r_warnings")+": "+fmt(data[k]);}
    else{d.className="stat";var b=document.createElement("b");b.textContent=fmt(data[k]);
      var s=document.createElement("span");s.textContent=t("r_"+k)!==("r_"+k)?t("r_"+k):k.replace(/_/g," ");
      d.appendChild(b);d.appendChild(s);}
    out.appendChild(d);
  });
}
function payload(){
  var p={};FIELDS.forEach(function(fd){var el=document.getElementById("in-"+fd.id);
    p[fd.id]=fd.type==="select"?el.value:(fd.type==="checkbox"?el.checked:Number(el.value));});return p;
}
document.getElementById("run").addEventListener("click",function(){
  fetch("/api/plate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload())})
    .then(function(r){return r.json();}).then(render);
});
document.getElementById("demo").addEventListener("click",function(){
  fetch("/api/demo").then(function(r){return r.json();}).then(render);
});
document.querySelectorAll(".langs button").forEach(function(b){
  b.addEventListener("click",function(){lang=b.dataset.lang;
    localStorage.setItem("ara1945-lang",lang);applyLang();});
});
applyLang();
fetch("/api/demo").then(function(r){return r.json();}).then(render);
</script></body></html>
`;
