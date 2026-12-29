const MAIL='winslo25@gmail.com';
/* Studio WIN page: stretching type, works, the page of one work, forms */
{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion: reduce)').matches,touch=matchMedia('(hover: none)').matches;
/* works. f = [file, width, height, 1 = only on the work page]; add or replace a project here */
const WORKS=[{"id":"xmas","name":"Eobuba Films","kind":"AI 캐릭터 영상","g":"ai brand","year":"2026","client":"신협","role":"AI 영상 제작","tool":"","share":"","text":"신협 캐릭터 어부바가 산타와 운동선수가 되는 AI 영상 두 편입니다.","note":"","f":[["xmas.mp4",1280,720],["w/xmas-9.webp",1600,900],["w/sports-8.webp",1158,651],["w/xmas-3.webp",1600,900],["w/sports-4.webp",1158,651],["w/xmas-1.webp",1600,900],["w/sports-0.webp",1158,651]]},{"id":"byul","name":"Gangnam Pop-up","kind":"타이포 모션그래픽","g":"motion brand","year":"2026","client":"bhc","role":"타이포 모션그래픽","tool":"","share":"","text":"bhc 강남 팝업스토어 LED 화면에 쓴 타이포 모션그래픽입니다. bhc 글자가 별로 바뀌고 별이 터지며 BYULHANA CHICKEN이 되었다가 다시 bhc로 모입니다. 이어서 맛을 나타내는 짧은 단어가 튀고 늘어나며 화면을 채웁니다. 가로형과 세로형 등 매장마다 다른 디스플레이에 맞춰 화면을 구성했습니다.","note":"","f":[["wallc.mp4",1248,728],["w/byul-8.webp",1248,728],["w/byul-3.webp",1248,728],["w/byul-13.webp",1024,768,1]]},{"id":"santa","name":"Santa Landing","kind":"AI 크리스마스 패러디","g":"ai short","year":"2026","client":"","role":"AI 영상 제작","tool":"","share":"","text":"산타의 썰매가 공항 활주로에 내려앉는 순간을 구경하던 사람이 휴대폰으로 찍은 것처럼 만든 패러디 영상입니다.","note":"","f":[["santa.mp4",720,1280],["w/santa-0.webp",675,1200],["w/santa-1.webp",675,1200],["w/santa-2.webp",675,1200],["w/santa-3.webp",675,1200],["w/santa-4.webp",675,1200],["w/santa-5.webp",675,1200],["w/santa-6.webp",675,1200]]},{"id":"eleven","name":"ELEVEN","kind":"AI 애니메이션","g":"ai short","year":"2026","client":"","role":"AI 영상 제작","tool":"","share":"","text":"평범하던 서울에 정체 모를 재난이 시작되는 AI 애니메이션입니다.","note":"","f":[["w/eleven-0.webp",1230,692],["w/eleven-1.webp",1230,692],["w/eleven-2.webp",1230,692],["w/eleven-3.webp",1230,692],["w/eleven-4.webp",1230,692]]},{"id":"dalldal","name":"Dalldal Law","kind":"AI 숏폼","g":"ai short","year":"2026","client":"법제처","role":"AI 상황 재연, 자막, 모션","tool":"생성형 AI, CG 합성","share":"","text":"법제처가 새로 시행되는 법령을 소개하는 AI 숏폼입니다. 법이 필요한 상황을 짧은 이야기로 재연하고, 여러 장면에서 같은 인물이 이어지도록 AI로 만든 뒤 자막과 그래픽으로 핵심을 짚었습니다.","note":"","f":[["w/dalldal-4.webp",719,1280],["w/dalldal-1.webp",584,1042],["w/dalldal-2.webp",584,1042],["w/dalldal-3.webp",584,1042],["w/dalldal-5.webp",719,1280]]},{"id":"bhc","name":"Season Promotion","kind":"매장과 웹 모션","g":"motion","year":"2025–2026","client":"bhc","role":"모션","tool":"","share":"","text":"신메뉴를 알리는 모션 작업입니다.","note":"","f":[["chili.mp4",1400,652],["tok.mp4",1280,720],["w/bhc-3.webp",1920,1080],["w/bhc-4.webp",508,764]]},{"id":"eobuba","name":"Eobuba Gallery","kind":"AI 타이틀 시리즈","g":"ai brand","year":"2025","client":"신협","role":"AI 이미지와 영상, 타이틀 합성","tool":"Nano Banana, Kling, After Effects","share":"","text":"신협의 캐릭터 어부바를 명화 속 인물로 바꾼 AI 타이틀 시리즈입니다. 편마다 소개하는 그림의 색과 붓질에 맞춰 캐릭터를 다시 그리고, 그림 속에서 직접 움직이도록 영상으로 만들어 타이틀과 합성했습니다.","note":"시리즈 최대 조회수 8.5만 회","f":[["w/eobuba-0.webp",930,522],["w/eobuba-1.webp",930,522],["w/eobuba-2.webp",930,522],["w/eobuba-4.webp",1200,675]]},{"id":"shincine","name":"Shin Cine","kind":"금융범죄 예방 시리즈","g":"brand","year":"2025","client":"신협","role":"편집과 기획, 타이틀, 모션, 색보정","tool":"After Effects, Illustrator, Photoshop","share":"90%","text":"보이스피싱과 대출 사기를 드라마와 강의 패러디로 풀어낸 시리즈입니다. 핵심 대응법은 큰 글자로 남겼습니다.","note":"금융감독원 우수 사례 선정, KTX 전국 송출","f":[["w/shincine-0.webp",1200,598],["w/shincine-1.webp",1200,626],["w/shincine-2.webp",1200,597],["w/shincine-3.webp",1200,598],["w/shincine-4.webp",848,423],["w/shincine-5.webp",872,490]]},{"id":"hanjeon","name":"KEPCO ON","kind":"정보 전달 캠페인","g":"brand","year":"2025","client":"한국전력","role":"타이틀, 모션과 CG, 색보정","tool":"After Effects, Illustrator","share":"80%","text":"모바일 전기요금 청구서로 바꾸는 방법을 브이로그처럼 보여 줍니다. 신청 화면은 단계별 그래픽으로 정리했습니다.","note":"조회수 17만 회, 좋아요 2.1천 개","f":[["w/hanjeon-0.webp",1920,1080],["w/hanjeon-1.webp",842,474],["w/hanjeon-2.webp",842,474]]},{"id":"relay","name":"Care Relay","kind":"정책 캠페인","g":"brand","year":"2025","client":"성평등가족부","role":"타이틀, 모션과 CG, 색보정","tool":"After Effects, Illustrator","share":"80%","text":"아이돌봄서비스를 착, 딱, 싹 세 낱말로 소개합니다. 글자를 사람이 이어받으며 장면이 넘어갑니다.","note":"댓글 644개, 공유 250회 이상","f":[["w/relay-0.webp",1920,1080],["w/relay-1.webp",848,478],["w/relay-2.webp",848,478],["w/relay-3.webp",848,478],["w/relay-4.webp",842,474],["w/relay-5.webp",842,474]]},{"id":"escape","name":"Disaster Escape","kind":"어린이 안전 교육","g":"motion","year":"2025","client":"학교안전공제회","role":"캐릭터 애니메이션, 인포그래픽","tool":"","share":"","text":"비가 많이 올 때 지킬 일을 캐릭터와 퀴즈로 알려 줍니다.","note":"","f":[["w/escape-0.webp",1030,580],["w/escape-1.webp",1030,580],["w/escape-2.webp",1030,580]]},{"id":"mart","name":"Policy Mart","kind":"정책 숏폼","g":"short","year":"2025","client":"성평등가족부","role":"비주얼 디자인, 자막 연출","tool":"","share":"비주얼 디자인 100%","text":"정책을 파는 마트라는 설정으로 많은 정보를 빠르게 전합니다.","note":"","f":[["w/mart-0.webp",720,1279],["w/mart-1.webp",720,1279],["w/mart-2.webp",720,1279],["w/mart-3.webp",720,1279]]},{"id":"festival","name":"Grand Festival","kind":"타이포 모션 숏폼","g":"short motion","year":"2025","client":"중소벤처기업부","role":"비주얼 디자인, 타이포 모션","tool":"","share":"비주얼 디자인 100%","text":"코리아 그랜드 페스티벌의 혜택을 글자의 움직임으로 하나씩 보여 줍니다.","note":"","f":[["w/festival-0.webp",720,1279],["w/festival-1.webp",720,1279],["w/festival-2.webp",720,1279],["w/festival-3.webp",720,1279],["w/festival-4.webp",720,1279]]},{"id":"faces","name":"Stolen Faces","kind":"피해지원 안내","g":"brand","year":"2025","client":"성평등가족부","role":"비주얼 디자인, 종합편집","tool":"","share":"","text":"배우 최원영이 피해지원 제도를 안내하는 영상입니다.","note":"","f":[["w/faces-0.webp",1156,650],["w/faces-1.webp",1156,650]]},{"id":"level","name":"Escape Level Up","kind":"어린이 안전 교육","g":"motion","year":"2025","client":"학교안전공제회","role":"모션, 인포그래픽","tool":"","share":"","text":"재난 대처법을 픽셀 게임과 체험 이야기로 알려 줍니다.","note":"","f":[["w/level-0.webp",1156,650],["w/level-1.webp",1156,650]]},{"id":"roulette","name":"Life ON Roulette","kind":"이벤트 숏폼","g":"short motion","year":"2025","client":"신협","role":"비주얼 디자인, 이벤트 UI 모션","tool":"","share":"비주얼 디자인 100%","text":"라이프ON 앱의 룰렛 이벤트에 참여하는 방법을 보여 줍니다.","note":"","f":[["w/roulette-0.webp",720,1280],["w/roulette-1.webp",720,1280],["w/roulette-2.webp",720,1280],["w/roulette-3.webp",720,1280],["w/roulette-4.webp",720,1280]]},{"id":"csi","name":"Real Case CSI","kind":"교육 시리즈","g":"motion","year":"2024","client":"IBK기업은행","role":"연출, 타이틀, 모션과 CG, 색보정","tool":"After Effects, Illustrator, Photoshop","share":"90%","text":"고객 응대 사례를 수사물처럼 풀어낸 직원 교육 영상입니다. 타이틀과 자막, 정리 화면을 한 세트로 디자인했습니다.","note":"","f":[["w/csi-0.webp",833,469],["w/csi-1.webp",962,540],["w/csi-2.webp",1072,602],["w/csi-3.webp",1072,602]]},{"id":"ibkid","name":"IBK Digital ID","kind":"서비스 안내","g":"motion","year":"2024","client":"IBK기업은행","role":"인포그래픽 모션","tool":"","share":"","text":"디지털 본인인증 서비스를 그림과 짧은 문장으로 안내합니다.","note":"","f":[["w/ibkid-0.webp",1030,580],["w/ibkid-1.webp",1030,580],["w/ibkid-2.webp",1030,580]]},{"id":"check","name":"Check I Contact","kind":"CS 교육 시리즈","g":"motion","year":"2024","client":"IBK기업은행","role":"연출, 타이틀, 모션, 색보정","tool":"After Effects, Illustrator","share":"","text":"고객을 맞을 때 놓치기 쉬운 것을 짚어 주는 직원 교육 시리즈입니다. 글자 아이에 눈을 달아 캐릭터로 만들었습니다.","note":"","f":[["w/check-0.webp",482,271],["w/check-1.webp",482,271],["w/check-2.webp",833,469],["w/check-3.webp",482,271],["w/check-4.webp",537,302]]},{"id":"closeup","name":"CloSe UP","kind":"사내 캠페인","g":"brand","year":"2024","client":"IBK기업은행","role":"타이틀, 모션, 색보정","tool":"","share":"","text":"은행에서 만나는 순간을 담은 캠페인입니다.","note":"","f":[["w/closeup-0.webp",992,558],["w/closeup-1.webp",992,558],["w/closeup-2.webp",992,558]]},{"id":"login","name":"CS Login","kind":"브이로그 시리즈","g":"motion","year":"2024","client":"IBK기업은행","role":"타이틀, 모션, 색보정","tool":"","share":"","text":"영업점의 하루를 컴퓨터 창 모양 그래픽과 함께 따라가는 브이로그입니다.","note":"","f":[["w/login-0.webp",1156,650]]},{"id":"ten","name":"Ten Years of Work-Study","kind":"기념 숏폼","g":"short motion","year":"2023","client":"고용노동부","role":"비주얼 디자인, 모션","tool":"","share":"비주얼 디자인 100%","text":"일학습병행제 10년의 성과를 아이콘과 시간 순서로 정리했습니다.","note":"","f":[["w/ten-0.webp",720,1279],["w/ten-1.webp",720,1279],["w/ten-2.webp",720,1279],["w/ten-3.webp",720,1279],["w/ten-4.webp",720,1279]]},{"id":"sb","name":"SB Hanaro ID","kind":"앱 서비스 가이드","g":"motion","year":"2022","client":"SB저축은행","role":"디자인, 모션과 CG","tool":"After Effects, Illustrator","share":"80%","text":"생체 인증 과정을 지문 모양과 앱 화면의 움직임으로 설명합니다.","note":"기존 가이드 영상 대비 조회수 2.1배","f":[["w/sb-0.webp",1920,1080],["w/sb-1.webp",920,448],["w/sb-2.webp",920,448],["w/sb-3.webp",872,426],["w/sb-4.webp",720,351],["w/sb-5.webp",690,337]]},{"id":"kisa","name":"IoT Security","kind":"제도 안내","g":"motion","year":"2021","client":"한국인터넷진흥원","role":"인포그래픽 모션","tool":"","share":"","text":"IoT 보안인증이 무엇이고 어떤 절차로 받는지 설명합니다.","note":"","f":[["w/kisa-0.webp",516,291],["w/kisa-1.webp",516,291],["w/kisa-2.webp",516,291]]},{"id":"yu","name":"YU Life","kind":"유학생 안내","g":"motion","year":"2021","client":"영남대학교","role":"인포그래픽 모션","tool":"","share":"","text":"유학생이 알아야 할 학교생활을 그림으로 안내합니다.","note":"","f":[["w/yu-0.webp",516,291],["w/yu-1.webp",516,291],["w/yu-2.webp",516,291]]},{"id":"five","name":"Five Rules","kind":"감염병 예방 안내","g":"motion","year":"2020","client":"보건복지부","role":"인포그래픽 모션","tool":"","share":"","text":"코로나19 초기에 상황별 행동 수칙을 알린 영상입니다.","note":"","f":[["w/five-0.webp",1030,580],["w/five-1.webp",1030,580],["w/five-2.webp",1030,580]]},{"id":"earth","name":"Everyday Greenhouse","kind":"캐릭터 애니메이션","g":"motion","year":"2018","client":"환경부","role":"애니메이션, 인포그래픽","tool":"","share":"","text":"샤워와 출근 같은 하루의 습관이 온실가스를 얼마나 줄이는지 두 캐릭터로 비교합니다.","note":"","f":[["w/earth-0.webp",848,477],["w/earth-1.webp",848,477],["w/earth-2.webp",848,477],["w/earth-3.webp",1030,580],["w/earth-4.webp",848,477]]}];
const W=id=>WORKS.find(w=>w.id===(id==='sports'?'xmas':id)),pic=w=>w.f.filter(f=>!f[0].endsWith('mp4')&&!f[3]).map(f=>f[0]);
const still=()=>calm||window.WIN?.still();
const frame=s=>`<span class="flip"><img src="${s}" loading="lazy" alt=""></span>`;
const seen=(el,on,off,m='0px')=>new IntersectionObserver(e=>e.at(-1).isIntersecting?on():off(),{rootMargin:m}).observe(el);
/* planning: seven shapes become a timeline, an audience and a website. [x, y, w, h, corner] on a 12 by 9 grid */
{const P=$('plan'),bar=P.previousElementSibling,tabs=[...bar.children],says=[...P.nextElementSibling.children];
 const SET=[[[0,0,3.75,4.9,22],[4.12,0,3.75,4.9,22],[8.25,0,3.75,4.9,22],[0,5.7,4.6,1.05,40],[4.9,5.7,7.1,1.05,40],[1.7,7.1,6.4,1.05,40],[0,0,.07,9,4]],
  [[3.9,2.4,4.2,4.2,400],[.5,.7,2.2,2.2,400],[9.1,3.9,2.4,2.4,400],[8.3,.4,1.5,1.5,400],[1.1,6.1,1.9,1.9,400],[4.1,.05,1.1,1.1,400],[7.9,7.5,.7,.7,400]],
  [[0,5.75,3.75,2.1,22],[4.12,5.75,3.75,2.1,22],[0,1.15,12,4.2,26],[8.25,5.75,3.75,2.1,22],[0,0,2.6,.75,40],[9.4,0,2.6,.75,40],[0,8.25,2.8,.75,40]]];
/* the shapes: where each one was, where it goes, and when it set out. Roundness is a share of the shorter side, so a circle turns into a card evenly */
 const C=P.firstElementChild,g=C.getContext('2d'),M=1.3,rnd=a=>[a[0],a[1],a[2],a[3],Math.min(1,a[4]*.72/33/(Math.min(a[2],a[3])/2))];
 const HUE=[[['#1c1f6e',0],['#5b5be0',.28],['#a99cff',.46],['#3a47c9',.64],['#1a1d5c',1]],[['#0b0b0d',0],['#3b3d44',.24],['#dfe4ea',.4],['#26272c',.52],['#0c0c0f',.72],['#8d6a4f',1]],[['#0d5a4c',0],['#23a583',.28],['#a6dc3c',.5],['#4f9f2c',.7],['#0c4a3f',1]]],DARK=['10,10,60,.75','0,0,0,.8','0,40,20,.7'],GLOW=['100,90,240,',0,'120,190,60,'];
 let from=SET[0].map(rnd),to=from,t0=-1e4,ring=0,ring0=0,raf=0,seenIt=false,U=0,even=0;
 const ease=u=>u<=0?0:u>=1?1:1-Math.pow(1-u,4),lerp=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u);
 const now=(i,n)=>{const e=n-t0-i*35;/* the big three change shape. The small ones close where they are and open where they belong, so nothing crosses */
  if(i>2){const s=ease(e/300),v=ease((e-330)/520),q=e<330?from[i]:to[i],z=e<330?(q[5]??1)*(1-s):v,b=q.slice(0,5);if(i===6&&q[2]<.3){b[1]+=b[3]*(1-z)/2;b[3]*=z}else{b[0]+=b[2]*(1-z)/2;b[1]+=b[3]*(1-z)/2;b[2]*=z;b[3]*=z}b[5]=z;if(i===6&&!k&&!calm&&e>=330)b[0]=lerp([b[0]],[11.93],Math.max(0,Math.min(1,(n-t0-900)/2300)))[0];return b}
  const b=lerp(from[i],to[i],ease(e/820));if(i===6&&!k&&!calm)b[0]=lerp([b[0]],[11.93],Math.max(0,Math.min(1,(n-t0-900)/2300)))[0];return b};
 const path=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
 const paint=n=>{g.setTransform(U,0,0,U,M*U,M*U);g.clearRect(-M,-M,12+2*M,9+2*M);const hair=1/(U/D_);
  const o=ring0+((k===1?1:0)-ring0)*ease((n-t0)/700);ring=o;if(o>.01){g.lineWidth=hair;g.strokeStyle=`rgba(255,255,255,${.22*o})`;for(const d of[3.48,5.52]){g.beginPath();g.arc(6,4.5,d*(.6+.4*o),0,7);g.stroke()}}
  const L=[0,1,2,3,4,5,6].map(i=>now(i,n)),u=.5-.5*Math.cos(n/9000*Math.PI);
  L.forEach((b,i)=>{const c=GLOW[i%3];if(!c||i===6||b[2]<.02||b[3]<.02)return;const z=b[5]??1;const x=b[0]+b[2]/2,y=b[1]+b[3]/2,R=1;g.save();g.translate(x,y);g.scale(b[2]/2+1.5,b[3]/2+1.5);const q=g.createRadialGradient(0,0,.2,0,0,R);q.addColorStop(0,`rgba(${c}${.3*z})`);q.addColorStop(1,`rgba(${c}0)`);g.fillStyle=q;g.fillRect(-1,-1,2,2);g.restore()});
  L.forEach((b,i)=>{const[x,y,w,h]=b;if(w<.02||h<.02)return;const r=Math.min(w,h)/2*b[4];path(x,y,w,h,r);if(i===6){g.fillStyle='#fff';g.fill();return}
   const W2=w*2.4,H2=h*2.4,ox=x-1.4*w*u,oy=y-1.4*h*(.2+.6*u),l=(W2*.819+H2*.574)/2,cx=ox+W2/2,cy=oy+H2/2,q=g.createLinearGradient(cx-.819*l,cy-.574*l,cx+.819*l,cy+.574*l);HUE[i%3].forEach(([c,p])=>q.addColorStop(p,c));g.fillStyle=q;g.fill();
   g.save();g.clip();let e=g.createLinearGradient(0,y+h-Math.min(h,1.7),0,y+h);e.addColorStop(0,`rgba(${DARK[i%3].replace(/[^,]+$/,'0')})`);e.addColorStop(1,`rgba(${DARK[i%3]})`);g.fillStyle=e;g.fillRect(x,y,w,h);
   g.translate(x+w*.26,y+h*.08);g.scale(w*.6,h*.46);e=g.createRadialGradient(0,0,0,0,0,1);e.addColorStop(0,'rgba(255,255,255,.34)');e.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=e;g.fillRect(-1,-1,2,2);g.restore();
   path(x+hair/2,y+hair/2,w-hair,h-hair,Math.max(0,r-hair/2));e=g.createLinearGradient(0,y,0,y+h);e.addColorStop(0,'rgba(255,255,255,.55)');e.addColorStop(Math.min(1,.5/h),'rgba(255,255,255,.16)');e.addColorStop(1,'rgba(255,255,255,.14)');g.strokeStyle=e;g.lineWidth=hair;g.stroke()})};
 let D_=1;const fit=()=>{const w=P.clientWidth;if(!w)return;D_=Math.min(devicePixelRatio||1,2.5);U=w/12*D_;const a=Math.round((12+2*M)*U),b=Math.round((9+2*M)*U);if(C.width!==a||C.height!==b){C.width=a;C.height=b}paint(calm?1e9:performance.now())};
 const loop=n=>{raf=0;if(!seenIt||calm)return;if(n-t0<3400||(even=!even))paint(n);raf=requestAnimationFrame(loop)};
 let k=0,q=0,shown=false;const put=n=>{const T=performance.now();if(shown&&n===k&&!calm){if(shown===1){t0=T-1000;shown=2}return}shown=shown||1;if(U){from=to.map((_,i)=>{const b=now(i,T),z=b[5];if(z===undefined)return b;if(z<.02)return[...to[i].slice(0,5),0];return[b[0]+b[2]*(1-1/z)/2*(i===6&&b[2]<.3?0:1),b[1]+b[3]*(1-1/z)/2,i===6&&b[2]<.3?b[2]:b[2]/z,b[3]/z,b[4],z]});ring0=ring}k=n;P.dataset.k=n;to=SET[n].map(rnd);t0=calm?-1e4:T;if(calm){from=to;ring0=n===1?1:0}if(U&&calm)paint(1e9);tabs.forEach((t,i)=>{t.setAttribute('aria-selected',i===n);t.tabIndex=i===n?0:-1});says.forEach((s,i)=>{s.classList.toggle('on',i===n);s.setAttribute('aria-hidden',i!==n)})};put(0);
 const pick=i=>{put(i);clearInterval(q);bar.classList.remove('run')};tabs.forEach((t,i)=>{t.addEventListener('click',()=>pick(i));t.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:2}[e.key];if(d){e.preventDefault();pick((i+d)%3);tabs[k].focus()}})});
 if(calm)put(2);fit();new ResizeObserver(fit).observe(P);new IntersectionObserver(e=>{seenIt=e.at(-1).isIntersecting;if(seenIt&&!raf)raf=requestAnimationFrame(loop)}).observe(P);if(!calm)new IntersectionObserver((e,o)=>{if(e.at(-1).isIntersecting){if(q)return;put(k);bar.classList.add('run');q=setInterval(()=>put((k+1)%3),5200)}else{clearInterval(q);q=0;bar.classList.remove('run')}},{threshold:.35}).observe(P)}
