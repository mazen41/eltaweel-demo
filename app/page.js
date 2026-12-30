"use client";
import {useEffect,useMemo,useState} from "react";
const PHONE="01122535555", WA="https://wa.me/201122535555";
const IMG=id=>`/img/${id}.svg`;
const PRODUCTS=[
{id:"twins-marquise",cat:"diamond",ar:"توينز ماركيز — خاتم خطوبة ودبلة ألماس",en:"Twins Marquise — diamond engagement set",price:148000,weight:4.2,karat:18,cert:"HRD Antwerp",serial:"ET-1991-0101",img:IMG("twins-marquise"),cs:{cut:"Marquise",color:"H",clarity:"VS1",carat:"0.70 ct"},arD:"من مجموعة Twins اللي عرضها الطويل: حجر ماركيز مع دبلة مرافقة، وكل قطعة بشهادتها.",enD:"From the Twins collection Eltaweel presented: marquise centre stone with matching band, each piece certified."},
{id:"twins-pear",cat:"diamond",ar:"توينز كمثرى — طقم خطوبة ألماس",en:"Twins Pear — diamond engagement set",price:132500,weight:3.9,karat:18,cert:"HRD Antwerp",serial:"ET-1991-0102",img:IMG("twins-pear"),cs:{cut:"Pear",color:"G",clarity:"VS2",carat:"0.60 ct"},arD:"قطع كمثرى بإطار هالة رفيع، تصميم ناعم يليق كل يوم وكل مناسبة.",enD:"Pear cut in a fine halo frame — delicate enough for every day."},
{id:"tennis",cat:"diamond",ar:"إسورة تنس ألماس ماركيز ودائري",en:"Diamond tennis bracelet, marquise & round",price:214000,weight:9.6,karat:18,cert:"GIA",serial:"ET-1991-0103",img:IMG("tennis"),cs:{cut:"Marquise/Round",color:"F–G",clarity:"VS",carat:"2.40 ct"},arD:"إسورة تنس بحجارة متناوبة، من القطع اللي بتتطلب بالاسم في الفروع.",enD:"Alternating-stone tennis bracelet, asked for by name in branch."},
{id:"emerald",cat:"diamond",ar:"عقد ألماس بقلادة زمرد",en:"Diamond necklace with emerald pendant",price:186000,weight:6.1,karat:18,cert:"HRD Antwerp",serial:"ET-1991-0104",img:IMG("emerald"),cs:{cut:"Emerald",color:"H",clarity:"VS1",carat:"1.10 ct"},arD:"زمردة مركزية على سلسلة ألماس رفيعة — قطعة المناسبات الأولى.",enD:"Central emerald on a fine diamond chain — a first-occasion piece."},
{id:"monaco-neck",cat:"gold",ar:"عقد موناكو ذهب عيار ٢١",en:"Monaco chain necklace, 21k gold",price:96400,weight:14.5,karat:21,cert:"دمغة مصرية / Hallmark",serial:"ET-1991-0201",img:IMG("monaco-neck"),cs:null,arD:"سلسلة موناكو المضفرة بقفل مرصع، متوفرة بسماكات رفيعة ومتوسطة وعريضة.",enD:"Braided Monaco chain with stone-set clasp, in slim, medium and wide."},
{id:"monaco-brace",cat:"gold",ar:"إسورة موناكو ذهب عيار ٢١",en:"Monaco chain bracelet, 21k gold",price:58700,weight:8.8,karat:21,cert:"دمغة مصرية / Hallmark",serial:"ET-1991-0202",img:IMG("monaco-brace"),cs:null,arD:"نفس ضفيرة الموناكو على المعصم، بتخلص بسرعة كل ما تنزل.",enD:"The Monaco braid for the wrist — sells out every restock."},
{id:"callig-cuff",cat:"gold",ar:"إسورة خط عربي ذهب عيار ٢١",en:"Arabic calligraphy cuff, 21k gold",price:72900,weight:11.2,karat:21,cert:"دمغة مصرية / Hallmark",serial:"ET-1991-0203",img:IMG("callig-cuff"),cs:null,arD:"خط عربي محفور على كامل الإسورة، من مجموعة الخط اللي لفتت الأنظار.",enD:"Calligraphy engraved across the cuff, from the calligraphy collection."},
{id:"floral",cat:"gold",ar:"طقم ورد ذهب — عقد وإسورة وخاتم وحلق",en:"Gold floral set — necklace, bracelet, ring, earrings",price:118300,weight:17.9,karat:21,cert:"دمغة مصرية / Hallmark",serial:"ET-1991-0204",img:IMG("floral"),cs:null,arD:"طقم ورد كامل يتلبس مع بعض أو كل قطعة لوحدها.",enD:"A complete floral set, worn together or piece by piece."},
{id:"hoops",cat:"gold",ar:"حلق هوب ذهب مموّج عيار ١٨",en:"Wavy gold hoops, 18k",price:31400,weight:5.4,karat:18,cert:"دمغة مصرية / Hallmark",serial:"ET-1991-0205",img:IMG("hoops"),cs:null,arD:"هوب مموّج خفيف للبس اليومي، بيليق مع كل حاجة.",enD:"Light wavy hoops for daily wear, goes with everything."},
{id:"btc5",cat:"bars",ar:"خاتم BTC ذهب ٢٤ — ٥ جرام",en:"BTC 24k gold ring — 5 g",price:38900,weight:5,karat:24,cert:"BTC",serial:"ET-1991-0301",img:IMG("btc5"),cs:null,arD:"سبيكة تتلبس: خاتم مفتوح قابل للتعديل بعبارات محفورة، من BTC عند الطويل.",enD:"A wearable bar: open adjustable ring with engraved phrases, BTC at Eltaweel."},
{id:"btc10",cat:"bars",ar:"خاتم BTC ذهب ٢٤ — ١٠ جرام",en:"BTC 24k gold ring — 10 g",price:75400,weight:10,karat:24,cert:"BTC",serial:"ET-1991-0302",img:IMG("btc10"),cs:null,arD:"نفس فكرة الخاتم السبيكة بوزن أكبر للادخار واللبس.",enD:"The same bullion-ring idea in a heavier saving weight."},
{id:"bar25",cat:"bars",ar:"سبيكة ذهب ٢٤ — ٢.٥ جرام",en:"24k gold bar — 2.5 g",price:19600,weight:2.5,karat:24,cert:"BTC",serial:"ET-1991-0303",img:IMG("bar25"),cs:null,arD:"أصغر بداية للادخار في الذهب، بسعر يومها وبفاتورة رسمية.",enD:"The smallest start to gold saving, at the day's price with official invoice."},
];
const GOVS=["القاهرة","الجيزة","الإسكندرية","القليوبية","الشرقية","الغربية","المنوفية","الدقهلية","البحيرة","كفر الشيخ","دمياط","بورسعيد","الإسماعيلية","السويس","الفيوم","بني سويف","المنيا","أسيوط","سوهاج","قنا","الأقصر","أسوان","البحر الأحمر","مطروح","شمال سيناء","جنوب سيناء","الوادي الجديد"];
const T={
ar:{dir:"rtl",demo:"نسخة تجريبية للعرض — الأسعار تقديرية وليست أسعار الطويل الرسمية",call:"اتصل بفريق المبيعات",shop:"المتجر",calc:"حاسبة الذهب",trust:"الشهادات وإعادة الشراء",branches:"الفروع",cart:"السلة",heroE:"منذ ١٩٩١ · خبرة ٣٥+ سنة · HRD & GIA",heroH:<>بكام؟ <em>الإجابة هنا</em>، من غير ما تتصل.</>,heroP:"كل قطعة عند الطويل بسعرها ووزنها وعيارها وشهادتها على الصفحة — وحاسبة ذهب بتفصّل لك الوزن والمصنعية قدام عينيك. ده اللي ٧٨٠ ألف متابع بيطلبوه في الكومنتات كل يوم.",heroC:"احسب سعر قطعتك",heroC2:"تصفح القطع",stats:[["1991","سنة التأسيس"],["35+","سنة خبرة"],["780K","متابع فيسبوك"],["HRD·GIA","شهادات معتمدة"]],cert:"شهادة قطعة — نموذج",imgNote:"صور توضيحية للعرض التجريبي، ليست صور قطع الطويل الفعلية",calcH:"حاسبة الذهب الشفافة",calcP:"المعادلة اللي بيشرحها د. ياسر في فيديوهاته، بقت أداة: الوزن × سعر الجرام + المصنعية = الإجمالي. عدّل الأرقام وشوف بنفسك.",weight:"الوزن (جرام)",karat:"العيار",making:"المصنعية (جنيه / جرام)",rate:"سعر جرام ٢٤ التجريبي (جنيه) — قابل للتعديل، ليس سعر السوق الحي",goldVal:"قيمة الذهب",makingVal:"إجمالي المصنعية",total:"الإجمالي التقريبي",buyback:"تقدير إعادة الشراء (ذهب فقط، بدون مصنعية)",calcNote:"سعر تجريبي للعرض فقط. السعر الحقيقي بسعر يوم الشراء في الفرع، وبيتثبت في الفاتورة.",lookupH:"ابحث برقم الشهادة",lookupP:"جرّب: ET-1991-0101 — كل قطعة ليها رقم تسلسلي وشهادة تقدر ترجع لها في أي وقت.",lookupB:"ابحث",notFound:"الرقم ده مش موجود في العرض التجريبي. جرّب ET-1991-0101",shopH:"القطع",shopP:"أسعار تقديرية للعرض التجريبي — السعر النهائي بسعر ذهب يوم الشراء.",all:"الكل",diamond:"ألماس معتمد",gold:"ذهب",bars:"سبائك وخواتم BTC",sort:"ترتيب",sortLow:"السعر: من الأقل",sortHigh:"السعر: من الأعلى",sortW:"الوزن: الأثقل",add:"أضف للسلة",view:"الشهادة",demoPrice:"جنيه · سعر تجريبي تقديري",gram:"جرام",trustH:"الثقة مكتوبة، مش وعود",trustP:"من ١٩٩١ والطويل بيبيع بالفاتورة والشهادة. هنا نفس النظام أونلاين:",steps:[["فاتورة رسمية","كل قطعة بفاتورة فيها الوزن والعيار والمصنعية مفصلة."],["شهادة معتمدة","الألماس بشهادة HRD أو GIA برقم تسلسلي تقدر تتحقق منه."],["إعادة شراء واضحة","رجّع القطعة بفاتورتها وشهادتها، والتقييم بسعر ذهب يومها قدامك."],["تبديل وترقية","بدّل قطعتك القديمة بأكبر منها وادفع الفرق بس."]],branchH:"فروعنا",branchList:[["الشيخ زايد","الفرع الرئيسي — ذهب وألماس وسبائك BTC."],["حدائق الأهرام","تشكيلة كاملة وخدمة إعادة الشراء والتبديل."],["القناطر","ذهب عيار ٢١ وسبائك بأوزان تبدأ من ٢.٥ جرام."]],branchP:"مواعيد وأقرب فرع ليك على واتساب أو تليفون فريق المبيعات.",faqH:"أسئلة بتتكرر كل يوم",faqs:[["بكام القطعة دي؟","السعر = الوزن × سعر جرام اليوم + المصنعية. على الموقع ده هتلاقي السعر والوزن والمصنعية مكتوبين، والحاسبة فوق بتفصّل أي قطعة."],["الألماس معتمد؟","قطع الألماس بشهادات HRD Antwerp أو GIA، وكل شهادة برقم تسلسلي. الحجارة الصغيرة في التنس مش بيكون ليها أرقام فردية، وده اللي بيشرحه د. ياسر بنفسه."],["أقدر أبيع قطعة اشتريتها منكم؟","أيوه، بالفاتورة والشهادة. التقييم بسعر ذهب يوم البيع، والمصنعية مش بترجع — وده معلن من قبل ما تشتري."],["إيه الفرق بين ٢١ و٢٤؟","٢٤ ذهب صافي بس طري، فهو للسبائك والادخار. ٢١ هو عيار اللبس اليومي في مصر، أصلب وبيتحمل."],["فيه تقسيط أو دفع عند الاستلام؟","في العرض التجريبي: دفع عند الاستلام أو بطاقة أو تقسيط بنكي — الشروط النهائية بتتأكد مع فريق المبيعات."]],added:"اتضافت للسلة ✓",empty:"السلة فاضية — اختار قطعة من المتجر.",checkout:"إتمام الشراء",subtotal:"المجموع",delivery:"التوصيل المؤمّن (تجريبي)",free:"مجاني فوق ٥٠٬٠٠٠ جنيه",grand:"الإجمالي",name:"الاسم بالكامل",email:"البريد الإلكتروني",phone:"رقم الموبايل (واتساب)",gov:"المحافظة",city:"المدينة / الحي",address:"العنوان بالتفصيل",loc:"رابط موقعك على خرائط جوجل (اختياري)",pay:"طريقة الدفع",cod:"الدفع عند الاستلام",card:"بطاقة بنكية",inst:"تقسيط بنكي",place:"تأكيد الطلب التجريبي",req:"مطلوب",badEmail:"بريد غير صحيح",badPhone:"رقم موبايل مصري غير صحيح",doneH:"تم استلام طلبك التجريبي",doneP:"في النسخة الحقيقية، فريق المبيعات هيتواصل معاك لتثبيت سعر ذهب اليوم قبل الشحن المؤمّن.",orderNo:"رقم الطلب",close:"إغلاق",size:"المقاس",qty:"الكمية",remove:"حذف",wa:"واتساب المبيعات",foot:"عرض تجريبي غير رسمي أُعدّ لعرض فكرة متجر إلكتروني لمجوهرات الطويل. الأسعار والصور تقديرية للعرض.",follow:"تابعنا"},
en:{dir:"ltr",demo:"Demo concept — prices are estimated, not Eltaweel's official prices",call:"Call sales team",shop:"Shop",calc:"Gold calculator",trust:"Certificates & buy-back",branches:"Branches",cart:"Cart",heroE:"Since 1991 · 35+ years · HRD & GIA",heroH:<>“How much?” <em>Answered here</em> — no phone call needed.</>,heroP:"Every Eltaweel piece with its price, weight, karat and certificate on the page — plus a gold calculator that breaks down weight and making fees in front of you. Exactly what 780K followers ask in the comments daily.",heroC:"Calculate your piece",heroC2:"Browse pieces",stats:[["1991","Founded"],["35+","Years"],["780K","FB followers"],["HRD·GIA","Certified"]],cert:"Piece certificate — sample",imgNote:"Demo imagery for presentation, not Eltaweel's actual pieces",calcH:"The transparent gold calculator",calcP:"The formula Dr. Yasser explains in his videos, as a tool: weight × gram price + making fee = total. Change the numbers and see.",weight:"Weight (grams)",karat:"Karat",making:"Making fee (EGP / gram)",rate:"Demo 24k gram price (EGP) — editable, not the live market",goldVal:"Gold value",makingVal:"Total making fee",total:"Estimated total",buyback:"Buy-back estimate (gold only, no making fee)",calcNote:"Demo rate for presentation only. The real price is the purchase-day rate in branch, fixed on your invoice.",lookupH:"Look up a certificate number",lookupP:"Try: ET-1991-0101 — every piece carries a serial and a certificate you can return to anytime.",lookupB:"Look up",notFound:"That number isn't in this demo. Try ET-1991-0101",shopH:"The pieces",shopP:"Estimated demo prices — final price follows the gold rate on purchase day.",all:"All",diamond:"Certified diamond",gold:"Gold",bars:"Bars & BTC rings",sort:"Sort",sortLow:"Price: low to high",sortHigh:"Price: high to low",sortW:"Weight: heaviest",add:"Add to cart",view:"Certificate",demoPrice:"EGP · estimated demo price",gram:"g",trustH:"Trust in writing, not promises",trustP:"Since 1991 Eltaweel sells with invoice and certificate. Same system, online:",steps:[["Official invoice","Every piece invoiced with weight, karat and making fee itemised."],["Certified stones","Diamonds with HRD or GIA certificates and a verifiable serial."],["Clear buy-back","Return with invoice and certificate; valued at the day's gold rate in front of you."],["Trade up","Exchange your old piece for a bigger one and pay only the difference."]],branchH:"Branches",branchList:[["Sheikh Zayed","Main branch — gold, diamond and BTC bars."],["Hadayek Al Ahram","Full range plus buy-back and exchange service."],["Al Qanater","21k gold and bars from 2.5 grams."]],branchP:"Hours and your nearest branch on WhatsApp or the sales phone.",faqH:"Asked every single day",faqs:[["How much is this piece?","Price = weight × today's gram price + making fee. Here the price, weight and fee are written out, and the calculator above breaks down any piece."],["Is the diamond certified?","Diamond pieces carry HRD Antwerp or GIA certificates, each with a serial. Small tennis stones don't get individual numbers — as Dr. Yasser explains himself."],["Can I sell back a piece I bought from you?","Yes, with invoice and certificate. Valued at the sale-day gold rate; the making fee isn't returned — stated before you buy."],["21k vs 24k?","24k is pure but soft, so it's for bars and saving. 21k is Egypt's daily-wear karat — harder and durable."],["Installments or cash on delivery?","In this demo: COD, card or bank installments — final terms confirmed with the sales team."]],added:"Added to cart ✓",empty:"Cart is empty — pick a piece from the shop.",checkout:"Checkout",subtotal:"Subtotal",delivery:"Insured delivery (demo)",free:"Free over EGP 50,000",grand:"Total",name:"Full name",email:"Email",phone:"Mobile (WhatsApp)",gov:"Governorate",city:"City / district",address:"Detailed address",loc:"Google Maps location link (optional)",pay:"Payment method",cod:"Cash on delivery",card:"Bank card",inst:"Bank installments",place:"Confirm demo order",req:"Required",badEmail:"Invalid email",badPhone:"Invalid Egyptian mobile",doneH:"Your demo order is in",doneP:"In the real store, sales would call to fix the day's gold price before insured shipping.",orderNo:"Order number",close:"Close",size:"Size",qty:"Qty",remove:"Remove",wa:"Sales WhatsApp",foot:"Unofficial demo concept prepared to present an online store idea for Eltaweel Jewelry. Prices and imagery are estimated for presentation.",follow:"Follow"}
};
const fmt=n=>Math.round(n).toLocaleString("en-US");
export default function Page(){
const [lang,setLang]=useState("ar");const t=T[lang];const ar=lang==="ar";useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=t.dir},[lang,t.dir]);
const [cat,setCat]=useState("all");const [sort,setSort]=useState("low");const [q,setQ]=useState("");
const [cart,setCart]=useState([]);const [openCart,setOpenCart]=useState(false);const [view,setView]=useState(null);
const [toast,setToast]=useState("");const [lookup,setLookup]=useState("");const [lookupErr,setLookupErr]=useState("");
const [w,setW]=useState(5);const [karat,setKarat]=useState(21);const [making,setMaking]=useState(250);const [rate24,setRate24]=useState(6700);
const [form,setForm]=useState({name:"",email:"",phone:"",gov:"الجيزة",city:"",address:"",loc:"",pay:"cod"});
const [errors,setErrors]=useState({});const [order,setOrder]=useState(null);const [size,setSize]=useState("16");
const gramRate=rate24*karat/24, goldVal=w*gramRate, makingVal=w*making, calcTotal=goldVal+makingVal;
const items=useMemo(()=>{let l=PRODUCTS.filter(p=>cat==="all"||p.cat===cat);l=[...l].sort((a,b)=>sort==="low"?a.price-b.price:sort==="high"?b.price-a.price:b.weight-a.weight);return l},[cat,sort]);
const subtotal=cart.reduce((s,i)=>s+i.price*i.qty,0);const delivery=subtotal===0||subtotal>=50000?0:350;
const flash=m=>{setToast(m);setTimeout(()=>setToast(""),2400)};
const add=(p,sz)=>{setCart(c=>{const k=p.id+(sz||"");const ex=c.find(i=>i.key===k);if(ex)return c.map(i=>i.key===k?{...i,qty:i.qty+1}:i);return [...c,{...p,key:k,size:sz||"",qty:1}]});flash(t.added)};
const doLookup=()=>{const p=PRODUCTS.find(x=>x.serial.toLowerCase()===lookup.trim().toLowerCase());if(p){setLookupErr("");setView(p)}else setLookupErr(t.notFound)};
const place=()=>{const e={};if(!form.name.trim())e.name=t.req;if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))e.email=t.badEmail;if(!/^01[0125]\d{8}$/.test(form.phone.replace(/\s/g,"")))e.phone=t.badPhone;if(!form.city.trim())e.city=t.req;if(!form.address.trim())e.address=t.req;setErrors(e);if(Object.keys(e).length)return;setOrder("ET-DEMO-"+Math.floor(100000+Math.random()*900000));setCart([])};
const certRows=p=>(<div className="certrows">
<div><span>{ar?"الرقم التسلسلي":"Serial"}</span><b className="mono">{p.serial}</b></div>
<div><span>{ar?"جهة الشهادة":"Certified by"}</span><b>{p.cert}</b></div>
<div><span>{ar?"الوزن":"Weight"}</span><b>{p.weight} {t.gram}</b></div>
<div><span>{ar?"العيار":"Karat"}</span><b>{p.karat}k</b></div>
{p.cs&&<><div><span>Cut</span><b>{p.cs.cut}</b></div><div><span>Colour</span><b>{p.cs.color}</b></div><div><span>Clarity</span><b>{p.cs.clarity}</b></div><div><span>Carat</span><b>{p.cs.carat}</b></div></>}
</div>);
return (<div dir={t.dir}>
<div className="topbar"><b>{t.demo}</b> · {t.call}: <a href={`tel:${PHONE}`} dir="ltr">{PHONE}</a></div>
<header><div className="nav">
<a className="logo" href="#top"><span className="seal">ط</span><h1>{ar?"مجوهرات الطويل":"Eltaweel Jewelry"}<small>ELTAWEEL · SINCE 1991</small></h1></a>
<nav className="navlinks"><a href="#calc">{t.calc}</a><a href="#shop">{t.shop}</a><a href="#trust">{t.trust}</a><a href="#branches">{t.branches}</a></nav>
<button className="iconbtn" onClick={()=>setLang(ar?"en":"ar")}>{ar?"EN":"عربي"}</button>
<button className="iconbtn cartbtn" onClick={()=>setOpenCart(true)}>{t.cart} ({cart.reduce((s,i)=>s+i.qty,0)})</button>
</div></header>

<div className="hero" id="top"><div className="heroin">
<div><div className="eyebrow">{t.heroE}</div><h2 className="serif">{t.heroH}</h2><p>{t.heroP}</p>
<div className="cta"><a className="btn" href="#calc">{t.heroC}</a><a className="btn ghost" href="#shop">{t.heroC2}</a></div>
<div className="stats">{t.stats.map(s=><div className="stat" key={s[1]}><b>{s[0]}</b><span>{s[1]}</span></div>)}</div></div>
<div className="certcard"><div className="certhead"><span>{t.cert}</span><span className="mono">ET-1991-0101</span></div>
<img src={PRODUCTS[0].img} alt=""/><div className="caption">{t.imgNote}</div>
<h3 style={{margin:"10px 0 0"}}>{ar?PRODUCTS[0].ar:PRODUCTS[0].en}</h3>{certRows(PRODUCTS[0])}
<div className="price" style={{marginTop:12}}>{fmt(PRODUCTS[0].price)} <small>{t.demoPrice}</small></div></div>
</div></div>

<section id="calc"><div className="sec-head"><div><div className="eyebrow" style={{color:"#8a6d2f"}}>بكام؟</div><h3 className="serif">{t.calcH}</h3><p>{t.calcP}</p></div></div>
<div className="calc">
<div className="panel">
<label>{t.weight}: <b>{w} {t.gram}</b></label>
<input type="range" min="0.5" max="50" step="0.1" value={w} onChange={e=>setW(+e.target.value)}/>
<input type="number" min="0" step="0.1" value={w} onChange={e=>setW(Math.max(0,+e.target.value||0))}/>
<label>{t.karat}</label>
<div className="chips">{[18,21,24].map(k=><button key={k} className={"chip"+(karat===k?" on":"")} onClick={()=>setKarat(k)}>{k}k</button>)}</div>
<label>{t.making}: <b>{making}</b></label>
<input type="range" min="0" max="900" step="10" value={making} onChange={e=>setMaking(+e.target.value)}/>
<label>{t.rate}</label>
<input type="number" value={rate24} onChange={e=>setRate24(Math.max(0,+e.target.value||0))}/>
</div>
<div className="panel dark"><div className="formula">
<div className="row"><span>{ar?"سعر جرام":"Gram price"} {karat}k</span><b>{fmt(gramRate)} {ar?"جنيه":"EGP"}</b></div>
<div className="row"><span>{t.goldVal} ({w} × {fmt(gramRate)})</span><b>{fmt(goldVal)}</b></div>
<div className="row"><span>{t.makingVal} ({w} × {making})</span><b>{fmt(makingVal)}</b></div>
</div>
<div style={{marginTop:16}}><span className="note">{t.total}</span><div className="total">{fmt(calcTotal)} {ar?"جنيه":"EGP"}</div></div>
<div className="formula" style={{marginTop:8}}><div className="row"><span>{t.buyback}</span><b style={{color:"#e8c87e"}}>{fmt(goldVal*0.99)} {ar?"جنيه":"EGP"}</b></div></div>
<p className="note">{t.calcNote}</p>
<a className="btn" href={`${WA}?text=${encodeURIComponent(ar?`عايز أتأكد من سعر قطعة ${w} جرام عيار ${karat}`:`Confirm price: ${w}g ${karat}k piece`)}`} target="_blank">{t.wa}</a>
</div></div>
<div className="panel" style={{marginTop:18}}><h3 className="serif" style={{margin:"0 0 4px"}}>{t.lookupH}</h3><p style={{color:"#5c5478",margin:0,lineHeight:1.8}}>{t.lookupP}</p>
<div className="lookup"><input dir="ltr" placeholder="ET-1991-0101" value={lookup} onChange={e=>setLookup(e.target.value)} onKeyDown={e=>e.key==="Enter"&&doLookup()}/><button className="btn dark" onClick={doLookup}>{t.lookupB}</button></div>
{lookupErr&&<p className="err">{lookupErr}</p>}</div>
</section>

<section id="shop"><div className="sec-head"><div><h3 className="serif">{t.shopH}</h3><p>{t.shopP} {t.imgNote}.</p></div></div>
<div className="filters">{[["all",t.all],["diamond",t.diamond],["gold",t.gold],["bars",t.bars]].map(c=><button key={c[0]} className={"chip"+(cat===c[0]?" on":"")} onClick={()=>setCat(c[0])}>{c[1]}</button>)}
<span className="spacer"/><select value={sort} onChange={e=>setSort(e.target.value)} aria-label={t.sort}><option value="low">{t.sortLow}</option><option value="high">{t.sortHigh}</option><option value="w">{t.sortW}</option></select></div>
<div className="grid">{items.map(p=><article className="card" key={p.id}>
<div className="ph"><img src={p.img} alt="" loading="lazy"/><span className="badge">{p.cert}</span><span className="serial mono">{p.serial}</span></div>
<div className="bd"><h4>{ar?p.ar:p.en}</h4><div className="meta">{p.weight} {t.gram} · {p.karat}k{p.cs?` · ${p.cs.carat} · ${p.cs.color} · ${p.cs.clarity}`:""}</div>
<div className="price">{fmt(p.price)} <small>{t.demoPrice}</small></div>
<div className="acts"><button className="add" onClick={()=>add(p)}>{t.add}</button><button className="view" onClick={()=>setView(p)}>{t.view}</button></div></div>
</article>)}</div></section>

<section id="trust"><div className="sec-head"><div><h3 className="serif">{t.trustH}</h3><p>{t.trustP}</p></div></div>
<div className="steps">{t.steps.map((s,i)=><div className="step" key={s[0]}><b className="num">{i+1}</b><h4>{s[0]}</h4><p>{s[1]}</p></div>)}</div></section>

<section id="branches"><div className="sec-head"><div><h3 className="serif">{t.branchH}</h3><p>{t.branchP}</p></div></div>
<div className="branches">{t.branchList.map(b=><div className="branch" key={b[0]}><h4>{b[0]}</h4><p>{b[1]}</p><p style={{marginTop:10}}><a href={`tel:${PHONE}`} dir="ltr">{PHONE}</a></p></div>)}</div>
<h3 className="serif" style={{fontSize:30,marginTop:40}}>{t.faqH}</h3>
<div className="faq">{t.faqs.map(f=><details key={f[0]}><summary>{f[0]}</summary><p>{f[1]}</p></details>)}</div></section>

<footer><div className="footin">
<div><h4>{ar?"مجوهرات الطويل":"Eltaweel Jewelry"} · 1991</h4><p>{t.foot}</p></div>
<div><h4>{t.call}</h4><p><a href={`tel:${PHONE}`} dir="ltr">{PHONE}</a><br/><a href={WA} target="_blank">{t.wa}</a></p></div>
<div><h4>{t.follow}</h4><p><a href="https://www.facebook.com/eltaweeljewelry1991" target="_blank">Facebook @eltaweeljewelry1991</a><br/><a href="https://www.instagram.com/eltaweeljewelry1991/" target="_blank">Instagram @eltaweeljewelry1991</a></p></div>
</div></footer>
<a className="wa" href={WA} target="_blank">{t.wa}</a>
{toast&&<div className="toast">{toast}</div>}

{view&&<div className="modalwrap" onClick={()=>setView(null)}><div className="modal" onClick={e=>e.stopPropagation()}>
<button className="x" onClick={()=>setView(null)}>×</button>
<div className="certhead"><span>{t.cert}</span><span className="mono">{view.serial}</span></div>
<div className="cols"><div><img className="main" src={view.img} alt=""/><div className="caption">{t.imgNote}</div></div>
<div><h3 className="serif" style={{fontSize:26,margin:"0 0 8px"}}>{ar?view.ar:view.en}</h3>
<p style={{color:"#5c5478",lineHeight:1.9}}>{ar?view.arD:view.enD}</p>{certRows(view)}
<div style={{display:"flex",gap:14,alignItems:"center",marginTop:16}}><div className="qr"/><p className="note" style={{color:"#77683f"}}>{ar?"امسح للتحقق من الشهادة في النسخة الحقيقية":"Scan to verify the certificate in the real store"}</p></div>
{(view.cat==="diamond"||view.id.includes("btc"))&&<><label>{t.size}</label><div className="chips">{["14","15","16","17","18"].map(s=><button key={s} className={"chip"+(size===s?" on":"")} onClick={()=>setSize(s)}>{s}</button>)}</div></>}
<div className="price" style={{margin:"16px 0"}}>{fmt(view.price)} <small>{t.demoPrice}</small></div>
<button className="btn dark" style={{width:"100%"}} onClick={()=>{add(view,size);setView(null);setOpenCart(true)}}>{t.add}</button>
</div></div></div></div>}

{openCart&&<div className="drawerwrap" onClick={()=>setOpenCart(false)}><div className="drawer" onClick={e=>e.stopPropagation()}>
<button className="x" onClick={()=>setOpenCart(false)}>×</button><h3 className="serif" style={{fontSize:26,marginTop:0}}>{t.cart}</h3>
{order?<div className="okbox"><div className="big">◆</div><h3>{t.doneH}</h3><p>{t.orderNo}: <b className="mono">{order}</b></p><p style={{color:"#5c5478",lineHeight:1.9}}>{t.doneP}</p><button className="btn dark" onClick={()=>{setOrder(null);setOpenCart(false)}}>{t.close}</button></div>
:cart.length===0?<p style={{color:"#5c5478"}}>{t.empty}</p>
:<>
{cart.map(i=><div className="line" key={i.key}><img src={i.img} alt=""/><div style={{flex:1}}><b style={{fontSize:14.5}}>{ar?i.ar:i.en}</b><div className="meta">{i.serial}{i.size?` · ${t.size} ${i.size}`:""} · {fmt(i.price)} {ar?"جنيه":"EGP"}</div>
<div className="qty"><button onClick={()=>setCart(c=>c.map(x=>x.key===i.key?{...x,qty:Math.max(1,x.qty-1)}:x))}>−</button><span>{i.qty}</span><button onClick={()=>setCart(c=>c.map(x=>x.key===i.key?{...x,qty:x.qty+1}:x))}>+</button>
<button style={{width:"auto",borderRadius:999,padding:"0 10px"}} onClick={()=>setCart(c=>c.filter(x=>x.key!==i.key))}>{t.remove}</button></div></div>
<b>{fmt(i.price*i.qty)}</b></div>)}
<div className="formula" style={{marginTop:12}}>
<div className="row"><span>{t.subtotal}</span><b>{fmt(subtotal)}</b></div>
<div className="row"><span>{t.delivery} · {t.free}</span><b>{delivery===0?(ar?"مجاني":"Free"):fmt(delivery)}</b></div>
<div className="row"><span>{t.grand}</span><b>{fmt(subtotal+delivery)} {ar?"جنيه":"EGP"}</b></div></div>
<h3 className="serif" style={{marginTop:26}}>{t.checkout}</h3>
<label>{t.name} *</label><input value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>{errors.name&&<span className="err">{errors.name}</span>}
<label>{t.email} *</label><input dir="ltr" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>{errors.email&&<span className="err">{errors.email}</span>}
<label>{t.phone} *</label><input dir="ltr" inputMode="tel" placeholder="01xxxxxxxxx" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/>{errors.phone&&<span className="err">{errors.phone}</span>}
<label>{t.gov} *</label><select value={form.gov} onChange={e=>setForm({...form,gov:e.target.value})}>{GOVS.map(g=><option key={g}>{g}</option>)}</select>
<label>{t.city} *</label><input value={form.city} onChange={e=>setForm({...form,city:e.target.value})}/>{errors.city&&<span className="err">{errors.city}</span>}
<label>{t.address} *</label><textarea rows="2" value={form.address} onChange={e=>setForm({...form,address:e.target.value})}/>{errors.address&&<span className="err">{errors.address}</span>}
<label>{t.loc}</label><input dir="ltr" placeholder="https://maps.google.com/..." value={form.loc} onChange={e=>setForm({...form,loc:e.target.value})}/>
<label>{t.pay}</label>
{[["cod",t.cod],["card",t.card],["inst",t.inst]].map(p=><label className="radio" key={p[0]}><input type="radio" name="pay" checked={form.pay===p[0]} onChange={()=>setForm({...form,pay:p[0]})}/>{p[1]}</label>)}
<button className="btn" style={{width:"100%",marginTop:18}} onClick={place}>{t.place} · {fmt(subtotal+delivery)} {ar?"جنيه":"EGP"}</button>
</>}
</div></div>}
</div>);
}
