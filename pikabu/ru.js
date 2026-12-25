(()=>{'use strict';
const portal=window.escapeHost;portal.read=()=>portal.data;
document.documentElement.lang="ru";document.title="Побег из блока 7";
document.head.appendChild(document.createElement("style")).textContent="*{box-sizing:border-box;-webkit-tap-highlight-color:transparent;user-select:none;touch-action:none}\n[hidden]{display:none!important}\nbody{margin:0;background:#080d20;display:grid;place-items:center;height:100vh;height:100dvh;overflow:hidden;color:#fff5d9;font-family:\"Segoe UI\",Arial,sans-serif}\n#stage{position:relative;width:min(100vw,177.7778vh);width:min(100vw,177.7778dvh);aspect-ratio:16/9;container-type:inline-size;isolation:isolate;overflow:hidden}\n#home,#panel,canvas{position:absolute;inset:0;width:100%;height:100%}\n#home{background:url(cover-ru.webp) center/cover}\nbutton,h1,h3{font-family:Impact,\"Arial Black\",sans-serif;font-weight:900;text-transform:uppercase;letter-spacing:.035em}\nbutton{display:flex;align-items:center;justify-content:center;gap:1.2cqw;cursor:pointer;position:relative;border:.34cqw solid #080c1f;border-radius:1cqw;color:#fff5d9;line-height:1;font-size:2.2cqw;text-shadow:0 .18cqw #080f2a;background:linear-gradient(175deg,#446bc8,#234396 65%);box-shadow:inset 0 .24cqw #86b4ff,inset 0 -.32cqw #182b69,0 .34cqw #06091b,0 .53cqw .3cqw #01082166;transition:transform .1s,filter .15s;transform:skew(-6deg);padding:.7cqw 1.6cqw;white-space:nowrap}\nbutton:focus-visible{outline:.25cqw solid white;outline-offset:.4cqw}\nbutton:hover:enabled{filter:brightness(1.18);transform:skew(-6deg) translateY(-.14cqw) scale(1.035)}\nbutton:active:enabled{transform:skew(-6deg) translateY(.24cqw)}\nbutton.gold{background:linear-gradient(174deg,#fff77e,#ffcf21 52%,#ff9f10);color:#101326;text-shadow:0 .14cqw #fff39b;box-shadow:inset 0 .3cqw #fff8ce,inset 0 -.44cqw #e7700d,0 .37cqw #080b18,0 .6cqw .35cqw #0006}\nbutton svg{width:1em;height:1em;fill:currentColor;flex-shrink:0}\n.start{position:absolute;left:7.5%;top:59.6%;width:28%;transform:rotate(-3deg)}\n#start{width:100%;font-size:4.2cqw;height:7.7cqw;letter-spacing:.05em}\n#start svg{width:.83em}\n.row,#actions,#toolbar{display:flex;gap:.85cqw}\n.row{margin-top:1.2cqw}\n#night{width:100%;height:5.35cqw;margin-top:1.2cqw;font-size:2.45cqw;gap:.7cqw;background:linear-gradient(175deg,#6a4bc4,#36217f 65%);box-shadow:inset 0 .24cqw #b79bff,inset 0 -.32cqw #23135c,0 .34cqw #06091b,0 .53cqw .3cqw #01082166}\n#night small{color:#ffda41;font:bold 1.7cqw Arial;letter-spacing:0}\n#select svg{height:.86em}\n#toolbar{position:absolute;right:1.55%;top:2%;gap:.68cqw}\n#toolbar button,#dash{width:4cqw;height:3.9cqw;padding:0;border-radius:1cqw;font-size:2cqw;border-width:.25cqw}\n#toolbar button{background:linear-gradient(#2d487c,#172547);box-shadow:inset 0 .15cqw #718bbb,0 .22cqw #03071b}\n#dash{position:absolute;right:12.1%;top:2%;font-size:2.6cqw}\n#dash.cool{filter:grayscale(.95);opacity:.7}\n.spark{position:absolute;left:90.25%;top:26%;width:5cqw;height:5cqw;background:#fff;clip-path:polygon(50% 0,55% 43%,100% 50%,56% 56%,50% 100%,44% 56%,0 50%,44% 44%);animation:shine 2.6s infinite}\n.s2{left:24%;top:10%;animation-delay:-1.2s}\n@keyframes shine{0%,60%,100%{transform:translate(-50%,-50%) scale(0) rotate(0)}80%{transform:translate(-50%,-50%) scale(1) rotate(90deg)}}\n#panel{display:grid;place-items:center;background:#040924b8;backdrop-filter:blur(.35cqw)}\narticle{background:radial-gradient(#82b1ff22 9%,transparent 10%) 0 0/.68cqw .68cqw,linear-gradient(155deg,#294e9b,#111b43 78%);border:.45cqw solid #070b1b;border-radius:2cqw;padding:2.2cqw 3cqw 2.7cqw;width:55cqw;text-align:center;box-shadow:inset 0 .25cqw #699deb,inset 0 -.38cqw #101533,0 .5cqw #050a1c,0 2cqw 9cqw #010321aa;animation:pop .22s ease-out}\n@keyframes pop{from{transform:translateY(2cqw) scale(.92)}}\nh1,h3,p{margin:0}\nh3{font-size:1.65cqw;color:#addbff;letter-spacing:.14em}\nh1{font-size:4.6cqw;color:#ffdb36;transform:rotate(-2deg) skew(-5deg);-webkit-text-stroke:.52cqw #070b1b;paint-order:stroke fill;text-shadow:0 .46cqw #070b1b;line-height:1.1;margin:.5cqw 0 1.5cqw}\n#info{font-size:1.72cqw;line-height:1.34;font-weight:700;text-wrap:balance}\n#info b{color:#ffda36}\n#info p+p{margin-top:.85cqw}\n.dimmer{display:flex;align-items:center;justify-content:center;gap:1.4cqw;margin:1.4cqw auto 0;padding:.65cqw 1.2cqw;width:fit-content;background:#101c40;border-radius:1cqw;font-size:1.55cqw;border:.15cqw solid #516a98}\n.dimmer input{width:19cqw;height:2.4cqw;accent-color:#ffd531;cursor:pointer}\n.dimmer output{color:#ffe073;width:4.4cqw;text-align:right}\n#panel.preview{backdrop-filter:none;background:transparent}\n.preview article{background:none;border-color:transparent;box-shadow:none;visibility:hidden}\n.preview .dimmer{visibility:visible}\n#actions{justify-content:center;margin-top:2cqw;flex-wrap:wrap;gap:1.2cqw}\n#actions button{min-height:4.7cqw;font-size:1.93cqw}\n.rescue{margin-top:1.1cqw;min-height:4.4cqw;display:grid;place-items:center;font-size:1.36cqw}\n.rescue button{font-size:1.68cqw;padding:.75cqw 1.35cqw;background:linear-gradient(#40c1b9,#067572);color:white}\n#chapters{display:flex;justify-content:center;gap:.6cqw;margin:2cqw auto 1cqw}\n#chapters button{font-size:2.7cqw;flex-direction:column;gap:.45cqw;width:6cqw;padding:1cqw 0}\n#chapters small{color:#ffce33;font:1.2cqw Arial;letter-spacing:0}\n#chapters button:disabled{filter:saturate(.3);opacity:.58;cursor:default}\n#chapters button .lifeCount{font:bold 1.3cqw Arial;color:#ffc3ca}\n.pin{width:1.3em;height:1.3em;flex-shrink:0;vertical-align:middle}\n.club{gap:.6cqw}\n.club button{height:4.4cqw;font-size:1.5cqw;gap:.35cqw;padding:.3cqw;flex:1 1 0;min-width:0}\n.club #shop{flex-grow:1.25;font-size:1.45cqw;gap:.25cqw}\n.club #awards,.club #help{flex:none;width:3.9cqw;padding:0;font-size:1.9cqw}\n.club #help{font-size:2.2cqw}\n.club button .pin{width:1.25em;height:1.25em}\n#shop{background:linear-gradient(#38689b,#1b3055)}\n#panel[data-mode=\"medals\"] article,#panel[data-mode=\"shop\"] article{width:70cqw;padding:1.6cqw 2cqw 2cqw}\n#panel[data-mode=\"medals\"] h1,#panel[data-mode=\"shop\"] h1{font-size:3.6cqw;margin:.3cqw 0 1.1cqw}\n.pins,.wardrobe{display:grid;grid-template-columns:1fr 1fr;gap:.6cqw}\n.award,.perk{display:flex;align-items:center;gap:.8cqw;border-radius:.8cqw;text-align:left;border:.17cqw solid #486097;background:#12254faf;padding:.54cqw .7cqw;text-wrap:initial}\n.award{min-height:4.65cqw}\n.award.earned{background:linear-gradient(120deg,#1b5b67,#13355e);border-color:#57d9c2}\n.award>.pin,.perk>.pin{height:3cqw;width:3cqw}\n.award:not(.earned) .pin{filter:saturate(.15);opacity:.68}\n.award strong,.perk strong,.wardrobe strong{font:1.7cqw Impact,\"Arial Black\",sans-serif;letter-spacing:.025em}\n.award small,.perk small,.wardrobe small{display:block;color:#cfdefe;font-size:1.12cqw;line-height:1.25}\n.award em{font:bold 1.4cqw Arial;color:#ffda41;margin-left:auto}\n.earned em{color:#77ffcc}\n#info .legend{font-size:1.29cqw;color:#c9dfff;margin-top:1.05cqw}\n.wallet{display:inline-flex;margin-left:1.4cqw;vertical-align:middle;align-items:center;gap:.35cqw;color:#ffdf47;background:#111d40;border:.18cqw solid #637cac;border-radius:1cqw;font-size:2cqw;padding:.25cqw .78cqw;text-shadow:none;-webkit-text-stroke:0}\n.stock{display:grid;grid-template-columns:1.4fr 1fr;gap:1cqw}\n.stock>div:first-child{display:grid;gap:.7cqw}\n.perk{background:#0d2045c9}\n.perk small{font-size:1.24cqw}\n.perk button{margin-left:auto;padding:.6cqw 1cqw;gap:.24cqw;font-size:1.65cqw;min-width:6cqw;height:3.75cqw}\n.perk button:disabled,.wardrobe button:disabled:not(.worn){filter:saturate(.45);opacity:.8;cursor:default}\n.wardrobe{gap:1cqw}\n.wardrobe button{font-size:1.5cqw;flex-direction:column;gap:.2cqw;padding:.3cqw .65cqw .55cqw}\n.wardrobe button.worn{background:#11666e;box-shadow:inset 0 .14cqw #50d6c5,0 .28cqw #101531;border-color:#76f9d0}\n.wardrobe button small{font-size:1.12cqw;color:#ffe97f}\n.wardrobe .outfit{position:static;width:8cqw;height:5.75cqw;transform:skew(6deg)}\n.loot{display:flex;flex-wrap:wrap;justify-content:center;gap:.5cqw;margin:1.25cqw 0}\n.loot span{display:flex;align-items:center;gap:.36cqw;background:#101e45;border:.16cqw solid #5e73ac;border-radius:.8cqw;font-size:1.3cqw;padding:.4cqw .7cqw;color:#ffedb0}\n.loot .pin{width:2cqw;height:2cqw}\n@media(orientation:portrait) and (pointer:coarse){\n #stage{position:absolute;top:50%;left:50%;width:min(100vh,177.7778vw);width:min(100dvh,177.7778vw);transform:translate(-50%,-50%) rotate(90deg)}\n}\n\n\nbody{background:repeating-linear-gradient(125deg,#111c3866 0 10px,transparent 10px 24px),radial-gradient(ellipse,#284774,#09132a)}\n@media (max-aspect-ratio: 99/100) and (pointer:fine){body:before{position:absolute;top:calc(25% - 14.0625vw);transform:translateY(-50%);content:\"Поверни устройство для игры\";font-size:4.5vw}}";
document.body.innerHTML="\n<svg style=\"position:absolute;width:0;height:0\" xmlns=\"http://www.w3.org/2000/svg\">\n<defs>\n<symbol id=\"play\" viewBox=\"0 0 32 32\"><path d=\"M7 4 Q7 1 11 3 L29 14 Q32 16 29 18 L11 29 Q7 31 7 28Z\"/></symbol>\n<symbol id=\"levels\" viewBox=\"0 0 32 32\"><rect x=\"2\" y=\"2\" width=\"12\" height=\"12\" rx=\"2\"/><rect x=\"18\" y=\"2\" width=\"12\" height=\"12\" rx=\"2\"/><rect x=\"2\" y=\"18\" width=\"12\" height=\"12\" rx=\"2\"/><rect x=\"18\" y=\"18\" width=\"12\" height=\"12\" rx=\"2\"/></symbol>\n<symbol id=\"pause\" viewBox=\"0 0 32 32\"><rect x=\"5\" y=\"3\" width=\"8\" height=\"26\" rx=\"2\"/><rect x=\"19\" y=\"3\" width=\"8\" height=\"26\" rx=\"2\"/></symbol>\n<symbol id=\"audio\" viewBox=\"0 0 32 32\"><path d=\"M2 11H8L16 4V28L8 21H2Z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" d=\"M21 11Q25 16 21 21M25 6Q34 16 25 26\"/></symbol>\n<symbol id=\"mute\" viewBox=\"0 0 32 32\"><path d=\"M2 11H8L16 4V28L8 21H2Z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" d=\"M21 12L29 20M21 20L29 12\"/></symbol>\n<symbol id=\"full\" viewBox=\"0 0 32 32\"><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" d=\"M3 12V4H12M20 4H29V12M29 20V28H20M12 28H3V20\"/></symbol>\n<symbol id=\"bolt\" viewBox=\"0 0 32 32\"><path d=\"M15 1H27L19 12H28L8 32L13 19H4Z\"/></symbol>\n</defs></svg>\n<main id=\"stage\">\n<section id=\"home\">\n<div class=\"start\">\n<button class=\"gold\" id=\"start\"><svg><use href=\"#play\"/></svg><span>Играть</span></button>\n<button id=\"night\" aria-label=\"Ночная смена\">Ночная смена</button>\n<div class=\"row club\"><button id=\"select\"><svg><use href=\"#levels\"/></svg>Уровни</button><button id=\"shop\" aria-label=\"Магазин\">Магазин</button><button id=\"awards\" aria-label=\"Достижения\"></button><button id=\"help\" aria-label=\"Как играть\">?</button></div>\n</div>\n<i class=\"spark\"></i><i class=\"spark s2\"></i>\n</section>\n<canvas width=\"1280\" height=\"720\" id=\"board\" hidden aria-label=\"Игровое поле\"></canvas>\n<div id=\"panel\" hidden><article>\n<h3></h3><h1></h1>\n<div id=\"info\"></div><div id=\"actions\"></div>\n</article></div>\n<div id=\"toolbar\">\n<button id=\"sound\" aria-label=\"Выключить звук\"><svg><use href=\"#audio\"/></svg></button>\n<button id=\"screen\" aria-label=\"Во весь экран\"><svg><use href=\"#full\"/></svg></button>\n<button id=\"stop\" aria-label=\"Пауза\" hidden><svg><use href=\"#pause\"/></svg></button>\n</div>\n<button id=\"dash\" class=\"gold\" aria-label=\"Рывок\" hidden><svg><use href=\"#bolt\"/></svg></button>\n</main>\n";
// The map contains walkable dots, scenery (# C W T D), doors, pickups and switches.
// Patrols use [x1, y1, x2, y2, tiles/sec, turn direction at the far end].
const chapters = [
{
 title:'Камера № 7', hint:'Стрелки или WASD для движения. Найди ключ и беги к двери!',
 touch:'Веди пальцем по полю. Найди ключ и беги к двери!',
 story:'Енота Пломбира посадили за кражу трёх пончиков. Какая наглость! Он стащил всего два. А от третьего осталась дорожка крошек…',
 map:[
 'DD...#.....C....E',
 '.....#..o..C.....',
 '...o.#.....###.##',
 '.....###........C',
 '..S.........o....',
 '.....C...####....',
 '##.###...#....###',
 '.....#...#......K',
 'T..T.............'
 ],guards:[]
},
{
 title:'Ночной обход', hint:'Заметили? Уходи за угол! Бульдоги проверят, где тебя видели.',
 story:'У сержанта Гавса на усах сахарная пудра. «Это снег!» — уверяет он. В июле. В помещении.',
 map:[
 'C...o...#.......K',
 'C.......#..####..',
 '###..##.#.....#..',
 '......#...C...#..',
 '..S...#.....o.#..',
 '......#..##...#..',
 '###..##..##...#..',
 'D.....o.......#..',
 'D..T....C.....#.E'
 ],guards:[[4,1,4,7,1.94,-1]]
},
{
 title:'Прачечная', hint:'Наступи на голубую кнопку, и решётка у ключа откроется!',
 story:'В стиральной машине нашлась записка шефа. «Гавс, смой улики. Особенно малиновую глазурь».',
 map:[
 'WW....#....#....E',
 '....o.#.K..#..o..',
 '.##...#....#...##',
 '..#...##A###....W',
 '..#.............W',
 '..###..WW..##....',
 '....#......##....',
 '.S....o.C..#...a.',
 '....#.........C..'
 ],guards:[[5,4,13,4,1.6]]
},
{
 title:'Горячий цех', hint:'Красный луч гаснет на время. Можно и рывком насквозь!',
 story:'На кухне пусто. На полу — малиновый след и пара очень больших отпечатков лап. Шеф явно ходил за добавкой.',
 map:[
 '...#.o..T....#..K',
 '.S.#....T....#.C.',
 '...#..####...#...',
 '...|....o....|...',
 '...#..####...##.#',
 'TT.#....C....#...',
 '...#....C....#--#',
 '.o...........#...',
 '...#..TT.....#..E'
 ],guards:[[5,1,5,7,1.7,-1],[12,1,9,1,1.42]]
},
{
 title:'Склад улик', hint:'Ищи кнопки по цвету решёток. Загляни за ящики!',
 story:'В ящике — фото шефа с третьим пончиком! Осталось выбраться и показать снимок редактору «Енотских ведомостей».',
 map:[
 'a....#..o..#....E',
 '.C.C.#..C..#..C..',
 '...C.#..C..#.##..',
 '.....#..C..#....K',
 '##.###..C..B.....',
 '.....#.....#..CC.',
 '.C...A..##.#.....',
 '.S.o.#.....#..o..',
 '.....#..C.b#....C'
 ],guards:[[10,7,10,1,1.6,-1],[15,0,12,0,1.3],[7,4,7,1,1.2]]
},
{
 title:'Пульт охраны', hint:'Наступи на цифры по порядку. Ошибся? Начни с единицы.',
 story:'Пломбир набрал секретный код «123». Вот почему шеф всегда помнит его без бумажки.',
 map:[
 '3...C....#....#.E',
 '.##...o..#..K.#..',
 '....###..#....#..',
 'C.....#..##N###..',
 '...#..#..........',
 '.o.#..#..##..##..',
 '.........##..#..2',
 '.S.#..1......#.o.',
 '...#.....CC..#...'
 ],guards:[[1,3,5,3,2.12,-1],[7,7,7,1,1.8]]
},
{
 title:'На волю!', hint:'Два бульдога разгоняются вдвое быстрее. Сбрось хвост за углом!',
 story:'Снимок попал в газету. Шефа отправили мыть посуду, а Пломбира — домой. За два пончика он честно расплатился. Чужой карточкой.',
 map:[
 '....#..o....#...E',
 '.S..#..CC...#.##.',
 '....#.....b.#....',
 '##.##..####.#.##.',
 '....A....o..#..K.',
 '.CC.#..###..##B##',
 '....#....#..|....',
 '.a..#..C.#..#..o.',
 '....#....#..#....'
 ],guards:[[3,8,0,8,1.4],[13,2,16,2,2.1],[5,2,10,2,2.22]]
}
];




;
// The wallet is derived from permanent results. Replays cannot duplicate rewards.
const goods=[
 ['magnet','Магнит',7,'Пончики притягиваются с расстояния в одну клетку.'],
 ['sprint','Кеды',11,'Рывок готов через 1,7 с вместо 2,15 с.'],
 ['heart','Запасная жизнь',16,'Четыре жизни в каждой комнате вместо трёх.'],
 ['orange','Апельсин',0,'Тюремная классика'],
 ['mint','Мята',4,'Комбинезон'],
 ['plum','Ежевика',6,'Комбинезон'],
 ['gold','Карамель',10,'Комбинезон']
];
const suits={
 orange:['#ff7515','#ff8b17','#e55716','#903118'],
 mint:['#28cdb0','#76ffe0','#108690','#075464'],
 plum:['#9b55ed','#e199ff','#7036b5','#48176a'],
 gold:['#ffd51c','#fff688','#f59814','#8a4815']
};
const awards=[
 ['first','Первый шаг','Выйти из камеры № 7','key',r=>r.scores[0]>=0],
 ['sweet','Три в ряд','Вынести 3 пончика за раз','donut',r=>r.scores.includes(3)],
 ['quiet','Тихие лапы','Пройти мимо охраны без тревоги и потерь','moon',r=>r.quiet.includes(true)],
 ['bold','Сорвался с поводка','Уйти от погони и выйти без потерь','paw',r=>r.escaped],
 ['last','На волоске','Финишировать с одной жизнью','heart',r=>r.closeCall],
 ['slow','Пешком до дома','Пройти уровень с охраной без рывка','shoe',r=>r.walker],
 ['ten','Сладкоежка','Собрать 10 из 21 пончика','donut',r=>donutTotal(r)>=10],
 ['free','На воле','Пройти все 7 уровней','key',r=>r.scores.every(s=>s>=0)],
 ['baker','Кондитер','Собрать 3 пончика в каждой комнате','star',r=>donutTotal(r)===21],
 ['shadow','Легенда блока','Получить все 6 звёзд за скрытность','moon',r=>r.quiet.slice(1).every(Boolean)]
];
function donutTotal(r){return r.scores.reduce((sum,n)=>sum+Math.max(n,0),0)}
function trophies(r){return awards.filter(a=>a[4](r))}
function earned(r){return 2*r.scores.filter(n=>n>=0).length+donutTotal(r)+2*trophies(r).length}
function balance(r){return earned(r)-goods.reduce((n,[id,,cost])=>n+(r.owned.includes(id)?cost:0),0)}
function rank(r){
 const names=['Новичок','Ловкач','Беглец','Мастер побега','Легенда'];
 const points=earned(r),limits=[0,8,20,35,50];
 const index=limits.filter(n=>points>=n).length-1;
 return {name:names[index],index:index+1,points,next:limits[index+1]}
}
function maxLives(r){return r.owned.includes('heart')?4:3}
function loadProgress(save){
 const r={scores:Array(7).fill(-1),next:0,darkness:65,quiet:Array(7).fill(false),
  owned:['orange'],suit:'orange',escaped:false,walker:false,closeCall:false};
 if(save?.scores?.length===7&&Array.isArray(save.scores)){
  r.scores=r.scores.map((n,i)=>Number.isInteger(save.scores[i])&&save.scores[i]>=-1&&save.scores[i]<=3?save.scores[i]:n);
  r.quiet=r.quiet.map((_,i)=>i>0&&r.scores[i]>=0&&save.quiet?.[i]===true);
  for(const k of ['escaped','walker','closeCall'])r[k]=save[k]===true;
  if(Number.isInteger(save.next)&&chapters[save.next])r.next=save.next;
  if(Number.isInteger(save.darkness))r.darkness=Math.max(0,Math.min(100,save.darkness));
  for(const [id,,cost] of goods){
   if(cost&&save.owned?.includes?.(id)&&balance(r)>=cost)r.owned.push(id)
  }
  if(r.owned.includes(save.suit)&&suits[save.suit])r.suit=save.suit
 }
 r.shift=Number.isInteger(save?.shift)?Math.max(0,Math.min(32,save.shift)):0;
 r.rescued=chapters.map((_,i)=>i>0&&save?.rescued?.[i]===true);
 r.lives=chapters.map((_,i)=>{
  const val=save?.lives?.[i];
  return i>0&&Number.isInteger(val)&&val>=0&&val<=maxLives(r)?val:maxLives(r)
 });
 r.next=availableStart(r,r.next);
 return r
}
function availableStart(r,i){
 while(i>0&&(r.lives[i]===0||r.scores[i-1]<0))i--;
 return i
}
function purchase(r,id){
 const item=goods.find(a=>a[0]===id);
 if(!item)return false;
 if(!r.owned.includes(id)){
  if(balance(r)<item[2])return false;
  r.owned.push(id);
  if(id==='heart')r.lives=r.lives.map(n=>n===0?0:n+1)
 }
 if(suits[id])r.suit=id;
 return true
}
function completeRoom(r,i,w){
 const before=earned(r),prior=trophies(r),oldRank=rank(r).index;
 const guarded=chapters[i].guards.length>0;
 const clean=r.lives[i]===maxLives(r);
 r.scores[i]=Math.max(r.scores[i],w.donuts);
 if(guarded&&clean&&!w.alarmed)r.quiet[i]=true;
 if(guarded&&!w.dashes)r.walker=true;
 if(clean&&w.evaded)r.escaped=true;
 if(r.lives[i]===1)r.closeCall=true;
 r.lives[i]=maxLives(r);
 r.rescued[i]=false;
 const restored=r.lives[i+1]===0;
 if(restored){r.lives[i+1]=maxLives(r);r.rescued[i+1]=false}
 r.next=(i+1)%chapters.length;
 return {gain:earned(r)-before,medals:trophies(r).filter(a=>!prior.includes(a)),restored,promoted:rank(r).index>oldRank}
}
function loseLife(r,i){
 r.lives[i]=Math.max(0,r.lives[i]-1);
 r.next=availableStart(r,i);
 return r.lives[i]===0
}

;
// A little pizzicato chase in swing time, played by Web Audio.
const music = (() => {
 let ctx, out, next=0, beat=0, enabled=true;
 function wake(){
  if(!window.AudioContext) return;
  if(!ctx){
   ctx=new AudioContext();
   out=ctx.createGain(); out.connect(ctx.destination); out.gain.value=enabled?.42:0;
  }
  if(ctx.state==='suspended')ctx.resume().catch(()=>{});
 }
 function note(midi,when,duration,volume,type='triangle',bend=0){
  if(!ctx||!enabled)return;
  const t=ctx.currentTime+when, osc=ctx.createOscillator(), env=ctx.createGain();
  osc.type=type;
  osc.frequency.value=440*2**((midi-69)/12);
  if(bend)osc.frequency.exponentialRampToValueAtTime(osc.frequency.value*2**(bend/12),t+duration);
  env.gain.setValueAtTime(.0001,t);env.gain.exponentialRampToValueAtTime(volume,t+.008);
  env.gain.exponentialRampToValueAtTime(.0001,t+duration);
  osc.connect(env);env.connect(out);osc.start(t);osc.stop(t+duration+.02);
 }
 // Two short, rough voiced bursts. Moving resonances shape the open vowel
 // and the lower, muffled tail of the bark.
 let barkBuffer;
 function makeBark(){
  const rate=24000,buffer=ctx.createBuffer(1,Math.ceil(.62*rate),rate);
  const data=buffer.getChannelData(0);
  let seed=783;
  const noise=()=>2*(seed=seed*16807%2147483647)/2147483647-1;
  function resonance(width){
   const r=Math.exp(-Math.PI*width/rate);
   let last=0,prev=0;
   return (input,hz)=>{
    const a=2*Math.PI*hz/rate;
    const s=(1-r)*Math.sin(a)*input+2*r*Math.cos(a)*last-r*r*prev;
    prev=last;last=s;return s
   }
  }
  for(const [start,duration,pitch,volume] of [[0,.255,1,1],[.31,.29,.84,.83]]){
   const low=resonance(125),mid=resonance(220),high=resonance(410);
   let phase=0,rough=0;
   for(let i=0;i<duration*rate;i++){
    const t=i/rate,u=t/duration;
    const vowel=Math.min(1,u*7)*Math.exp(-3.4*Math.max(0,u-.19));
    rough=.91*rough+.09*noise();
    const f=pitch*(102+137*vowel+19*Math.sin(2*Math.PI*32*t)+rough*88);
    phase+=f/rate;
    const pulse=Math.pow(.5+.5*Math.cos(phase*2*Math.PI),9);
    const voice=(pulse-.185)*(1+.45*Math.sin(phase*Math.PI))+noise()*(.32-.18*vowel);
    const tone=2.1*low(voice,390+385*vowel)+1.2*mid(voice,950+320*vowel)+.58*high(voice,2100);
    const env=Math.min(1,u*34)*Math.pow(1-u,1.28);
    data[Math.round(start*rate)+i]=volume*env*.86*Math.tanh(4.9*tone)
   }
  }
  return buffer
 }
 function bark(phase){
  if(!ctx||!enabled)return;
  const src=ctx.createBufferSource();
  src.buffer=barkBuffer??=makeBark();
  src.playbackRate.value=1+.1*Math.sin(phase);
  src.connect(out);src.start()
 }
 const fx={
  click:[[69,0,.09,.28],[76,.05,.1,.2]],
  donut:[[84,0,.1,.38],[91,.06,.28,.32]],
  key:[[79,0,.22,.3],[83,.08,.2,.28],[86,.16,.3,.28],[95,.21,.45,.14]],
  gate:[[44,0,.24,.32,'sawtooth',-14],[71,.05,.22,.28],[78,.13,.25,.25]],
  dash:[[62,0,.18,.35,'triangle',-31],[86,0,.13,.12,'sine',-40]],
  caught:[[62,0,.23,.23,'square',-4],[55,.15,.22,.2,'square',-4],[48,.3,.52,.25,'triangle',-15]],
  error:[[48,0,.27,.18,'sawtooth',-8]],
  win:[60,64,67,72,79,76,79,84].map((n,i)=>[n,i*.095,.52,.38])
 };
 return {
  wake,
  set(on){enabled=on;if(out)out.gain.setTargetAtTime(on?.42:0,ctx.currentTime,.015)},
  play(id,phase=0){
   if(id==='bark')return bark(phase);
   for(const args of fx[id])note(...args)
  },
  step(){
   if(!enabled||!ctx||ctx.state!=='running')return;
   if(next<ctx.currentTime) next=ctx.currentTime+.02;
   if(next>ctx.currentTime+.1)return;
   const t=next-ctx.currentTime, i=beat%8;
   const root=[38,38,43,38,46,43,45,45][beat>>3];
   const third=(root===38||root===43)?3:4;
   if(i%2===0)note(root+([0,7,12,7][i/2]),t,.31,.22,'triangle',-.8);
   if(i===2||i===6)for(const n of [third+12,19,24]) note(root+n,t,.11,.038,'square');
   const tune=[0,0,0,24,0,27,31,0,36,0,34,0,31,0,29,27,0,0,24,0,31,0,0,29,27,0,24,0,0,0,0,0][beat%32];
   if(tune)note(root+tune,t,.24,.12,'sine',-.4);
   note(i%2?97:91,t,.035,.032,'triangle',-17);
   next+=i%2?.119:.174;beat=(beat+1)%64;
  }
 };
})();

;
const canvas=document.getElementById('board');
let g=canvas.getContext('2d');
const ink='#10142b', cream='#fff5d9', yellow='#ffd42e', mint='#5af6b0', red='#ff4a60';
const tile=68, ox=62, oy=84, TAU=Math.PI*2;
const X=x=>ox+tile*(x+.5), Y=y=>oy+tile*(y+.5);
const tints={A:'#43defc',B:'#ec72ff',N:yellow};
function at(x,y,angle=0,scale=1){g.save();g.translate(x,y);g.rotate(angle);g.scale(scale,scale)}
function end(){g.restore()}
function paint(fill,stroke,width){
 if(fill){g.fillStyle=fill;g.fill()}
 if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke()}
}
function box(x,y,w,h,r,fill,stroke=ink,width=3){
 g.beginPath();g.roundRect(x,y,w,h,r);paint(fill,stroke,width);
}
function ellipse(x,y,w,h,fill,stroke=ink,width=3){
 g.beginPath();g.ellipse(x,y,w,h,0,0,TAU);paint(fill,stroke,width);
}
function dot(x,y,r,fill){ellipse(x,y,r,r,fill,null)}
function path(d,fill,stroke=ink,width=3){
 const p=new Path2D(d);
 if(fill){g.fillStyle=fill;g.fill(p)}
 if(stroke){g.lineWidth=width;g.strokeStyle=stroke;g.stroke(p)}
}
function line(x,y,u,v,c=ink,w=3){g.beginPath();g.moveTo(x,y);g.lineTo(u,v);paint(null,c,w)}
function fade(y,h,a,b){let gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,a);gr.addColorStop(1,b);return gr}
function glow(x,y,r,c){
 let gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,c);gr.addColorStop(1,c.slice(0,7)+'00');dot(x,y,r,gr)
}
function label(str,x,y,size,color=cream,outline=ink,w=5,font='Impact, Arial Black, sans-serif'){
 g.textAlign='center';g.textBaseline='middle';g.font=size+'px '+font;
 if(outline){g.strokeStyle=outline;g.lineWidth=w;g.strokeText(str,x,y)}
 g.fillStyle=color;g.fillText(str,x,y)
}
function sparkle(x,y,r,c=cream){
 at(x,y,0,r);path('M0 -1 Q.08 -.08 .82 0 Q.08 .08 0 1 Q-.08 .08 -.82 0 Q-.08 -.08 0 -1',c,null);end()
}
function keyIcon(x,y,s=1){
 at(x,y,-.75,s);
 path('M-5 -5H5V13H14V21H6V26H-5Z','#ffaf0b',ink,4);
 line(-2,0,-2,21,cream,2);
 ellipse(0,-11,14,14,yellow,ink,4);
 ellipse(0,-11,6,6,'#a75919');path('M-10 -12Q-9 -21 1 -21',null,cream,3);
 end()
}
function donut(x,y,s=1){
 at(x,y,.24,s);
 ellipse(0,2,18,16,'#d97a31');ellipse(0,-1,18,15,'#ffba61');
 path('M-16 1Q-19 -10 -6 -14Q6 -18 14 -9Q21 1 13 4Q12 11 6 10Q0 16 -7 9Q-13 10 -13 5Z','#ff79ab','#7c304c',1.7);
 ellipse(0,-2,5.8,5,'#583043','#a53950',2);
 for(let i=0;i<8;i++){g.rotate(.785);line(10,-2,12,1,[cream,'#80f8eb',yellow][i%3],2.4)}
 end()
}
// Paired views share a silhouette. Keep the pocket and prisoner ID consistent.
const poses=[
 {view:'side',dir:1},{view:'three',dir:1},{view:'front',dir:1},{view:'three',dir:-1},
 {view:'side',dir:-1},{view:'away',dir:-1},{view:'back',dir:1},{view:'away',dir:1}
];
function facing(dx,dy){return (Math.round(Math.atan2(dy,dx)*4/Math.PI)+8)%8}
function stripedTail(x,y,angle,s=1){
 at(x,y,angle,s);
 path('M1 -4Q-12 -4 -18 -15Q-26 -29 -36 -19Q-45 -10 -33 1Q-20 12 1 5Z','#b5afbc');
 path('M-35 0Q-45 -12 -35 -20Q-30 -25 -25 -21Q-34 -16 -35 0M-26 5Q-27 -7 -18 -15L-13 -9Q-19 -2 -17 7ZM-10 7Q-13 1 -8 -6L-2 -4L-3 6Z','#28243a',null);
 path('M-36 -15Q-33 -22 -26 -20',null,'#ffe5bb',2);end()
}
function ear(x,y,d,back){
 at(x,y,d*.31);
 path('M-9 4Q-11 -17 0 -14Q10 -13 9 5Z',back?'#827f96':'#b6adb0');
 if(back)path('M-6 -6Q-4 -12 1 -11',null,'#ddd5ce',2);
 else path('M-5 -1Q-4 -15 2 -9L6 -1','#652f42',null);
 end()
}
function eye(x,y,d,look,blink){
 at(x,y,d*-.16);
 if(!blink){
  ellipse(0,0,6,7.5,cream,ink,1.8);ellipse(look,.4,3,4.9,ink,null);dot(look,-1.5,1.2,'white')
 }else line(-4,1,5,1,cream,1.8);
 line(-6,-7-d*2,6,-7+d*2,ink,3);end()
}
function raccoonHead(view,blink){
 const side=view==='side',away=view==='away',rear=away||view==='back';
 if(!side)ear(-16,-13,-1,rear);
 if(!side&&!away)ear(16,-13,1,rear);
 if(side){
  path('M-22 -5Q-15 -19 -5 -18L-8 -23L3 -19L4 -23Q20 -18 20 -5L26 2Q27 13 10 16L-10 14L-27 6L-22 4L-28 0Z','#9995a5');
  path('M-16 -3Q0 -14 13 -12L22 2L-8 9L-22 3Z','#ffeccc',null);
  path('M-24 0Q-6 0 3 -7Q16 -14 21 2L15 8L1 11L-20 5L-15 4Z','#27243b',null);
  ear(-8,-13,-1,false);
  eye(12,-2,1,2,blink);
  path('M2 7Q12 0 26 1Q34 5 26 11Q17 21 1 14L-10 9L-2 10L-8 6Z','#ffe5bf',ink,2);
  path('M9 8Q16 12 25 7Q17 18 9 8',cream,ink,1.6);
  ellipse(27,2,5,3.8,ink,null);dot(28,1,1.2,'white');
  return
 }
 path('M-24 -3 Q-21 -19 -4 -18L-9 -23L3 -19L4 -23L11 -17Q22 -13 24 -4L30 2L25 3L28 7Q10 17 3 18Q-11 17 -28 9L-24 6L-30 4Z','#a49fac');
 if(rear){
  path('M-25 3L-11 6L-16 1Q0 10 17 0L12 6L25 3L21 10Q0 22 -21 11Z','#65627b',null);
  path('M-18 10L-7 11L-11 7L0 11L10 7L7 11L19 10Q2 21 -18 10','#efe1ca',null);
  path('M-17 -9L-11 -13L-12 -9L-3 -14',null,'#d4cdd0',2.4);
  if(away){
   path('M13 -12Q22 -11 25 -1L29 5L13 13L5 12L14 8L10 5L17 3Z','#ffe6ca',null);
   path('M15 -7L22 -7L27 2L14 7L18 1L13 2Z',ink,null);
   ellipse(21,-2,3.2,5,cream,null);dot(23,-3,2.2,ink);
   ellipse(28,1,3.5,2.9,ink,null);dot(29,0,1,cream);
   ear(8,-12,1,true)
  }
  return
 }
 const turn=view==='three'?1:0;
 path('M-26 3Q-18 -15 -7 -11L0 -6L10 -12Q20 -13 26 4Q14 15 1 17Q-9 16 -26 3','#ffeccc',null);
 path('M-26 2Q-11 -13 -3 -6L2 -2Q6 -12 15 -9L26 2L20 3L23 6Q9 12 2 4Q-5 12 -22 6L-18 4Z','#252237',null);
 for(const d of [-1,1])eye(6*turn+d*9,-1,d,turn*2,blink);
 at(8*turn,0);
 ellipse(0,8,11,6.5,'#ffe6c1',null);
 path('M-7 9Q-1 14 8 8Q1 20 -7 9',cream,ink,1.6);
 ellipse(turn*2,4,5,3.6,ink,null);dot(turn*2+1,3,1.2,'white');
 for(const d of [-1,1]){dot(7*d,6,.8,ink);dot(9*d,8,.65,ink)}
 end()
}
function raccoon(x,y,pose,walk,time,s=1,suit=record.suit){
 const [base,arm,leg,seamColor]=suits[suit];
 const {view,dir}=poses[pose];
 const side=view==='side',rear=view==='back'||view==='away',straight=view==='front'||view==='back';
 const wave=Math.sin(time*16)*walk,bob=Math.abs(wave)*4;
 at(x,y,0,s);
 ellipse(0,9,24,8,'#090b2777',null);
 g.scale(dir,1);
 g.translate(0,-bob+Math.cos(time*4)*1.05);
 if(!rear)stripedTail(-10,-2,(straight?.34:-.17)+Math.sin(time*7)*.16,straight?.8:1);
 for(const d of [-1,1]){
  at(d*(side?3:8)+d*wave*(side?10:straight?0:5),3+d*wave*(side?2:5),d*wave*.4);
  ellipse(0,1,6,8,leg);ellipse(straight?0:2,6,7,4,'#332b40');end()
 }
 box(-14,-17,28,24,9,base);
 line(-10,3,10,3,leg,2);
 if(rear){
  box(-9,-9,18,10,2,cream,ink,1.6);
  g.save();g.scale(dir,1);label('07',0,-3,10,ink,null);g.restore()
 }else{
  const seam=straight?0:side?11:5;
  line(seam,-10,seam,3,seamColor,2);
  if(!side||dir<0)box(seam+dir*6-3.5,-8,7,5,1,cream,ink,1)
 }
 for(const d of [-1,1]){
  if(side&&d===1)continue;
  at(d*(side?4:14),-8-d*wave*3,d*.35+wave*(side?1:.48));
  ellipse(0,0,6,8,arm);ellipse(0,6,6,5,'#393044');end()
 }
 if(rear)stripedTail(0,5,(straight?-1.05:-.55)+Math.sin(time*8)*.16,straight?.75:.85);
 at(straight?0:3,-27,.05*wave+(side?-.08:0));
 raccoonHead(view,time%3.9<.09&&time>.1);
 end();end()
}
function barkBubble(q,age){
 const beat=age<.3?age:age-.3;
 const size=.94+.18*Math.sin(Math.PI*beat/.3);
 const high=Y(q.y)<135;
 at(X(q.x)+(high?(q.x>8?-68:68):0),Y(q.y)-(high?25:80),-.09,size);
 g.globalAlpha=Math.min(1,(.6-age)*10);
 path('M-34 -13 L-20 -11 L-23 -20 L-4 -15 L5 -21 L16 -14 L35 -18 L31 -5 L41 2 L29 7 L33 16 L10 13 L-1 23 L-5 13 L-31 17 L-28 7 L-40 1 L-29 -4Z',cream,ink,3);
 label('ГАВ!',0,0,21,'#cb3023',null);
 end()
}
function dog(p,time){
 const dx=Math.cos(p.angle),dy=Math.sin(p.angle),side=Math.abs(dx);
 const back=dy<-.42,profile=!back&&dy<.48;
 const wave=p.moving?Math.sin(p.stride):0;
 at(X(p.x),Y(p.y));
 ellipse(0,10,24,8,'#07092466',null);
 g.scale(dx<0?-1:1,1);
 for(let d of [-1,1])ellipse(10*d,7+4*d*wave,8,6,'#343249');
 g.translate(0,-Math.abs(wave)*2+Math.sin(time*4)*.75);
 box(-17,-20,34,26,9,'#3155a5');
 box(-16,-4,32,6,2,ink);
 if(back){
  box(-11,-12,22,7,2,'#182b5a',ink,1);
  for(let j=-7;j<=7;j+=7)line(j,-10,j,-8,cream,2);
  path('M-5 2Q-11 11 0 10Q8 9 6 3Q4 0 1 4','#bd7648',ink,2);
 }else box(side*8-4,-4,8,6,1,yellow,ink,1.5);
 for(let d of [-1,1]){
  ellipse(17*d,-6-wave*d*3,6,10,'#284680');
  ellipse(18*d,-1-wave*d*3,6,6,'#be7953')
 }
 // Place the torch behind the head when the guard looks away.
 function torch(){
  at(side*21+(1-side)*(dx<0?-14:14),dy*10-5,Math.atan2(dy,side));
  box(-7,-4,16,8,2,'#42526d',ink,2);
  path('M6 -4L14 -7V7L6 4Z','#273856',ink,2);
  ellipse(14,0,3.5,7,p.mode==='chase'?'#ff7561':'#fff2a3',ink,2);
  glow(17,0,13,p.mode==='chase'?'#ff675caa':'#fff39aa3');end()
 }
 if(back)torch();
 at(side*2,dy*2,.055*side);
 ellipse(0,-23,21,18,'#b66740');
 if(back){
  // Rear sprite. The ears, nape, cap seam and strap slide as the head turns.
  path('M-16 -20Q-14 -10 0 -9Q14 -10 16 -20Q8 -13 0 -17Q-9 -13 -16 -20','#e5a164',null);
  path('M-10 -22Q-2 -18 8 -22M-7 -16Q-1 -13 6 -16',null,'#874630',1.8);
  for(let d of [-1,1]){
   at(17*d-4*side,-30,-d*.38);
   path('M-6 -4Q0 -10 6 -4Q9 7 2 10Q-6 9 -6 -4','#79402e',ink,2.6);
   end()
  }
  path('M-20 -31Q-24 -43 -13 -48Q0 -55 13 -48Q24 -43 20 -31Q0 -25 -20 -31','#305eb4');
  path('M-18 -34Q0 -30 18 -34L18 -29Q0 -25 -18 -29Z','#182642',ink,2);
  at(-side*13,0);
  path('M1 -50Q-2 -43 0 -35',null,'#142d66',2);
  box(-6,-34,12,5,2,'#8296bf',ink,1.6);dot(-2,-32,1,ink);dot(2,-32,1,ink);
  end();ellipse(0,-51,4,2.4,'#527cd2',ink,2);
 }else if(profile){
  ellipse(-13,-28,8,11,'#753c32');
  ellipse(10,-25,8,9,cream,ink,2);dot(13,-25+dy*4,3,ink);
  line(1,-34,17,-29,ink,3.5);
  path('M4 -21Q30 -26 27 -12Q25 -2 6 -6Q-3 -9 4 -21','#efb384');
  path('M5 -14L21 -11M10 -13L12 -18L15 -12',cream,ink,2);
  ellipse(24,-21,6,5,ink,null);dot(26,-22,1.4,'white');
  path('M-19 -33Q-27 -47 -5 -51L15 -48Q22 -44 19 -35Z','#2955ab');
  path('M-19 -34L19 -37L30 -31L9 -30Z','#293049');
  line(-13,-36,16,-38,yellow,2);
  path('M10 -46L17 -48L20 -44L16 -38L11 -40Z',yellow,ink,1.7);
 }else{
  at(6*side,0);
  for(let d of [-1,1]){
   at(18*d-6*side,-31,-d*.25);ellipse(0,1,6,10,'#763e35');end();
   ellipse(8*d,-25,7,8,cream,ink,2);dot(side*2+8*d,-24+2*dy,3,ink);
   line(d*2,-29,d*14,-34,ink,3)
  }
  ellipse(0,-13,17,10,'#f1b688');
  path('M-16 -10Q-12 -22 0 -18Q14 -22 16 -11Q13 -7 0 -12Q-6 -8 -16 -10','#fcd0a0',ink,2);
  path('M-12 -9L-10 -15L-7 -10M8 -10L11 -15L12 -9',cream,ink,1.4);
  ellipse(0,-20,7,5,ink,null);dot(2,-21,1.5,'white');
  path('M-18 -34Q-30 -42 -13 -47L1 -52L19 -46Q29 -42 18 -34Z','#2955ab');
  path('M-18 -34Q2 -38 20 -35L24 -32Q9 -28 -18 -34','#293049');
  line(-16,-36,18,-37,yellow,2);
  path('M-5 -45L2 -48L9 -45Q9 -37 2 -36Q-5 -37 -5 -45',yellow,ink,1.7);
  end()
 }
 end();
 if(!back)torch();
 end()
}
function scenery(t,x,y){
 at(X(x),Y(y));
 if(t==='#'){
  box(-34,-35,68,69,3,'#253559',ink,3);
  box(-34,-45,68,60,3,fade(-45,60,'#6886b1','#435887'),ink,3);
  line(-31,-42,31,-42,'#9cbad7',3);
  line(-31,12,31,12,'#364773',4);
  line(-32,20,32,20,'#475384',2);
  line(0,21,0,33,ink,2);
  for(let i of [-25,25]){dot(i,-36,3,'#2e426c');dot(i,-37,1.4,'#b3c6d8')}
  path('M-29 7L-19 -3M-22 8L-16 2',null,'#7891ba',2);
 }else if(t==='C'){
  box(-31,-33,62,63,5,'#84432a');box(-31,-40,62,58,4,'#e79746');
  box(-24,-33,48,44,0,'#a55932','#703821',2);
  for(let i of [-10,1])line(-24,i,24,i,'#512c2e',2);
  path('M-26 5L18 -35L26 -27L-19 12Z','#ffb55b','#552d25',2);
  line(-26,-37,25,-37,'#ffdb83',3);
  for(let i of [-25,25])for(let j of [-34,12,24])dot(i,j,2,ink);
  if((x+y)%2) {at(10,-7,.15);box(-11,-7,22,14,1,cream,'#944121',1);label('↑↑',0,-1,13,ink,null);end()}
 }else if(t==='D'){
  box(-31,-37,62,65,6,'#354264');box(-29,-40,58,58,6,'#e7dfbe');
  box(-22,-35,44,18,7,cream,'#867c84',2);box(-29,-12,58,34,4,'#549197');
  line(-27,-8,27,-8,'#93d7ce',4);line(-18,18,-13,6,'#31717c');
  for(let i of [-1,1])box(i*27-3,4,6,26,2,'#9aa8bd',ink,2);
  line(-27,7,27,7,ink,6);line(-27,6,27,6,'#92aaba',2);
 }else if(t==='W'){
  box(-32,-40,64,68,4,'#adbfd5');box(-32,-41,64,13,3,'#ebf6fc');box(-26,-24,22,8,2,'#52658a',ink,2);
  dot(22,-20,5,ink);dot(22,-20,3,mint);
  ellipse(0,6,20,18,'#667795');ellipse(0,6,15,13,'#293c6b');
  path('M-11 7Q-5 2 2 7T12 6Q5 21 -8 15Z','#72bde4',null);
  dot(-6,0,3,cream);
 }else if(t==='T'){
  box(-29,-32,58,60,4,'#52506a');box(-33,-41,66,56,4,'#9ba7bd');
  ellipse(-4,-14,19,17,'#e2e1d0','#485472',2);ellipse(-4,-14,14,12,'#d7782c','#975440',1.5);
  dot(-9,-18,4,'#61a34a');dot(1,-13,3,cream);line(21,-23,21,2,ink);ellipse(21,-23,4,6,cream,ink,2)
 }
 end()
}
function makeBackground(l){
 const bg=document.createElement('canvas');bg.width=canvas.width;bg.height=canvas.height;
 const original=g;g=bg.getContext('2d');g.lineJoin=g.lineCap='round';
 g.scale(bg.width/1280,bg.height/720);
 box(0,0,1280,720,0,'#0e1836',null);
 const palettes=[['#7e91ac','#8498b0'],['#827fa4','#8987ab'],['#6b9ca7','#73a6ae'],['#a68b88','#af9491'],['#8989a5','#9391a9'],['#7296b0','#7a9cb8'],['#66869a','#7090a4']];
 let seed=1729+l*389;
 const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 box(47,68,1186,644,7,'#293a61',ink,5);
 // Upper wall behind the top row leaves room for ears and caps under the HUD.
 for(let j=0;j<18;j++){
  at(65+j*68,27);
  box(-31,0,67,40,3,fade(0,40,'#364b83','#1b2849'),ink,2);
  line(-28,34,33,34,'#46608c',2);
  if(j%5===2){
   box(-24,5,52,24,4,'#121c39');
   for(let u=-16;u<26;u+=8)line(u,10,u,24,'#405076',3)
  }else for(let u of [-23,27])dot(u,9,2,'#8aa1c1');
  end()
 }
 for(let y=0;y<9;y++)for(let x=0;x<17;x++){
  at(X(x),Y(y));
  box(-34,-34,68,68,1,palettes[l][(x+y)%2],'#27365666',1.5);
  line(-32,-32,32,-32,'#ffffff26',1.7);
  if(rand()<.1)path('M-34 -12L-23 -3L-20 -6L-14 2M-23 -3L-24 4',null,'#10193838',2);
  if(rand()<.042&&chapters[l].map[y][x]==='.'){
   box(-18,-18,36,36,4,'#57637e','#334361',2);
   for(let k=-10;k<=10;k+=5)line(-11,k,11,k,'#263550',3)
  }
  for(let j=0;j<7;j++)dot(rand()*60-30,rand()*60-30,rand()*1.55,'#17264a22');
  if(rand()<.055&&chapters[l].map[y][x]==='.'){
   at(-6,4,rand()*.9-.45);
   box(-9,-6,21,26,1,'#16254a3f',null);
   box(-11,-10,21,26,1,'#d7d6bf','#54596b',1);
   for(let j=0;j<4;j++)line(-7,-5+j*4,j===3?1:6,-5+j*4,'#636984',1);
   path('M3 16L10 9V16Z','#f7f3e0','#737283',1);end()
  }
  end()
 }
 // Traces of the missing doughnut.
 if(l===0||l===1){
  const x=l===0?15:5;
  for(let j=0;j<18;j++)dot(X(x)+rand()*23-12,Y(0)+j*11,1+rand()*2,'#e6b875')
 }
 if(l===3){
  for(let j=0;j<6;j++){
   at(X(6.3+j*.82),Y(3)+(-1)**j*12,1.3+j*.07,.76);
   g.globalAlpha=.53;
   ellipse(0,4,10,8,'#b53860',null);
   for(let k=-1;k<2;k++)ellipse(k*9,-7+Math.abs(k)*3,3.8,5,'#b53860',null);
   end()
  }
 }
 // Cool light through the barred windows, with a stencilled cell number.
 at(X(l===0?3.6:2),Y(4),-.12);
 g.globalAlpha=.25;
 box(-60,-31,120,62,7,null,cream,4);
 label('Б–0'+(l+1),0,2,48,cream,null);
 end();
 g.save();g.beginPath();g.rect(62,84,1156,612);g.clip();
 for(const x of [110,780]){
  at(x,84);
  g.transform(1,0,.53,1,0,0);
  for(let i=0;i<4;i++)box(53*i,0,44,465,0,fade(0,465,'#fffbce45','#d7f4ff00'),null);
  end()
 }
 let edge=g.createRadialGradient(640,390,200,640,390,660);
 edge.addColorStop(0,'#1c398400');edge.addColorStop(1,'#0b14495e');
 box(62,84,1156,612,0,edge,null);
 for(let i=0;i<30;i++)for(let j=0;j<92;j++){
  const s=(1-i/30)**2*2.2;
  const y=86+j*7,x=64+i*7+(j%2)*3;
  dot(x,y,s,'#18245042');dot(1280-x,y,s,'#18245042')
 }
 g.restore();
 box(62,84,1156,612,0,null,ink,5);
 for(let n of [-1,1]){
  at(640+n*614,84);
  box(-18,-8,36,626,4,'#354e76');
  for(let i=0;i<9;i++)box(-16,i*68,32,65,3,'#475f89');
  for(let i of [-8,8]){line(i,2,i,610,ink,12);line(i,1,i,609,'#7185aa',7);line(i-2,2,i-2,606,'#acc6d3',2)}
  for(let i=0;i<10;i++)box(-16,i*68-4,32,9,2,'#52698d',ink,2);
  for(let i of [50,306,562]){
   box(-12,i-22,24,44,5,'#122044');
   box(-6,i-16,12,32,4,'#fcde7a','#ffaf4e',2);
   glow(0,i,145,'#ffc13565');
   line(-10,i,10,i,ink,2)
  }end();
 }
 const shade='#10173654';
 box(64,86,1152,30,0,fade(86,30,shade,'#10173600'),null);
 for(let y=0;y<9;y++)for(let x=0;x<17;x++)if('#DCWT'.includes(chapters[l].map[y][x])){
  box(X(x)-31,Y(y)-25,72,73,5,shade,null)
 }
 for(let y=0;y<9;y++)for(let x=0;x<17;x++)scenery(chapters[l].map[y][x],x,y);
 // Hazard tape on the end blocks of long walls.
 for(let y=0;y<9;y++)for(let x=0;x<17;x++){
  const row=chapters[l].map[y];
  if(row[x]==='#'&&row[x+1]==='#'&&row[x-1]!=='#'){
   at(X(x),Y(y));
   box(-33,15,66,11,1,'#232840',ink,1.5);
   for(let j=-31;j<21;j+=15)path('M'+j+' 25l6 -9h8l-6 9Z','#efb44a',null);
   end()
  }
 }
 g=original;return bg;
}
function gate(id,open){
 const c=tints[id];
 if(open){for(let i of [-1,1]){box(i*31-3,-30,6,60,2,ink);dot(i*31,0,3,c)}return}
 box(-32,-34,64,65,2,'#15182eed');
 for(let j=-24;j<=24;j+=12){line(j,-33,j,31,ink,9);line(j,-33,j,31,c,5);line(j-1,-32,j-1,30,cream,1)}
 for(let j of [-33,26])box(-34,j,68,8,1,c);
 box(-10,-15,20,21,11,null,ink,9);box(-10,-15,20,21,11,null,cream,4);
 box(-16,-4,32,21,4,c);dot(0,4,4,ink);line(0,3,0,11,ink,4)
}
function exitDoor(open){
 const c=open?mint:'#f87a5c';
 if(open)glow(0,0,70,'#64ffa97d');
 box(-31,-42,62,73,4,'#384b68');box(-25,-36,50,64,2,'#191f3b');
 if(!open)for(let j of [-18,-6,6,18])line(j,-29,j,26,'#798da4',5);
 box(-29,-42,58,17,2,c);label('ВЫХОД',0,-33,13,ink,null);
 if(open)path('M-9 17V0H-19L0 -19L19 0H9V17Z',c);
 else {box(-10,-16,20,24,9,null,ink,9);box(-10,-16,20,24,9,null,'#dedfdf',4);box(-16,-5,32,25,4,yellow);dot(0,4,4,ink);line(0,4,0,13,ink,4)}
}
function pad(id,active){
 const c=active?mint:tints[id.toUpperCase()]||yellow;
 glow(0,0,45,c+'88');
 ellipse(0,4,27,23,'#394264');ellipse(0,0,26,22,'#253456');ellipse(0,active?0:-5,21,18,c);
 label(active?'✓':id==='a'?'◆':id==='b'?'●':id,0,active?0:-5,23,ink,null,0,'Arial Black, sans-serif');
}
function laser(t,on,warning){
 at(0,0,t==='|'?0:Math.PI/2);
 for(let i of [-32,32]){box(-13,i-6,26,12,3,'#4c526b');dot(0,i,4,on||warning?red:mint)}
 if(on){g.shadowColor=red;g.shadowBlur=14;line(0,-31,0,31,'#ff194b',10);line(0,-31,0,31,'#fff0eb',4)}
 else for(let i=-26;i<=27;i+=9)dot(0,i,warning?3:2,warning?red:mint);
 end();
}