/* campaign: six stills that hold still. [work, picture] */
$('row').innerHTML=['xmas-7','eobuba-0','shincine-5','csi-0','hanjeon-0','byul-8','check-0','escape-0','relay-0','closeup-0','earth-1','sb-0','level-0','ibkid-0','faces-0','five-0','yu-0','bhc-3','login-0','kisa-0'].map(s=>[s.split('-')[0],s]).map(([id,s])=>{const w=W(id);return`<a href="#${id}" data-work="${id}">${frame(`w/${s}-s.webp`)}<span class="tale"><b lang="en">${w.name}</b><span>${w.client}, ${w.kind}</span><span>${w.text.split('. ')[0].replace(/[.]?$/,'.')}</span></span></a>`}).join('');
/* short forms: every still is fixed, the whole strip drifts. drag to move it, it waits under the pointer */
{const st=$('phones'),LINE='dalldal-2 ten-4 santa-0 festival-0 mart-0 dalldal-5 roulette-2 ten-3 dalldal-1 festival-2 santa-1 roulette-1 ten-1 mart-2'.split(' '),one=off=>LINE.map(k=>{const id=k.split('-')[0],w=W(id);return`<a href="#${id}" data-work="${id}" draggable="false" ${off?'aria-hidden="true" tabindex="-1"':''}><img src="w/${k}-s.webp" width="480" height="853" loading="lazy" alt=""><b lang="en">${w.name}</b><span class="meta">${w.client||w.kind}</span></a>`}).join('');
 if(calm){st.innerHTML=one();st.closest('.shorts').classList.add('calm')}else{st.innerHTML=one()+one(1);
 let x=0,v=1,to=1,push=0,on=false,last=0,hold=null,moved=0;let ww=0;const W2=()=>ww||(ww=st.children[LINE.length].offsetLeft-st.children[0].offsetLeft);addEventListener('resize',()=>{ww=0});
 const step=t=>{if(!on)return;const d=Math.min(50,t-last)/1000;last=t;v+=(to-v)*Math.min(1,d*4);if(!hold){x-=(innerWidth>720?30:20)*v*d;x+=push*d;push*=Math.exp(-d*3)}const w=W2();x=((x%w)-w)%w;st.style.transform=`translate3d(${x.toFixed(2)}px,0,0)`;requestAnimationFrame(step)};
 seen(st,()=>{if(!on){on=true;ww=0;st.style.willChange='transform';last=performance.now();requestAnimationFrame(step)}},()=>{on=false;st.style.willChange='auto'},'200px 0px');
 st.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')to=0});st.addEventListener('pointerleave',()=>{to=1});
 st.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')){to=v=0;push=0;x=-Math.max(1,e.target.offsetLeft-24);st.parentNode.scrollLeft=0}});st.addEventListener('focusout',()=>{to=1});
 st.addEventListener('pointerdown',e=>{if(e.button)return;hold={x:e.clientX,y:e.clientY,t:e.timeStamp};moved=0;push=0});
 addEventListener('pointermove',e=>{if(!hold)return;const d=e.clientX-hold.x,q=Math.max(1,e.timeStamp-hold.t);if(e.pointerType==='touch'&&!hold.go){if(Math.abs(e.clientY-hold.y)>Math.abs(d)&&Math.abs(e.clientY-hold.y)>4)return void(hold=null);if(Math.abs(d)<8)return;hold.go=1;hold.x=e.clientX;return}x+=d;moved+=Math.abs(d);push=push*.6+d/q*1000*.4;hold={x:e.clientX,y:e.clientY,t:e.timeStamp,go:1};if(moved>6)st.classList.add('held')});
 const drop=()=>{hold=null;st.classList.remove('held')};addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
 st.addEventListener('click',e=>{if(moved>6&&e.detail){e.preventDefault();e.stopPropagation()}},true)}}
