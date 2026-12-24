// Put your WhatsApp number here with country code, e.g. 91XXXXXXXXXX
const WHATSAPP="";
const crops=[["Tomato","टमाटर","#d9432f"],["Chilli","मिर्च","#2f8f4e"],["Okra","भिंडी","#7aa82c"],["Brinjal","बैंगन","#6b3f8f"],["Cucumber","खीरा","#3c9d78"],["Bottle gourd","लौकी","#a8c656"]];
const $=id=>document.getElementById(id);
crops.forEach(([en,hi,col])=>{
const d=document.createElement("article");d.className="crop";d.style.setProperty("--c",col);
d.innerHTML=`<h3>${en} · ${hi}</h3><p>Hybrid ${en.toLowerCase()} seed.</p><button type="button">Ask about ${en.toLowerCase()}</button>`;
d.querySelector("button").onclick=()=>{$("c").value=en;$("contact").scrollIntoView();$("n").focus({preventScroll:true})};
$("grid").append(d);$("c").add(new Option(en,en));
});
$("f").onsubmit=e=>{
e.preventDefault();
const m=`Namaste Kamal Hybrid,\nName: ${$("n").value}\nPlace: ${$("v").value}\nCrop: ${$("c").value}\n${$("q").value}`;
const o=$("o");o.textContent=m;
if(WHATSAPP){const a=document.createElement("a");a.className="btn";a.target="_blank";a.rel="noopener";a.href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m)}`;a.textContent="Send on WhatsApp";o.append("\n\n",a)}
else o.append("\n\nCopy this message and send it to us.");
};