;
// The light mask is half-resolution. Characters, shadows and ink stay crisp.
const night=document.createElement('canvas');
night.width=640;night.height=360;
const mask=night.getContext('2d');
mask.scale(.5,.5);
function illuminate(x,y,r,intensity){
 const pool=mask.createRadialGradient(x,y,0,x,y,r);
 pool.addColorStop(0,'rgba(0,0,0,'+intensity+')');
 pool.addColorStop(.4,'rgba(0,0,0,'+intensity*.65+')');
 pool.addColorStop(1,'rgba(0,0,0,0)');
 mask.fillStyle=pool;mask.fillRect(x-r,y-r,2*r,2*r)
}
function lighting(w){
 const {time,p}=w,amount=record.darkness*.01;
 if(!amount)return;
 mask.globalCompositeOperation='source-over';
 mask.fillStyle='#030a32';mask.fillRect(0,0,1280,720);
 mask.globalCompositeOperation='destination-out';
 const x=X(p.x),y=Y(p.y);
 illuminate(x,y-12,215+Math.sin(time*2)*8,.93);
 for(const q of w.guards)illuminate(X(q.x),Y(q.y),96,.49);
 for(const t of w.tiles){
  if(t.gone)continue;
  const key=t.id==='K'||t.id==='E';
  illuminate(X(t.x),Y(t.y),key?116:78,key?.64:.42)
 }
 for(const u of [26,1254])for(const v of [134,390,646]){
  const flicker=.9+.04*Math.sin(v+time*6)+.03*Math.sin(time*11+u);
  illuminate(u,v,190,flicker)
 }
 for(const u of [235,905])illuminate(u,124,240,.39);
 g.save();g.globalAlpha=amount*.84;
 g.drawImage(night,0,0,1280,720);
 g.globalCompositeOperation='screen';
 for(const u of [26,1254])for(const v of [134,390,646]){
  glow(u,v,117,'#ff972c91');glow(u,v,33,'#fff7a5d8')
 }
 glow(x,y-18,99,p.dash>0?'#65faffbe':'#77caff4c');
 // Shafts of moonlight and motes in the window light.
 for(const u of [110,780]){
  at(u,84);g.transform(1,0,.53,1,0,0);
  for(let i=0;i<4;i++)box(53*i,0,44,428,0,fade(0,428,'#93d8ff5e','#5ebaff00'),null);
  for(let i=0;i<30;i++){
   const h=(i*31+time*(5+i%4))%290;
   g.globalAlpha=amount*.7*Math.sin(Math.PI*h/290)*(.65+.35*Math.sin(time*2+i));
   dot((i*53.7)%205+Math.sin(time+i)*7,h,.9+i%3*.38,'#c3eaff')
  }
  g.globalAlpha=amount*.84;end()
 }
 g.restore()
}
function motionFX(w){
 for(const f of w.fx){
  if(!f.kind)continue;
  g.save();
  if(f.kind==='ring'){
   const k=f.life/.36;
   g.globalAlpha=k*.85;
   ellipse(f.x,f.y,12+(1-k)*44,9+(1-k)*35,null,f.color,k*4)
  }else if(f.kind==='echo'){
   g.globalAlpha=.36*f.life/.16;
   raccoon(f.x,f.y,facing(f.dx,f.dy),1,f.time,1.07)
  }else{
   const k=f.life/.32;
   g.globalAlpha=k*.45;
   for(let d of [-1,0,1]){
    const drift=d*(13-k*6),back=(1-k)*15;
    dot(f.x-f.dx*back-f.dy*drift,f.y+7-f.dy*back+f.dx*drift-back*.5,
     3+(1-k)*(d?4:7),'#e3f5ff')
   }
  }
  g.restore()
 }
}
function warningGlow(w){
 if(!w.exposure&&!w.caught)return;
 const intensity=w.caught>0?Math.min(1,w.caught*2):w.exposure*(.46+.18*Math.sin(w.time*8));
 const edge=g.createRadialGradient(640,390,245,640,390,642);
 edge.addColorStop(0,'#ff194000');edge.addColorStop(1,'#ff2144bc');
 g.save();g.globalAlpha=intensity;box(0,0,1280,720,0,edge,null);g.restore()
}

