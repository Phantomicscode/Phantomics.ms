// Affiliate links: add an optional product "url"; otherwise the network fallback is used.
var AFF = "https://www.amazon.in/";
var INSTAGRAM = "https://www.instagram.com/phantomics.ms/";
var P = [];
var CATS = [["bags","Bags & Totes"],["fashion","Fashion & Style"],["room-decor","Room Decor"],["beauty","Beauty & Self-Care"],["tech-desk","Tech & Desk Setup"],["work-study","Work & Study"],["kitchen","Kitchen & Dining"],["jewelry-accessories","Jewelry & Accessories"],["wellness","Wellness & Fitness"]];
var FILTERS = [["all","All finds"],["deals","Top deals"],["trending","Viral on reels"],["budget","Under ₹499"]].concat(CATS);
var state = {filter:"all",sort:"rec",max:5198};

function disc(x){return x.m>0&&x.m>x.p?Math.round((1-x.p/x.m)*100):0}
function inr(v){return "₹"+v.toLocaleString("en-IN")}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function hue(n){return 225+(n*23)%100}
function matches(x){
  var f=state.filter;
  if(x.p>state.max)return false;
  if(f==="all")return true;
  if(f==="deals")return disc(x)>=40;
  if(f==="trending")return !!x.v;
  if(f==="budget")return x.p<499;
  return x.c===f;
}
function render(){
  var list=P.filter(matches);
  if(state.sort==="new")list.sort(function(a,b){return b.n-a.n});
  else if(state.sort==="disc")list.sort(function(a,b){return disc(b)-disc(a)});
  else if(state.sort==="low")list.sort(function(a,b){return a.p-b.p});
  else list.sort(function(a,b){return (b.v-a.v)||(disc(b)-disc(a))||(b.n-a.n)});
  var g=document.getElementById("grid");
  if(!list.length){
    g.innerHTML='<p class="empty">No finds match this edit. Raise your budget or choose another category.</p>';
  }else{
    g.innerHTML=list.map(function(x){
      var d=disc(x),h=hue(x.n);
      return '<article class="card" id="find-'+x.n+'">'+
        '<div class="media" style="background:linear-gradient(135deg,hsl('+h+' 68% 91%),hsl('+((h+38)%360)+' 62% 82%))">'+
        '<span class="emoji" aria-hidden="true">'+x.e+'</span><span class="num">#'+x.n+'</span>'+
        (d?'<span class="off">'+d+'% off</span>':'')+'</div>'+
        '<div class="body"><span class="brand-name">'+esc(x.b)+'</span>'+
        '<div class="title">'+esc(x.t)+'</div>'+
        '<div class="price-row"><strong>'+inr(x.p)+'</strong>'+ (d?'<s>'+inr(x.m)+'</s>':'')+'</div>'+
        '<a class="card-link" href="'+esc(x.url||AFF)+'" target="_blank" rel="noopener sponsored" aria-label="View find #'+x.n+', '+esc(x.t)+'">View find <span aria-hidden="true">&nbsp;↗</span></a></div></article>';
    }).join("");
  }
  document.getElementById("count").textContent=list.length+(list.length===1?" find":" finds");
  var f=FILTERS.filter(function(z){return z[0]===state.filter})[0];
  document.getElementById("listTitle").textContent=state.filter==="all"?"Latest Curations":f[1];
}
function renderChips(){
  document.getElementById("chips").innerHTML=FILTERS.map(function(f){
    return '<button class="chip" type="button" data-f="'+f[0]+'" aria-pressed="'+(state.filter===f[0])+'">'+f[1]+'</button>';
  }).join("");
}
function setFilter(f){state.filter=f;renderChips();render()}

document.getElementById("chips").addEventListener("click",function(e){
  var b=e.target.closest(".chip");if(b)setFilter(b.dataset.f);
});
document.getElementById("dealsLink").addEventListener("click",function(){
  setFilter("deals");document.getElementById("chips").scrollIntoView({behavior:"smooth",block:"center"});
});
document.getElementById("sort").addEventListener("change",function(e){state.sort=e.target.value;render()});
document.getElementById("budget").addEventListener("input",function(e){
  state.max=+e.target.value;
  document.getElementById("bval").textContent=state.max>=5198?"Any price":"Up to "+inr(state.max);
  render();
});

document.querySelectorAll('a[href^="https://www.instagram.com/"]').forEach(function(a){a.href=INSTAGRAM});
renderChips();render();