/* a small loop beside each skill, drawn here in the colours of the page: what the skill does, three seconds, no stills */
{const box=$('does'),T=3000,TAU=Math.PI*2,mod=x=>x-Math.floor(x),cl=x=>Math.max(0,Math.min(1,x)),io=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},rnd=i=>mod(Math.sin(i*127.1+3.7)*43758.5453),there=(p,a,b,c,d)=>io((p-a)/(b-a))*(1-io((p-c)/(d-c)));
 const orb=(g,x,y,r,A,B,C)=>{const f=g.createRadialGradient(x-r*.35,y-r*.45,r*.05,x,y,r);f.addColorStop(0,A);f.addColorStop(.45,B);f.addColorStop(1,C);g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()},chrome=['#a9a9a9','#7d7d7d','#242424'],violet=['#a9a9a9','#7d7d7d','#242424'],green=['#e4ffb0','#5fb03a','#0b3b30'];
 const draw={
  /* scattered points find a picture and let it go again */
  ai(g,w,h,p){const s=Math.max(3.2,h/9),n=Math.ceil(w/s),m=Math.ceil(h/s),k=there(p,.08,.45,.72,1);for(let i=0;i<n;i++)for(let j=0;j<m;j++){const x=(i+.5)*s,y=(j+.5)*s,q=i*31+j,u=rnd(q),f=mod(u+p*2),noise=u*u*(.35+.65*Math.abs(Math.sin(TAU*f)));
    const c=h*1.9,cx=(Math.floor(x/c)+.5)*c,d=Math.hypot(x-cx,y-h*.5)/(h*.46),lit=cl(1-Math.hypot(x-cx+h*.16,y-h*.32)/(h*.72)),o=Math.floor(x/c)%3,on=cl(k*1.7-u*.7),v=d<1?.22+lit*.95:.05,a=noise*(1-on)*.8+v*on;
    const col=on>.4&&d<1?[169,169,169]:[169,169,169];g.fillStyle=`rgba(${col[0]},${col[1]},${col[2]},${Math.min(1,a).toFixed(3)})`;const z=s*(.34+.5*Math.min(1,a));g.fillRect(x-z/2,y-z/2,z,z)}},
  /* one ball, eased from key to key, with the frames it left behind */
  motion(g,w,h,p){const r=h*.3,at=t=>{t=mod(t);const k=t<.5?io(t/.42):1-io((t-.5)/.42);return h*.62+k*(w-h*1.24)},y=h*.5;g.strokeStyle='rgba(169,169,169,.3)';g.lineWidth=1;g.beginPath();g.moveTo(h*.62,y);g.lineTo(w-h*.62,y);g.stroke();
    for(let i=9;i>0;i--){const x=at(p-i*.013);if(Math.abs(x-at(p))<1)continue;g.globalAlpha=.42*(1-i/10);g.strokeStyle='#a9a9a9';g.beginPath();g.arc(x,y,r,0,TAU);g.stroke()}g.globalAlpha=1;
    const v=Math.min(.42,Math.abs(at(p+.004)-at(p-.004))/h*.55);g.save();g.translate(at(p),y);g.scale(1+v,1-v*.5);orb(g,0,0,r,...chrome);g.restore()},
  /* a pen sets its points, pulls the handles, and the line fills out into the stroke of a letter */
  title(g,w,h,p){const n=Math.max(4,Math.round(w/(h*.62))|0),m=h*.42,s=(w-m*2)/n,A=[...Array(n+1)].map((_,i)=>[m+i*s,h*(i%2?.74:.26)]),dr=there(p,.02,.42,.86,1),fat=there(p,.4,.62,.7,.86),c=s*(.5+.16*Math.sin(TAU*p)),
    path=()=>{g.beginPath();g.moveTo(...A[0]);for(let i=1;i<=n;i++)g.bezierCurveTo(A[i-1][0]+c,A[i-1][1],A[i][0]-c,A[i][1],...A[i])},L=(w+h*n*.35)*1.05;g.lineJoin=g.lineCap='round';
    g.save();g.setLineDash([L*dr,L*2]);const f=g.createLinearGradient(0,0,w,0);f.addColorStop(0,'#6e6e6e');f.addColorStop(.5,'#a9a9a9');f.addColorStop(1,'#6e6e6e');if(dr>.002){g.strokeStyle=f;g.lineWidth=1.4+Math.min(h*.3,s*.5)*fat;path();g.stroke()}g.restore();
    const o=1-fat*.85,z=Math.max(3,h*.12);g.globalAlpha=o;A.forEach((q,i)=>{const v=cl(dr*1.15*(n+1)-i);if(!v)return;const l=c*.62*v;g.strokeStyle='rgba(169,169,169,.6)';g.lineWidth=1;g.beginPath();g.moveTo(q[0]-l,q[1]);g.lineTo(q[0]+l,q[1]);g.stroke();g.fillStyle='#a9a9a9';for(const d of[-l,l]){g.beginPath();g.arc(q[0]+d,q[1],z*.34,0,TAU);g.fill()}g.fillRect(q[0]-z/2,q[1]-z/2,z,z)});g.globalAlpha=1},
  /* columns stand up one after another and a line reads their tops */
  info(g,w,h,p){const n=Math.max(6,Math.round(w/(h*.55))),s=w/n,top=i=>h*(.9-.72*(.25+.75*rnd(i+11))*(.55+.45*i/n)),k=i=>.16+.84*there(p,.02+.3*i/n,.3+.3*i/n,.78,.98),P=[];for(let i=0;i<n;i++){const y=h-(h-top(i))*k(i),x=i*s+s*.18,f=g.createLinearGradient(0,y,0,h);const v=i%4===2;f.addColorStop(0,v?'#a9a9a9':'#6f6f6f');f.addColorStop(1,'#262626');g.fillStyle=f;g.beginPath();g.roundRect(x,y,s*.64,h-y+4,[s*.16,s*.16,0,0]);g.fill();P.push([x+s*.32,y-h*.1])}
    const e=cl((p-.3)/.36)*(n-1),o=1-io((p-.76)/.14);if(e>0&&o>0){g.globalAlpha=o;g.strokeStyle='#a9a9a9';g.lineWidth=Math.max(1,h*.045);g.lineJoin='round';g.beginPath();P.forEach((q,i)=>{if(i<=e)i?g.lineTo(...q):g.moveTo(...q)});const i=Math.floor(e),z=e-i,A=P[i],B=P[Math.min(n-1,i+1)],x=A[0]+(B[0]-A[0])*z,y=A[1]+(B[1]-A[1])*z;g.lineTo(x,y);g.stroke();g.fillStyle='#a9a9a9';g.beginPath();g.arc(x,y,h*.075,0,TAU);g.fill();g.globalAlpha=1}},
  /* a light runs through, breaks into sparks, and the sparks come home */
  vfx(g,w,h,p){const c=w*.5,y=h*.5,b=Math.sin(Math.PI*cl((p-.22)/.7)),o=there(p,-.2,-.1,.2,.34)+there(p,.8,.96,1.2,1.3);g.globalCompositeOperation='lighter';const N=Math.round(70+w*.35);for(let i=0;i<N;i++){const a=rnd(i)*TAU,d=rnd(i+400),R=(.25+d)*b,x=c+Math.cos(a+b*.5)*w*.6*R,z=y+(rnd(i+700)*2-1)*h*.5*Math.min(1,R*1.3),r=h*(.012+.034*rnd(i+90));g.fillStyle=i%5===0?`rgba(110,110,110,${.9*b})`:i%3?`rgba(140,140,140,${.85*b})`:`rgba(169,169,169,${.95*b})`;g.beginPath();g.arc(x,z,r,0,TAU);g.fill()}
    const s=io((p-.12)/.3),q=Math.sin(Math.PI*s),f=g.createLinearGradient(c-w*.55*s-1,0,c+w*.55*s+1,0);f.addColorStop(0,'rgba(169,169,169,0)');f.addColorStop(.5,`rgba(169,169,169,${.95*q})`);f.addColorStop(1,'rgba(169,169,169,0)');g.fillStyle=f;g.fillRect(0,y-h*.03,w,h*.06);const l=g.createRadialGradient(c,y,0,c,y,h*1.5);l.addColorStop(0,`rgba(169,169,169,${.34*q})`);l.addColorStop(1,'rgba(169,169,169,0)');g.fillStyle=l;g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over';if(o>0){g.globalAlpha=Math.min(1,o);orb(g,c,y,h*.3,...violet);g.globalAlpha=1}},
  /* the same picture before and after the grade, with the line between them moving */
  color(g,w,h,p){const at=.5-.38*Math.cos(TAU*p),X=w*at,pic=on=>{const f=g.createLinearGradient(0,0,w,h*.6);(on?['#101010','#4a4a4a','#8f8f8f','#a9a9a9','#5a5a5a','#141414']:['#3c3c3c','#474747','#525252','#565656','#4c4c4c','#404040']).forEach((c,i,a)=>f.addColorStop(i/(a.length-1),c));g.fillStyle=f;g.fillRect(0,0,w,h);const y=g.createLinearGradient(0,0,0,h);y.addColorStop(0,'rgba(169,169,169,.12)');y.addColorStop(.5,'rgba(255,255,255,0)');y.addColorStop(1,'rgba(0,0,0,.5)');g.fillStyle=y;g.fillRect(0,0,w,h)};pic(true);g.save();g.beginPath();g.rect(X,0,w-X,h);g.clip();pic(false);g.restore();g.fillStyle='#a9a9a9';g.fillRect(X-1,0,2,h);g.beginPath();g.arc(X,h*.5,h*.13,0,TAU);g.fill()}};
 const S=[...box.querySelectorAll('i')].map((i,n)=>{const k=i.dataset.f,c=document.createElement('canvas');c.className='flip loop';c.dataset.k=k;c.setAttribute('aria-hidden','true');i.replaceWith(c);return{c,g:c.getContext('2d'),n,k}});
 const size=()=>S.forEach(s=>{const d=Math.min(3,devicePixelRatio||1);s.w=s.c.clientWidth;s.h=s.c.clientHeight;s.d=d;s.c.width=Math.round(s.w*d);s.c.height=Math.round(s.h*d)});
 const paint=t=>S.forEach(s=>{if(!s.w)return;s.g.setTransform(s.d,0,0,s.d,0,0);s.g.clearRect(0,0,s.w,s.h);draw[s.k](s.g,s.w,s.h,mod(t/T+s.n*.17))});
 /* thirty pictures a second are enough at this size, and only while the lines are on the screen */
 let id=0,last=0,on=false;const run=t=>{if(!on)return;id=requestAnimationFrame(run);if(t-last<30)return;last=t;paint(t)};
 window.LOOPS=paint;size();paint(1400);document.fonts&&document.fonts.ready.then(()=>{size();paint(1400)});new ResizeObserver(()=>{size();if(!on)paint(1400)}).observe(box);
 seen(box,()=>{if(on||calm)return;on=true;id=requestAnimationFrame(run)},()=>{on=false;cancelAnimationFrame(id)})}