;
// Small vector enamel pins shared by the wardrobe and the trophy case.
function badge(type){
 const shapes={
  lock:'<path fill="none" stroke="#cedef9" stroke-width="5" d="M10 20V14a10 10 0 0 1 20 0v6"/><rect x="5" y="16" width="30" height="21" rx="5"/><path stroke-width="4" d="M20 24v6"/>',
  key:'<path d="M19 22l12 12 4-4-3-3 3-3-5-5-3 3-4-4"/><circle cx="15" cy="14" r="10"/><circle cx="15" cy="14" r="4" fill="#25345d"/>',
  donut:'<circle cx="20" cy="20" r="16" fill="#ff8eb3"/><circle cx="20" cy="20" r="6" fill="#23375c"/><path d="M10 19l1 3m6-13 3 1m8 3 2 2m-2 12-2 2m-12-2 3 2" stroke="#fff7b7"/>',
  moon:'<path d="M27 5A16 16 0 1 0 36 25Q12 31 27 5Z"/><path d="M11 15l10 1-7 7Z" fill="#fff"/>',
  paw:'<path d="M8 30Q20 6 32 30Q33 39 20 34Q7 39 8 30Z"/><g fill="#ffd465"><ellipse cx="7" cy="17" rx="4" ry="6"/><ellipse cx="15" cy="10" rx="4" ry="6"/><ellipse cx="25" cy="10" rx="4" ry="6"/><ellipse cx="33" cy="17" rx="4" ry="6"/></g>',
  heart:'<path d="M20 35L6 21C-5 6 12 0 20 11C28 0 45 6 34 21Z" fill="#ff526c"/><path d="M9 15Q9 11 13 11" stroke="white"/>',
  shoe:'<path d="M6 9L19 7Q22 19 33 22Q38 24 36 31H6Z" fill="#65e6de"/><path d="M6 27H36M16 15H22M19 20H25"/>',
  star:'<path d="M20 2L25 13L38 15L29 24L31 37L20 31L9 37L11 24L2 15L15 13Z"/>',
  magnet:'<path d="M5 6H15V23A5 5 0 0 0 25 23V6H35V23A15 15 0 0 1 5 23Z" fill="#ff526c"/><path d="M5 6H15V14H5ZM25 6H35V14H25Z" fill="#c5eaff"/>',
  coin:'<circle cx="20" cy="20" r="17"/><circle cx="20" cy="20" r="12" stroke="#e58214"/><path d="M20 9L23 16L31 17L25 23L27 30L20 26L13 30L15 23L9 17L17 16Z" fill="#cc7718" stroke="none"/>'
 };
 return '<svg class="pin" aria-hidden="true" viewBox="0 0 40 40" fill="#ffda47" stroke="#111830" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">'+shapes[type]+'</svg>'
}
function wallet(){return badge('coin')+' '+balance(record)}
function profileTitle(){
 const tier=rank(record);
 return 'Ранг '+tier.index+' · '+tier.name+' · '+(tier.next?tier.points+' / '+tier.next+' опыта':'Максимум')
}
function medals(){
 const count=trophies(record).length;
 popup('medals',profileTitle(),'Достижения',
 '<div class="pins">'+awards.map(([,name,desc,icon,done])=>{
  const won=done(record);
  return '<div class="award '+(won?'earned':'')+'">'+badge(icon)+'<div><strong>'+name+'</strong><small>'+desc+'</small></div><em>'+(won?'✓':'+2')+'</em></div>'
 }).join('')+'</div><p class="legend">Получено '+count+' / '+awards.length+' · Каждый заработанный жетон даёт 1 ед. опыта.</p>',
 [['Магазин',shop],['Меню',title]]);
 actions.firstChild.innerHTML+=' '+wallet()
}
function shop(){
 const upgrades=goods.slice(0,3).map(([id,name,cost,desc],i)=>{
  const owned=record.owned.includes(id);
  return '<div class="perk">'+badge(['magnet','shoe','heart'][i])+'<div><strong>'+name+'</strong><small>'+desc+'</small></div>'+
   '<button data-item="'+id+'" '+(owned||balance(record)<cost?'disabled':'class="gold"')+'>'+(owned?'Есть':badge('coin')+cost)+'</button></div>'
 }).join('');
 const outfits=goods.slice(3).map(([id,name,cost])=>{
  const owned=record.owned.includes(id),active=record.suit===id;
  return '<button data-item="'+id+'" '+(active?'class="worn" disabled':!owned&&balance(record)<cost?'disabled':'')+'>'+
   '<canvas class="outfit" width="156" height="112"></canvas><strong>'+name+'</strong><small>'+(active?'Надето':owned?'Надеть':badge('coin')+cost)+'</small></button>'
 }).join('');
 popup('shop',profileTitle(),'Магазин',
  '<div class="stock"><div>'+upgrades+'</div><div class="wardrobe">'+outfits+'</div></div>'+
  '<p class="legend">Первый выход +2 · Каждый новый пончик в рекорде +1 · Достижение +2</p>',
  [['Достижения',medals],['Меню',title]]);
 $('h1').innerHTML+='<span class="wallet">'+wallet()+'</span>';
 for(const b of document.querySelectorAll('[data-item]')){
  const id=b.dataset.item,preview=b.querySelector('canvas');
  if(preview){
   const original=g;
   g=preview.getContext('2d');g.lineCap=g.lineJoin='round';
   raccoon(88,84,1,0,1,1.46,id);g=original
  }
  b.onclick=()=>{
   if(purchase(record,id)){saveGame();music.play('key');shop()}
  }
 }
}
function hearts(){
 const lives=world.remaining??record.lives[level],limit=maxLives(record);
 const w=world;
 for(let i=0;i<limit;i++){
  const full=i<lives,broken=i===lives&&w.caught>0;
  at(309+(i-(limit-1)/2)*26,36,0,broken?1+w.caught*.26:1);
  path('M0 11L-10 1C-17 -10 -5 -14 0 -7C5 -14 17 -10 10 1Z',full?'#ff4864':broken?'#ae4855':'#293551',ink,2.6);
  if(full)path('M-9 -4Q-9 -7 -6 -7',null,cream,2.4);
  if(broken)path('M0 -7L-2 -2L2 1L0 8',null,ink,2);
  end()
 }
}
function gameOver(){
 const retry=record.next;
 popup('lost','Уровень '+(level+1)+' · Жизни закончились','В карцер!',
  '<p>Гавс уже достал наручники. И пончик. На этот раз свой.</p>'+
  '<p>Пройди ещё раз уровень <b>«'+chapters[retry].title+'»</b>, чтобы вернуть жизни на уровне '+(level+1)+'.</p>'+
  '<p class="legend">Рекорды, жетоны и покупки сохранены.</p>',
  [['На уровень '+(retry+1),()=>start(retry)],['Магазин',shop],['Меню',title]])
}

