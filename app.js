const $=id=>document.getElementById(id);
const old=/^#article-(\d+)$/.exec(location.hash);
if(old){const m={"1":"50-30-20-budget.html","2":"sip-guide.html","3":"emergency-fund.html","4":"cibil-score.html","5":"freelancing.html","6":"insurance.html","7":"upi-safety.html","8":"rent-vs-home-loan.html","9":"digital-products.html"};if(m[old[1]])location.replace(m[old[1]]);}
else if(/^#(calculator|about|contact|privacy|disclaimer)$/.test(location.hash))location.replace(location.hash.slice(1)+'.html');
function calcSIP() {
      const p = Number(document.getElementById("sipAmt").value);
      const years = Number(document.getElementById("sipYears").value);
      const rate = Number(document.getElementById("sipRate").value);

      document.getElementById("sipAmtLabel").textContent = "₹" + p.toLocaleString("en-IN");
      document.getElementById("sipYearsLabel").textContent = years + " ఏళ్ళు";
      document.getElementById("sipRateLabel").textContent = rate + "%";

      const months = years * 12;
      const i = rate / 12 / 100;
      const total = i === 0 ? p * months : p * ((Math.pow(1 + i, months) - 1) / i) * (1 + i);
      const invested = p * months;
      const gain = Math.max(0, total - invested);

      document.getElementById("sipInvested").textContent = "₹" + Math.round(invested).toLocaleString("en-IN");
      document.getElementById("sipGain").textContent = "₹" + Math.round(gain).toLocaleString("en-IN");
      document.getElementById("sipTotal").textContent = "₹" + Math.round(total).toLocaleString("en-IN");
    }
function copyEmail(email, btn) {
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(email).catch(() => {});
      }
      const prev = btn.textContent;
      btn.textContent = "కాపీ అయింది!";
      setTimeout(() => btn.textContent = prev, 1800);
    }
$('menuToggle').onclick=()=>$('mainNav').classList.toggle('open');
if($('year'))$('year').textContent=new Date().getFullYear();
addEventListener('scroll',()=>{const d=document.documentElement,m=d.scrollHeight-d.clientHeight;$('progressBar').style.width=(m>0?d.scrollTop/m*100:0)+'%';});
if($('sipAmt')){['sipAmt','sipYears','sipRate'].forEach(i=>$(i).oninput=calcSIP);calcSIP();}
const cards=[...document.querySelectorAll('.card')];
if($('categoryFilters')){let cat='అన్నీ';
const filter=()=>{const q=$('searchInput').value.trim().toLowerCase();cards.forEach(c=>c.classList.toggle('hidden',!((cat==='అన్నీ'||c.dataset.cat===cat)&&c.textContent.toLowerCase().includes(q))));};
['అన్నీ',...new Set(cards.map(c=>c.dataset.cat))].forEach(n=>{const b=document.createElement('button');b.className='chip'+(n===cat?' active':'');b.textContent=n;b.onclick=()=>{cat=n;[...$('categoryFilters').children].forEach(x=>x.classList.toggle('active',x===b));filter();};$('categoryFilters').append(b);});
$('searchInput').oninput=filter;}