/* the portrait: fine points write WIN, gather into the face and open into the photograph. Plays once */
{const f=$('face'),im=f.querySelector('img'),c=f.querySelector('canvas'),g=c.getContext('2d'),A=660,B=1056,S=6;c.width=A*1.6;c.height=B*1.6;g.scale(1.6,1.6);let D=[];
 const cl=t=>Math.max(0,Math.min(1,t)),io=t=>t<.5?4*t*t*t:1-Math.pow(2-2*t,3)/2;
 const TONE=[[169,156,255],[232,236,242],[166,220,60]];
 const build=()=>{const o=document.createElement('canvas');o.width=A;o.height=B;const q=o.getContext('2d',{willReadFrequently:true});q.drawImage(im,0,0,A,B);const p=q.getImageData(0,0,A,B).data;
  q.clearRect(0,0,A,B);q.fillStyle='#fff';q.font='600 100px Anybody';try{q.fontVariationSettings='"wdth" 130'}catch(e){}const z=100*A*.94/q.measureText('WIN').width;q.font=`600 ${z}px Anybody`;q.textBaseline='middle';q.fillText('WIN',A*.03,B*.17);const t=q.getImageData(0,0,A,B).data,w=[];
  for(let y=0;y<B;y+=3)for(let x=0;x<A;x+=3)if(t[(y*A+x)*4+3]>128)w.push([x,y]);
  for(let y=S/2;y<B;y+=S)for(let x=S/2;x<A;x+=S){const i=((y|0)*A+(x|0))*4,l=(p[i]*.3+p[i+1]*.59+p[i+2]*.11)*p[i+3]/255;if(l<16)continue;const s=w[Math.random()*w.length|0],n=s[0]/A;D.push({x,y,l:l|0,sx:s[0]+Math.random()*3,sy:s[1]+Math.random()*3,c:TONE[n<.45?0:n<.6?1:2],d:.28*(y/B)+Math.random()*.22,b:(Math.random()-.5)*150})}};
 const draw=t=>{g.clearRect(0,0,A,B);const inn=cl(t/.5),end=cl((t-1.2)/.42);im.style.opacity=end;g.globalAlpha=1-end;
  for(const e of D){const a=cl(inn*1.6-e.sx/A*.6);if(!a)continue;const k=io(cl((t-.48-e.d*.5)/.66)),h=Math.sin(k*Math.PI)*e.b,r=2.6*a+(e.l/255)*2*k,m=e.c;g.fillStyle=`rgb(${m[0]+(e.l-m[0])*k|0},${m[1]+(e.l-m[1])*k|0},${m[2]+(e.l-m[2])*k|0})`;g.fillRect(e.sx+(e.x-e.sx)*k+h-r/2,e.sy+(e.y-e.sy)*k-r/2,r,r)}g.globalAlpha=1};
 const done=()=>{f.classList.remove('draw');im.style.opacity='';g.clearRect(0,0,A,B);D=[]};
 let near=false;const play=()=>{let t=0,p=0;const go=n=>{const s=Math.min(.1,(n-(p||n))/1000);p=n;if(near||t<.48)t+=s;if(t>=1.65)return done();draw(t);requestAnimationFrame(go)};requestAnimationFrame(go)};
 if(!calm){f.classList.add('draw');let ready;const prep=()=>ready||(im.loading='eager',ready=Promise.all([im.decode(),document.fonts.load('600 100px Anybody')]).then(build));new IntersectionObserver((e,o)=>{if(!e.at(-1).isIntersecting)return;o.disconnect();prep().catch(()=>{})},{rootMargin:'150% 0px'}).observe(f);new IntersectionObserver((e,o)=>{if(!e.at(-1).isIntersecting)return;o.disconnect();prep().then(play).catch(done)},{threshold:.03}).observe(f);new IntersectionObserver((e,o)=>{if(!e.at(-1).isIntersecting)return;o.disconnect();near=true},{threshold:.2}).observe(f)}}
/* loops play while visible */
{const on=new Set(),all=()=>[...on,...document.querySelectorAll('video[autoplay]')];
 /* a phone that saves power refuses film: the same loop comes as a moving picture instead */
 const swap=v=>{if(!v.dataset.loop||v.nextElementSibling?.classList.contains('loop-img'))return;const i=new Image();i.className='loop-img';i.alt='';i.src=v.dataset.loop;v.after(i);v.addEventListener('playing',()=>i.remove(),{once:true})};
 const go=v=>{if(still()||document.hidden||!v.paused||!v.isConnected)return;if(v.error){v.load()}v.muted=true;v.play().catch(e=>{if(e.name==='NotAllowedError')swap(v)})};
 const wake=()=>all().forEach(go);
 /* once a second: start what was refused, load again what stands still */
 setInterval(()=>{if(document.hidden||still())return;for(const v of all()){if(v.paused||v.error){go(v);continue}if(v.at===v.currentTime){if((v.stuck=(v.stuck||0)+1)>4){v.stuck=0;v.load();go(v)}}else v.stuck=0;v.at=v.currentTime}},1000);
 document.addEventListener('visibilitychange',wake);['pageshow','pointerup','touchend'].forEach(n=>addEventListener(n,wake,{passive:true}));
 document.querySelectorAll('[data-loop]').forEach(v=>{seen(v,()=>{v.preload='auto'},()=>{},'150% 0px');seen(v,()=>{on.add(v);go(v)},()=>{on.delete(v);v.pause()},'20% 0px')})}
/* index with a preview beside the pointer */
document.querySelectorAll('#index [data-who]').forEach(d=>{const c=d.dataset.who.replace(/&amp;/g,'&').split('|');
 d.innerHTML=WORKS.filter(w=>w.client?c.includes(w.client):!d.dataset.who).map(w=>`<a href="#${w.id}" data-work="${w.id}"><b lang="en">${w.name}</b><span>${w.client||w.kind}</span></a>`).join('');const g=d.closest('.grp'),b=g.firstElementChild,o=g.querySelector('.orgs').cloneNode(true);b.dataset.n=d.children.length;o.classList.add('in');d.prepend(o)});
{const m=matchMedia('(max-width:720px)'),f=()=>document.querySelectorAll('#index .grp>button').forEach(b=>{b.disabled=b.dataset.n==='0'&&!m.matches;if(b.disabled){b.setAttribute('aria-expanded','false');b.nextElementSibling.inert=true}});f();m.addEventListener('change',f)}
document.querySelectorAll('#index .grp>button').forEach(b=>b.addEventListener('click',()=>{const on=b.getAttribute('aria-expanded')!=='true';document.querySelectorAll('#index .grp>button').forEach(x=>{if(x!==b&&innerWidth<=720)return;const o=x===b&&on;x.setAttribute('aria-expanded',o);x.nextElementSibling.inert=!o})}));
const peek=$('peek'),pim=peek.firstElementChild;let px=0,py=0,tx=0,ty=0,run=false;
const move=()=>{px+=(tx-px)*(calm?1:.4);py+=(ty-py)*(calm?1:.4);peek.style.transform=`translate(${px}px,${py}px)`;if(peek.classList.contains('on'))requestAnimationFrame(move);else run=false};
let pw=192,ph=108;const place=(x,y)=>{tx=x+18+pw>innerWidth-16?x-18-pw:x+18;ty=y-ph-14<76?y+22:y-ph-14};
const show=(a,x,y)=>{{const w=W(a.dataset.work),s=pic(w)[0],f=w.f.find(x=>x[0]===s),k=Math.min(192/f[1],150/f[2]);pw=Math.round(f[1]*k);ph=Math.round(f[2]*k);pim.src=f[0];pim.style.width=pw+'px';pim.style.height=ph+'px'}place(x,y);if(!peek.classList.contains('on')){px=tx;py=ty}peek.classList.add('on');if(!run){run=true;move()}},hide=()=>{peek.classList.remove('on')};
document.querySelectorAll('#index a').forEach(a=>{if(touch)return;a.addEventListener('pointerenter',e=>show(a,e.clientX,e.clientY));a.addEventListener('focus',()=>{if(a.matches(':focus-visible')){const r=a.getBoundingClientRect();show(a,innerWidth*.55,r.top+r.height/2)}});a.addEventListener('blur',hide)});
$('index').addEventListener('pointermove',e=>place(e.clientX,e.clientY));$('index').addEventListener('pointerleave',hide);addEventListener('scroll',()=>{if(!$('index').matches(':hover'))hide()},{passive:true});
/* the line of years draws itself */
const jobs=[...document.querySelectorAll('.job')];
/* the height with the phone's bars folded: it does not change while scrolling */
let tw=0,th=0;const tall=()=>{if(tw!==innerWidth||!touch){tw=innerWidth;th=$('stage').clientHeight||innerHeight}return th};
const drift=()=>{const H=tall();if(document.documentElement.classList.contains('is-3d'))return;jobs.forEach(j=>{const r=j.getBoundingClientRect();j.classList.toggle('in',r.top<=H*.5&&r.bottom>H*.5)});};
/* type gets wider as it arrives */
const S=[...document.querySelectorAll('[data-stretch]')];let busy=false;
const stretch=()=>{busy=false;const H=tall();for(const e of S){const r=e.getBoundingClientRect(),max=+e.dataset.stretch||130;if(r.bottom<-50||r.top>H+50)continue;const x=Math.max(0,Math.min(1,(H-r.top)/(H*(e.classList.contains('xl')?.72:.5)))),k=1-(1-x)**2;e.style.setProperty('--w',calm?max:(66+(max-66)*k).toFixed(1))}drift()};
addEventListener('scroll',()=>{if(!busy){busy=true;requestAnimationFrame(stretch)}},{passive:true});addEventListener('resize',stretch);stretch();
/* passes: the names jump to their place in the scroll */
document.querySelectorAll('.trio button').forEach((b,i)=>b.addEventListener('click',()=>window.WIN?.pass?.(i)));
/* motion: rows arrive one after another, links roll under a pointer */
document.querySelectorAll('header nav>a,header .sub>a,.about-top nav a').forEach(a=>{const t=a.textContent;a.setAttribute('aria-label',t);a.innerHTML=`<span class="roll" aria-hidden="true"><span>${t}</span><span>${t}</span></span>`});
if(0){const r=[...document.querySelectorAll('.kit>div')];r.forEach(e=>e.classList.add('wait2'));
 const o=new IntersectionObserver(l=>l.filter(x=>x.isIntersecting).forEach((x,i)=>{o.unobserve(x.target);x.target.style.setProperty('--i',i);x.target.classList.add('up');setTimeout(()=>x.target.classList.remove('wait2','up'),1900+i*70)}),{rootMargin:'0px 0px -14% 0px'});r.forEach(e=>o.observe(e))}
