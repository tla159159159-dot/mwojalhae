// 패밀리 사이트 광고형 CTA — index.html 과 정적 페이지가 같이 쓴다 (gen.js 가 index.html 에 주입)
const PROMO={
 dojang:{n:"도장쾅",u:"https://www.dojangkwang.co.kr",e:"✏️",c:"#FFF1C9",l:"집에서 바로 뽑아 쓰는 홈스쿨 프린트 학습지",g:"학습지 보러 가기"},
 malang:{n:"말랑영어",u:"https://malangenglish.co.kr",e:"🔤",c:"#DCEBFF",l:"엄마표 영어, 학습지부터 소리까지 한 곳에서",g:"말랑영어 보기"},
 hanja:{n:"한자쏙",u:"https://hanjassok.co.kr",e:"📜",c:"#FFE8D6",l:"8급~5급 급수별 한자 따라쓰기 학습지와 모의시험",g:"한자 학습지 보기"},
 geurim:{n:"그림속마음",u:"https://geurimmaeum.co.kr",e:"🎨",c:"#E9E4FF",l:"아이 그림 한 장으로 들여다보는 마음 리포트",g:"그림 심리 보러 가기"}
};
const PROMO_FOR={gap:["geurim","dojang"],talent:["dojang","hanja"],temper:["geurim","dojang"],iq:["dojang","hanja"],learn:["dojang","malang"],career:["malang","dojang"],social:["geurim","malang"],attention:["dojang","hanja"],eq:["geurim","dojang"],esteem:["geurim","dojang"],mindset:["dojang","malang"],style:["geurim","dojang"],emotion:["geurim","dojang"],stress:["geurim","dojang"],media:["dojang","malang"],efficacy:["geurim","malang"],relation:["geurim","dojang"],coparent:["geurim","dojang"],discipline:["geurim","dojang"],
 "talent-find":["dojang","hanja"],"creativity-play":["geurim","dojang"],"spatial-ability":["dojang","hanja"],"math-talent":["dojang","malang"],observation:["geurim","dojang"],"focus-play":["dojang","hanja"],"age5-development":["geurim","dojang"],"age6-development":["dojang","malang"],"age7-development":["dojang","hanja"],"elementary-talent":["dojang","hanja"]};
const promoUrl=(k,src)=>PROMO[k].u+"/?utm_source=mwojalhae&utm_medium=referral&utm_campaign=family&utm_content="+src;
const PROMO_WHY={
 talent:{dojang:"강점 영역부터 시작하는 하루 10분 프린트 학습지",hanja:"집중력과 어휘를 함께 키우는 급수 한자 따라쓰기"},
 iq:{dojang:"강점 영역부터 시작하는 하루 10분 프린트 학습지",hanja:"어휘·기억력을 키우는 급수 한자 따라쓰기"},
 temper:{geurim:"기질 뒤에 숨은 마음, 아이 그림으로 들여다보기",dojang:"기질에 맞춰 짧게 끝내는 학습지"},
 learn:{dojang:"우리 아이 배우는 방식에 맞춰 고르는 학습지",malang:"보고·듣고·따라 하는 엄마표 영어"},
 career:{malang:"흥미를 넓혀주는 엄마표 영어 그림책·소리",dojang:"관심 분야를 넓혀주는 주제별 학습지"},
 social:{geurim:"친구 관계 속 아이 마음, 그림으로 살펴보기",malang:"함께 따라 말하는 엄마표 영어 놀이"},
 attention:{dojang:"짧고 분명한 목표로 끝내는 10분 학습지",hanja:"한 획씩 따라 쓰며 집중하는 한자 학습지"},
 eq:{geurim:"말로 못 한 감정, 아이 그림으로 들여다보기",dojang:"매일 '해냈다' 도장을 받는 쉬운 학습지"},
 esteem:{geurim:"아이가 그린 나·가족 그림으로 보는 마음",dojang:"매일 '해냈다' 도장을 받는 쉬운 학습지"},
 mindset:{dojang:"작은 성공을 쌓는 단계별 학습지",malang:"틀려도 즐거운 엄마표 영어 놀이"},
 gap:{geurim:"아이 마음 읽기, 그림 한 장으로 한 번 더",dojang:"함께 앉아 10분, 대화가 생기는 학습지"}};
function promoHtml(src,head){const ks=PROMO_FOR[src]||["bamtol","dojang"],why=PROMO_WHY[src]||{};return `<aside class="promo${head?" top":""}" aria-label="함께 쓰면 좋은 서비스"><p class="pl">${head||"함께 쓰면 좋아요"} <span>AD</span></p><div class="pcs">${ks.map(k=>{const p=PROMO[k];return `<a class="pc" href="${promoUrl(k,src)}" target="_blank" rel="noopener" style="--pc:${p.c}"><span class="pe" aria-hidden="true">${p.e}</span><span class="pt"><b>${p.n}</b>${why[k]||p.l}</span><span class="pg">${p.g} →</span></a>`}).join("")}</div></aside>`}
function familyHtml(){return `<nav class="family" aria-label="패밀리 사이트"><b>패밀리 사이트</b>${Object.keys(PROMO).map(k=>`<a href="${promoUrl(k,"footer")}" target="_blank" rel="noopener">${PROMO[k].e} ${PROMO[k].n}</a>`).join("")}</nav>`}
