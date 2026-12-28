const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
/* ---- mở trang: sáu hộp trà được đặt lên kệ ---- */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)$$('.hop').forEach((h,i)=>h.animate([{transform:'translateY(-46px) rotate(-5deg)',opacity:0},{transform:'translateY(0) rotate(0)',opacity:1,offset:.6},{transform:'scale(1.04,.95)',offset:.75},{transform:'none'}],{duration:620,delay:120+i*110,easing:'ease-out',fill:'backwards'}));

/* ---- đọc báo cáo ---- */
const BC=[0,[6,'Bài 1. Thao tác với tệp và thư mục',1812],[6,'Bài 2. Tìm kiếm và đánh giá thông tin học thuật',1812],[10,'Bài 3. Viết prompt hiệu quả cho việc học',1812],[6,'Bài 4. Công cụ hợp tác trực tuyến trong dự án nhóm',1812],[6,'Bài 5. Dùng AI tạo sinh để làm infographic',1812],[5,'Bài 6. Sử dụng AI có trách nhiệm trong học tập',1979]];
const doc=$('#doc'),kh=$('.trang',doc),CO=[.6,.8,1,1.25,1.5,2],zb=$$('[data-co]',doc);let m=2,cho=0;
const dem=()=>{cho=0;const g=kh.getBoundingClientRect(),y=g.top+g.height*.4,T=[...kh.children];let n=1;T.forEach((t,i)=>{if(t.getBoundingClientRect().top<=y)n=i+1});$('.thanh b',doc).textContent=kh.scrollTop+kh.clientHeight>=kh.scrollHeight-4?T.length:n};
kh.addEventListener('scroll',()=>{cho||(cho=requestAnimationFrame(dem))},{passive:true});
const phong=c=>{const cu=CO[m];m=Math.max(0,Math.min(CO.length-1,c));const y=kh.scrollTop+kh.clientHeight/2;kh.style.setProperty('--co',CO[m]);kh.scrollTop=y*CO[m]/cu-kh.clientHeight/2;kh.scrollLeft=(kh.scrollWidth-kh.clientWidth)/2;zb[0].disabled=!m;zb[1].disabled=m===CO.length-1};
zb.forEach(b=>b.onclick=()=>phong(m+ +b.dataset.co));
function mo(k){const[n,t,h]=BC[k];$('h2',doc).textContent=t;$('.thanh span',doc).textContent=n;$('.nut-thanh a',doc).href=`assets/pdf/bai-${k}.pdf`;
  kh.replaceChildren(...Array.from({length:n},(_,i)=>{const e=new Image(1400,h);e.loading=i<2?'eager':'lazy';e.alt=`${t}, trang ${i+1}`;e.src=`assets/trang/b${k}-${i+1}.webp`;return e}));
  doc.showModal();document.documentElement.style.overflow='hidden';phong(2);kh.scrollTop=0;kh.focus({preventScroll:true});dem()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-doc]');b&&mo(+b.dataset.doc)});
doc.addEventListener('click',e=>{if(e.target===doc||e.target.closest('[data-dong]'))doc.close()});
doc.addEventListener('close',()=>{document.documentElement.style.overflow='';kh.replaceChildren()});

/* ---- mục đang xem ---- */
const NA=$$('#nav nav a'),PH=NA.map(a=>$(a.hash)),oN=()=>{let k=-1;PH.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.45)k=i});NA.forEach((a,i)=>a.classList.toggle('dang',i===k))};
let oc=0;addEventListener('scroll',()=>{oc||(oc=requestAnimationFrame(()=>{oc=0;oN()}))},{passive:true});oN();