/* the Studio WIN track. It starts only from a sound button. It fades in and out, and rests while the page is hidden */
{const b=$('sound'),L=24;let x,g,an,src,buf,on=false,off=0,id=0,D;
 const show=()=>{b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'배경 음악 끄기':'배경 음악 켜기')};
 /* WIN sways a little with the music */
 const feel=()=>{if(!on)return;id=requestAnimationFrame(feel);an.getByteFrequencyData(D);let s=0;for(let i=1;i<9;i++)s+=D[i];window.WIN?.beat?.(s/8/255)};
 const start=async()=>{if(!x){x=new(window.AudioContext||window.webkitAudioContext)();g=x.createGain();an=x.createAnalyser();an.fftSize=512;an.smoothingTimeConstant=.72;D=new Uint8Array(an.frequencyBinCount);g.gain.value=0;g.connect(an);an.connect(x.destination)}
  clearTimeout(off);x.resume();if(!buf)buf=fetch('bgm.mp3?v=4').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(a=>new Promise((y,n)=>x.decodeAudioData(a,y,n)));
  const a=await buf;if(!on)return;if(!src){src=x.createBufferSource();src.buffer=a;src.loop=true;src.loopStart=.25;src.loopEnd=.25+L;src.connect(g);src.start(0,.25)}
  const t=x.currentTime;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(.8,t+1.6);cancelAnimationFrame(id);feel()};
 const rest=ms=>{if(!x)return;const t=x.currentTime;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(0,t+ms/1000);clearTimeout(off);off=setTimeout(()=>x.suspend(),ms+60);cancelAnimationFrame(id);window.WIN?.beat?.(0)};
 const fail=()=>{on=false;buf=null;show()},keep=v=>{try{v===undefined?0:localStorage.setItem('sound',v)}catch{}};
 b.addEventListener('click',()=>{on=!on;keep(on?'on':'off');show();
  /* a press on the button asks for sound, so it also plays when the phone is on silent */
  if(on){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}start().catch(fail)}else rest(600)});
 /* sound by itself, unless this visitor turned it off before */
 const auto=()=>{on=true;show();start().catch(fail)};
 const door=$('gate'),R_=document.documentElement;
 if(R_.classList.contains('gate')){scrollTo(0,0);if(calm)R_.classList.add('asks');fetch('bgm.mp3?v=4').catch(()=>{});
  document.addEventListener('click',e=>{if(R_.classList.contains('asks')&&!e.target.closest('#gate'))door.querySelector('.no').click()});
  const enter=loud=>{if(door.classList.contains('go'))return;door.classList.add('go');removeEventListener('scroll',past);
   if(loud!==undefined)keep(loud?'on':'off');if(loud){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}auto()}
   const asked=R_.classList.contains('asks');R_.classList.remove('gate','asks');if(asked)window.WIN?.opened?.();try{history.scrollRestoration='auto'}catch{}setTimeout(()=>door.remove(),700)},
   /* whoever scrolls on without choosing goes in quietly */
   past=()=>{if(scrollY>60)enter()};
  addEventListener('scroll',past,{passive:true});
  door.querySelector('.yes').addEventListener('click',()=>enter(true));door.querySelector('.no').addEventListener('click',()=>enter(false))}
 document.addEventListener('visibilitychange',()=>{if(!on)return;document.hidden?rest(120):start().catch(()=>{})})}
/* one work */
/* pictures of the works are ready before they are reached */
new IntersectionObserver((e,o)=>{if(!e.at(-1).isIntersecting)return;o.disconnect();document.querySelectorAll('#work img').forEach(i=>i.loading='eager')},{rootMargin:'100% 0px'}).observe($('work'));
/* bhc: the picture first, then the dark layer and the words by themselves */
if(!calm){const p=$('popup');p.style.setProperty('--o',0);p.style.setProperty('--t',0);new IntersectionObserver((e,o)=>{if(!e.at(-1).isIntersecting)return;o.disconnect();setTimeout(()=>{p.style.setProperty('--o',1);p.style.setProperty('--t',1)},250)},{threshold:.3}).observe(p)}
/* phones: the menu opens over the whole screen */
{const b=$('menu'),n=$('nav'),R=document.documentElement,rest=[document.querySelector('main'),document.querySelector('footer')];
 const w=document.querySelector('footer .ways').cloneNode(true);w.classList.add('sub');n.append(w);[...n.children].forEach((e,i)=>e.style.setProperty('--n',i));
 const set=(o,f)=>{R.classList.toggle('menu',o);R.style.overflow=o?'hidden':'';rest.forEach(e=>{if(e)e.inert=o});b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'메뉴 닫기':'메뉴 열기');if(f)b.focus({preventScroll:true})};
 b.addEventListener('click',()=>set(!R.classList.contains('menu')));
 document.querySelector('header').addEventListener('click',e=>{if(e.target.closest('a')&&R.classList.contains('menu'))set(false)});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&R.classList.contains('menu'))set(false,true)});
 matchMedia('(min-width:721px)').addEventListener('change',e=>{if(e.matches)set(false)})}
/* links to a part of the page. The browser's own jump ran while the menu was still locking the page, and it missed on phones */
document.addEventListener('click',e=>{const a=e.target.closest('#nav a[href^="#"],.about-top a[href^="#"],header>a');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;const t=$(a.getAttribute('href').slice(1));if(!t)return;e.preventDefault();
 /* Contact in the menu goes straight to the request form */
 if(t.id==='contact'){$('ask-open').click();return}
 const y=()=>t.id==='top'?0:t.getBoundingClientRect().top+scrollY-(t.matches('section')?0:innerWidth>720?120:92),far=Math.abs(y()-scrollY)>innerHeight*2.2;
 if(t.id!=='top')window.WIN?.free?.();window.SCENES?.stop();requestAnimationFrame(()=>requestAnimationFrame(()=>{const now=far||calm;scrollTo({top:y(),behavior:now?'instant':'smooth'});if(now&&!calm)document.querySelector('main').animate([{opacity:0},{opacity:1}],{duration:420,easing:'ease-out'});
  /* pictures that load on the way can move the target a little */
  setTimeout(()=>{if(Math.abs(y()-scrollY)>3&&now)scrollTo({top:y(),behavior:'instant'})},350)}))});
