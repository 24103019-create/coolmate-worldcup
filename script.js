const products=[
 {name:'Áo Polo World Cup Tuyển Anh',price:399000},{name:'Áo Polo World Cup Tuyển Pháp',price:449000},{name:'Áo Polo World Cup Tuyển Tây Ban Nha',price:449000},{name:'Túi tote World Cup',price:159000},{name:'Quần short Active',price:399000},{name:'Mũ lưỡi trai Fan',price:99000}
];
let cart=[];
const dealPrices={'Áo Polo World Cup Tuyển Anh':319000,'Áo Polo World Cup Tuyển Pháp':359000,'Áo Polo World Cup Tuyển Tây Ban Nha':314000};
const $=s=>document.querySelector(s);
const money=n=>n.toLocaleString('vi-VN')+'₫';
const drawer=$('#cartDrawer'),scrim=$('#scrim');
function showCart(){drawer.classList.add('open');scrim.classList.add('show')}
function hideCart(){drawer.classList.remove('open');scrim.classList.remove('show')}
function renderCart(){
 const count=cart.reduce((s,p)=>s+p.qty,0),total=cart.reduce((s,p)=>s+p.price*p.qty,0);
 $('#cartCount').textContent=count;$('#cartHeadingCount').textContent=`(${count})`;$('#cartTotal').textContent=money(total);
 $('#cartItems').innerHTML=cart.length?cart.map((p,i)=>`<div class="cart-row"><div>${p.name}<strong>${money(p.price)} × ${p.qty}</strong></div><button data-remove="${i}" aria-label="Xóa">✕</button></div>`).join(''):'<p class="empty-cart">Giỏ hàng của bạn đang trống.</p>';
}
function toast(){const t=$('#toast');t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1800)}
document.addEventListener('click',e=>{const btn=e.target.closest('.quick-add');if(!btn)return;const name=btn.dataset.product;const base=products.find(x=>x.name===name);if(!base)return;const isDeal=Boolean(btn.closest('.deal-card'));const p={...base,price:isDeal?(dealPrices[name]??base.price):base.price};const found=cart.find(x=>x.name===p.name);found?found.qty++:cart.push({...p,qty:1});renderCart();toast()});
$('#cartItems').addEventListener('click',e=>{const i=e.target.dataset.remove;if(i!==undefined){cart.splice(Number(i),1);renderCart()}});
$('#cartToggle').addEventListener('click',showCart);$('#cartClose').addEventListener('click',hideCart);scrim.addEventListener('click',hideCart);$('#checkoutBtn').addEventListener('click',()=>{hideCart();toast();$('#toast').textContent='Đây là website demo – chưa có thanh toán.'});
$('#mobileMenu').addEventListener('click',()=>$('#navLinks').classList.toggle('open'));
document.querySelectorAll('#navLinks a').forEach(a=>a.addEventListener('click',()=>$('#navLinks').classList.remove('open')));
$('#searchToggle').addEventListener('click',()=>{$('#searchBar').classList.toggle('show');$('#searchInput').focus()});$('#searchClose').addEventListener('click',()=>$('#searchBar').classList.remove('show'));
$('#searchInput').addEventListener('input',e=>{const q=e.target.value.toLocaleLowerCase('vi');document.querySelectorAll('.product-card').forEach(card=>card.style.display=card.querySelector('h3').textContent.toLocaleLowerCase('vi').includes(q)?'':'none')});
let activeFilter='all';function filterProducts(){document.querySelectorAll('.product-card').forEach(card=>{const category=card.dataset.category;card.style.display=(activeFilter==='all'||category===activeFilter)?'':'none'})}
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');activeFilter=btn.dataset.filter;filterProducts()}));
$('#sortSelect').addEventListener('change',e=>{const grid=$('#productGrid'),cards=[...grid.children];cards.sort((a,b)=>e.target.value==='low'?+a.dataset.price- +b.dataset.price:e.target.value==='high'?+b.dataset.price- +a.dataset.price:0).forEach(c=>grid.appendChild(c))});
$('#newsletter').addEventListener('submit',e=>{e.preventDefault();$('#newsletterMsg').textContent='Cảm ơn bạn! Đây là form demo, chưa lưu email.';e.target.reset()});
const showDeals=$('#showDeals');
showDeals.addEventListener('click',()=>{const shelf=$('#dealProducts');const opening=shelf.hidden;shelf.hidden=!opening;showDeals.setAttribute('aria-expanded',String(opening));showDeals.innerHTML=opening?'ĐÓNG ƯU ĐÃI <b>↑</b>':'MUA NGAY <b>↘</b>';if(opening)shelf.scrollIntoView({behavior:'smooth',block:'start'});});
renderCart();


// Mini game Tết: chọn một bao lì xì để nhận mã lộc xuân.
const envelopes=[...document.querySelectorAll('.lixi-envelope')];
const miniPrizes=[
 {title:'LỘC MAY MẮN · GIẢM 10%',description:'Bạn nhận được ưu đãi 10% cho đơn hàng World Cup Collection.',code:'XUAN10'},
 {title:'LỘC VÀNG · GIẢM 15%',description:'Tuyệt vời! Bạn nhận được ưu đãi 15% cho đơn hàng World Cup Collection.',code:'LOCXUAN15'},
 {title:'ĐẠI CÁT · GIẢM 20%',description:'Chúc mừng! Bạn nhận được ưu đãi 20% cho đơn hàng World Cup Collection.',code:'DAICAT20'}
];
let miniPlayed=false;
envelopes.forEach(button=>button.addEventListener('click',()=>{
 if(miniPlayed)return;
 miniPlayed=true;
 const prize=miniPrizes[Math.floor(Math.random()*miniPrizes.length)];
 envelopes.forEach(item=>{item.disabled=true;if(item===button)item.classList.add('selected');else item.classList.add('muted')});
 button.classList.add('opened');
 $('#miniInstruction').textContent='Bạn đã mở được bao lì xì may mắn!';
 $('#prizeTitle').textContent=prize.title;$('#prizeDescription').textContent=prize.description;$('#couponCode').textContent=prize.code;$('#miniResult').hidden=false;
}));
$('#copyCoupon').addEventListener('click',async()=>{
 const code=$('#couponCode').textContent;
 try{await navigator.clipboard.writeText(code);$('#copyCoupon').textContent='ĐÃ SAO CHÉP ✓'}
 catch(error){$('#copyCoupon').textContent='MÃ: '+code}
});