;
const shifts=32;
function nights(){
 const done=record.shift;
 popup('select','Испытания · '+done+' / '+shifts,'Ночная смена',
 '<p>Пончики появляются по всей тюрьме. Собери норму за минуту и продержись до звонка. Решётки открыты, охрана на месте.</p>'+
 '<p>В каждой смене свой запас жизней. Если проиграешь, начнёшь эту смену заново. Сюжетные жизни в безопасности.</p>',
 [[done===shifts?'Ещё раз':'Начать',()=>nightStart(done%shifts)],['Уровни',choose],['Меню',title]])
}
function nightStart(n){start(1+n%6,n)}
function prepareNight(w,n){
 w.night=n;w.remaining=maxLives(record);w.open={A:true,B:true,N:true};
 w.tiles=w.tiles.filter(t=>'|-'.includes(t.id));
 w.quota=5+Math.floor(n/5);
 w.spots=[];
 chapters[level].map.forEach((row,y)=>[...row].forEach((id,x)=>{
  if(!solid(x,y)&&!'-|'.includes(id))w.spots.push({x,y})
 }));
 for(const q of w.guards){q.speed*=.88+.012*n;q.arc*=.88+.006*n}
 for(let i=0;i<4;i++)nightDrop(w)
}
function nightDrop(w){
 const options=w.spots.filter(a=>Math.hypot(a.x-w.p.x,a.y-w.p.y)>2&&
  !w.tiles.some(t=>!t.gone&&Math.hypot(t.x-a.x,t.y-a.y)<2));
 if(options.length)w.tiles.push({...options[Math.floor(Math.random()*options.length)],id:'o'})
}
function nightEnd(win){
 const w=world,n=w.night;
 if(win){
  record.shift=Math.max(record.shift,n+1);saveGame();music.play('win')
 }
 const next=win?(n+1)%shifts:n;
 popup(win?'won':'lost','Смена '+(n+1)+' / '+shifts,win?'Смена сдана!':'Не вышло!',
 '<p>Пончики '+w.donuts+' / '+w.quota+'</p><p>'+(!win?'Гавс доел всё, что осталось. Попробуй ещё раз!':next?'Завтра снова на кухню!':'Все смены пройдены! Теперь ты шеф кондитерской.')+'</p>',
 [[win&&next?'Дальше':'Ещё раз',()=>nightStart(next)],['Меню',title]])
}