/* scenes: one swipe, one turn of the wheel or one key press is one scene, however hard it is */
{const R=document.documentElement,m=$('make'),J_=$('jobs'),end=$('open'),NAMES=['WIN','Wonder','Information','Narrative','Three passes'];
 const stops=()=>{const H=tall(),y=e=>Math.round(e.getBoundingClientRect().top+scrollY),j=y(J_),jh=J_.offsetHeight/3,k=y(m),L=m.offsetHeight-H;return[0,...[0,1,2].map(i=>j-H*.5+(i+.5)*jh),k+L*.5,y(end)+H*.86].map(Math.round)};
 const free=()=>calm||!R.classList.contains('is-3d')||R.classList.contains('menu')||R.classList.contains('gate')||!$('detail').hidden||!!document.querySelector('dialog[open]');
 let id=0,goal=-1,at=0;const stop=()=>{cancelAnimationFrame(id);id=0;goal=-1};
 const go=i=>{const S=stops();i=Math.max(0,Math.min(S.length-1,i));const a=scrollY,d=S[i]-a,t0=performance.now(),T=520;stop();goal=i;at=t0;
  const f=n=>{const u=Math.max(0,Math.min(1,(n-t0)/T)),k=1-Math.pow(1-u,3);scrollTo({top:a+d*k,behavior:'instant'});if(u<1)id=requestAnimationFrame(f);else{id=0;goal=-1}};id=requestAnimationFrame(f)};
 /* where the visitor stands: the scene on its way, or the nearest one behind or ahead */
 const near=()=>{const S=stops();let b=0;S.forEach((v,i)=>{if(Math.abs(v-scrollY)<Math.abs(S[b]-scrollY))b=i});return b};
 const step=d=>{const S=stops(),i=goal>=0?goal:near();let n=i+d;if(goal<0&&Math.abs(S[i]-scrollY)>tall()*.12&&(S[i]-scrollY)*d>0)n=i;go(n)};
 const inside=d=>{const E=stops().at(-1);return d>0?scrollY<E-2:scrollY<=E+2};
 /* wheel and trackpad: the first push turns the scene. What rolls on after it is the same gesture until it rests or is pushed again */
 let last=0,peak=0,low=0,turned=0,tail=false,ran=false;const feel=v=>{if(v>=peak)peak=low=v;else low=Math.min(low,v)};
 addEventListener('wheel',e=>{if(e.ctrlKey||e.defaultPrevented||free()||Math.abs(e.deltaY)<=Math.abs(e.deltaX))return;const n=performance.now(),v=Math.abs(e.deltaY)*(e.deltaMode===1?32:e.deltaMode===2?600:1),d=Math.sign(e.deltaY),rest=n-last>180;last=n;
  if(rest){tail=ran=false;peak=low=v}
  const E=stops().at(-1);
  if(!inside(d)&&!(d<0&&scrollY-v<E)){if(tail&&!rest){feel(v);if(n-turned>560&&v>low*2.2+12)tail=false;else if(n-turned<1500){e.preventDefault();return}}ran=true;return}
  if(!inside(d)||ran){/* coming up from below: rest at the first picture */e.preventDefault();ran=false;if(goal<0&&!tail){go(stops().length-1);turned=n;tail=true;peak=low=v}return}
  e.preventDefault();
  if(tail){feel(v);const again=n-turned>560&&(v>low*2.2+12||n-turned>780&&v>=peak*.8&&v>=30);if(!again)return}
  if(goal>=0&&n-turned<560)return;
  step(d);turned=n;tail=true;peak=low=v},{passive:false});
 /* a finger: the scene turns as soon as the direction is clear */
 let x0=0,y0=0,used=false,own=false;
 addEventListener('touchstart',e=>{own=e.touches.length===1&&!free();used=false;x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
 addEventListener('touchmove',e=>{if(!own||e.touches.length>1)return;const dx=e.touches[0].clientX-x0,dy=y0-e.touches[0].clientY,d=Math.sign(dy);if(!used&&(Math.abs(dx)>Math.abs(dy)||!d))return;
  if(!used&&(!inside(d)||d<0&&scrollY<4)){own=false;return}if(!e.cancelable)return;e.preventDefault();if(!used&&Math.abs(dy)>18){used=true;if(goal>=0&&performance.now()-at<300)return;step(d)}},{passive:false});
 /* keys */
 addEventListener('keydown',e=>{if(free()||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,textarea,select,[contenteditable]'))return;const d=e.key==='ArrowDown'||e.key==='PageDown'||e.key===' '&&!e.shiftKey&&!e.target.closest('button,a')?1:e.key==='ArrowUp'||e.key==='PageUp'||e.key===' '&&!e.target.closest('button,a')?-1:0;if(!d||!inside(d))return;e.preventDefault();if(goal>=0&&performance.now()-at<420)return;step(d)});
 /* anything else that leaves the page between two scenes: it settles on the nearest */
 let q=0;let held=false;addEventListener('touchstart',()=>{held=true},{passive:true});['touchend','touchcancel'].forEach(t=>addEventListener(t,()=>{held=false;set()},{passive:true}));
 const set=()=>{clearTimeout(q);q=setTimeout(()=>{if(held||goal>=0||free())return;const S=stops(),i=near();if(scrollY<S.at(-1)-2&&Math.abs(S[i]-scrollY)>6)go(i)},220)};addEventListener('scroll',set,{passive:true});
 /* where we are: eight short lines at the edge */
 const nav=document.createElement('div');nav.id='scenes';nav.setAttribute('role','group');nav.setAttribute('aria-label','장면');nav.innerHTML=NAMES.map((n,i)=>`<button type="button" lang="en" aria-label="${n}"><i></i></button>`).join('');document.querySelector('main').append(nav);
 [...nav.children].forEach((b,i)=>b.addEventListener('click',()=>{go(i)}));let was=-2;
 const mark=()=>{const S=stops(),E=S.at(-1),i=scrollY>=E-tall()*.5?-1:Math.min(4,goal>=0?goal:near());if(i===was)return;was=i;nav.classList.toggle('on',i>=0);[...nav.children].forEach((b,k)=>{b.classList.toggle('now',k===i);b.setAttribute('aria-current',k===i?'step':'false')})};addEventListener('scroll',mark,{passive:true});addEventListener('resize',mark);mark();
 window.SCENES={go,stop,stops}}
/* the four passes fade before they slide over the letters */
{const m=$('make'),p=m.querySelector('.pin');const f=()=>{const r=m.getBoundingClientRect(),H=tall(),d3=document.documentElement.classList.contains('is-3d'),o=d3?Math.max(0,Math.min(1,1-((H-r.bottom)/H-(innerWidth<=720?.06:0))/(innerWidth<=720?.2:.14),1.25-(innerWidth<=720?Math.max(0,r.top):0)/(H*.34))):1;p.style.opacity=d3?o:'';p.classList.toggle('here',o>0)};addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()}
const D=$('detail'),P=$('page');let back=null;
const swap=f=>{if(!document.startViewTransition||calm)return f();const t=document.startViewTransition(f);t.ready.catch(()=>{});t.finished.catch(()=>{})};let leaving=false;
let film=0;const fill=w=>{clearInterval(film);const n=WORKS[(WORKS.indexOf(w)+1)%WORKS.length],tall=w.f[0][2]>w.f[0][1],media=(f,a='')=>f[0].endsWith('mp4')?`<video src="${f[0]}" poster="${f[0].replace('mp4','jpg')}" muted loop playsinline ${still()?'':'autoplay'} width="${f[1]}" height="${f[2]}" ${a}></video>`:`<img src="${f[0]}" width="${f[1]}" height="${f[2]}" ${a}>`;
 D.innerHTML=`<div class="bar"><button type="button" class="text" id="d-close" lang="en" aria-label="닫기">Close</button></div>
<div class="film"><div class="view" id="d-view"></div><div class="strip">${w.f.map((f,i)=>`<button type="button" data-i="${i}" aria-label="장면 ${i+1}"><img src="${f[0].replace('mp4','jpg')}" alt=""></button>`).join('')}</div></div>
<div class="about"><h2 class="big" id="d-name" lang="en"><span>${w.name.replace(/ (?=\S+$)/,'</span> <span>')}</span></h2><div><p>${w.kind}</p><p class="ko">${w.text}</p>${w.note?`<p class="ko" style="color:#fff;margin-top:16px">${w.note}</p>`:''}</div>
<dl>${w.client?`<div><dt lang="en">Client<small lang="ko">의뢰</small></dt><dd>${w.client}</dd></div>`:''}<div><dt lang="en">Year<small lang="ko">제작</small></dt><dd>${w.year}</dd></div><div><dt lang="en">Role<small lang="ko">맡은 일</small></dt><dd>${w.role}${w.share?`<br>${w.share.length>4?w.share:'전체 과정의 '+w.share}`:''}</dd></div>${w.tool?`<div><dt lang="en">Tools<small lang="ko">도구</small></dt><dd>${w.tool}</dd></div>`:''}</dl>
<div class="sheet${tall?' p':''}">${w.f.map((f,i)=>media(f,`loading="lazy" alt="${w.name} 장면 ${i+1}"`)).join('')}</div><button type="button" class="fill" id="d-ask" lang="en" style="grid-column:1/-1;justify-self:start">Request one like this</button></div>
<a class="next" href="#${n.id}" data-work="${n.id}"><p class="ko">다음 작품</p><span class="big" lang="en"><span>${n.name}</span></span></a>`;
 $('d-view').style.setProperty('--ar',Math.min(tall?2:.62,Math.max(...w.f.map(f=>f[2]/f[1]))).toFixed(4));const v=$('d-view'),bs=[...D.querySelectorAll('[data-i]')];let i=0,go=!still();
 const at=k=>{i=k;const f=w.f[k];v.style.setProperty('--mw',Math.round(f[1]*2)+'px');v.innerHTML=media(f,`alt="${w.name} 장면 ${k+1}"`);bs.forEach((x,j)=>x.setAttribute('aria-current',j===k))};
 const tick=()=>{clearInterval(film);if(go)film=setInterval(()=>{if(!document.hidden)at((i+1)%w.f.length)},w.f[0][0].endsWith('mp4')?4200:2400)};
 at(0);tick();bs.forEach(x=>x.addEventListener('click',()=>{go=false;tick();at(+x.dataset.i)}));
 $('d-close').addEventListener('click',()=>shut());$('d-ask').addEventListener('click',()=>{shut();ask(`${w.name} 같은 영상을 만들고 싶습니다.\n`)});
 const h=$('d-name');if(calm)h.style.setProperty('--w',118);else{h.style.transition='font-variation-settings .8s cubic-bezier(.16,1,.3,1)';h.style.setProperty('--w',66);requestAnimationFrame(()=>requestAnimationFrame(()=>h.style.setProperty('--w',118)))}};
const open=(id,from)=>{const w=W(id);if(!w)return;hide();const first=D.hidden;if(first){back=from}const el=from?.querySelector('.flip img,video,:scope>img');if(el)el.style.viewTransitionName='film';
 swap(()=>{if(el)el.style.viewTransitionName='';fill(w);D.hidden=false;D.scrollTop=0;P.inert=true;document.documentElement.style.overflow='hidden';window.WIN?.away(true);D.focus({preventScroll:true})});
 if(first)try{history.pushState({work:id},'')}catch{}};
const shut=(stay,popped)=>{if(D.hidden||leaving)return;leaving=true;const f=()=>{leaving=false;clearInterval(film);D.hidden=true;D.innerHTML='';P.inert=false;document.documentElement.style.overflow='';window.WIN?.away(false);if(!stay)back?.focus({preventScroll:true})};stay?f():swap(f);if(!popped)try{if(history.state?.work)stay?history.replaceState(null,''):history.back()}catch{}};
addEventListener('popstate',()=>shut(false,true));
addEventListener('click',e=>{const a=e.target.closest('[data-work]');if(a){e.preventDefault();open(a.dataset.work,a)}});
addEventListener('keydown',e=>{if(D.hidden)return;if(e.key==='Escape')shut();if(e.key==='Tab'){const f=[...D.querySelectorAll('a,button,input')],i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});
/* two AI films take turns on the first work screen: Christmas, then sports */
{const f=document.querySelector('.first'),t=f.querySelector('.two'),n=[...f.querySelectorAll('.which>span')],R=document.documentElement;let on=0,q=0,ok=0;
 const go=v=>{on=v;f.dataset.work=v?'sports':'xmas';f.href='#'+f.dataset.work;n.forEach((e,i)=>e.classList.toggle('on',i===v));t.classList.toggle('out',!v);if(v){t.classList.remove('in');t.style.transition='none';void t.offsetWidth;t.style.transition=''}t.classList.toggle('in',!!v)};
 new IntersectionObserver((e,o)=>{if(!e.at(-1).isIntersecting)return;o.disconnect();const s=matchMedia('(max-aspect-ratio:1/1)').matches?'open2-m.jpg':'open2.jpg',i=new Image();i.onload=()=>{t.style.setProperty('--two',`url(${s})`);ok=1};i.src=s},{rootMargin:'100% 0px'}).observe($('open'));
 new MutationObserver(()=>{const v=R.classList.contains('at-first');if(v&&!q){q=setInterval(()=>{if(ok&&!document.hidden&&!P.inert)go(on?0:1)},5200)}else if(!v&&q){clearInterval(q);q=0;go(0);t.classList.remove('out')}}).observe(R,{attributes:true,attributeFilter:['class']})}
/* focus rings are for people on a keyboard; phones draw them after a tap too */
addEventListener('keydown',e=>{if(e.key==='Tab'||e.key.startsWith('Arrow'))document.documentElement.classList.add('keys')},true);
addEventListener('pointerdown',()=>document.documentElement.classList.remove('keys'),true);
/* the request form is a popup */
const Q=$('ask'),done=Q.querySelector('.after'),lock=v=>{document.documentElement.style.overflow=v?'hidden':''};
const ask=t=>{if(t)$('what').value=t;done.hidden=true;$('who-e').textContent='';$('who').removeAttribute('aria-invalid');lock(1);if(!Q.open)try{Q.showModal()}catch{Q.setAttribute('open','')}Q.scrollTop=0;
 /* on a touch screen the keyboard stays down until a field is tapped */
 (touch?Q:$('what')).focus({preventScroll:true})};
$('ask-open').addEventListener('click',()=>ask());$('ask-close').addEventListener('click',()=>Q.close?Q.close():Q.removeAttribute('open'));Q.addEventListener('close',()=>{lock(0);$('ask-open').focus({preventScroll:true})});
Q.addEventListener('click',e=>{if(e.target===Q&&!touch){const r=Q.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)Q.close()}});
const letter=()=>{const u=Q.querySelector('[name=use]:checked')?.value||'';return['Studio WIN 문의'+(u?' / '+u:''),`연락처: ${$('who').value.trim()}\n종류: ${u||'미정'}\n\n${$('what').value.trim()}`]};
$('who').addEventListener('input',()=>{$('who-e').textContent='';$('who').removeAttribute('aria-invalid')});
Q.querySelector('.ask').addEventListener('submit',e=>{e.preventDefault();if(!$('who').value.trim()){$('who-e').textContent='답장을 받을 연락처를 적어 주세요.';$('who').setAttribute('aria-invalid','true');$('who').focus({preventScroll:true});$('who').scrollIntoView({block:'center'});return}
 const[s,b]=letter();location.href=`mailto:${MAIL}?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(b)}`;done.hidden=false});
$('ask-copy').addEventListener('click',async e=>{const[s,b]=letter(),t=`받는 사람: ${MAIL}\n제목: ${s}\n\n${b}`;let ok=0;try{await navigator.clipboard.writeText(t);ok=1}catch{const a=document.createElement('textarea');a.value=t;Q.append(a);a.select();ok=document.execCommand('copy');a.remove()}e.target.textContent=ok?'복사했습니다':'복사하지 못했습니다'});
}

/* right click, copy, drag and save are off outside the form fields */
{const field=e=>e.target?.closest?.('input,textarea');for(const t of ['contextmenu','copy','cut','dragstart','selectstart'])document.addEventListener(t,e=>{if(!field(e))e.preventDefault()});
addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&['KeyS','KeyU','KeyP'].includes(e.code))e.preventDefault()})}

/* how the Santa film is made, told roughly: a sentence, a rough scene, the film */
{/* the same shot as the film, blocked out in plain solids: every value below is a key every eight frames */
const SHOT=(()=>{const FL=4761.5,W=.535,CX=360,CY=640,KF=[0,8,16,24,32,40,48,56,64,72,80,88,96,104,110],
 PO=[[1.1,0.011,-0.039,-0.705,-0.995,32.925],[1.051,0.013,-0.05,-0.507,-0.447,28.634],[0.947,0.033,0.004,-0.209,-0.273,24.712],[0.926,0.018,0.008,-0.266,0.037,20.305],[0.741,-0.01,-0.011,-0.452,0.096,16.769],[0.535,-0.038,-0.017,-0.43,0.168,13.749],[0.268,-0.118,0.001,-0.283,0.216,11.946],[-0.109,-0.192,-0.016,-0.242,0.226,11.231],[-0.566,-0.306,-0.007,-0.25,0.196,11.872],[-0.7,-0.258,0.037,-0.109,0.213,13.332],[-0.522,-0.099,0.03,0.033,0.209,14.722],[-0.712,-0.033,0.031,0.522,0.213,17.423],[-0.943,-0.023,0.03,0.999,0.251,22.326],[-1.002,0.002,0.013,1.371,0.332,27.364],[-1.0,0.012,-0.018,1.748,0.365,32.123]],
 PAN=[1.1,1.05,.98,.9,.74,.53,.26,-.1,-.42,-.58,-.68,-.78,-.93,-1,-1.02],HZ=[480,485,492,505,520,530,535,540,542,542,542,542,542,543,544],
 PH=[393,432,453,382,273,225,255,165,38,-90,-200,-200,-200,-200,-200],PT=[893,882,911,943,965,918,900,900,880,880,880,880,880,880,880];
 const CL=[-200,-200,-200,-200,-200,-200,-200,-200,-200,-200,-60,70,240,330,370],CH=[330,330,330,330,330,330,330,330,330,330,330,270,205,180,173],CF=[800,800,800,800,800,800,800,800,800,800,800,790,765,745,735];
 const at=(A,f)=>{let i=0;while(i<KF.length-2&&f>KF[i+1])i++;const u=Math.max(0,Math.min(1,(f-KF[i])/(KF[i+1]-KF[i]))),h=KF[i+1]-KF[i],
   sl=j=>j<=0||j>=KF.length-1?(A[Math.min(j+1,KF.length-1)]-A[Math.max(j-1,0)])/(KF[Math.min(j+1,KF.length-1)]-KF[Math.max(j-1,0)]):(A[j+1]-A[j-1])/(KF[j+1]-KF[j-1]);
   const a=A[i],b=A[i+1],m=sl(i)*h,n=sl(i+1)*h,v=u*u,w=v*u;return (2*w-3*v+1)*a+(w-2*v+u)*m+(3*v-2*w)*b+(w-v)*n};
 const COL=PO[0].map((_,k)=>PO.map(r=>r[k])),way=PAN.map((a,i)=>Math.cos(a)*PO[i][3]-Math.sin(a)*PO[i][5]);/* how far the sleigh has come past the camera */
 const round=(P,n=4)=>{const o=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)];for(let k=0;k<n;k++){const u=k/n,v=u*u,w=v*u;o.push([0,1].map(e=>.5*(2*b[e]+(c[e]-a[e])*u+(2*a[e]-5*b[e]+4*c[e]-d[e])*v+(3*b[e]-a[e]-3*c[e]+d[e])*w)))}}o.push(P[P.length-1]);return o},
  RIM=round([[-1.54,1.51],[-1.3,1.38],[-1.08,1.16],[-.8,1.08],[-.36,1.04],[-.04,.92],[.2,.78],[.48,.76],[.72,.92],[.88,1.18],[1.02,1.36],[1.2,1.36],[1.28,1.24]]),NOSE=round([[1.28,1.24],[1.2,1.12],[1.1,1.1],[1.02,.92],[.96,.66],[.8,.45],[.5,.37]]),KEEL=[[.5,.37],[0,.35],[-.5,.38],[-.87,.45]],TAIL=round([[-.87,.45],[-1.14,.68],[-1.36,1.05],[-1.54,1.51]]),
  RUN=round([[-1.42,.05],[-.9,.02],[-.2,.02],[.5,.02],[.88,.06],[1.16,.2],[1.36,.45],[1.44,.76],[1.36,1.02],[1.2,1.1]],3),
  BOX=[[-.96,.66,-.24,.44,.6,.46],[-.96,.66,.25,.44,.62,.46],[-.5,.5,-.25,.42,.66,.46],[-.5,.5,.25,.42,.74,.46],[-.1,.5,.26,.36,.66,.42],[-.1,.5,-.3,.34,.44,.4],[-1.14,1.26,-.24,.42,.36,.46],[-1.12,1.28,.24,.42,.32,.44],[-.7,1.2,-.25,.42,.36,.44],[-.7,1.26,.24,.4,.36,.44],[-.32,1.16,-.26,.34,.34,.38],[-.3,1.24,.2,.32,.3,.4],[-1.08,1.62,-.1,.42,.28,.54],[-.68,1.58,-.06,.4,.32,.5],[-.9,1.9,0,.36,.28,.4],[-.86,2.18,.02,.24,.24,.28],[.18,.46,-.34,.3,.28,.3],[.18,.74,-.34,.26,.2,.26]];
 const mix=(a,b,k)=>a+(b-a)*k,grey=(v,r=1,b=1.08)=>{v=Math.max(0,Math.min(1,v))*205+20;return `rgb(${v*r|0},${v|0},${Math.min(255,v*b)|0})`};
 return (g,w,h,sec)=>{const f=Math.max(0,Math.min(110,sec*24)),k=Math.max(w/720,h/1280),[ya,pi,ro,tx,ty,tz]=COL.map(A=>at(A,f)),pan=at(PAN,f),hz=at(HZ,f),s=at(way,f);
  g.save();g.translate(w/2,h/2);g.scale(k,k);g.translate(-CX,-CY);g.lineJoin=g.lineCap='round';
  const px=1/k,c1=Math.cos(ya),s1=Math.sin(ya),c2=Math.cos(pi),s2=Math.sin(pi),c3=Math.cos(ro),s3=Math.sin(ro);
  const rot=(X,Y,Z)=>{const a=c3*X-s3*Y,b=s3*X+c3*Y,y=c2*b-s2*Z,z=s2*b+c2*Z;return [c1*a+s1*z,y,-s1*a+c1*z]};
  const V=(X,Y,Z)=>{const q=rot(X,Y-1,Z),z=q[2]+tz;return [CX+FL*(q[0]+tx)/z,CY+FL*(ty-q[1])/z,z]};
  /* the ground keeps to the real horizon of the shot */
  const base=V(0,0,0),cp=Math.cos(pan),sp=Math.sin(pan),hc=(base[1]-hz)*tz/FL;
  const G=(X,Z)=>{const z=-sp*X+cp*Z+tz;return [CX+FL*(cp*X+sp*Z+tx)/z,hz+FL*hc/z,z]};
  const gl=(X,Z,x,z)=>{let a=-sp*X+cp*Z+tz,b=-sp*x+cp*z+tz;if(a<4&&b<4)return;if(a<4){const u=(4-a)/(b-a);X=mix(X,x,u);Z=mix(Z,z,u)}else if(b<4){const u=(4-b)/(a-b);x=mix(x,X,u);z=mix(z,Z,u)}const p=G(X,Z),q=G(x,z);if((p[0]<-400&&q[0]<-400)||(p[0]>1120&&q[0]>1120))return;g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1])};
  let e=g.createLinearGradient(0,0,0,hz);e.addColorStop(0,'#141418');e.addColorStop(1,'#24242b');g.fillStyle=e;g.fillRect(-600,-200,1920,hz+200);
  e=g.createLinearGradient(0,hz,0,1280);e.addColorStop(0,'#1d1d23');e.addColorStop(1,'#0d0d10');g.fillStyle=e;g.fillRect(-600,hz,1920,1500-hz);
  /* far away: the tower, the long roof, lamps. They only turn with the camera */
  const far=o=>{const a=o+pan;return Math.abs(a)<1.2?CX+FL*Math.tan(a):null};
  const slab=(p,c,l)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fillStyle=c;g.fill();if(l){g.strokeStyle=l;g.lineWidth=px;g.stroke()}};
  {const roof=[];for(let i=0;i<=60;i++){const o=-1.16+i*.0205,x=far(o);if(x===null)continue;const u=i/60;roof.push([x,hz-40-46*Math.sin(Math.min(1,u*1.1)*Math.PI)*u-330*Math.pow(Math.max(0,Math.sin(Math.max(0,Math.min(1,(u-.46)/.5))*Math.PI)),.8)-10*Math.sin(u*22)*(1-u)])}
   if(roof.length>1){slab([[roof[0][0],hz],...roof,[roof[roof.length-1][0],hz]],'#2b2b33');g.beginPath();roof.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.strokeStyle='#5c5c68';g.lineWidth=2*px;g.stroke();
    g.beginPath();for(let i=0;i<130;i++){const o=-1.16+i*.0095,x=far(o);if(x===null||x<-200||x>920)continue;const u=(o+1.16)/1.23;if(u>1)break;const y=hz-40-46*Math.sin(Math.min(1,u*1.1)*Math.PI)*u-330*Math.pow(Math.max(0,Math.sin(Math.max(0,Math.min(1,(u-.46)/.5))*Math.PI)),.8);g.moveTo(x,hz);g.lineTo(x,y+14)}g.strokeStyle='rgba(255,255,255,.07)';g.lineWidth=px;g.stroke()}}
  {const x=far(-1.05);if(x!==null){slab([[x-13,hz],[x-10,hz-190],[x+10,hz-190],[x+13,hz]],'#34343d','#565662');slab([[x-20,hz-188],[x-32,hz-232],[x+32,hz-232],[x+20,hz-188]],'#454550','#6a6a78');slab([[x-22,hz-232],[x-16,hz-252],[x+16,hz-252],[x+22,hz-232]],'#3a3a44','#6a6a78')}}
  g.beginPath();for(const [o,H]of[[-.98,190],[-.86,250],[-.7,330],[-.46,430],[-.02,470],[.3,440]]){const x=far(o);if(x!==null&&x>-100&&x<820){g.moveTo(x,hz);g.lineTo(x,hz-H);g.moveTo(x-26,hz-H);g.lineTo(x+26,hz-H)}}g.strokeStyle='#4b4b56';g.lineWidth=3;g.stroke();
  /* the runway */
  const X0=((-s)%2+2)%2;g.beginPath();for(let i=-60;i<=60;i++)gl(X0+i*2-0,-16,X0+i*2,60);for(let i=-16;i<=60;i+=2)gl(-120,i,120,i);g.strokeStyle='rgba(255,255,255,.085)';g.lineWidth=px;g.stroke();
  g.beginPath();gl(-120,3.2,120,3.2);gl(-120,-7,120,-7);const X1=((-s)%6+6)%6;for(let i=-20;i<=20;i++)gl(X1+i*6,-2.6,X1+i*6+3,-2.6);g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=2.4*px;g.stroke();
  /* solids */
  const sun=(n)=>{const q=[c1*n[0]+s1*n[2],n[1],-s1*n[0]+c1*n[2]];return .3+.5*Math.max(0,q[1]*.75-q[0]*.35-q[2]*.55)+.12*Math.max(0,-q[2])},
   face=(p,n,c,l,L=1)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fillStyle=c;g.fill();if(l){g.strokeStyle=l;g.lineWidth=L*px;g.stroke()}},
   cube=(x,y,z,A,B,C,m=1,l='rgba(10,10,14,.55)')=>{const v=(i,j,q)=>V(x+i*A/2,y+j*B,z+q*C/2),F=[[[1,0,0],[[1,0,-1],[1,1,-1],[1,1,1],[1,0,1]]],[[-1,0,0],[[-1,0,-1],[-1,1,-1],[-1,1,1],[-1,0,1]]],[[0,0,-1],[[-1,0,-1],[-1,1,-1],[1,1,-1],[1,0,-1]]],[[0,0,1],[[-1,0,1],[-1,1,1],[1,1,1],[1,0,1]]],[[0,1,0],[[-1,1,-1],[-1,1,1],[1,1,1],[1,1,-1]]]];
    for(const [n,q]of F){if(rot(...n)[2]>.02)continue;face(q.map(a=>v(...a)),n,grey(sun(n)*m),l);if(m!==1){const k=.13,r=n[1]?[[-k,1,-1],[-k,1,1],[k,1,1],[k,1,-1]]:n[0]?[[n[0],0,-k],[n[0],1,-k],[n[0],1,k],[n[0],0,k]]:[[-k,0,n[2]],[-k,1,n[2]],[k,1,n[2]],[k,0,n[2]]];face(r.map(a=>v(...a)),n,grey(sun(n)*(m>.95?.62:1.3)))}}},
   limb=(a,b,r,v=.62)=>{const p=V(...a),q=V(...b),R=r*FL/((p[2]+q[2])/2)*2;for(const [d,c,o]of[[1,v*.55,0],[.74,v*.85,-.1],[.36,v*1.12,-.2]]){g.beginPath();g.moveTo(p[0]+o*R*.8,p[1]+o*R);g.lineTo(q[0]+o*R*.8+.01,q[1]+o*R);g.strokeStyle=grey(c);g.lineWidth=R*d;g.stroke()}},
   ball=(a,r,v=.62)=>limb(a,a,r,v),
   band=(P,z0,z1,c)=>{for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],n=[-(b[1]-a[1]),b[0]-a[0],0],L=Math.hypot(n[0],n[1])||1,m=[n[0]/L,n[1]/L,0];face([V(a[0],a[1],z0),V(b[0],b[1],z0),V(b[0],b[1],z1),V(a[0],a[1],z1)],m,grey(sun(rot(...m)[2]>0?m.map(q=>-q):m)*c),'rgba(255,255,255,.06)')}},
   path=(P,z,c,L)=>{g.beginPath();P.forEach((p,i)=>{const q=V(p[0],p[1],z);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.strokeStyle=c;g.lineWidth=L;g.stroke()},
   VIO='#b7adff',U=FL/tz;
  const skid=z=>{for(const x of[-.95,-.2,.5]){path([[x,.4],[x,.03]],z,'#5d5d68',U*.045);path([[x,.4],[x,.03]],z,'#8d8d99',U*.018)}path(RUN,z,'#55555f',U*.06);path(RUN,z,'#a2a2af',U*.026)};
  const deer=()=>{for(let r=1;r>=0;r--)for(const z of ya>0?[.42,-.42]:[-.42,.42]){const x=2.75+r*1.75,b=.07*Math.sin(f*.75+r*2+z*3),y=.92+b,ph=f*.72+r*1.7+z*2;
    for(const [lx,o]of[[-.42,0],[-.36,2.6],[.4,3.4],[.46,.9]]){const a=Math.sin(ph+o),kx=x+lx+a*.2,ky=y-.42+.06*Math.max(0,a);limb([x+lx,y-.05,z+(o>2?.1:-.1)],[kx,ky,z+(o>2?.1:-.1)],.055,.5);limb([kx,ky,z+(o>2?.1:-.1)],[kx-.12+a*.1,Math.max(.03,ky-.42+.16*Math.max(0,a)),z+(o>2?.1:-.1)],.035,.5)}
    limb([x-.45,y+.08,z],[x+.45,y+.12,z],.2,.6);limb([x+.5,y+.18,z],[x+.78,y+.6,z],.1,.6);limb([x+.78,y+.64,z],[x+1.06,y+.54,z],.08,.66);
    g.beginPath();for(const d of[-1,1]){const A=[[.76,.7,.05],[.62,.88,.16],[.7,1.08,.22]],q=A.map(p=>V(x+p[0],y+p[1],z+d*p[2]));g.moveTo(q[0][0],q[0][1]);q.slice(1).forEach(p=>g.lineTo(p[0],p[1]));const t=V(x+.84,y+.98,z+d*.14);g.moveTo(q[1][0],q[1][1]);g.lineTo(t[0],t[1])}g.strokeStyle='#a2a2af';g.lineWidth=U*.03;g.stroke();
    const p=V(x-.4,y+.15,z),q=V(r?x-1.4:1.1,r?y+.1:.75,z*(r?1:.7));g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.strokeStyle='#77778a';g.lineWidth=U*.018;g.stroke()}};
  const santa=()=>{const wave=Math.max(0,Math.min(1,(f-42)/10)),wv=Math.sin(f*.55)*.1,m=[.27,1.18,.02];
    limb([.3,1.0,.2],[.66,.98,.2],.1,.5);limb([.66,.98,.2],[.78,.62,.2],.085,.5);limb([.72,1.42,.26],[.56,1.62,.26],.055,.6);limb([.32,1.58,.28],[.6,1.38,.3],.075,.6);limb([.6,1.38,.3],[.86,1.36,.2],.065,.6);ball([.88,1.36,.2],.075,.42);
    limb([.2,1.06,.02],[.23,1.42,.02],.29,.6);limb([.3,.98,-.18],[.7,.98,-.18],.125,.58);limb([.7,.98,-.18],[.82,.64,-.18],.105,.58);limb([.8,.68,-.18],[.81,.65,-.18],.115,.95);limb([.83,.56,-.18],[.92,.54,-.18],.08,.3);
    const sh=[.16,1.56,-.27],el=[mix(.46,-.12-.42*Math.max(0,Math.sin(-ya))*.7,wave),mix(1.3,1.56,wave),mix(-.36,-.52,wave)],lean=.42*Math.max(0,Math.sin(-ya)),hd=[mix(.84,-.24-lean+wv,wave),mix(1.36,2.08,wave),mix(-.2,-.42,wave)],wr=el.map((v,i)=>mix(v,hd[i],.78));
    limb([.13,2.04,.05],[.05,1.98,.08],.075,.55);ball([.0,1.9,.08],.052,.95);limb([.22,2.0,.03],[.24,2.05,.03],.135,.56);ball([.27,1.87,.02],.15,.8);limb([.3,1.77,-.01],[.31,1.66,-.02],.125,.98);limb([.17,1.98,.03],[.33,1.97,.02],.075,.98);
    limb(sh,el,.1,.6);limb(el,wr,.085,.6);ball(wr,.095,.95);ball(hd,.09,.32)};
  if(ya<=.2)deer();
  skid(W-.03);
  const floor=()=>face([V(-1.1,.5,-W),V(.85,.5,-W),V(.85,.5,W),V(-1.1,.5,W)],0,'#26262c');
  const wall=(z,c)=>face([...RIM,...NOSE,...KEEL,...TAIL].map(p=>V(p[0],p[1],z)),0,c),front=()=>band(NOSE,-W,W,.72),back=()=>band(TAIL,-W,W,.72);
  wall(W,'#26262d');floor();path(RIM,W,'rgba(183,173,255,.5)',2*px);
  const cont=()=>{const L=BOX.map((b,i)=>({z:V(b[0],b[1]+b[4]/2,b[2])[2]-b[1]*.12*0,y:b[1],d:()=>cube(...b,[1.04,.74,.9,.8,1.1][i*7%5])}));L.sort((a,b)=>Math.abs(a.y-b.y)>.34?a.y-b.y:b.z-a.z);
    if(ya>0)L.forEach(q=>q.d()),santa();else{santa();L.forEach(q=>q.d())}};
  if(ya>0){back();cont();front()}else{front();cont();back()}
  {const E=ya>0?NOSE:TAIL,p=E.map(r=>V(r[0],r[1],W));g.beginPath();p.forEach((a,i)=>i?g.lineTo(a[0],a[1]):g.moveTo(a[0],a[1]));for(const r of ya>0?[NOSE[0],NOSE[NOSE.length-1]]:[TAIL[0],TAIL[TAIL.length-1]]){const a=V(r[0],r[1],-W),b=V(r[0],r[1],W);g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}g.strokeStyle=VIO;g.lineWidth=1.8*px;g.stroke()}
  {const a=V(-1,1,-W),b=V(1,.4,-W);e=g.createLinearGradient(a[0],a[1],b[0],b[1]);const v=sun([0,0,-1]);e.addColorStop(0,grey(v*.86));e.addColorStop(1,grey(v*.56));wall(-W,e)}
  skid(-W+.03);
  path([...RIM,...NOSE,...KEEL,...TAIL],-W,VIO,2.6*px);
  if(ya>.2)deer();
  /* what the runners throw up */
  {const n=70;g.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<n;i++){const a=(i*.618+f*.045)%1,q=V(-1-a*2.6,.05+Math.sin(i*7.3)*.1+a*.35*(.5+.5*Math.sin(i*3.1)),(i%2?-1:1)*W+Math.sin(i*5.7)*.3*a),r=(1-a)*2.4+.6;g.globalAlpha=(1-a)*.6;g.fillRect(q[0],q[1],r*1.6,r)}g.globalAlpha=1}
  /* the crew that runs after it */
  {const lead=at(CL,f),H0=at(CH,f),y0=at(CF,f);if(lead>-60)for(let i=15;i>=0;i--){const H=H0*(.88+.16*((i*5%7)/7)),x=lead-i*H0*.27,y=y0-(i*3%5)*H0*.03,a=Math.sin(f*.7+i*2);if(x<-80)continue;const v=.24+.05*(i%4);g.lineWidth=H*.15;g.strokeStyle=grey(v);g.beginPath();g.moveTo(x+H*.04,y-H*.74);g.lineTo(x,y-H*.46);g.stroke();g.lineWidth=H*.085;g.beginPath();g.moveTo(x,y-H*.46);g.lineTo(x+H*(.1+.08*a),y-H*.25);g.lineTo(x+a*H*.2,y);g.moveTo(x,y-H*.46);g.lineTo(x+H*(.1-.08*a),y-H*.25);g.lineTo(x-a*H*.2,y-H*.03);g.stroke();g.lineWidth=H*.07;g.beginPath();g.moveTo(x+H*.05,y-H*.72);g.lineTo(x+H*.2,y-H*(.66+.06*a));g.stroke();g.beginPath();g.arc(x+H*.07,y-H*.9,H*.085,0,7);g.fillStyle=grey(v+.16);g.fill();if(i%4===1){g.lineWidth=H*.03;g.beginPath();g.moveTo(x+H*.12,y-H*.8);g.lineTo(x+H*.42,y-H*1.16);g.stroke()}}}
  /* the phone that films it */
  const r=at(PH,f),y=at(PT,f);if(r>-40){const x=r-331;g.beginPath();g.roundRect(x,y,331,520,44);g.fillStyle='#101014';g.fill();g.strokeStyle='#e9e9ee';g.lineWidth=2.4*px;g.stroke();g.beginPath();g.roundRect(x+16,y+88,299,420,8);g.fillStyle='#d9d9e0';g.globalAlpha=.16;g.fill();g.globalAlpha=1;g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=px;g.stroke();
   g.beginPath();g.moveTo(x+115,y+88);g.lineTo(x+115,y+508);g.moveTo(x+215,y+88);g.lineTo(x+215,y+508);g.moveTo(x+16,y+190);g.lineTo(x+315,y+190);g.strokeStyle='rgba(255,255,255,.16)';g.stroke();
   g.beginPath();g.roundRect(x+122,y+44,88,32,8);g.fillStyle='#ff5a4e';g.globalAlpha=f%24<14?1:.45;g.fill();g.globalAlpha=1}
  g.restore()}})();
 const T=7000,cl=x=>Math.max(0,Math.min(1,x)),ease=x=>1-Math.pow(1-cl(x),3),
 TXT=["Santa's sleigh",'lands on a','wet runway','filmed on','a phone'],KEY=/sleigh|runway|phone/;
 const draw={
 prompt(g,w,h,t){const z=Math.min(w*.125,h*.1),x=16,n=TXT.join('').length,k=Math.floor(n*cl(t/3600)),out=1-cl((t-6500)/450);
  g.globalAlpha=out;g.textBaseline='alphabetic';g.font=`500 ${z}px Anybody`;try{g.fontVariationSettings='"wdth" 92'}catch(e){}g.letterSpacing=-z*.03+'px';
  let left=k,y=h-22-z*1.22*(TXT.length-1),cx=x,cy=y;for(const l of TXT){const s=l.slice(0,left);left-=s.length;let px=x;for(const p of s.split(/( )/)){g.fillStyle=KEY.test(p)?'#fff':'#8b8b93';g.fillText(p,px,y);px+=g.measureText(p).width}if(s){cx=px;cy=y}y+=z*1.22}
  if(k<n||t%1000<560){g.fillStyle='#a69cff';g.fillRect(cx+z*.08,cy-z*.76,Math.max(2,z*.07),z*.9)}g.globalAlpha=1},
 scene(g,w,h,t){const v=document.querySelector('.santa video');SHOT(g,w,h,v&&v.readyState>1&&(!v.paused||v.currentTime>0)?v.currentTime:t/1000%4.625)}};
 const TAU2=Math.PI*2,box=document.querySelector('.flow'),S=[...box.querySelectorAll('canvas')].map(c=>({c,g:c.getContext('2d'),k:c.dataset.flow}));
 const size=()=>S.forEach(s=>{const d=Math.min(2,devicePixelRatio||1);s.w=s.c.clientWidth;s.h=s.c.clientHeight;s.d=d;s.c.width=s.w*d;s.c.height=s.h*d});
 const paint=t=>S.forEach(s=>{if(!s.w)return;s.g.setTransform(s.d,0,0,s.d,0,0);s.g.clearRect(0,0,s.w,s.h);draw[s.k](s.g,s.w,s.h,t)});
 let id=0,last=0,t0=0,on=false;const run=t=>{if(!on)return;id=requestAnimationFrame(run);if(t-last<30)return;last=t;paint((t-t0)%T)};
 window.FLOW=paint;size();paint(5000);document.fonts?.load('500 40px Anybody').then(()=>{if(!on)paint(5000)}).catch(()=>{});
 S.forEach(s=>new ResizeObserver(()=>{size();if(!on)paint(5000)}).observe(s.c));
 S.forEach(s=>s.c.parentNode&&0);const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,seen=(el,a,b)=>new IntersectionObserver(v=>v.at(-1).isIntersecting?a():b()).observe(el);seen(S[0].c,()=>{if(on||calm)return;on=true;t0=performance.now();id=requestAnimationFrame(run)},()=>{on=false;cancelAnimationFrame(id)})}

{const own=document.querySelector('meta[name=build]')?.content;let at=0,busy=false;
 const look=async()=>{if(!own||busy||document.hidden||Date.now()-at<2e4)return;busy=true;at=Date.now();
  try{const r=await fetch('build.txt?'+at,{cache:'no-store'}),v=r.ok?(await r.text()).trim():'';
   let done='';try{done=sessionStorage.getItem('build')}catch{done=v}
   if(/^[0-9a-f]{8}$/.test(v)&&v!==own&&done!==v&&document.getElementById('detail').hidden&&!document.querySelector('dialog[open]')){try{sessionStorage.setItem('build',v);const u=new URL(location.href);u.searchParams.set('v',v);location.replace(u)}catch{}}}catch{}busy=false};
 look();addEventListener('pageshow',look);document.addEventListener('visibilitychange',look)}
