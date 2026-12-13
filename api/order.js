
<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#100b19">
<title>راز ماه | دنیای فال و طالع‌بینی</title>

<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">

<style>
*{box-sizing:border-box;margin:0;padding:0}

:root{
--gold:#d8b46a;
--purple:#241631;
--bg:#0d0913;
--card:#171020;
--text:#f4edf8;
--muted:#b5a8bf;
}

html{scroll-behavior:smooth}

body{
font-family:'Vazirmatn',sans-serif;
background:var(--bg);
color:var(--text);
line-height:1.9;
}

a{text-decoration:none;color:inherit}

.container{
width:90%;
max-width:1150px;
margin:auto;
}

header{
background:rgba(13,9,19,.96);
border-bottom:1px solid #33243d;
position:sticky;
top:0;
z-index:100;
}

.nav{
min-height:75px;
display:flex;
align-items:center;
justify-content:space-between;
gap:15px;
}

.logo{
color:var(--gold);
font-size:25px;
font-weight:800;
}

.logo span{color:white}

nav{
display:flex;
gap:25px;
font-size:13px;
color:#d5c9dc;
}

nav a:hover{color:var(--gold)}

.hero{
min-height:570px;
display:flex;
align-items:center;
text-align:center;
justify-content:center;
position:relative;
overflow:hidden;
background:
radial-gradient(ellipse at 50% 30%,#402451 0%,#1b1028 40%,#0d0913 78%);
}

.hero:before{
content:"✦       ☾       ✧       ✦";
position:absolute;
top:55px;
color:#d8b46a;
font-size:27px;
letter-spacing:30px;
opacity:.6;
}

.hero-content{
max-width:750px;
padding:100px 15px;
position:relative;
}

.eyebrow{
color:var(--gold);
font-size:14px;
letter-spacing:2px;
}

.hero h1{
font-size:clamp(34px,6vw,65px);
line-height:1.5;
margin:15px 0;
}

.hero h1 span{color:var(--gold)}

.hero p{
color:#d0c2d9;
font-size:16px;
max-width:580px;
margin:0 auto 30px;
}

.btn{
display:inline-block;
background:linear-gradient(135deg,#e8ca85,#b78c43);
color:#17101c;
padding:12px 27px;
border-radius:8px;
font-weight:800;
border:none;
cursor:pointer;
font-family:inherit;
transition:.3s;
}

.btn:hover{
transform:translateY(-3px);
box-shadow:0 8px 25px #c59c4c33;
}

.btn-outline{
background:transparent;
border:1px solid var(--gold);
color:var(--gold);
margin-right:8px;
}

section{padding:80px 0}

.section-title{
text-align:center;
margin-bottom:40px;
}

.section-title small{color:var(--gold)}

.section-title h2{
font-size:30px;
margin:8px 0;
}

.section-title p{
color:var(--muted);
font-size:14px;
}

.services{
display:grid;
grid-template-columns:repeat(3,1fr);
gap:20px;
}

.service-card{
background:linear-gradient(145deg,#21152c,#140e1b);
border:1px solid #3a2945;
padding:27px 22px;
border-radius:15px;
text-align:center;
transition:.3s;
}

.service-card:hover{
transform:translateY(-6px);
border-color:var(--gold);
}

.service-icon{
font-size:38px;
margin-bottom:10px;
}

.service-card h3{
color:var(--gold);
font-size:19px;
margin-bottom:8px;
}

.service-card p{
color:var(--muted);
font-size:13px;
min-height:55px;
}

.service-card button{
margin-top:18px;
background:transparent;
border:1px solid var(--gold);
color:var(--gold);
padding:8px 20px;
border-radius:7px;
font-family:inherit;
cursor:pointer;
}

.about{
background:#171020;
}

.about-content{
display:grid;
grid-template-columns:1fr 1fr;
gap:45px;
align-items:center;
}

.about-art{
min-height:300px;
border-radius:20px;
background:radial-gradient(circle,#493052,#1b1028 65%,#110b17);
display:flex;
align-items:center;
justify-content:center;
font-size:110px;
border:1px solid #493550;
}

.about-text h2{
font-size:28px;
margin-bottom:15px;
color:var(--gold);
}

.about-text p{
color:var(--muted);
font-size:14px;
margin-bottom:15px;
}

.features{
display:grid;
grid-template-columns:repeat(3,1fr);
gap:15px;
margin-top:30px;
}

.feature{
background:#21172b;
padding:18px 10px;
text-align:center;
border-radius:10px;
border:1px solid #35263e;
}

.feature strong{
display:block;
color:var(--gold);
font-size:14px;
}

.feature small{
font-size:11px;
color:var(--muted);
}

.order-section{
background:radial-gradient(circle at center,#24152f,#0d0913 70%);
}

.order-box{
max-width:700px;
margin:auto;
padding:35px;
background:#191121;
border:1px solid #493650;
border-radius:18px;
}

.form-group{margin-bottom:18px}

.form-group label{
display:block;
font-size:13px;
margin-bottom:7px;
color:#e1d3e8;
}

input,select,textarea{
width:100%;
background:#0e0a14;
border:1px solid #403048;
border-radius:8px;
padding:13px;
color:white;
font-family:inherit;
font-size:14px;
outline:none;
}

input:focus,select:focus,textarea:focus{
border-color:var(--gold);
}

textarea{
resize:vertical;
min-height:110px;
}

select option{background:#191121}

.order-box .btn{
width:100%;
font-size:15px;
}

.notice{
font-size:11px;
color:var(--muted);
margin-top:14px;
text-align:center;
}

/* Telegram channel */
.telegram-contact{
display:flex;
align-items:center;
justify-content:center;
gap:22px;
margin:28px auto 0;
padding:20px;
width:100%;
max-width:520px;
min-height:115px;
border:1px solid #315d83;
border-radius:16px;
background:linear-gradient(135deg,#17263a,#101827);
color:#eaf5ff;
transition:.3s;
}

.telegram-contact:hover{
transform:translateY(-4px);
border-color:#26A5E4;
box-shadow:0 8px 25px #26A5E433;
}

.telegram-contact svg{
width:95px;
height:95px;
flex-shrink:0;
}

.telegram-contact span{
font-size:17px;
font-weight:700;
color:#dceeff;
}

.faq-list{
max-width:750px;
margin:auto;
}

details{
background:#191121;
border:1px solid #392842;
padding:17px 20px;
border-radius:10px;
margin-bottom:12px;
}

summary{
cursor:pointer;
color:var(--gold);
font-weight:600;
}

details p{
color:var(--muted);
font-size:13px;
margin-top:12px;
}

footer{
background:#09060e;
border-top:1px solid #33243d;
padding:35px 0;
text-align:center;
}

footer h3{
color:var(--gold);
font-size:23px;
}

footer p{
font-size:12px;
color:var(--muted);
margin-top:8px;
}

.footer-links{
display:flex;
justify-content:center;
gap:20px;
margin:15px 0;
font-size:12px;
}

@media(max-width:750px){
nav{gap:12px;font-size:11px}
.logo{font-size:20px}
.services{grid-template-columns:repeat(2,1fr)}
.about-content{grid-template-columns:1fr}
.about-art{min-height:220px}
.hero{min-height:500px}
.order-box{padding:23px}
}

@media(max-width:430px){
nav{gap:9px}
nav a{font-size:10px}
.services{grid-template-columns:1fr}
.features{grid-template-columns:1fr}

.telegram-contact{
gap:15px;
padding:16px 12px;
min-height:105px;
}

.telegram-contact svg{
width:85px;
height:85px;
}

.telegram-contact span{
font-size:14px;
}
}
</style>
</head>

<body>

<header>
<div class="container nav">
<a href="#" class="logo">راز <span>ماه ☾</span></a>
<nav>
<a href="#home">خانه</a>
<a href="#services">خدمات</a>
<a href="#about">درباره ما</a>
<a href="#order">ثبت درخواست</a>
</nav>
</div>
</header>

<main>

<section class="hero" id="home">
<div class="hero-content">
<div class="eyebrow">✦ به دنیای رازهای پنهان خوش آمدید ✦</div>

<h1>
سفری به دنیای <span>اسرار و ستارگان</span>
</h1>

<p>
از دنیای فال و طالع‌بینی تا آشنایی با دعاها و اذکار سنتی؛
اینجا فضایی برای شناخت سنت‌ها، نمادها و دنیای معنوی است.
</p>

<a href="#services" class="btn">مشاهده خدمات</a>
<a href="#order" class="btn btn-outline">ثبت درخواست</a>
</div>
</section>

<section id="services">
<div class="container">

<div class="section-title">
<small>OUR SERVICES</small>
<h2>خدمات راز ماه</h2>
<p>مجموعه‌ای از خدمات سرگرمی و محتوای سنتی</p>
</div>

<div class="services">

<div class="service-card">
<div class="service-icon">🔮</div>
<h3>فال تاروت</h3>
<p>آشنایی سرگرم‌کننده با نمادها و مفاهیم کارت‌های تاروت.</p>
<button onclick="chooseService('فال تاروت')">ثبت درخواست</button>
</div>

<div class="service-card">
<div class="service-icon">☕</div>
<h3>فال قهوه</h3>
<p>بررسی نمادها و نقش‌های فنجان قهوه در سنت فال‌گیری.</p>
<button onclick="chooseService('فال قهوه')">ثبت درخواست</button>
</div>

<div class="service-card">
<div class="service-icon">🌙</div>
<h3>طالع‌بینی</h3>
<p>آشنایی با نمادهای ماه تولد و طالع‌بینی سنتی.</p>
<button onclick="chooseService('طالع‌بینی')">ثبت درخواست</button>
</div>

<div class="service-card">
<div class="service-icon">📜</div>
<h3>تعبیر خواب</h3>
<p>آشنایی با تعبیرهای سنتی و نمادهای رایج در خواب.</p>
<button onclick="chooseService('تعبیر خواب')">ثبت درخواست</button>
</div>

<div class="service-card">
<div class="service-icon">🕯️</div>
<h3>دعا و اذکار سنتی</h3>
<p>معرفی دعاها، اذکار و متون مذهبی با توضیحات فرهنگی.</p>
<button onclick="chooseService('دعا و اذکار سنتی')">ثبت درخواست</button>
</div>

<div class="service-card">
<div class="service-icon">✨</div>
<h3>مشاوره محتوای معنوی</h3>
<p>آشنایی با سنت‌ها، باورها و متون معنوی و تاریخی.</p>
<button onclick="chooseService('مشاوره محتوای معنوی')">ثبت درخواست</button>
</div>

</div>
</div>
</section>

<section class="about" id="about">
<div class="container about-content">

<div class="about-art">☾ ✨</div>

<div class="about-text">
<div class="eyebrow">ABOUT RAZE MAH</div>
<h2>درباره راز ماه</h2>

<p>
راز ماه فضایی برای علاقه‌مندان به دنیای طالع‌بینی،
فال‌های سنتی و آشنایی با متون معنوی است.
</p>

<p>
هدف ما ارائه محتوایی جذاب، شفاف و محترمانه است.
فال و طالع‌بینی جنبه سرگرمی دارند و مطالب سنتی
نیز جایگزین مشاوره تخصصی یا درمان نیستند.
</p>

<div class="features">
<div class="feature">
<strong>🌙 متنوع</strong>
<small>خدمات گوناگون</small>
</div>
<div class="feature">
<strong>✨ شفاف</strong>
<small>اطلاعات روشن</small>
</div>
<div class="feature">
<strong>📜 سنتی</strong>
<small>محتوای فرهنگی</small>
</div>
</div>

</div>
</div>
</section>

<section id="order" class="order-section">
<div class="container">

<div class="section-title">
<small>ONLINE REQUEST</small>
<h2>ثبت درخواست</h2>
<p>فرم زیر را تکمیل کنید تا درخواست شما ثبت نمایشی شود.</p>
</div>

<div class="order-box">

<form id="orderForm">

<div class="form-group">
<label>نام و نام خانوادگی</label>
<input type="text" id="name" placeholder="نام خود را وارد کنید" required>
</div>

<div class="form-group">
<label>شماره تماس</label>
<input type="tel" id="phone" placeholder="شماره تماس" required>
</div>

<div class="form-group">
<label>انتخاب خدمت</label>
<select id="service" required>
<option value="">یک خدمت انتخاب کنید</option>
<option>فال تاروت</option>
<option>فال قهوه</option>
<option>طالع‌بینی</option>
<option>تعبیر خواب</option>
<option>دعا و اذکار سنتی</option>
<option>مشاوره محتوای معنوی</option>
</select>
</div>

<div class="form-group">
<label>توضیحات درخواست</label>
<textarea id="description" placeholder="توضیحات خود را بنویسید..."></textarea>
</div>

<button class="btn" type="submit">ثبت درخواست ✦</button>

<p class="notice">
با ثبت درخواست، اطلاعات تماس شما برای پیگیری همین درخواست به مدیران سایت ارسال می‌شود.
</p>

<a class="telegram-contact"
href="https://t.me/Raazmaah"
target="_blank"
rel="noopener noreferrer"
aria-label="ارتباط با کانال تلگرام راز ماه">

<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<path fill="#26A5E4" d="M23.91 3.79L20.3 20.86c-.27 1.2-.98 1.5-1.98.93l-5.48-4.04-2.64 2.54c-.29.29-.53.53-1.09.53l.39-5.58L19.66 6.7c.43-.39-.09-.61-.66-.22L6.17 14.76.74 13.06c-1.18-.37-1.2-1.18.25-1.82L22.2 3.02c.99-.37 1.86.22 1.71.77z"/>
</svg>

<span>ارتباط با کانال تلگرام راز ماه</span>

</a>

</form>

<div id="result" style="display:none;text-align:center;margin-top:25px;color:#e5c783">
درخواست شما در نسخه نمایشی ثبت شد.
</div>

</div>
</div>
</section>

<section>
<div class="container">

<div class="section-title">
<small>FAQ</small>
<h2>سؤالات متداول</h2>
</div>

<div class="faq-list">

<details>
<summary>آیا فال‌ها آینده را به صورت قطعی مشخص می‌کنند؟</summary>
<p>خیر. فال و طالع‌بینی جنبه سرگرمی و باورهای سنتی دارند و پیش‌بینی قطعی آینده نیستند.</p>
</details>

<details>
<summary>آیا امکان ثبت درخواست آنلاین وجود دارد؟</summary>
<p>بله. می‌توانید از طریق فرم ثبت درخواست، خدمت موردنظر خود را انتخاب کنید.</p>
</details>

<details>
<summary>آیا دعاها تضمین‌کننده حل مشکلات هستند؟</summary>
<p>خیر. دعا و اذکار بخشی از سنت‌ها و باورهای معنوی هستند و نتیجه مشخصی را تضمین نمی‌کنند.</p>
</details>

</div>
</div>
</section>

</main>

<footer>
<div class="container">
<h3>راز ماه ☾</h3>
<div class="footer-links">
<a href="#home">خانه</a>
<a href="#services">خدمات</a>
<a href="#about">درباره ما</a>
<a href="#order">ارتباط</a>
</div>
<p>© 2026 RAZE MAH - تمامی حقوق محفوظ است.</p>
<p>این وب‌سایت صرفاً با هدف سرگرمی و معرفی محتوای فرهنگی و سنتی طراحی شده است.</p>
</div>
</footer>

<script>

function chooseService(service){
document.getElementById('service').value=service;
document.getElementById('order').scrollIntoView({
behavior:'smooth'
});
}

document.getElementById('orderForm').addEventListener('submit',function(e){

e.preventDefault();

const name=document.getElementById('name').value.trim();
const phone=document.getElementById('phone').value.trim();
const service=document.getElementById('service').value;

if(!name || !phone || !service){
alert('لطفاً اطلاعات ضروری را تکمیل کنید.');
return;
}

document.getElementById('result').style.display='block';

document.getElementById('result').innerHTML=
'درخواست نمایشی شما ثبت شد ✨<br>'+
'نام: '+name+'<br>'+
'خدمت انتخابی: '+service+
'<br><small>برای دریافت واقعی سفارش، باید سیستم ارسال اطلاعات به سرور متصل شود.</small>';

});

</script>

</body>
</html>