;
'use strict';
const $=s=>document.querySelector(s);
const home=$('#home'), panel=$('#panel'), actions=$('#actions'), dash=$('#dash');
const touch=()=>portal.touch??(matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0&&lastTouch);
let lastTouch=false, state='home',level=0,world,stick=null,keys=new Set(),muted=false;
let priorSave;
try{
 priorSave=portal.read();
 muted=!!priorSave?.muted
}catch{}
const record=loadProgress(priorSave);
function saveGame(){
 try{portal.save({...record,muted})}catch{}
}
function change(mode){
 panel.classList.remove('preview');
 panel.querySelectorAll('i').forEach(el=>el.remove());
 keys.clear();stick=null;state=mode;
 const playing=mode==='play',cover=['home','select','help','medals','shop'].includes(mode);
 panel.dataset.mode=mode;
 home.hidden=!cover;canvas.hidden=cover;
 panel.hidden=playing||mode==='home';
 $('#stop').hidden=!playing;
 $('#screen').hidden=playing||!document.fullscreenEnabled;
 dash.hidden=!playing||!touch();
 if(!playing)music.pause?.();
 portal.change(mode,level)
}
function title(){
 $('#awards').innerHTML=badge('star');
 $('#night').innerHTML=badge('moon')+'Ночная смена <small>'+record.shift+'/'+shifts+'</small>';
 $('#shop').innerHTML='Магазин '+wallet();
 $('#start span').textContent=record.next?'Продолжить':record.scores[6]>=0?'Ещё раз':'Играть';
 $('#start').style.fontSize=$('#start span').textContent==='Играть'?'4.2cqw':'2.85cqw';
 change('home')
}
function popup(mode,sub,heading,body,buttons){
 change(mode);
 $('h3').textContent=sub;$('h1').textContent=heading;
 $('#info').innerHTML=body;actions.replaceChildren();
 buttons.forEach(([name,action],i)=>{
  const b=document.createElement('button');b.textContent=name;
  if(!i)b.className='gold';
  b.onclick=action;actions.append(b)
 });
 if(portal.ads)addOffers(mode,world)
}
function choose(){
 const total=record.scores.reduce((s,n)=>s+Math.max(0,n),0);
 const guide=total===21?'Все пончики твои! Выбирай любой уровень.':record.scores[5]>=0?'Выбери уровень и собери пропущенные пончики.':'Пройди комнату, чтобы открыть следующую.';
 const lost=record.lives.findIndex(n=>!n);
 popup('select','Собрано пончиков · '+total+' / 21','Уровни','<div id="chapters"></div><p>'+(lost<0?guide:'Чтобы вернуть жизни на уровне '+(lost+1)+', пройди уровень '+lost+' ещё раз.')+'</p><p class="legend">♥ Осталось жизней · ★ Без тревог и потерь</p>',[['Ночная смена',nights],['Назад',title]]);
 chapters.forEach((ch,i)=>{
  const b=document.createElement('button'),n=record.scores[i];
  b.title=ch.title;b.disabled=availableStart(record,i)!==i;
  b.innerHTML=(i+1)+'<small>'+(n<0&&b.disabled?badge('lock'):'●'.repeat(Math.max(n,0))+'○'.repeat(3-Math.max(n,0)))+'</small>'+
   '<small class="lifeCount">'+(record.quiet[i]?'★ ':'')+(b.disabled&&record.lives[i]?'–':'♥ '+record.lives[i])+'</small>';
  b.onclick=()=>start(i);$('#chapters').append(b);
 })
}
function instructions(){
 popup('help','Дело о пропавших пончиках','Как играть',
 '<p>Помоги еноту Пломбиру сбежать из тюрьмы. Подбери <b>золотой ключ</b> и дойди до выхода. Пончики собирай по желанию.</p>'+
 (touch()?'<p>Веди пальцем по полю и жми на молнию для рывка. Играй горизонтально.</p>':'<p><b>WASD или стрелки</b> — бег. <b>Пробел</b> — рывок через лазер. <b>P</b> — пауза.</p>')+
 '<p>Красный луч — погоня! Поимка или лазер отнимают жизнь. Потерял все <b>'+maxLives(record)+'</b> — пройди предыдущую комнату ещё раз.</p><p>Меняй жетоны за рекорды и достижения на улучшения и костюмы в магазине.</p>',[['Понятно',title]]);
}
function pause(){
 if(state!=='play')return;
 popup('pause','Уровень '+(level+1)+' · Жизни '+(world.remaining??record.lives[level])+' / '+maxLives(record),'Передышка',
 '<p>'+hint()+'</p><p>'+(touch()?'Веди пальцем по полю. Молния — рывок.':'Стрелки или WASD — бег. Пробел — рывок.')+'</p>'+
  (world.night==null?'<p class="legend">Перезапуск комнаты не возвращает потерянные жизни.</p>':'')+
  '<label class="dimmer">Затемнение<input type="range" min="0" max="100" value="'+record.darkness+'"><output>'+record.darkness+'%</output></label>',
 [['Продолжить',()=>change('play')],['Заново',()=>start(level,world.night)],['Меню',title]]);
 const slider=$('.dimmer input');
 slider.onpointerdown=()=>panel.classList.add('preview');
 slider.oninput=()=>{
  record.darkness=slider.valueAsNumber;
  $('.dimmer output').value=record.darkness+'%';
  render()
 };
 slider.onchange=saveGame
}
for(const event of ['pointerup','pointercancel','blur']){
 window.addEventListener(event,()=>panel.classList.remove('preview'))
}
function finish(){
 const w=world,final=level===6;
 const result=completeRoom(record,level,w);
 saveGame();music.play('win');
 const total=donutTotal(record);
 const prizes=result.medals.map(a=>'<span>'+badge(a[3])+a[1]+'</span>').join('');
 const summary='<div class="loot"><span>'+badge('coin')+(result.gain?'+'+result.gain:'Баланс '+balance(record))+'</span>'+prizes+'</div>'+
  (result.promoted?'<p>Новый ранг — <b>'+rank(record).name+'</b></p>':'')+
  (result.restored?'<p>Уровень '+(level+2)+' снова открыт!</p>':'');
 popup('won',final?'На свободе · '+total+' из 21 пончика':'Уровень '+(level+1)+' пройден · Пончики '+w.donuts+' / 3',
 final?'Свобода!':'Улизнули!',
 '<p>'+chapters[level].story+'</p>'+summary+'<p><b>'+(final?'Конец. Пока что.':'Дальше — '+chapters[level+1].title)+'</b></p>',
 [[final?'Уровни':'Дальше',final?choose:()=>start(level+1)],['Магазин',shop],['Меню',title]])
 for(let i=0;i<(final?105:36);i++){
  const confetti=document.createElement('i');
  confetti.style.cssText='position:absolute;pointer-events:none;width:.65cqw;height:1.2cqw;top:-5%;left:'+Math.random()*100+'%;background:'+ [mint,yellow,red,cream,'#4ea1ff'][i%5];
  panel.append(confetti);
  const fall=confetti.animate([{transform:'translate(0,0)'},{transform:'translate('+(Math.random()*24-12)+'cqw,65cqw) rotate(660deg)'}],{duration:1350+Math.random()*1750,delay:Math.random()*680});
  fall.onfinish=()=>confetti.remove();
 }
}
function audioIcon(){
 music.set(!muted&&!portal.silent&&!portal.locked);$('#sound use').setAttribute('href',muted?'#mute':'#audio');
 $('#sound').setAttribute('aria-label',muted?'Включить звук':'Выключить звук')
}
$('#sound').onclick=()=>{muted=!muted;audioIcon();saveGame();music.play('click')};
$('#screen').onclick=async()=>{
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{}
};
$('#start').onclick=()=>start(record.next);$('#select').onclick=choose;$('#help').onclick=instructions;$('#stop').onclick=pause;
$('#night').onclick=nights;$('#awards').onclick=medals;$('#shop').onclick=shop;
document.addEventListener('click',e=>{
 if(e.target.closest('button')&&!e.target.closest('#sound,#dash'))music.play('click');
},true);
document.addEventListener('pointerdown',e=>{
 music.wake();
 if(e.pointerType==='touch'){lastTouch=true;if(state==='play'&&touch())dash.hidden=false}
},true);
function coords(e){
 const rect=canvas.getBoundingClientRect();
 if(rect.height>rect.width)return {x:(e.clientY-rect.top)*1280/rect.height,y:(rect.right-e.clientX)*720/rect.width};
 return {x:(e.clientX-rect.left)*1280/rect.width,y:(e.clientY-rect.top)*720/rect.height}
}
canvas.onpointerdown=e=>{
 if(state!=='play'||stick)return;
 canvas.setPointerCapture(e.pointerId);stick={...coords(e),id:e.pointerId,dx:0,dy:0}
};
canvas.onpointermove=e=>{
 if(stick?.id!==e.pointerId)return;
 const p=coords(e),dx=p.x-stick.x,dy=p.y-stick.y,l=Math.hypot(dx,dy);
 if(l>66){stick.x=p.x-dx*66/l;stick.y=p.y-dy*66/l}
 stick.dx=l>9?dx/l:0;stick.dy=l>9?dy/l:0;
};
canvas.onlostpointercapture=e=>{if(e.pointerId===stick?.id)stick=null};
dash.onpointerdown=e=>{e.preventDefault();rush()};
const controls=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyA','KeyD','KeyW','KeyS'];
window.addEventListener('keydown',e=>{
 if(portal.adBusy){e.preventDefault();return}
 if(e.target.type==='range'&&e.code.startsWith('Arrow'))return;
 if(e.ctrlKey||e.altKey||e.metaKey)return;
 if([...controls,'Space','Escape','KeyP'].includes(e.code))e.preventDefault();
 if(e.repeat)return;
 music.wake();
 if(e.code==='Escape'||e.code==='KeyP'){
  if(state==='play')pause();else if(state==='pause')change('play');else if(state!=='home')title();
 }else if(state==='play'){
  if(e.code==='Space')rush();else keys.add(e.code)
 }else if((e.code==='Enter'||e.code==='Space')&&document.activeElement.tagName!=='BUTTON'){
  e.preventDefault();(state==='home'?$('#start'):actions.firstChild)?.click()
 }
});
window.addEventListener('keyup',e=>keys.delete(e.code));
window.addEventListener('blur',pause);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
function direction(){
 const k=i=>Number(keys.has(controls[i])||keys.has(controls[i+4]));
 let x=k(1)-k(0),y=k(3)-k(2);
 if(stick){x=stick.dx;y=stick.dy;if(Math.abs(x)<.27)x=0;if(Math.abs(y)<.27)y=0}
 const l=Math.hypot(x,y)||1;return [x/l,y/l]
}
function dashCooldown(){return record.owned.includes('sprint')?1.7:2.15}
function rush(){
 if(state!=='play')return;
 const p=world.p;
 if(p.cd>0||world.caught>0)return;
 let [dx,dy]=direction();
 if(!dx&&!dy){dx=p.dx;dy=p.dy}
 Object.assign(p,{dx,dy,cd:dashCooldown(),dash:.19});
 world.dashes++;
 p.step=0;
 music.play('dash');burst(p.x,p.y,cream,7);
}
function start(i,night){
 if(night==null){
  if(!record.lives[i])return choose();
  if(record.next!==i){record.next=i;saveGame()}
 }
 fitCanvas();
 level=i;
 const ch=chapters[i];
 const w=world={time:0,tiles:[],guards:[],open:{},donuts:0,seq:0,key:false,exposure:0,caught:0,fx:[],notice:'',noticeTime:0,walked:0,bg:makeBackground(i)};
 ch.map.forEach((row,y)=>[...row].forEach((id,x)=>{
  if(id==='S')w.spawn={x,y};
  if('oKEABNab123|-'.includes(id))w.tiles.push({id,x,y})
 }));
 w.p={...w.spawn,dx:1,dy:0,dash:0,cd:0,safe:true,step:0};
 w.dashes=0;w.alarmed=false;w.evaded=false;w.magnet=record.owned.includes('magnet');
 w.accelerationTime=1.45-.065*level;
 for(const [x,y,u,v,speed,turn=1] of ch.guards){
  const angle=Math.atan2(v-y,u-x);
  w.guards.push({x,y,u,v,a:x,b:y,speed,turn,angle,heading:angle,
   scan:0,mode:'patrol',stride:0,phase:w.guards.length*2.1,barkedAt:-10,
   reach:4.15+.21*level,arc:.64+.021*level})
 }
 if(night!=null)prepareNight(w,night);
 change('play');render()
}
function fitCanvas(){
 const scale=Math.max(1,Math.min(2,Math.ceil($('#stage').clientWidth*devicePixelRatio/1280*4)/4));
 if(canvas.width===1280*scale)return;
 canvas.width=1280*scale;canvas.height=720*scale;
 g.setTransform(scale,0,0,scale,0,0)
}
window.addEventListener('resize',()=>{
 if(!world||canvas.hidden)return;
 fitCanvas();world.bg=makeBackground(level);render()
});
function hint(){return world.night!=null?'Собери норму и продержись до звонка!':touch()&&chapters[level].touch||chapters[level].hint}
function notice(str,t=1.8){world.notice=str;world.noticeTime=t}
function burst(x,y,color,n){
 world.fx.push({kind:'ring',x:X(x),y:Y(y),life:.36,color});
 for(let i=0;i<n;i++){
  const a=Math.random()*TAU,s=45+Math.random()*125;
  world.fx.push({x:X(x),y:Y(y),vx:Math.cos(a)*s,vy:Math.sin(a)*s-55,life:.3+Math.random()*.3,color})
 }
}
function unlock(id){
 const w=world,gate=w.tiles.find(t=>t.id===id);
 w.open[id]=true;burst(gate.x,gate.y,tints[id],22)
}
function solid(x,y){
 const id=chapters[level].map[y]?.[x];
 return !id||'#DCWT'.includes(id)||('ABN'.includes(id)&&!world.open[id])
}
function blocked(x,y){
 for(let u of [-.225,.225])for(let v of [-.225,.225])if(solid(Math.round(x+u),Math.round(y+v)))return true;
 return false
}
function move(dx,dy){
 const p=world.p;
 // Slide into a narrow passage when the player just clips a corner.
 for(const axis of ['x','y']){
  const amount=axis==='x'?dx:dy,other=axis==='x'?'y':'x';
  if(!amount)continue;
  p[axis]+=amount;
  if(!blocked(p.x,p.y))continue;
  const orig=p[other],mid=Math.round(orig);
  if(!(dx&&dy)&&Math.abs(mid-orig)<.48){
   p[other]=mid;
   if(!blocked(p.x,p.y)){
    p[other]=orig+Math.sign(mid-orig)*Math.min(Math.abs(amount),Math.abs(mid-orig));
    if(blocked(p.x,p.y))p[axis]-=amount;
    continue
   }
   p[other]=orig
  }
  p[axis]-=amount
 }
}
function ray(x,y,dx,dy,range){
 // Only test the cells crossed by the ray, stopping exactly on a tile edge.
 let col=Math.round(x),row=Math.round(y);
 const sx=Math.sign(dx),sy=Math.sign(dy);
 let tx=dx?(col+sx*.5-x)/dx:Infinity,ty=dy?(row+sy*.5-y)/dy:Infinity;
 while(Math.min(tx,ty)<range){
  const distance=Math.min(tx,ty);
  if(tx<ty){col+=sx;tx+=1/Math.abs(dx)}
  else{row+=sy;ty+=1/Math.abs(dy)}
  if(solid(col,row))return distance
 }
 return range
}
function turnTo(angle,target,step){
 const diff=Math.atan2(Math.sin(target-angle),Math.cos(target-angle));
 return angle+Math.sign(diff)*Math.min(step,Math.abs(diff))
}
const turnTime=.86;
function patrol(q,dt){
 if(q.scan>0){
  q.scan=Math.max(0,q.scan-dt);
  const f=1-q.scan/turnTime;
  const aim=q.heading+q.turn*Math.PI*f*f*(3-2*f);
  if(!q.scan){
   [q.a,q.u]=[q.u,q.a];[q.b,q.v]=[q.v,q.b];
   q.heading=Math.atan2(q.v-q.y,q.u-q.x);
   q.turn*=-1
  }
  return aim
 }
 const distance=Math.hypot(q.u-q.x,q.v-q.y),step=Math.min(distance,q.speed*dt);
 q.x+=Math.cos(q.heading)*step;q.y+=Math.sin(q.heading)*step;
 q.stride+=step*5.8;
 if(step===distance){q.x=q.u;q.y=q.v;q.scan=turnTime}
 return q.heading+.24*Math.sin(world.time*2.65+q.phase)*Math.min(1,distance)
}
// A clear line of sight may be too narrow for the guard. Sweep its four corners.
function clearWalk(q,x,y){
 const dx=x-q.x,dy=y-q.y,r=Math.hypot(dx,dy);
 if(r<.00001)return true;
 for(const a of [-.225,.225])for(const b of [-.225,.225]){
  if(ray(q.x+a,q.y+b,dx/r,dy/r,r)<r)return false
 }
 return true
}
const neighbors=[[1,0],[0,1],[-1,0],[0,-1]];
function waypoint(q,x,y){
 // Walk the shortest grid route, skipping intermediate cells in open corridors.
 const sx=Math.round(q.x),sy=Math.round(q.y),tx=Math.round(x),ty=Math.round(y);
 const queue=[{x:sx,y:sy}],seen=new Set([sx+sy*17]);
 for(const node of queue){
  if(node.x===tx&&node.y===ty){
   let step=node;
   while(step.prev&&!clearWalk(q,step.x,step.y))step=step.prev;
   return step
  }
  for(const [dx,dy] of neighbors){
   const u=node.x+dx,v=node.y+dy,id=u+17*v;
   if(!solid(u,v)&&!seen.has(id)){
    seen.add(id);queue.push({x:u,y:v,prev:node})
   }
  }
 }
 return null
}
function approach(q,x,y,speed,dt){
 const direct=clearWalk(q,x,y);
 let u=x,v=y;
 if(!direct){
  if(q.viaX==null||q.destX!==x||q.destY!==y){
   const via=waypoint(q,x,y);
   if(!via)return false;
   q.viaX=via.x;q.viaY=via.y;q.destX=x;q.destY=y
  }
  u=q.viaX;v=q.viaY
 }else q.viaX=null;
 const dx=u-q.x,dy=v-q.y,d=Math.hypot(dx,dy),step=Math.min(d,speed*dt);
 if(d>.00001){
  if(q.mode!=='chase')q.angle=turnTo(q.angle,Math.atan2(dy,dx),dt*7);
  q.x+=dx*step/d;q.y+=dy*step/d;
  q.stride+=step*5.8;q.moving=true
 }
 if(step===d){q.x=u;q.y=v;q.viaX=null;return direct}
 return false
}
function beginReturn(q){
 q.mode='return';q.viaX=null
}
const hearingRadius=7.5;
function bark(source){
 const w=world;
 source.barkedAt=w.time;
 // Overlapping calls share an audio cue, but each has its own hearing radius.
 if(w.time>=(w.nextBarkSound??0)){
  music.play('bark',source.phase);w.nextBarkSound=w.time+.24
 }
 for(const q of w.guards){
  if(q.mode==='chase')continue;
  const distance=Math.hypot(source.x-q.x,source.y-q.y);
  if(distance>hearingRadius||!waypoint(q,source.x,source.y))continue;
  if(q.mode==='respond'&&w.time-q.heardAt<.6&&distance>=q.heardDistance)continue;
  if(q.mode==='patrol'){q.homeX=q.x;q.homeY=q.y}
  // Snapshot the sound source. No reference to the caller or the player's position.
  q.heardX=source.x;q.heardY=source.y;q.heardAt=w.time;q.heardDistance=distance;
  q.mode='respond';q.viaX=null
 }
}
function respond(q,dt){
 const dx=q.heardX-q.x,dy=q.heardY-q.y;
 const distance=Math.hypot(dx,dy);
 // Stop behind the first arrival in a narrow passage rather than stacking on it.
 const crowded=distance<1.8&&world.guards.some(other=>other!==q&&
  other.mode==='search'&&Math.hypot(other.x-q.x,other.y-q.y)<.96);
 const near=(distance<.78||crowded)&&clearWalk(q,q.heardX,q.heardY);
 if(near||approach(q,q.heardX,q.heardY,3.75,dt)){
  q.mode='search';q.search=3;q.stage='look';q.lookTime=0;
  q.look=near&&distance>.05?Math.atan2(dy,dx):q.angle
 }else if(world.time-q.heardAt>4)beginReturn(q)
}
function investigate(q,dt){
 q.search-=dt;
 if(q.search<=0){beginReturn(q);return}
 if(q.stage==='trail'){
  if(approach(q,q.lastX,q.lastY,3.25,dt)){
   q.stage='look';q.look=q.angle;q.lookTime=0
  }
 }else if(q.stage==='look'){
  q.lookTime+=dt;
  q.angle=q.look+1.38*Math.sin(q.lookTime*4.5)*q.turn;
  if(q.lookTime>1.36){
   // Pick a nearby passage using the last approach direction, never the hidden player.
   const x=Math.round(q.x),y=Math.round(q.y);
   let score=-Infinity;
   for(const [dx,dy] of neighbors){
    if(solid(x+dx,y+dy))continue;
    if(world.guards.some(other=>other!==q&&Math.hypot(other.x-x-dx,other.y-y-dy)<.9))continue;
    const rank=dx*Math.cos(q.look)+dy*Math.sin(q.look);
    if(rank>score){
     score=rank;q.checkX=x+dx;q.checkY=y+dy
    }
   }
   if(score>-Infinity)q.stage='check'
  }
 }else if(approach(q,q.checkX,q.checkY,2,dt)){
  q.stage='look';q.look=q.angle;q.lookTime=0
 }
}
function guardStep(q,dt){
 const p=world.p;
 q.moving=false;
 if(q.mode==='patrol'){
  q.moving=!q.scan;
  q.angle=turnTo(q.angle,patrol(q,dt),dt*6)
 }else if(q.mode==='chase'){
  // Pursue the last visible position. Refresh it only after an actual sighting.
  approach(q,q.lastX,q.lastY,3.25+level*.08+world.exposure*.97,dt)
 }else if(q.mode==='respond')respond(q,dt);
 else if(q.mode==='search')investigate(q,dt);
 else if(approach(q,q.homeX,q.homeY,q.speed,dt)){
  q.mode='patrol'
 }
 const x=p.x-q.x,y=p.y-q.y,r=Math.hypot(x,y);
 const contact=r<.69;
 const inside=r<q.reach&&x*Math.cos(q.angle)+y*Math.sin(q.angle)>r*Math.cos(q.arc);
 const visible=!p.safe&&(contact||inside)&&(!r||ray(q.x,q.y,x/r,y/r,r)>=r);
 if(visible){
  if(q.mode==='patrol'){q.homeX=q.x;q.homeY=q.y}
  q.mode='chase';q.lastX=p.x;q.lastY=p.y;
  if(!contact)q.angle=turnTo(q.angle,Math.atan2(y,x),dt*5);
  return contact?Infinity:1
 }
 if(q.mode==='chase'){
  q.mode='search';q.stage='trail';q.search=4
 }
 return 0
}
function busted(msg){
 const w=world;
 if(w.caught>0)return;
 const lost=w.night!=null?--w.remaining===0:loseLife(record,level);
 if(w.night==null)saveGame();
 for(const q of w.guards)if(q.mode!=='patrol')beginReturn(q);
 w.caught=.88;w.exposure=0;music.play('caught');burst(w.p.x,w.p.y,red,17);
 notice(msg+'   −1 ♥',1.8);
 if(lost){if(w.night!=null)nightEnd(false);else gameOver()}
}
function interact(){
 const w=world,p=w.p;
 let number=null;
 for(let t of w.tiles){
  const {id,x,y}=t,dx=Math.abs(x-p.x),dy=Math.abs(y-p.y);
  const radius=id==='o'&&w.magnet?1.04:.56;
  if(t.gone||dx>radius+.01||dy>radius+.01)continue;
  if(id==='|'||id==='-'){
   if(p.dash<=0&&laserOn()&&(id==='|'?dx:dy)<.185){busted('Ай! Хвост поджарился!');return}
   continue
  }
  const d=Math.hypot(dx,dy);
  if(d>radius||d>.56&&ray(p.x,p.y,(x-p.x)/d,(y-p.y)/d,d)<d)continue;
  if(id==='K'||id==='o'){
   t.gone=true;burst(x,y,id==='K'?yellow:'#ff9cca',16);
   if(id==='K'){w.key=true;music.play('key');notice('Ключ наш! К выходу!')}
   else{w.donuts++;music.play('donut');if(w.night!=null)nightDrop(w);else if(w.donuts===3)notice('Три из трёх! Диета с понедельника.')}
  }
  if(id==='E'){
   if(w.key){finish();return}
   notice('Сначала нужен ключ!',.75)
  }
  if('ab'.includes(id)&&!w.open[id.toUpperCase()]){
   unlock(id.toUpperCase());music.play('gate');burst(x,y,mint,14);
   notice(id==='a'?'Голубая решётка открыта!':'Сиреневая решётка открыта!')
  }
  if('123'.includes(id)&&!w.open.N){
   number=+id;
   if(w.last!==number&&number>w.seq){
    if(number===w.seq+1){
     w.seq++;music.play('gate');burst(x,y,mint,14);
     if(w.seq===3){unlock('N');notice('Код принят!')}
    }else{w.seq=0;music.play('error');notice('Не та цифра! Начни с 1.')}
   }
  }
 }
 w.last=number
}
function laserPhase(){return world.time%3.35}
function laserOn(){return laserPhase()<1.65}
function update(dt){
 const w=world,p=w.p;
 w.noticeTime-=dt;
 for(let f of w.fx){
  if(!f.kind){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=360*dt}
  f.life-=dt
 }
 w.fx=w.fx.filter(f=>f.life>0);
 if(w.caught>0){
  w.caught-=dt;
  if(w.caught<=0)Object.assign(p,w.spawn,{safe:true,cd:0,dash:0,respawn:w.time});
  return
 }
 w.time+=dt;p.cd-=dt;
 let [dx,dy]=p.dash>0?[p.dx,p.dy]:direction();
 p.walk=!!(dx||dy);
 if(p.walk){
  p.dx=dx;p.dy=dy;w.walked+=dt;
  const speed=p.dash>0?12:3.8;
  const oldX=p.x,oldY=p.y;
  move(dx*dt*speed,dy*dt*speed);
  const traveled=Math.hypot(p.x-oldX,p.y-oldY);
  p.step-=traveled;
  if(traveled>0&&p.step<=0){
   const fast=p.dash>0;
   w.fx.push({kind:fast?'echo':'dust',x:X(oldX),y:Y(oldY),dx,dy,time:w.time,life:fast?.16:.32});
   p.step=fast?.31:.55
  }
 }
 // The starting nook stays safe while the player reads the briefing.
 if(Math.hypot(p.x-w.spawn.x,p.y-w.spawn.y)>=.6||(w.night!=null&&w.time-p.respawn>1.5))p.safe=false;
 if(w.night!=null&&!p.safe&&w.begin==null)w.begin=w.time;
 if(w.begin!=null&&w.time-w.begin>=60){nightEnd(w.donuts>=w.quota);return}
 let seen=0;
 for(const q of w.guards){
  const chasing=q.mode==='chase';
  seen+=guardStep(q,dt);
  q.call=q.mode==='chase'&&w.time-q.barkedAt>=(chasing?1.65:.65)
 }
 // Resolve sightings first so a call never interrupts another guard's pursuit.
 for(const q of w.guards)if(q.call)bark(q);
 if(seen)w.alarmed=true;
 else if(w.alarmed&&w.guards.every(q=>q.mode==='patrol'||q.mode==='return'))w.evaded=true;
 w.exposure=Math.min(1,Math.max(0,w.exposure+(seen?seen/w.accelerationTime:-1.05)*dt));
 if(seen===Infinity)busted('Попался прямо в лапы!');
 else interact()
 p.dash-=dt;
}
function cone(q){
 at(X(q.x),Y(q.y));
 const a=q.angle;
 const grad=g.createRadialGradient(0,0,5,0,0,q.reach*tile);
 const chase=q.mode==='chase',search=q.mode==='search'||q.mode==='respond';
 grad.addColorStop(0,chase?'#ff4949ef':search?'#ffab42e5':'#ffffb9eb');
 grad.addColorStop(1,chase?'#ff414178':search?'#ffa23966':'#ffcd4275');
 g.beginPath();g.moveTo(0,0);
 for(let i=-52;i<=52;i++){
  const angle=a+i*q.arc/52,u=Math.cos(angle),v=Math.sin(angle);
  const r=ray(q.x,q.y,u,v,q.reach)*tile;
  g.lineTo(u*r,v*r)
 }
 g.closePath();paint(grad,chase?'#ff6373':search?'#ffc261':'#fff5a6ae',2);
 g.clip();
 glow(0,0,135,chase?'#ff534978':search?'#ffba4e92':'#fff8b99c');
 for(let i=0;i<21;i++){
  const theta=a+Math.sin(i*7.4)*q.arc*.96;
  const k=(world.time*.16+i*.618)%1;
  const d=k*q.reach*tile;
  g.globalAlpha=Math.sin(k*Math.PI)*.72;
  dot(Math.cos(theta)*d,Math.sin(theta)*d,i%2?1:1.6,cream)
 }
 end()
}
function objective(){
 const w=world;
 if(w.night!=null)return 'Смена '+(w.night+1)+' · '+Math.ceil(60-w.time+(w.begin??w.time))+' с';
 if(w.key)return 'К выходу!';
 if(level===5&&!w.open.N)return 'Нажми '+(w.seq+1)+'   ·   '+w.seq+' / 3';
 if((level===2||level===4||level===6)&&!w.open.A)return 'Голубая кнопка';
 if((level===4||level===6)&&!w.open.B)return 'Сиреневая кнопка';
 return 'Найди ключ'
}
function hud(){
 const w=world,p=w.p;
 box(0,0,1280,70,0,fade(0,70,'#253a6c','#111c40'),ink,4);
 line(0,3,1280,3,'#436198',2);
 at(48,35,-.08);box(-25,-24,50,48,9,yellow);label(level+1,0,2,33,ink,null);end();
 label(chapters[level].title.toUpperCase(),165,37,22);
 hearts();
 line(372,12,372,58,'#081636',3);
 const chasing=w.guards.some(q=>q.mode==='chase'),searching=w.guards.some(q=>q.mode==='search');
 const backup=w.guards.some(q=>q.mode==='respond');
 if(chasing||searching||backup){
  label(backup?'ПОДКРЕПЛЕНИЕ!':chasing?'ПОГОНЯ!':'ТЕБЯ ИЩУТ',507,23,22,chasing?'#ff7682':'#ffb84c');
  label(objective(),507,49,19,cream)
 }else label(objective(),507,37,28,w.key?mint:yellow);
 box(665,11,168,49,16,'#0e1837','#48608d',2);
 donut(698,35,.94);label(w.donuts+' / '+(w.quota??3),753,37,25);
 g.globalAlpha=w.key?1:.32;keyIcon(807,36,.7);g.globalAlpha=1;
 label('РЫВОК',909,28,22);
 box(856,45,106,10,5,ink,null);
 box(858,47,Math.max(0,102*(1-Math.max(p.cd,0)/dashCooldown())),6,3,p.cd<=0?mint:yellow,null);
 if(!touch()){box(977,18,113,35,7,'#354c83','#728fc7',2);label('ПРОБЕЛ',1033,37,19)}
 let text=w.noticeTime>0?w.notice:w.walked<.72?hint():'';
 if(text){
  g.font='bold 22px Arial';
  let width=g.measureText(text).width+52;
  // Move the caption only if it would cover a character's head.
  const rows=p.y>4?[104,190,278,360,678]:[678,600,516,430,104];
  const clear=cy=>![p,...w.guards].some(a=>Math.abs(X(a.x)-640)<width/2+36&&Math.abs(fieldY(Y(a.y)-27)-cy)<58);
  const cy=rows.find(clear);
  if(cy){
   box(640-width/2,cy-23,width,46,12,'#111832f5',w.caught>0?red:'#fff4cc',3);
   label(text,640,cy+1,22,cream,null,0,'Arial, sans-serif')
  }
 }
 if(stick){
  ellipse(stick.x,stick.y,53,53,'#16204866','#ffffffa0',3);
  ellipse(stick.x+stick.dx*36,stick.y+stick.dy*36,21,21,'#fffad3c0')
 }
 dash.classList.toggle('cool',p.cd>0)
}
// World coordinates keep collision and sight lines independent of screen layout.
const fieldTop=52,fieldScale=(720-fieldTop)/720;
const fieldY=y=>fieldTop+fieldScale*y;
function render(){
 const w=world,p=w.p,time=w.time;
 g.lineJoin=g.lineCap='round';
 g.save();g.translate(0,fieldTop);g.scale(1,fieldScale);
 g.drawImage(w.bg,0,0,1280,720);
 lighting(w);
 for(const q of w.guards)cone(q);
 for(const t of w.tiles){
  if(t.gone)continue;
  const {id,x,y}=t;
  at(X(x),Y(y));
  const bob=Math.sin(time*3+x)*3;
  if(id==='o'){
   glow(0,0,37,'#ff84ae68');
   ellipse(0,15,15,5,'#18152e47',null);donut(0,bob-3);
   sparkle(14,bob-14,4+3*Math.cos(time*4+x))
  }
  if(id==='K'){
   ellipse(0,19,18,5,'#18152e55',null);glow(0,0,68+bob*3,'#ffce41ee');
   for(let i=0;i<3;i++)sparkle(Math.cos(time*2+i*2.1)*32,Math.sin(time*2+i*2.1)*25,3+bob*.6);
   keyIcon(0,bob-5,1.13);sparkle(-21,bob-19,8+5*Math.sin(time*5))
  }
  if(id==='E')exitDoor(w.key);
  if('ABN'.includes(id))gate(id,w.open[id]);
  if('ab123'.includes(id))pad(id,w.open[id.toUpperCase()]||+id<=w.seq);
  if('|-'.includes(id))laser(id,laserOn(),laserPhase()>2.9);
  end()
 }
 motionFX(w);
 for(let q of w.guards){
  dog(q,time);
  const high=Y(q.y)<116;
  const signalX=X(q.x)+(high?(q.x>8?-47:47):0),signalY=Y(q.y)-(high?31:69);
  if(time-q.barkedAt<.6&&q.mode!=='return'){
   barkBubble(q,time-q.barkedAt)
  }else if(q.mode==='respond'){
   at(signalX,signalY+2*Math.sin(time*14));
   for(const y of [-6,2]){line(-9,y,0,y+5,ink,8);line(0,y+5,9,y,ink,8)}
   for(const y of [-6,2]){line(-9,y,0,y+5,yellow,4);line(0,y+5,9,y,yellow,4)}
   end()
  }else if(q.mode==='chase'||q.mode==='search'){
   const chasing=q.mode==='chase';
   label(chasing?'!':'?',signalX,signalY,33,chasing?red:yellow)
  }
 }
 const x=X(p.x),y=Y(p.y);
 if(p.dash>0){
  for(let i=1;i<5;i++){
   const u=x-p.dx*i*15,v=y-p.dy*i*15;
   line(u,v-15,u-p.dx*19,v-15-p.dy*19,cream,6-i)
  }
 }
 if(p.safe>0)glow(x,y-17,54,'#94fffbcc');
 if(w.caught>0)g.globalAlpha=.55;
 raccoon(x,y,facing(p.dx,p.dy),p.walk?1:0,time,1.07);g.globalAlpha=1;
 if(w.exposure>0){
  const v=y<155?y+19:y-71;
  box(x-31,v,62,10,4,ink,null);
  box(x-29,v+2,58*w.exposure,6,3,red,null)
 }
 for(let f of w.fx)if(!f.kind){g.globalAlpha=Math.min(1,f.life*4);sparkle(f.x,f.y,7,f.color)}
 g.globalAlpha=1;warningGlow(w);
 g.restore();
 hud()
}
let lastFrame=0;
function frame(ms){
 let dt=Math.min(.06,(ms-lastFrame)/1000);
 lastFrame=ms;
 if(state==='play'&&!portal.locked){
  music.step();
  while(dt>0&&state==='play'){const t=Math.min(dt,1/100);update(t);dt-=t}
  render()
 }
 requestAnimationFrame(frame)
}
portal.bind(locked=>{if(locked)pause();audioIcon()});
audioIcon();title();requestAnimationFrame(frame);


// Attach to a result screen only. No timer may interrupt active play.
function addOffers(mode,room){
 const ads=portal.ads;
 if(!ads||!room||level===0||(mode!=='won'&&mode!=='lost'))return;
 const i=level,primary=actions.firstChild,go=primary.onclick;
 const current=()=>world===room&&state===mode&&actions.firstChild===primary;
 primary.onclick=async e=>{
  if(portal.adBusy||!current())return;
  await ads.between();
  if(current()){
   go(e);
   if(portal.locked)pause()
  }
 };
 if(mode!=='lost'||room.night!=null||record.rescued[i]||portal.readFailed)return;
 const slot=document.createElement('div');
 slot.className='rescue';
 $('#info').append(slot);
 const button=document.createElement('button');
 button.textContent=document.documentElement.lang==='ru'?'▶ Смотреть рекламу за 1 жизнь':'▶ Watch an ad for 1 life';
 function offer(){
  ads.available().then(ok=>{
   if(ok&&current()&&slot.isConnected&&!record.rescued[i])slot.replaceChildren(button)
  })
 }
 button.onclick=async()=>{
  if(!current()||portal.adBusy||record.rescued[i]||record.lives[i]!==0)return;
  const won=await ads.reward(()=>{
   if(record.lives[i]!==0||record.rescued[i])return;
   record.rescued[i]=true;
   record.lives[i]=1;record.next=i;
   saveGame();portal.flush()
  });
  if(!current())return;
  if(won&&record.lives[i]===1){
   start(i);
   if(portal.locked)pause()
  }else{
   slot.textContent=document.documentElement.lang==='ru'?'Ролик не засчитан. Можно пройти предыдущий уровень.':'No reward. You can replay the previous level.';
   setTimeout(()=>{if(current())offer()},3000)
  }
 };
 offer();
 // The mobile SDK can finish loading while this panel is already open.
 portal.refreshOffer=()=>{if(current()&&!button.isConnected)offer()}
}

})();