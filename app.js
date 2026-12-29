(()=>{const style=document.createElement("style");style.textContent="*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\n:root{--viewH:1vh;\n --text:#602f20;--edge:#854422;--ink:#683619;--light:#fff9df;--u:min(calc(1 * var(--viewH)),1.88vw,13px);--w:min(94vw,calc(73 * var(--viewH)),950px);\n --paper:#fff9e8;--green:#3d946e;--shadow:0 3px 0 #a85c30,0 5px 6px #81380c40;\n font-family:\"Arial Rounded MT Bold\",\"Nunito\",\"PingFang SC\",\"Microsoft YaHei\",\"Noto Sans CJK SC\",sans-serif;\n color:var(--text);background:#ffce84;font-size:16px;font-weight:800\n}\nhtml,body{margin:0;width:100%;height:100%;overscroll-behavior:none;overflow:hidden}\nbody{user-select:none;-webkit-user-select:none;touch-action:manipulation;-webkit-touch-callout:none}\nbutton{color:inherit;font:inherit;background:none;border:none;padding:0;cursor:pointer;line-height:1.2;touch-action:manipulation;position:relative;transition:transform .13s,filter .15s}\nbutton:disabled{cursor:default}button:focus-visible{outline:3px solid #058575;outline-offset:2px}\nbutton:not(:disabled):active{transform:scale(.94);filter:brightness(1.05)}\nimg,svg{display:block;object-fit:contain;user-select:none;pointer-events:none;-webkit-user-drag:none;flex-shrink:0}\nh1,h2,h3,p{margin:0}small{font-size:.82rem}\n#scene{position:relative;width:100%;height:calc(100 * var(--viewH));isolation:isolate;overflow:hidden;display:grid;place-items:center;touch-action:none;background:#f9cc86 var(--kitchen-image) center top / max(100%,calc(125 * var(--viewH))) 100% no-repeat;padding:max(0px,env(safe-area-inset-top)) 0 max(6px,env(safe-area-inset-bottom))}\n#light{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1}\n#light i{width:7px;height:7px;position:absolute;border-radius:50%;background:#ffffcb;box-shadow:0 0 10px 2px #fff6c7;opacity:.6;animation:drift 7s ease-in-out infinite}\n@keyframes drift{0%,100%{opacity:0;transform:translate(-8px,22px) scale(.45)}40%{opacity:.96}75%{opacity:.2;transform:translate(20px,-20px) scale(1)}}\nheader{position:absolute;top:calc(env(safe-area-inset-top) + clamp(10px,calc(2.5 * var(--viewH)),30px));left:0;right:0;margin:auto;width:94%;display:flex;align-items:center;justify-content:space-between;pointer-events:none;z-index:4;--s:clamp(35px,calc(5.6 * var(--viewH)),66px)}\nheader button{pointer-events:auto}\n#brand,#wallet,#purse,#pause{display:flex;align-items:center;justify-content:center}\n#brand{color:#743613;font-size:clamp(22px,min(calc(3.5 * var(--viewH)),5.6vw),43px);letter-spacing:.02em;font-weight:1000;filter:drop-shadow(0 3px 0 #9e4b2690);transform:rotate(-3deg);text-shadow:0 2px 0 #ffedab;white-space:nowrap}\n#brand span{-webkit-text-stroke:.22em #fff7d9;paint-order:stroke fill;line-height:1.35}\n#brand img{width:calc(var(--s)*1.23);height:calc(var(--s)*1.23);margin-right:.15em;filter:drop-shadow(0 1px 0 #fff6d0) drop-shadow(0 -1px 0 #fff6d0)}\n#wallet{gap:calc(var(--s)*.25)}\n#purse,#pause{border:clamp(2px,calc(.27 * var(--viewH)),3px) solid #793c20;background:linear-gradient(#fffdf1,#fff0c5);box-shadow:inset 0 -3px #ffd085,0 3px 0 #a45425,0 5px 8px #6b311c38;border-radius:5em}\n#purse{font-size:clamp(17px,calc(2.5 * var(--viewH)),29px);font-weight:1000;min-width:calc(var(--s)*2.15);height:calc(var(--s)*.86);padding:0 .78em 0 calc(var(--s)*.94);font-variant-numeric:tabular-nums}\n#purse img{position:absolute;left:-.28em;height:129%;width:calc(var(--s)*1.02);transform:rotate(-12deg)}\n#pause{width:var(--s);height:var(--s)}\n#pause svg{width:68%;fill:#92491d}\n#studio{position:relative;width:var(--w);height:100%;min-height:0;display:grid;grid-template-rows:minmax(0,35fr) minmax(0,6fr) minmax(0,42fr) minmax(0,6fr) minmax(0,11fr);align-items:stretch}\n#diners{display:flex;justify-content:space-evenly;align-items:stretch;gap:1%;padding:clamp(48px,calc(7.4 * var(--viewH)),105px) 1% 0;z-index:2}\n.customer{width:32%;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;--tag:#ffcf93;--tag2:#864622;--offset:0s}\n.customer:nth-child(2){--tag:#afe7ca;--tag2:#325b45;--offset:-1.7s}\n.customer:nth-child(3){--tag:#ffcbcf;--tag2:#8d4641;--offset:-.8s}\n.customer::before{content:'';position:absolute;bottom:-1.5%;width:76%;height:10%;border-radius:50%;background:#7544295c;filter:blur(2.4px)}\n.avatar{width:98%;height:68%;z-index:1;object-position:50% 100%;transform-origin:bottom center;filter:drop-shadow(0 3px 1px #7136154a);animation:bob 3.6s var(--offset) ease-in-out infinite}\n@keyframes bob{0%,100%{transform:translateY(0) scale(1)}46%{transform:translateY(-2px) scale(1.012,.981)}}\n.customer .tag{font-weight:900;position:absolute;z-index:2;bottom:-1%;padding:.12em .85em .16em;min-width:3.7em;line-height:1.22;font-size:clamp(13px,calc(1.72 * var(--u)),21px);color:var(--tag2);background:linear-gradient(#fff1,transparent),var(--tag);border:2px solid #854820;border-radius:50px;box-shadow:inset 0 2px #fff9,0 2px #9d5129}\n.wish{display:flex;align-items:center;justify-content:center;position:relative;z-index:3;gap:.32em;min-width:71%;max-width:100%;height:25%;min-height:35px;margin-bottom:7%;padding:.16em .82em .18em .52em;background:linear-gradient(#ffffff,#fffbed);border:clamp(2px,calc(.32 * var(--u)),4px) solid #804422;border-radius:3em;box-shadow:0 3px 0 #8b421a4d,inset 0 -3px #ffedbb;font-size:clamp(13px,calc(1.99 * var(--u)),24px);font-weight:900;white-space:nowrap}\n.wish::after{position:absolute;bottom:-.47em;left:calc(50% - .43em);content:'';width:.76em;height:.76em;border-right:inherit;border-bottom:inherit;background:#fffbed;transform:rotate(45deg);border-bottom-right-radius:.14em}\n.wish img{width:calc(4.85 * var(--u));height:105%;z-index:1;filter:drop-shadow(0 2px #a14e242e)}\n.wish b{position:relative;z-index:2}\n.ready .wish,.done .wish{color:#145837;border-color:#2d704e;background:#d6ffd8;box-shadow:0 3px 0 #538c53,inset 0 3px #fff9}\n.ready .wish{box-shadow:0 3px #428654,0 0 7px 3px #fffa9b,inset 0 3px #fff8;animation:orderUp 1.3s ease-in-out infinite}.ready .wish::after,.done .wish::after{background:#d6ffd8}\n.done .wish{color:#b04d43;background:#fff0e1;border-color:#a95735;box-shadow:0 3px #bb794f55;padding-left:.76em}\n.done .wish::after{background:#fff0e1}\n.done .wish strong{color:#ff6660;font-size:1.5em}\n@keyframes orderUp{50%{transform:translateY(-4px)}}\n#rail{margin:clamp(3px,calc(.52 * var(--viewH)),8px) 1% 0;align-self:center;height:83%;display:flex;align-items:center;justify-content:space-between;gap:2.6%;padding:0 2.6% 0 0;border:clamp(2px,calc(.31 * var(--viewH)),4px) solid #85411e;border-radius:3em;background:linear-gradient(180deg,#ffffef,#fff1c8);box-shadow:0 3px 0 #b8632e,0 5px 4px #843f1c42,inset 0 -3px 0 #fcd08d;z-index:1;font-size:clamp(14px,calc(2.1 * var(--u)),28px)}\n#level{min-width:21%;height:118%;left:-1%;color:#fffde5;background:linear-gradient(#72c788,#409a69);border:clamp(2px,calc(.32 * var(--viewH)),4px) solid #70421f;box-shadow:inset 0 3px #cbf6a799,inset 0 -3px #287a58,0 2px 0 #9a522d;text-shadow:0 2px #337256;border-radius:4em;font-weight:1000;white-space:nowrap}\n#timer{display:flex;align-items:center;gap:3%;height:100%;flex:1}\n#timer img{width:calc(var(--u)*4.8);height:112%;transform:rotate(-12deg)}\n#bar{flex:1;min-width:30px;height:39%;position:relative;border-radius:2em;background:#d6a977;box-shadow:inset 0 2px 2px #753d2073;overflow:hidden;border:1.7px solid #90522b}\n#bar i,#bar em{display:block;height:100%;position:absolute;top:0;pointer-events:none}\n#bar i{width:100%;border-radius:1em;background:linear-gradient(to bottom,#caf16b 5%,#88d55b 42%,#6cbc41);box-shadow:inset 0 2px 0 #efffab99;transform-origin:left;transition:transform .12s linear}\n#bar em{left:30%;width:2px;background:#ef9904;border:1px solid #fff4b9}\n#timer.low #bar i{background:linear-gradient(#ffc583,#f16d42)}#timer.low #seconds{color:#bb4822}\n#seconds{min-width:2.5em;font-variant-numeric:tabular-nums;font-weight:900}\n#num{display:flex;align-items:center;gap:.35em;height:70%;padding-left:2.8%;border-left:2px solid #efd2a8;white-space:nowrap}\n#num svg{height:95%;width:auto}\n#board{position:relative;margin:calc(.95 * var(--u)) auto calc(.48 * var(--u));width:100%;min-height:0;display:grid;grid-template:repeat(4,minmax(0,1fr))/repeat(5,minmax(0,1fr));--gap:clamp(4px,calc(var(--u)*.68),10px);gap:var(--gap);padding:calc(var(--gap)*1.85);background:linear-gradient(180deg,#d99553,#d99254 82%,#cb7b3f);box-shadow:inset 0 0 0 calc(var(--gap)*.75) #ffca76,inset 0 0 0 calc(var(--gap)*1.1) #a65124,inset 0 6px 10px #9d5328,0 4px 0 #a5562b,0 6px 0 #7b381b,0 9px 10px #9e552369;border:clamp(2px,calc(.39 * var(--viewH)),5px) solid #7a3b1e;border-radius:calc(var(--gap)*4.6);touch-action:none}\n.cell{display:flex;align-items:center;justify-content:center;min-width:0;min-height:0;border-radius:calc(var(--gap)*2.2);background:linear-gradient(155deg,#fff9dd,#ffedc1);box-shadow:0 2px 0 #aa5d31,0 0 0 1.4px #ac6130,inset 0 3px 0 #fffef3,inset 0 -4px #efc68d;touch-action:none}\n.cell:nth-child(2n){background:linear-gradient(155deg,#fff1cc,#ffe6b0)}\n.cell.empty{background:#f0be7a;box-shadow:inset 0 3px 5px #aa612e80,inset 0 0 0 1px #bc743c,0 1px #ffe0a6}\n.cell.empty svg{height:36%;width:40%;opacity:.5;fill:#d8924d;filter:drop-shadow(0 1px .2px #ffe4a2)}\n.cell img{position:absolute;inset:8%;width:84%;height:82%;filter:drop-shadow(0 2px 1px #9d552742);z-index:1}\n.cell.ha45{background:linear-gradient(150deg,#f9eafa,#e6d3f4);box-shadow:0 2px 0 #914d48,inset 0 -4px 0 #ceb1e0,inset 0 3px 0 #fff8ff}\n.cell img.ghost{animation:flit 2.6s ease-in-out infinite;inset:2%;width:96%;height:92%}\n@keyframes flit{0%,100%{transform:translateY(2%) rotate(-4deg)}50%{transform:translateY(-3%) rotate(4deg)}}\n.cell.bait:after{content:\"\";position:absolute;width:6%;height:13%;border-radius:100%;z-index:2;background:#5a281d;box-shadow:calc(2.25 * var(--u)) 0 #5a281d;left:37%;top:43%;animation:blink 1.4s infinite}\n@keyframes blink{0%,45%,55%,100%{transform:scaleY(1)}50%{transform:scaleY(.1)}}\n.cell.serve{background:#deffc1;box-shadow:inset 0 0 0 3px #54ae59,0 2px #796132,0 0 6px #f8f98a}\n.cell .check,.cell .treat{position:absolute;z-index:2;right:-2%;top:-3%;width:28%;height:auto;aspect-ratio:1/1}\n.cell .check{max-width:34px;color:white;border:1.6px solid #2a7835;background:#46b566;border-radius:50%;padding:3%;box-shadow:0 2px #387e376e}\n.cell img.treat{inset:auto 0 0 auto;width:52%;filter:drop-shadow(0 1px 3px #fff)}\n.cell.teach,.cell.match{box-shadow:0 0 0 2px #f79526,inset 0 0 0 3px #ffc954,0 2px 0 #ac5727}\n.cell.teach:before,.cell.match:before{content:'';position:absolute;inset:0;pointer-events:none;border-radius:inherit;box-shadow:inset 0 0 0 3px #fff7bc,0 0 10px #fff378;animation:ring 1.6s ease-in-out infinite}\n#board{contain:layout style}\n#diners .customer,#supply{touch-action:none}\n#diners .customer>*,#supply>*{pointer-events:none}\n#board .cell{transition:none;contain:layout style}\n#board .cell:not(:disabled):active{transform:none;filter:none}\n#board .cell.drop{outline:3px solid #41997a}\n#fx{contain:strict}\n.cell.chosen{outline:3px solid #e97414;box-shadow:inset 0 0 0 3px #fff9c4,0 3px #b45621;background:#ffd76c;z-index:2}\n.cell.drop{outline:4px solid #589b83}\n.cell.dragging img{opacity:.32}\n@keyframes ring{0%,100%{opacity:.06}50%{opacity:1}}\n#hints{display:flex;justify-content:center;align-items:center;font-size:clamp(14px,calc(1.95*var(--u)),23px);min-height:0;white-space:nowrap;padding-top:calc(.65 * var(--u))}\n#hint{display:flex;justify-content:center;align-items:center;max-width:100%;gap:.4em;line-height:1.3;color:#713817;letter-spacing:.015em;text-shadow:0 1px #fff5cd}\n#hint strong{color:#a33516}#hint img{height:1.7em;max-width:2em}#hint .mini{padding:.34em .85em;color:#fffce6;font-size:.92em;border:1.75px solid #814626;border-radius:2em;box-shadow:0 2px #884521;background:#e87545;white-space:nowrap}\n#hint .mini.good{background:#409a65}#hint .mini.sub{background:#fff3d2;color:#914e2c}\nnav{display:grid;grid-template-columns:1fr 1fr 1.55fr 1fr 1fr;align-items:center;gap:2%;padding:0 2% calc(.4 * var(--viewH));min-height:0}\nnav button{display:flex;justify-content:center;align-items:center;height:91%;min-width:0;min-height:0;align-self:center;font-size:clamp(14px,calc(1.94 * var(--u)),23px)}\n.circle span{display:flex;align-items:center;justify-content:center;position:absolute;height:79%;aspect-ratio:1.08/1;max-width:100%;top:0;border:clamp(2px,calc(.32 * var(--viewH)),4px) solid #824322;border-radius:50%;background:linear-gradient(#fffbe7,#ffe5a4);box-shadow:inset 0 2px #fffeef,0 3px #a15b25,0 5px 6px #a1644366}\n.circle img{position:absolute;width:89%;height:98%;bottom:14%;filter:drop-shadow(0 2px 1px #9a4b2040);transform:rotate(-5deg)}\n#closet img,#map img{transform:rotate(4deg)}\n.circle b{position:absolute;bottom:0;font-weight:900;background:linear-gradient(#fffdee,#ffe3aa);border:2px solid #86411f;box-shadow:0 2px 0 #ae6027,inset 0 -2px #f7c778;border-radius:3em;min-width:82%;padding:.12em .26em;white-space:nowrap}\n#gacha.new::after,#closet.new::after{content:'';position:absolute;top:3%;right:8%;width:.65em;height:.65em;border:2px solid #fff7db;background:#ef5146;border-radius:50%;box-shadow:0 1px 0 #853718}\n#supply{position:relative;height:72%;align-self:end;margin-bottom:5%;font-size:clamp(17px,calc(2.41 * var(--u)),28px);font-weight:1000;color:#fffbe1;text-shadow:0 2px #267645;background:linear-gradient(#99d85d,#54b667 62%,#3ca25d);border-radius:1.25em;border:clamp(2px,calc(.38 * var(--viewH)),4px) solid #75401c;box-shadow:inset 0 -4px #318651,inset 0 3px #d8f899,0 3px #af5b22,0 5px #723817,0 7px 8px #96411c59}\n#supply img{position:absolute;bottom:46%;height:110%;width:88%;filter:drop-shadow(0 2px #75431840);transform-origin:bottom center}\n#supply b{position:absolute;bottom:10%;white-space:nowrap}\n#supply.needed img{animation:wiggle 1.35s infinite}\n@keyframes wiggle{10%,30%{transform:rotate(9deg)}20%{transform:rotate(-9deg)}0%,40%,100%{transform:none}}\n#fx{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:50}\n.stars45{position:absolute;left:50%;top:52%;line-height:1;color:transparent;font-size:clamp(13px,calc(2.4 * var(--viewH)),28px);z-index:6;pointer-events:none;text-shadow:-2.5em -.5em #ffc539,-1.65em -2em #fff378,.25em -2.45em #ffbe27,2.1em -1.6em #fff488,2.35em .55em #ffbe27,.8em 1.62em #fff07d,-1.65em 1.45em #ffbe27;animation:stars45 .46s ease-out both}\n.stars45.love45{font-size:clamp(15px,calc(2.8 * var(--viewH)),32px);text-shadow:-2.6em -.9em #ff7c88,-1.7em -2.3em #ff4c6f,.3em -2.6em #ff91a4,2em -1.7em #ff6b79,2.65em .3em #ff92a6,.6em 1.8em #ff4c6f,-1.8em 1.5em #ff7c88}\n@keyframes stars45{from{transform:translate(-50%,-50%) scale(.32) rotate(-15deg);opacity:.95}42%{opacity:1}to{transform:translate(-50%,-113%) scale(1.06) rotate(14deg);opacity:0}}\n.cell img.pop43{animation:pop43 .235s ease-out}\n@keyframes pop43{0%{transform:scale(.65)}50%{transform:scale(1.12)}100%{transform:scale(1)}}\n.dragpic,.fly{position:absolute;pointer-events:none;display:block}\n.spark{font-size:clamp(20px,calc(3.5 * var(--viewH)),36px);text-shadow:0 1px 1px #972}\n.dragpic{left:0;top:0;aspect-ratio:1/1;will-change:transform}\n.fly{aspect-ratio:1/1}\n#snack,.panelToast{position:fixed;z-index:99;bottom:calc(18 * var(--viewH));width:max-content;text-align:center;max-width:91vw;font-size:15px;font-weight:800;line-height:1.5;pointer-events:none;left:50%;transform:translate(-50%,10px);background:#562e21ee;color:#fffbe3;opacity:0;transition:.15s;border-radius:16px;padding:.64em 1.05em}\n#snack.on,.panelToast{opacity:1;transform:translate(-50%,0)}\n.panelToast{bottom:28%;position:absolute;max-width:95%}\n#dialog{padding:0;border:0;background:none;overflow:visible;width:min(93vw,478px);max-width:100vw;max-height:calc(96 * var(--viewH));color:var(--text);margin:auto;outline:0}\n#dialog::backdrop{background:#43241782;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}\n#sheet{max-height:calc(91 * var(--viewH));max-height:min(calc(91 * var(--viewH)),calc(calc(100 * var(--viewH)) - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 22px));width:100%;display:flex;flex-direction:column;position:relative;text-align:center;isolation:isolate;overflow:hidden;background:var(--paper);border:3px solid #723c22;border-radius:29px;box-shadow:0 5px #b96732,0 8px #693413,0 12px 36px #47200e80,inset 0 0 0 5px #ffd58c;animation:popIn .2s cubic-bezier(.2,.78,.37,1.24)}\n@keyframes popIn{from{opacity:.36;transform:scale(.95) translateY(12px)}}\n.cap{position:relative;padding:14px 41px;flex-shrink:0;display:flex;align-items:center;justify-content:center;min-height:55px;border-bottom:2px solid #ebaf5f;box-shadow:inset 0 4px #ffe896;background:repeating-linear-gradient(90deg,#ffcd76 0 27px,#ffd682 27px 54px)}\nh2{font-weight:1000;font-size:clamp(19px,5.1vw,23px);line-height:1.35;letter-spacing:.015em;text-shadow:0 2px #ffecb6}\nh3{font-size:20px;font-weight:950}\n.ex{position:absolute;right:10px;top:50%;transform:translateY(-50%);border-radius:50%;font-size:24px;display:grid;place-content:center;line-height:1;background:#fff8e2;box-shadow:0 2px #b96330;width:34px;height:34px;border:2px solid var(--edge)}\n.content{overflow-x:hidden;overflow-y:auto;min-height:0;padding:14px clamp(12px,3.8vw,20px) 10px;scrollbar-width:thin;scrollbar-color:#d89b67 transparent;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}\n.content p{line-height:1.55;margin:.44em 0;font-weight:600}\n.content p.tip{font-weight:900;color:#995029;font-size:15px}\n.content p.note{font-size:14px;color:#875d45}\n.content p:first-child{margin-top:0}.content p:last-child{margin-bottom:0}\nfooter{padding:8px 15px 17px;flex-shrink:0}\n.row,.settings{display:flex;align-items:center;justify-content:center;gap:10px}\n.content .row,.settings{margin:12px auto 6px}\n.btn{flex:1 1 auto;display:inline-flex;justify-content:center;align-items:center;gap:.3em;border-radius:20px;max-width:100%;background:linear-gradient(#8bce6b,#44a468);box-shadow:0 3px #713a1f,inset 0 3px #d5ef9b,inset 0 -3px #298455;color:#fffefa;font-size:clamp(15px,4vw,17px);font-weight:900;min-height:45px;line-height:1.2;padding:.62em .56em;border:2px solid #71401e;text-shadow:0 1.5px #216342}\n.btn.soft{background:linear-gradient(#fff9de,#ffe9ae);color:#703c24;box-shadow:0 3px #894827,inset 0 3px #fff,inset 0 -3px #f2c081;text-shadow:none}\n.btn.pink{background:linear-gradient(#ff9880,#eb6451);box-shadow:0 3px #743821,inset 0 3px #ffd5b7,inset 0 -3px #ce5035;text-shadow:0 1px #a42f12}\n.btn:disabled{filter:saturate(.3);opacity:.72}\n.coin{display:inline-flex;align-items:center;line-height:1;gap:4px;font-variant-numeric:tabular-nums}\n.coin img{width:1.28em;height:1.28em}\n.hero{position:relative;height:clamp(95px,calc(19 * var(--viewH)),192px);display:flex;align-items:center;justify-content:center;gap:2%;margin:6px auto 12px;background:radial-gradient(ellipse closest-side,#ffe7a4,transparent)}\n.hero>img{max-width:90%;height:100%;filter:drop-shadow(0 4px 2px #7941172a);animation:bob 3s infinite}\n.recipeHero{height:clamp(86px,calc(16 * var(--viewH)),158px)}.recipeHero>img{width:35%}.recipeHero>img:last-child{height:68%}\n.plus{color:#ff8373;font-size:27px;transform:rotate(-10deg)}\n.chain{display:flex;justify-content:space-around;gap:2%;margin:9px 0 10px;padding:6px 4px;background:#ffedc6;border:1.5px solid #efc887;border-radius:19px}\n.chain>div{position:relative;width:23%;font-size:14px;white-space:nowrap;padding:3px 0;line-height:1.5}\n.chain img{display:block;margin:auto;width:90%;height:clamp(35px,calc(7 * var(--viewH)),64px);margin-bottom:2px}\n.chain>div:not(:last-child)::after{content:'';position:absolute;top:38%;right:-12%;width:8px;height:8px;border-top:3px solid #c98542;border-right:3px solid #c98542;transform:rotate(45deg);border-radius:2px}\n.chain .goal{box-shadow:0 0 0 2px #65a65b;background:#f6ffcb;border-radius:13px}.chain .later{opacity:.4}\n.demo{display:flex;align-items:center;justify-content:center;gap:9px;font-size:21px;margin:6px 0 12px}\n.demo img{width:19%;height:clamp(39px,calc(8 * var(--viewH)),70px)}\n.rules p{text-align:left}.rules .content>p{margin-bottom:10px}.rules b,.progress b{color:#236c4c}\n.characterLine{display:flex;align-items:center;gap:10px;text-align:left;color:#724637;background:#f9e7ec;border-radius:17px;padding:10px;margin:13px 0 6px}\n.characterLine img{width:24%;height:clamp(71px,calc(10 * var(--viewH)),91px)}.characterLine p{font-size:15px;margin:0}\n.checks{display:flex;justify-content:center;gap:7px;margin:16px 0}\n.checks>div{position:relative;width:16%;font-size:14px}\n.checks>div img{width:100%;height:clamp(30px,calc(5 * var(--viewH)),53px);margin-bottom:3px}\n.checks .sent img{opacity:.45}.check{width:20px;height:20px;position:absolute;right:0;top:0;border-radius:50%;background:#469f53;padding:3px;z-index:1}\n.days{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin:13px auto 16px}\n.day{padding:7px 1px 8px;background:linear-gradient(#fff8db,#ffdf92);box-shadow:0 3px #c0803d;border:1.8px solid #a66b33;border-radius:16px}\n.day b{display:block;font-size:20px;margin-bottom:3px;color:#a95016}.day span{font-size:14px}\n.day.shut{opacity:.7;background:#f0e4cf;box-shadow:0 2px #c2ab87;border-color:#ceb28f}\n.day.shut b{color:#93664e}\n.day.current{background:#cff3c2;box-shadow:0 3px #358457;border-color:#469660}\n.day.current b{color:#276848}\n.pocket{display:flex;align-items:center;justify-content:center;margin:0 auto 10px;color:#864520;gap:8px;font-size:15px;font-weight:900}\n.pocket i{width:2px;height:14px;background:#e8ba74;margin:0 4px}\n.hero.gift,.hero.prizePic{height:clamp(140px,calc(26 * var(--viewH)),245px);background:radial-gradient(closest-side,#fff3b9,transparent),repeating-conic-gradient(from 15deg,#ffda80b0 0 12deg,transparent 12deg 24deg);border-radius:45% 45% 43% 48% / 45% 50% 43% 46%;overflow:hidden}\n.hero.gift>img{height:80%;animation:wiggle 2.8s ease-in-out infinite}.hero.prizePic>img{height:91%;animation:popIn .4s cubic-bezier(.22,1.4,.73,1.3)}\n.tabs{display:flex;justify-content:space-between;gap:5px;padding:3px;background:#f1d29f;border-radius:18px}\n.tabs button{flex:1;height:37px;border-radius:15px;color:#7c4528}\n.tabs .active{color:#fff;background:#419465;box-shadow:inset 0 2px #7cc581,0 2px #2c6a42}\n.fitting{padding:4px 0;display:flex;justify-content:center;align-items:center;gap:5%;text-align:left;margin:8px 0 10px;background:radial-gradient(ellipse at 30% 50%,#ffe8ad,transparent 70%)}\n.fitting img{width:39%;height:clamp(100px,calc(18 * var(--viewH)),170px);animation:bob 2.5s infinite;filter:drop-shadow(1px 4px 1px #683c1b20)}\n.fitting>div{width:49%}.fitting h3{font-size:clamp(17px,4vw,21px)}.fitting p{color:#a35222;font-weight:900;font-size:14px}.fitting small{color:#86614a;display:block;line-height:1.55;font-weight:600}\n.rack{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;padding:2px}\n.look{border:2px solid #e7b676;border-radius:18px;background:#ffedc8;padding:5px 2px 6px;box-shadow:0 2px #d79659;font-size:14px;white-space:nowrap}\n.look img{width:95%;height:clamp(52px,calc(9.3 * var(--viewH)),89px);margin:1px auto 4px}\n.look.active{background:#e6f8d5;border-color:#489663;box-shadow:0 2px #388458,inset 0 0 0 1px #55a45d}\n.look.locked:not(.active){background:#f7e8d5;border-color:#e3c7a4;box-shadow:0 2px #cea780}\n.look .check,.lockmark{right:2px;top:2px;position:absolute}.lockmark{color:#975b35;padding:3px;background:#fffae9;border-radius:50%;border:1.5px solid #b97944}\n.lockmark svg{width:11px;height:13px}\n.group{display:flex;align-items:flex-end;justify-content:center;gap:.7%;padding:10px 4px 8px;min-height:100px;margin:0 auto;background:radial-gradient(ellipse at 50% 70%,#ffd48188,transparent 73%)}\n.group img{width:24%;height:clamp(68px,calc(12 * var(--viewH)),105px);object-position:center bottom;animation:bob 2.8s infinite;filter:drop-shadow(0 3px 1px #8f452937)}\n.group img:nth-child(2n){animation-delay:-1.3s}\n.photo{background:#fffdf4;border:1.5px solid #eecc8c;box-shadow:0 3px 0 #e5bc80;border-radius:13px;padding:8px;margin:12px 0 14px}\n.photo .group{background:#efbb7a var(--kitchen-image) center top/cover;border-radius:9px}\n.photo p{font-size:14px;text-align:left;padding:0 5px}\n.photo p.quote{color:#98502e}\n.earn{font-size:27px;line-height:1.3;color:#ab550f;display:flex;justify-content:center;margin:10px 0 1px;gap:10px}\n.result .content>.row .btn{font-size:15px;min-height:40px}\n@media(max-aspect-ratio: 4/5){\n :root{--w:94vw;--u:min(calc(1 * var(--viewH)),1.93vw)}\n #brand{font-size:clamp(20px,5.55vw,29px)}\n header{--s:clamp(34px,9.8vw,49px);top:calc(env(safe-area-inset-top) + calc(2 * var(--viewH)));width:92%}\n #purse{font-size:clamp(16px,4.6vw,21px)}\n #diners{padding:clamp(46px,calc(8.9 * var(--viewH)),112px) 0 0;gap:.2%}\n .customer{width:33.2%}\n .wish{gap:.14em;min-width:85%;font-size:clamp(12px,3.38vw,19px);height:min(22%,12vw);padding:.15em .58em .14em .35em;margin-bottom:8%}\n .wish img{width:8.5vw;max-width:40%;height:100%}\n .avatar{width:99%;height:min(70%,36vw);object-position:50% 100%}\n #hints{font-size:clamp(13px,3.55vw,19px)}#hint{gap:.3em}\n nav{padding-left:0;padding-right:0;gap:1.6%}\n .circle span{height:min(79%,14.3vw);aspect-ratio:1/1}\n nav button{font-size:clamp(13px,3.62vw,20px);max-height:19.6vw}\n .circle b{min-width:94%;padding:.17em .2em}\n #supply{margin-bottom:10%;height:min(75%,15vw);align-self:center;top:12%;font-size:clamp(16px,4.6vw,24px)}\n #supply img{height:103%}\n}\n@media(max-aspect-ratio: 11/20){\n #board{grid-template:repeat(5,minmax(0,1fr))/repeat(4,minmax(0,1fr))}\n .cell:nth-child(8n+5),.cell:nth-child(8n+7){background:linear-gradient(155deg,#fff1cc,#ffe6b0)}\n .cell:nth-child(8n+6),.cell:nth-child(8n+8){background:linear-gradient(155deg,#fff9dd,#ffedc1)}\n #studio{grid-template-rows:minmax(0,33fr) minmax(0,6fr) minmax(0,44fr) minmax(0,6fr) minmax(0,11fr)}\n #scene{background-size:calc(111 * var(--viewH)) 96%;background-color:#ffc780}\n}\n@media(max-height:710px){\n #diners{padding-top:max(46px,calc(8.3 * var(--viewH)))}\n .wish{margin-bottom:6%}\n .cap{padding:9px 38px;min-height:46px}.ex{height:31px;width:31px}\n .content{padding-top:10px;padding-bottom:7px}footer{padding:5px 12px 14px}\n .btn{min-height:40px;padding:.46em .43em}\n .fitting img{height:calc(15.4 * var(--viewH))}.fitting{margin:2px 0 4px}.look img{height:calc(8.1 * var(--viewH))}.look{padding:4px 2px}\n .day{padding:4px 0}.day b{font-size:18px}.chain{margin:6px 0}.pocket{margin-bottom:6px}\n #supply img{height:96%}\n}\n@media(max-width:360px){\n #hint{font-size:12px}#rail{gap:1.5%}.wish{padding:.13em .37em}.wish img{width:7vw}\n .day span,.look,.chain>div{font-size:12px}.rack,.days{gap:6px}.btn{font-size:14px}.avatar{height:min(64%,36vw)}\n #brand{font-size:19px}.ex{right:6px}h2{font-size:18px}\n}\n@media(max-height:560px) and (orientation:landscape){\n :root{--w:min(93vw,calc(200 * var(--viewH)));--u:min(calc(1.28 * var(--viewH)),.8vw)}\n #scene{background-size:100% 100%;padding:0 0 5px}\n header{height:12%;width:94%;top:1%;--s:min(calc(9 * var(--viewH)),5vw)}\n #brand{font-size:min(calc(4.5 * var(--viewH)),3.2vw)}#purse{font-size:15px}\n #studio{grid-template-columns:1fr 1.45fr;grid-template-rows:13% 45% 13% 9% 20%;column-gap:2%}\n #diners{grid-area:2/1/3/2;padding:2% 0 0;gap:1%}\n #board{grid-area:2/2/6/3;margin:3px 0 8px}\n #rail{grid-area:3/1/4/2;height:83%;font-size:13px;gap:1%}#timer img{height:97%}\n #hints{grid-area:4/1/5/2;font-size:min(calc(3.1 * var(--viewH)),1.58vw)}\n nav{grid-area:5/1/6/2;padding:0 2px 4px;gap:1%}\n .wish{padding:.22em;min-height:0;font-size:min(1.52vw,calc(3 * var(--viewH)));gap:2px;margin-bottom:8%;height:21%}.wish img{width:3.4vw;max-width:37%}\n .customer .tag{font-size:min(1.8vw,calc(3.4 * var(--viewH)));min-width:0}\n nav button,.circle b{font-size:clamp(11px,1.7vw,15px)}.circle b{min-width:99%;padding:.18em .1em}\n #supply{font-size:clamp(13px,1.9vw,16px)}#supply img{height:92%}\n #board{--gap:min(calc(1.24 * var(--viewH)),.7vw)}\n .hero{height:110px}.content{padding-top:6px}\n}\n@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}\n\n/* The frame records repeat draws independently from rarity. */\n.rank{display:inline-flex;justify-content:center;align-items:center;min-width:1.9em;font-size:12px;font-family:Arial,\"PingFang SC\",sans-serif;line-height:1.4;padding:0 .31em;border-radius:8px;color:#fff;box-shadow:0 1px #58251950;background:#557c68;font-weight:900}\n.r1{background:#2e7bb3}.r2{background:#8750a3}.r3{background:#c25214}.r4{background:linear-gradient(140deg,#ca2674,#664ab3)}\n.rankframe1{--metal:linear-gradient(140deg,#995126,#ffca81 38%,#a74e26 55%,#eea56b 73%,#8c4125);--rim:#97441d;--shade:#fff4d5}\n.rankframe2{--metal:linear-gradient(130deg,#899aaf,#e8fdff 27%,#839dbd 41%,#effdff 66%,#899ebb);--rim:#697e93;--shade:#f1fbff}\n.rankframe3{--metal:linear-gradient(120deg,#fdbe21,#fff581 27%,#f9aa16 38%,#fff8a3 55%,#ee8e00 70%,#ffdb2b);--rim:#b76d10;--shade:#fff3ab}\n.rankframe4{--metal:linear-gradient(135deg,#ff78cf,#fff28a,#38e4bb,#80b5ff,#ea94ff,#ff77b6);--rim:#9b58a5;--shade:#fff3fc}\n#sheet .framed{border:4px solid transparent;background:linear-gradient(145deg,white,var(--shade)) padding-box,var(--metal) border-box;box-shadow:0 0 0 1.6px var(--rim),0 3px 0 var(--rim)}\n#sheet .framed.active{outline:2px dashed #27965e;outline-offset:3px}\n.rankframe3 img,.rankframe4 img,.customer[data-grade=\"3\"] .avatar,.customer[data-grade=\"4\"] .avatar,.fitting .sway,.cell[data-grade=\"3\"] img.ghost,.cell[data-grade=\"4\"] img.ghost{animation:sway 2.8s ease-in-out infinite;transform-origin:50% 77%;filter:drop-shadow(0 0 3px #ffd95a)}\n.rankframe4 img,.customer[data-grade=\"4\"] .avatar,.cell[data-grade=\"4\"] img.ghost{filter:drop-shadow(2px 0 2px #ffa0ec) drop-shadow(-2px 0 2px #6dfbff)}\n@keyframes sway{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg) translateY(-2px)}}\n.customer[data-grade=\"1\"] .tag,.cell[data-grade=\"1\"]{outline:2px solid #bb632f}\n.customer[data-grade=\"2\"] .tag,.cell[data-grade=\"2\"]{outline:2.5px solid #91a8bf}\n.customer[data-grade=\"3\"] .tag,.cell[data-grade=\"3\"]{outline:3px solid gold;box-shadow:0 1px 0 4px #a95c1d,0 0 10px #fff9b9}\n.customer[data-grade=\"4\"] .tag,.cell[data-grade=\"4\"]{outline:2px solid #fbf3e4;box-shadow:0 -2px 0 3px #f0a6f3,1px 2px 0 4px #85def2}\n.cell[data-grade=\"1\"]:empty,.cell[data-grade=\"0\"]:empty{outline:0}\n.look .rank,.cardview .rank{position:absolute;left:1px;top:2px;z-index:2}\n.secret{display:grid;place-content:center;height:clamp(52px,calc(9.3 * var(--viewH)),89px);font-size:40px;font-weight:1000;color:#b4739c}\n.fitting .secret{width:39%;height:clamp(100px,calc(18 * var(--viewH)),170px);font-size:70px}\n.gradeTag{font-size:14px;color:#347357}\n.stitches{max-width:290px;margin:5px auto 0;font-size:14px;font-weight:700}\n.stitches>div{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:2px}\n.thread{margin-top:5px}\n.thread i{display:inline-block;background:#e9d9b9;box-shadow:inset 0 1px 1px #54230c25;border-radius:4px;height:10px;flex:1}\n.thread .lit{background:#c37b47}.thread .lit:nth-child(n+3){background:#97b8d1}.thread .lit:nth-child(n+5){background:#fdbb2b}.thread .lit:nth-child(n+7){background:linear-gradient(140deg,#fa77b0,#85cdff,#5ed2a5)}\n.fitting .stitches{font-size:12px;margin:2px 0 0}\n.fitting .stitches>div{display:flex;gap:2px}\n.fitting .stitches .thread{margin-top:3px}.fitting .stitches .thread i{height:7px}\n.featured{position:relative;display:flex;height:clamp(95px,calc(17 * var(--viewH)),165px);border-radius:19px;gap:1%;padding:0 1% 3%;background:var(--kitchen-image) top center/cover;box-shadow:0 3px #d69857}\n.featured img{width:24%;height:100%;object-position:50% 100%;filter:drop-shadow(0 3px 1px #67361743)}\n.daily{border-radius:13px;background:#ffe7b3;font-size:14px;padding:7px 8px;margin-bottom:9px;color:#874a21}\n.milestones{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;padding:2px 0 6px;white-space:nowrap}\n.milestones span{font-size:13px;padding:5px 1px;border-radius:13px}\n.probability{margin:11px 0 7px;font-size:14px}\n.probability b{color:#bd462e}\n.links{display:flex;align-items:center;justify-content:space-around;margin:12px auto 0}\n.links button{font-size:14px;padding:9px 3px;color:#804326;text-underline-offset:4px;text-decoration:underline;text-decoration-color:#d8a56b}\n.odds{border-radius:14px;padding:9px 18px;background:#fff0c6}\n.odds div{display:grid;grid-template-columns:58px 1fr 58px;padding:4px;align-items:center}\n.odds .rank{font-size:14px}\n.log{width:100%;display:flex;justify-content:space-between;align-items:center;padding:5px 0;gap:5px;border-bottom:1px dashed #d59657;font-size:14px}\n.log>img{width:11%;height:42px}.log>span:first-child{font-size:12px}.log>span:last-child{font-size:13px}\n.openGift{width:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;min-height:min(calc(43 * var(--viewH)),350px);background:radial-gradient(ellipse closest-side,#ffe6a4,transparent)}\n.openGift img{width:57%;height:clamp(100px,calc(24 * var(--viewH)),230px);animation:wiggle 1.6s infinite}\n.cardview,.back{display:flex;position:relative;align-items:center;flex-direction:column;justify-content:center;padding:5px 0 8px;gap:4px;width:100%;border:2px solid #e4b275;background:linear-gradient(160deg,#fffdf3,#ffe8ad);border-radius:14px;box-shadow:0 2px #c78852}\n.cardview.big{margin:13px auto 14px;max-width:63%;padding:18px 6px 10px;font-size:18px;animation:popIn .26s ease-out}\n.cardview.big .rank{font-size:16px;left:6px;top:6px}\n.cardview.big img{height:clamp(100px,calc(25 * var(--viewH)),225px);width:95%}\n.pack{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:9px 7px;padding:7px 2px;margin:8px 0 12px}\n.cardview.small,.back{min-height:clamp(128px,calc(18 * var(--viewH)),164px);height:100%;font-size:13px}\n.cardview.small{padding:19px 2px 4px;justify-content:space-between;animation:popIn .23s ease-out}\n.cardview.small img{width:95%;height:clamp(49px,calc(8.5 * var(--viewH)),78px)}\n.cardview.small small{color:#b14927;font-weight:900;font-size:12px;letter-spacing:-.03em}\n.cardview.small b{display:flex;flex:1;align-items:center;word-break:break-all}\n.back{background:radial-gradient(ellipse,#fff6ae,#ef856b);border:3px solid #893b24;box-shadow:inset 0 0 0 3px #ffcb75,0 2px #b15f37}\n.back img{width:88%;height:auto}\n@media(max-width:370px){\n .milestones span{font-size:12px;letter-spacing:-.05em}.milestones{gap:5px}\n .fitting .stitches{font-size:12px}.fitting .stitches span{display:none}\n .cardview.small{font-size:12px}.pack{gap:9px 5px}\n .log{font-size:12px}\n}\n@media(max-aspect-ratio:11/20){\n .cell.empty{background:#f0be7a}\n .cell.serve{background:#deffc1}\n .cell.chosen{background:#ffd76c}\n #scene{background-size:calc(111 * var(--viewH)) 100%}\n}\n@media(prefers-reduced-motion:reduce){*,*::after,*::before{animation:none!important}}\n\n.resume{background:var(--paper);border:3px solid #7f4824;border-radius:22px;box-shadow:var(--shadow);padding:24px;color:var(--text);text-align:center;font-size:15px}\n.resume::backdrop{background:#47230688}\n.resume p{margin:12px 0 20px}.resume .btn{width:100%}\n\n@supports(height:100dvh){:root{--viewH:1dvh}}\ndialog:not([open]),#dialog:not([open]){display:none}\n.dialogCompat[open],#dialog.dialogCompat[open]{display:block;position:fixed;left:50%;top:50%;margin:0;transform:translate(-50%,-50%);z-index:90;box-shadow:0 0 0 200vmax #44200e85}\n.dialogCompat.resume[open]{z-index:95}\nbody:has(.dialogCompat[open]) #scene{pointer-events:none}\n.ex:not(:disabled):active{transform:translateY(-50%) scale(.95)}\n@supports not (aspect-ratio:1/1){.circle span{width:82%}.cell .check{height:28%}.cell img.treat{height:52%}}\n@supports not (height:clamp(10px,22px,40px)){\n :root{--w:94vw;--u:1.65vw}header{--s:36px}#scene{height:calc(var(--viewH) * 100);background-size:auto 100%}\n #diners{padding-top:9vh}.wish{font-size:13px}.avatar{height:65%}#board{--gap:4px}\n .look img,.chain img{height:56px}.hero,.fitting img{height:112px}.cardview.small img{height:54px}.cardview.big img{height:150px}\n}\n\n/* Storybook */\n#dialog.cinema{width:min(100vw,calc(var(--viewH) * 66),550px);height:calc(var(--viewH) * 100);max-height:none;max-width:none}\n#dialog.cinema::backdrop{background:#30213fce;backdrop-filter:blur(12px)}\n#sheet.tale{height:100%;max-height:none;border:0;border-radius:0;box-shadow:0 0 80px #241433bd;background:#603853;animation:none}\n.tale .cap{position:absolute;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none}\n.tale .content{height:100%;padding:0;overflow:hidden}\n.stage{isolation:isolate;height:100%;width:100%;position:relative;overflow:hidden;background:linear-gradient(#363665,#ca7398 38%,#ffbf79 58%,#69445f);font-weight:800}\n.stage::before,.stage::after,.tableau{position:absolute;inset:0;content:\"\";pointer-events:none}\n.stage::before{background:var(--ball) center 46%/cover no-repeat;z-index:-2;animation:slowpan 14s ease-out both}\n.stage::after{z-index:-1;background:linear-gradient(#251a3f52,transparent 22%,transparent 58%,#4622387a)}\n.storyTop{position:absolute;top:max(14px,calc(env(safe-area-inset-top) + 6px));left:5%;width:90%;display:flex;align-items:center;justify-content:space-between;z-index:6}\n.storyTop button{height:37px;min-width:61px;border:1.4px solid #ffeabca8;border-radius:25px;color:#fff7dd;font-size:14px;box-shadow:0 2px 0 #371e3680;background:#3c253bba}\n.pips{display:flex;gap:5px;align-items:center;background:#4a2f3cb5;padding:9px 12px;border-radius:20px}\n.pips i{width:7px;height:7px;border-radius:6px;background:#ffe3ba66}\n.pips i.past{background:#ffce60}.pips i.now{width:22px;background:#ffefac;box-shadow:0 0 10px #ffff8b}\n.stage .script{width:90%;margin:0 auto;position:absolute;bottom:max(4%,calc(env(safe-area-inset-bottom) + 13px));left:5%;padding:26px 18px 13px;background:linear-gradient(#fff9e9,#fff2d2);border-radius:25px;box-shadow:inset 0 0 0 3px #fffdf4,inset 0 0 0 5px #ffcf82,0 5px 0 #97491e,0 10px 24px #50221655;border:3px solid #753d2a;z-index:5;text-align:left;animation:turn .34s ease-out}\n.script .speaker{position:absolute;top:-20px;left:15px;display:inline-flex;align-items:center;justify-content:center;transform:rotate(-3deg);background:#3e926c;border:2px solid #483e28;font-size:16px;color:#fffee9;min-width:93px;padding:5px 15px 7px;border-radius:19px;box-shadow:inset 0 2px #95d385,0 2px #593522}\n.shot1 .speaker,.shot3 .speaker{background:#936abc;box-shadow:inset 0 2px #deb6ff,0 2px #593522}\n.shot2 .speaker{background:#d9697b;box-shadow:inset 0 2px #ffbcc4,0 2px #593522}\n.script h3{font-size:clamp(17px,4.7vw,22px);line-height:1.36;letter-spacing:-.02em}\n.script p{font-size:clamp(15px,3.8vw,17px);line-height:1.58;min-height:4.75em;color:#76462e;font-weight:600;margin:.36em 0 .6em}\n.turns{display:flex;justify-content:space-between;align-items:center;gap:17px}\n.turns button:first-child{color:#966046;font-size:14px;padding:9px 5px}\n.turns button:disabled{opacity:.38}\n.turns .btn{max-width:54%;min-height:42px;padding:8px 14px}\n.tableau{top:12%;bottom:calc(6% + 230px);display:flex;align-items:flex-end;justify-content:center}\n.cast{position:absolute;bottom:1%;left:1%;width:98%;display:flex;align-items:flex-end;justify-content:center;gap:0}\n.cast .actor{position:relative;display:block;width:33%;height:auto;animation:walkIn .86s cubic-bezier(.3,.15,.2,1.12) backwards}\n.cast .actor::before,.sorryGhost::after{position:absolute;content:\"\";bottom:0;left:10%;width:80%;height:12%;border-radius:50%;background:#6936225c;filter:blur(3px)}\n.cast .a0{animation-delay:.17s;z-index:1}.cast .a2{animation-delay:.32s}.cast .a3{animation-delay:.52s}\n.cast .a1{z-index:2;bottom:calc(1.2 * var(--viewH))}\n.paper{filter:drop-shadow(0 3px 0 #fff6df66) drop-shadow(0 6px 3px #4c232b3d)}\n.miniActor{width:100%;height:auto;max-height:calc(22 * var(--viewH));object-position:center bottom;animation:jig 2.8s ease-in-out infinite}\n.a1 .miniActor{animation-delay:-1.5s}.a2 .miniActor{animation-delay:-.73s}\n.inviteFly,.bandit,.lostPack,.spriteFairy,.sneak,.sorryGhost{position:absolute;width:46%;max-height:51%;top:11%;left:27%}\n.inviteFly{width:38%;left:31%;top:14%;animation:inbox 1.5s cubic-bezier(.23,1,.48,1.12) both,suspend 3s 1.5s ease-in-out infinite}\n.bandit{top:10%;width:50%;left:25%;animation:steal 4.6s ease-in-out both}\n.lostPack{width:34%;left:30%;animation:goneWind 4s 1.25s both}\n.wind{position:absolute;width:50%;height:20%;left:0;top:25%;border-top:3px solid #fffde3db;border-radius:40%;animation:gust 1.3s 1s infinite both}.w2{animation-delay:1.6s;top:38%}\n.shot2::before{filter:saturate(.48) brightness(.69)}.shot3::before{filter:saturate(.63) brightness(.8)}\n.sadLine .miniActor{animation:huddle 3.4s ease-in-out infinite}.sadLine .actor{animation:turn .65s backwards}\n.drizzle{position:absolute;inset:0;background:repeating-linear-gradient(110deg,transparent 0 8px,#9cb6e037 9px 10px, transparent 11px 30px);opacity:.66;mask-image:linear-gradient(transparent,black,transparent)}\n.friendsSmall,.gather,.watchers{width:89%;left:5.5%}\n.sorryGhost{animation:apology 2.1s ease-out both,suspend 3.6s 2.1s infinite;top:5%}\n.spriteFairy{width:52%;left:24%;top:4%;animation:born .95s cubic-bezier(.22,1.4,.62,1) both,suspend 3s .98s infinite;filter:drop-shadow(0 0 18px #fffeb0)}\n.sunring{width:68%;height:70%;position:absolute;left:16%;top:-6%;background:radial-gradient(ellipse,#fffbd0 0,#ffe878c9 22%,transparent 70%);animation:pulseSun 2s alternate infinite}\n.sneak{width:33%;top:11%;left:52%;animation:apology 1.8s both,suspend 2.5s 1.8s infinite}\n.lastDance .actor{width:25%}\n.lastDance .miniActor{animation:partyHop 1.7s infinite ease-in-out}.lastDance .a0 img{animation-delay:-.8s}.lastDance .a3 img{animation-delay:-1.2s}\n.loading .tableau *{animation-play-state:paused!important}\n.motes{position:absolute;inset:0;pointer-events:none;overflow:hidden;border-radius:inherit}\n.motes i{position:absolute;width:10px;height:13px;background:#fff7a0;clip-path:polygon(50% 0,64% 37%,100% 49%,64% 64%,50% 100%,36% 64%,0 49%,36% 37%);animation:twinkle var(--n) var(--d) infinite ease-in-out}\n.motes i:nth-child(3n){background:#fffcec;width:6px;height:9px}\n@keyframes slowpan{from{transform:scale(1.07)}to{transform:scale(1)}}\n@keyframes turn{from{opacity:0;transform:translateY(10px)}}\n@keyframes walkIn{0%{transform:translate(-95%,18%) rotate(-18deg);opacity:0}65%{transform:translate(5%,-10%) rotate(5deg)}100%{transform:none;opacity:1}}\n@keyframes jig{0%,100%{transform:translateY(0) rotate(-3deg)}48%{transform:translateY(-7px) rotate(3deg)}}\n@keyframes inbox{from{transform:translate(-130%,-80%) rotate(-64deg) scale(.1)}to{transform:rotate(-5deg)}}\n@keyframes suspend{0%,100%{transform:translateY(0) rotate(-5deg)}50%{transform:translateY(-9px) rotate(5deg)}}\n@keyframes steal{0%{transform:translate(145%,39%) rotate(30deg)}28%{transform:translate(-22%,12%) rotate(-13deg)}44%{transform:translate(0,-4%) rotate(9deg)}65%,86%,100%{transform:translate(-10%,7%) rotate(-8deg)}}\n@keyframes goneWind{0%{transform:translate(-10%,53%) scale(.55);opacity:0}12%{opacity:1}35%{transform:translate(32%,2%) rotate(25deg)}74%,100%{transform:translate(218%,-128%) rotate(295deg);opacity:0}}\n@keyframes gust{0%{opacity:0;transform:translateX(-120%) rotate(6deg)}30%{opacity:.9}100%{opacity:0;transform:translateX(240%) rotate(-19deg)}}\n@keyframes huddle{0%,100%{transform:translateY(2px) rotate(4deg)}50%{transform:translateY(7px) rotate(0deg)}}\n@keyframes apology{0%{transform:translateY(-40%) scale(.5);opacity:0}60%{transform:translateY(3%) scale(1.06)}100%{transform:rotate(-5deg)}}\n@keyframes born{0%{opacity:0;transform:rotate(-100deg) scale(.02)}100%{transform:rotate(-5deg)}}\n@keyframes pulseSun{from{opacity:.4}to{opacity:1}}\n@keyframes twinkle{0%,100%{opacity:.1;transform:translateY(0) scale(.25)}47%{opacity:.98;transform:translateY(-10px) scale(1.2) rotate(90deg)}}\n@keyframes partyHop{0%,53%,100%{transform:translateY(0)}24%{transform:translateY(-10px) rotate(3deg)}76%{transform:translateY(-3px) rotate(-3deg)}}\n@media (max-height:720px){.script p{font-size:14px;min-height:4.3em;line-height:1.46}.stage .script{bottom:max(14px,env(safe-area-inset-bottom));padding:21px 14px 10px}.tableau{bottom:221px;top:10%}.script h3{font-size:16px}.turns .btn{min-height:37px}}\n@media(max-height:480px) and (orientation:landscape){\n #dialog.cinema{width:100vw}.stage .script{left:49%;width:49%;bottom:6%}.tableau{right:52%;top:16%;bottom:10%}.cast .actor img{max-height:31vh}.script p{font-size:14px;min-height:0}.storyTop{top:8px}\n}\n@media(min-height:721px) and (min-width:480px){.tableau{bottom:calc(7% + 246px)}}\n@media(prefers-reduced-motion:reduce){.lostPack,.wind{display:none}}\n\n/* Card theatre */\n.showcase{position:relative;width:100%;isolation:isolate;overflow:hidden;border:2px solid #54306c;border-radius:22px;height:clamp(130px,calc(23 * var(--viewH)),207px);background:radial-gradient(ellipse at 78% 100%,#ff9eac 0,#9867c2 25%,transparent 70%),radial-gradient(ellipse at 40% 162%,#fbd5a8,#765698 54%,#322158 85%);box-shadow:0 3px #915070,inset 0 0 0 3px #fbdaa066;margin:5px 0 13px}\n.showcase::after{position:absolute;bottom:-22%;left:-22%;width:147%;height:40%;border-radius:50%;background:linear-gradient(#fdc08c,#d2708b);box-shadow:0 -4px 0 #ffdfa6,0 -7px 11px #ffddad9e;content:'';z-index:-1;transform:rotate(-7deg)}\n.heroCopy{width:47%;height:100%;color:#ffefdb;text-align:left;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:7%;padding-left:6%;position:relative;z-index:1}\n.heroCopy span{display:inline-flex;background:#fff1b8;color:#82375d;border-radius:18px;padding:4px 9px;font-size:clamp(11px,2.98vw,13px);white-space:nowrap}\n.heroCopy strong{font-size:clamp(21px,6.45vw,31px);background:linear-gradient(#fffdeb 34%,#ffce78);color:#ffe08d;background-clip:text;-webkit-background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 2px 0 #552558);white-space:nowrap}\n.heroCopy small{color:white;font-size:clamp(13px,3.28vw,15px);font-weight:800;line-height:1.42;text-shadow:0 1px 3px #461b46}\n.spaceAct{position:absolute;inset:0 0 0 44%;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none}\n.ufo,.beam,.beamCake{position:absolute}\n.ufo{width:84%;height:74%;top:1%;animation:floatUFO 4s ease-in-out infinite;filter:drop-shadow(0 3px 0 #4d22608c) drop-shadow(0 0 10px #f5fbffd4)}\n.beam{width:58%;height:49%;bottom:2%;background:linear-gradient(#ecffb6ee,#71ffdbde 50%,#d1ffec00);clip-path:polygon(38% 0,62% 0,100% 100%,0 100%);animation:beam 4s infinite}\n.beamCake{height:24%;width:31%;bottom:1%;animation:capture 4s ease-in-out infinite}\n@keyframes floatUFO{0%,100%{transform:translate(7%,2%) rotate(7deg)}35%,65%{transform:translate(0,-1%) rotate(-3deg)}82%{transform:translate(-6%,6%) rotate(-7deg)}}\n@keyframes beam{0%,20%,76%,100%{opacity:0}36%,60%{opacity:1}}\n@keyframes capture{0%,25%,100%{transform:none;opacity:1}42%{transform:translateY(-27%) rotate(-10deg)}63%,80%{transform:translateY(-135%) rotate(38deg) scale(.3);opacity:0}81%{transform:translateY(80%) scale(.7);opacity:0}92%{transform:none;opacity:1}}\n.draw footer{padding-top:3px}.draw .daily{margin-bottom:0}.draw .links{margin-top:0}.draw .probability{margin-bottom:0}\n.draw .content{padding-bottom:0}.draw .content p.tip{font-size:14px;margin:9px auto 6px}.plainReturn{font-size:14px;margin:9px auto -6px;padding:6px 16px;min-height:34px}\n.rank{white-space:nowrap}.odds div{grid-template-columns:78px 1fr 60px}.log .rank{font-size:11px}.log>img{flex-shrink:1}\n#sheet.wardrobe{height:min(calc(91 * var(--viewH)),835px)}\n.wardrobe .content{display:flex;flex-direction:column;flex:1 1 auto;overflow:hidden;padding:9px 12px 0}\n.wardrobe .content>*:not(.rack){flex-shrink:0}\n.wardrobe .fitting{margin:5px 0 4px;gap:3%;justify-content:flex-start;padding-left:3%}\n.wardrobe .fitting>div{width:56%}\n.wardrobe .fitting img,.wardrobe .fitting .secret{height:clamp(88px,calc(14.4 * var(--viewH)),145px)}\n.fitting p{margin:3px 0;line-height:1.24}.fitting .gradeTag{font-size:12px}\n.selectors{display:flex;align-items:center;padding:2px 0 7px;gap:3px}\n.selectors button{flex:1;color:#734f3b;border-radius:11px;border:1px solid #edc888;background:#fff5d7;height:34px;font-size:clamp(11.5px,3vw,14px);font-weight:800}\n.selectors button.sel{color:white;background:#974b35;border-color:#713b23}\n.selectors button{min-width:0;padding:0;white-space:nowrap;font-size:clamp(11px,3vw,14px)}.selectors button:last-child{flex:1.86;white-space:nowrap}.selectors button:nth-child(3):not(.sel){color:#a73548;background:#ffe2dc;border-color:#efac98}\n.wardrobe .fitting p{font-size:clamp(11.5px,3.5vw,14px)}\n.wardrobe .rack{min-height:0;flex:1 1 auto;overflow-y:auto;overscroll-behavior:contain;align-content:start;gap:9px;padding:6px 5px 10px;-webkit-overflow-scrolling:touch;scrollbar-width:thin;scrollbar-color:#ddba91 transparent;touch-action:pan-y}\n.countLine{padding-top:7px;font-size:13px;color:#97562e}\n.look{font-size:clamp(12px,3.1vw,14px);border-radius:15px;padding:15px 1px 6px;min-width:0}\n.look img{height:clamp(56px,calc(10.3 * var(--viewH)),99px);margin:3px auto 2px}\n.look .secret{height:clamp(56px,calc(10.3 * var(--viewH)),99px);margin:3px auto 2px;color:#a04191}\n.look> b{display:block;white-space:normal;line-height:1.2;min-height:1.22em}\n.look.active{outline:3px solid #3f9960;outline-offset:1px}\n.look.locked:not(.active){opacity:.9}\n#sheet .rarity0:not(.framed){border-color:#93b789;background:linear-gradient(#faffe9,#e5efd1);box-shadow:0 2px #82956a}\n#sheet .rarity1:not(.framed){border-color:#559dc5;background:radial-gradient(ellipse at top,#fffefd,#cbeaFC);box-shadow:0 2px #5395b1}\n#sheet .rarity2:not(.framed){border-color:#b28adc;background:linear-gradient(145deg,#f5dfef,#eddefe 38%,#fdf8ff 65%,#e3d1ff);box-shadow:0 2px #8553a3,inset 0 0 0 2px #fffdfd}\n#sheet .rarity3:not(.framed){border-color:#db9231;background:radial-gradient(ellipse at 50% 44%,#fff7df,#ffedb7 42%,#ffcf62 98%);box-shadow:0 2px #ab6828,inset 0 0 0 2px #ffffe2}\n#sheet .rarity4:not(.framed){border-color:#9b5fb0;background:linear-gradient(130deg,#ffc5da,#ffe3b4,#faffd4,#c5fbff,#d3bbff 83%,#ffc5e5);box-shadow:0 2px #8d548e,inset 0 0 0 2px #fffaf0}\n.rarity2 img,.rarity3 img,.rarity4 img,.fitTier2 img,.fitTier3 img,.fitTier4 img{position:relative;filter:drop-shadow(0 1px 2px #8152b555)}\n.rarity3 img,.fitTier3 img{filter:drop-shadow(0 0 4px #ffac1c) drop-shadow(0 0 2px #fff)}\n.rarity4 img,.fitTier4 img{filter:drop-shadow(0 0 4px #e771ce) drop-shadow(0 0 4px #74dbe6)}\n.rarity3:before,.rarity4:before{content:\"✦\";font-size:19px;color:#ea8d03;position:absolute;top:24%;right:8%;text-shadow:0 1px #fff4c6,0 0 6px #fff;z-index:1;animation:twinkle 2.3s ease-in-out infinite;pointer-events:none}\n.rarity4:before{color:#c448bb}.rarity4 .rank,.cardview.small .rank{font-size:11px}\n.cardview.small .r4{font-size:10px;padding:1px 2px}\n.cardview.big.rarity4 img,.cardview.big.rarity3 img{animation:partyHop 2.1s ease infinite}\n.cardview.big.rarity3:before,.cardview.big.rarity4:before{font-size:32px}\n.sparkRain{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:15}.sparkRain i{position:absolute;left:50%;top:45%;font-style:normal;font-size:17px;text-shadow:0 0 5px #fff6b5}\n#sheet.shine3 .cap{color:#70301c;background:linear-gradient(130deg,#ffc958,#fff6be,#ffae48)}\n#sheet.shine4 .cap{color:#68375d;background:linear-gradient(130deg,#f2b5fc,#ffdbab,#f8fabf,#8be7ec,#c8b3ff);background-size:205%;animation:pearl 3s infinite alternate}\n@keyframes pearl{to{background-position:100% 100%}}\n@media(max-height:680px){.cap{min-height:42px;padding:8px 43px}.wardrobe footer{padding-bottom:12px}.wardrobe .fitting img,.wardrobe .fitting .secret{height:82px}.tabs button{height:32px}.selectors button{height:30px}.fitting small{font-size:12px}.fitting .stitches .thread{display:none}.draw .showcase{height:128px}.draw .pocket{margin-bottom:5px}.draw .content{padding-top:8px}.draw .daily{font-size:12px}.draw .milestones span{font-size:11px}.draw .links button{font-size:13px}.draw .probability{margin-top:5px}.draw .btn{font-size:14px}.draw footer{padding-bottom:10px}}\n@media(max-height:485px) and (orientation:landscape){.wardrobe .content{display:block;overflow:auto}.wardrobe .rack{overflow:visible}}\n\n/* Invitation and themed catwalk */\n.dates,.dresshead,.tally{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}\n.dates button{min-width:50px;padding-bottom:4px;height:35px;font-size:27px;color:#94532e;background:#ffe7a9;border-radius:16px}\n.dates button:disabled{opacity:.42}\n.inviteBar{background:linear-gradient(120deg,#ffe5bf,#fff5d3 60%,#ffd285);border:2px dashed #d99054;width:100%;padding:9px;display:flex;align-items:center;gap:9px;text-align:left;border-radius:17px}\n.inviteBar img{width:21%;transform:rotate(-8deg);height:50px}.inviteBar small{display:block;font-size:12px;margin-top:5px;color:#935116}.inviteBar strong{margin-left:auto;padding:8px;color:white;background:#489567;border-radius:12px;font-size:13px}\n.day.ballDay:not(.shut){background:linear-gradient(#ffcedb,#ff9279)}\n.day span{font-size:clamp(11px,3vw,14px)}\n.toParty{font-size:14px;background:#ffe5c0;border:1px dashed #cb8347;color:#80421f;border-radius:13px;line-height:1.5;padding:9px 13px;margin:8px auto 0}\n.partyLetter img,.envelope img{width:45%;height:clamp(84px,calc(15 * var(--viewH)),145px);margin:0 auto;filter:drop-shadow(1px 5px 2px #8b37134d);animation:suspend 3s infinite}\n.envelope{position:relative;padding:20px 0;background:#5c5364 var(--ball) 50% 24%/cover;border-radius:18px;color:#fffce2}\n.envelope h3{display:inline-flex;padding:4px 14px;border-radius:13px;background:#54273fc4;margin-top:8px}\n.party .content,.parade .content{padding:10px 12px}\n.stageRow{height:clamp(120px,calc(21 * var(--viewH)),210px);position:relative;display:flex;align-items:end;justify-content:center;gap:0;padding:4px 4px 9px;background:#815642 var(--ball) center 46%/cover no-repeat;border:2px solid #ba713b;border-radius:20px;overflow:hidden}\n.stageRow button,.portrait>img{width:25%;min-width:0;color:#744229;position:relative;padding:0 1px}\n.stageRow button img,.portrait>img{width:100%;height:clamp(62px,calc(11.5 * var(--viewH)),105px);object-fit:contain;object-position:center bottom;filter:drop-shadow(0 3px 2px #612d23a1)}\n.stageRow button b{display:inline-flex;align-items:center;justify-content:center;min-width:72%;border:1.6px solid #68351d;background:#fff3c9;border-radius:18px;height:26px;padding:0 4px;font-size:14px}\n.stageRow button.fit b{background:#dbffae;color:#27683d}.stageRow .lead b{box-shadow:0 0 0 3px #fff5dd}\n.stageRow button.lead img{transform:translateY(-6px);filter:drop-shadow(0 0 6px #fff299)}\n.stageRow .lead::after{content:\"▼\";font-size:14px;position:absolute;top:-20px;left:39%;color:#fff6a8;text-shadow:0 2px #692b18}\n.tally{font-size:15px;line-height:1;color:#8c4518;background:#ffedbc;padding:9px 11px;border-radius:14px;margin:10px 0}\n.tally span{display:inline-flex;align-items:center;gap:6px}.tally b{color:#388652}\n.dresshead{margin:10px 3px 7px}\n.quick{padding:6px 10px;font-size:14px;background:#ffdd8c;border:1.5px solid #bb6c2e;border-radius:15px}\n.partyRack{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;overflow-y:auto;max-height:calc(31 * var(--viewH));padding:3px;align-content:start;overscroll-behavior:contain;touch-action:pan-y}\n.partyLook{color:#834226;padding:6px 0;display:flex;flex-direction:column;align-items:center;gap:3px;background:#fff6d9;border:2px solid #e9bd70;border-radius:16px;min-width:0}\n.partyLook img{width:87%;height:clamp(48px,calc(8 * var(--viewH)),80px)}\n.partyLook b{font-size:13px}.partyLook small{font-size:12px;color:#996133}.partyLook.match{background:#e9fadf;border-color:#86b863}.partyLook.match small{color:#33783c}\n.partyLook.picked{border-color:#358b58;box-shadow:0 0 0 1.5px #358b58}\n.portrait>img{position:relative;width:25%;animation:partyHop 2s ease-in-out infinite}.portrait img:nth-child(2n){animation-delay:-1.1s}\n.albumCard{background:#fff2ce;border:2px solid #efc176;border-radius:19px;padding:9px;margin-bottom:16px}\n.albumCard h3{margin:2px auto 10px}.albumCard .row button{font-size:15px;min-height:38px}.albumCard .row{margin-top:7px}\n.keepsakes{margin-top:13px}.keepsakes>h3:first-child{margin:10px auto 20px;font-size:16px;color:#9d5324}\n@media(max-width:366px){.tally{font-size:13px}.inviteBar b{font-size:14px}.party .btn{font-size:14px}.partyLook b{font-size:12px}.partyLook img{height:47px}.stageRow button b{font-size:12px}.inviteBar strong{font-size:12px}.checks{gap:3px}.checks>div{font-size:12px}}\n@media(max-height:680px){.party .stageRow{height:110px}.stageRow button img{height:57px}.party .tally{margin:6px 0}.dresshead{margin:4px}.party .content p.note{font-size:12px}.partyRack{max-height:calc(24 * var(--viewH))}}\n@media(prefers-reduced-motion:reduce){*,*::after,*::before{animation:none!important;transition:none!important}}\n\n\n/* Kitchen shortcuts and Nini's journal */\n#level{display:inline-flex;align-items:center;justify-content:center;min-width:24%;gap:.23em;padding:0 .42em}\n#level svg{width:.68em}\n#medals.new::after{content:'';position:absolute;top:3%;right:8%;width:.68em;height:.68em;border:2px solid #fff7db;background:#ef5146;border-radius:50%;box-shadow:0 1px 0 #853718}\n#ranks b{padding-inline:.19em}\n#ranks img,#medals img{width:90%;height:99%;bottom:12%}\n#medals img{transform:rotate(6deg)}\n#snack.pinNotice{bottom:auto;top:calc(9 * var(--viewH));font-size:14px;background:#fff7db;color:#793f22;border:2px solid #d99a3b;box-shadow:0 3px #96532c;white-space:nowrap}\n.hostIntro{display:flex;align-items:center;justify-content:center;gap:3%;background:radial-gradient(ellipse at 28% 60%,#fffbe8,transparent 40%),linear-gradient(140deg,#ffe99f,#fff3d5 55%,#ffdda0);border:2px solid #e8b568;border-radius:19px;min-height:90px;padding:7px}\n.hostIntro img{height:clamp(83px,calc(15 * var(--viewH)),139px);width:36%;filter:drop-shadow(0 3px 0 #9b65282c);animation:bob 3.2s ease infinite}\n.hostIntro b,.hostIntro span{display:block;text-align:left}\n.hostIntro b{font-size:18px;margin:0 0 6px}.hostIntro span{font-size:13px;color:#95512a}\n#sheet.pause .btn img{width:1.5em;height:1.5em}\n#sheet.pause .btn{flex:1;white-space:nowrap;padding-inline:4px}\n#sheet.pause .settings,#sheet.pause .row{display:grid;grid-template-columns:1fr 1fr}\n#sheet.pause footer .row{display:flex;margin:0}\n#sheet.pause .content .row:first-of-type{margin-top:15px}\n.medQuick{font-size:14px;display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:4px 9px;margin:6px auto 0;color:#89511d;min-height:34px;background:#ffedb2;border-radius:16px;line-height:1.25}\n.medQuick img{height:24px}\n#sheet.badges,#sheet.ranks{height:min(calc(91 * var(--viewH)),850px)}\n.badges .content,.ranks .content{display:flex;flex-direction:column;min-height:0;flex:1;overflow:hidden;padding:10px 12px 0;gap:9px}\n.badges .content>*:not(.scrollBox),.ranks .content>*:not(.scrollBox){flex-shrink:0}\n.scrollBox{min-height:0;flex:1;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;touch-action:pan-y;scrollbar-color:#dfa967 transparent;scrollbar-width:thin;padding:2px 1px 6px;-webkit-overflow-scrolling:touch}\n.medInfo,.boardSelf{display:flex;align-items:center;gap:8px;padding:6px 9px;background:linear-gradient(145deg,#ffe6a3,#fff3cb 70%,#ffdfa1);border:1.5px solid #e9b557;box-shadow:inset 0 0 0 2px #fff6db;border-radius:18px;text-align:left}\n.medInfo>img{width:21%;height:clamp(58px,calc(9 * var(--viewH)),86px);object-fit:contain}\n.medInfo>div,.boardSelf>div:nth-child(2){flex:1;min-width:0}\n.medInfo h3{font-size:17px;white-space:nowrap;line-height:1.3;margin-bottom:4px}\n.medInfo>div>span,.medInfo small{color:#915330;font-size:13px}\n.medInfo>div>span{display:flex;align-items:center;gap:5px;margin-top:4px}\n.medInfo .softText{font-size:12px;color:#92592d}\n.miniProgress{height:8px;display:block;background:#e7bc78;border-radius:12px;box-shadow:inset 0 1px 3px #98622c64;overflow:hidden}\n.miniProgress i{display:block;height:100%;background:linear-gradient(#a1d76e,#4ca86c);box-shadow:inset 0 -1.5px #418457;border-radius:12px}\n.takeAll,.claim,.equip,.nameCard button{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:3px;font-size:14px;padding:6px 10px;background:linear-gradient(#8bcc62,#389967);color:#fffef1;border:1.5px solid #6d451e;border-radius:14px;box-shadow:0 2px #8d5222,inset 0 2px #cff394;text-shadow:0 1px 1px #27602d;white-space:nowrap;line-height:1.2}\n.takeAll{background:linear-gradient(#fb9168,#ec5746);box-shadow:0 2px #90471c,inset 0 2px #ffe1a5;text-shadow:0 1px 1px #a63826}\n.takeAll b,.claim b{display:flex}\n.metalTabs,.filters,.boardTabs,.profileFaces{display:flex;gap:5px}\n.metalTabs button,.filters button,.boardTabs button,.profileFaces button{flex:1;min-width:0;display:flex;align-items:center;justify-content:center;background:#fff4d8;color:#84512f;border-radius:13px;border:1px solid #ebc483;font-weight:900}\n.metalTabs button{position:relative;flex-direction:column;gap:3px;font-size:14px;padding:6px 0 5px;line-height:1.05}\n.metalTabs .seal{height:clamp(25px,calc(4.3 * var(--viewH)),41px)}\n.metalTabs small{font-size:11px;font-variant-numeric:tabular-nums}\n.metalTabs button[aria-pressed=true],.profileFaces button[aria-pressed=true]{border:2px solid #3f9862;box-shadow:inset 0 0 0 2px #f9ffed;color:#26664a;background:#dbf4ce;padding:5px 0 4px}\n.metalTabs .dot:after{content:'';position:absolute;right:3px;top:3px;width:8px;height:8px;border-radius:50%;background:#ff5447;border:1px solid white;box-shadow:0 1px #ad5935}\n.filters button{font-size:13px;min-height:34px;padding:2px 1px;white-space:nowrap}\n.filters button[aria-pressed=true],.boardTabs button[aria-pressed=true]{color:white;background:#398c65;border-color:#367150;box-shadow:inset 0 1.5px #68b186,0 2px #32674b}\n.medItem{display:flex;align-items:center;text-align:left;gap:9px;border-radius:16px;background:#fff3d7;border:1.3px solid #efcf9a;padding:9px 9px 9px 7px;min-height:83px;margin-bottom:7px}\n.medItem:last-child{margin:0}.medItem.locked{background:#fffaf0}\n.medItem.readyPay{background:linear-gradient(135deg,#fff5d2,#ffedab);border-color:#d8a650}\n.medIcon{width:15%;flex-shrink:0;display:grid;place-items:center}\n.medIcon img{width:100%;max-width:56px;filter:drop-shadow(0 2px 0 #893d2526)}\n.medItem.locked .medIcon img{opacity:.64;filter:saturate(.72)}\n.medText,.scoreNick{flex:1;min-width:0}\n.medText b,.scoreNick b{font-size:15.5px;line-height:1.22;display:block}\n.medText small,.scoreNick small,.boardSelf small,.nameCard small{font-size:13px;font-weight:600;line-height:1.33;display:block;color:#884f31;margin-top:3px}\n.medText small,.medText .quote38{padding-right:.55em;overflow-wrap:anywhere;line-break:strict}\n.medText .quote38{display:block;line-height:1.4;font-size:12px;color:#77516b;margin-top:4px}\n.medText .achieved{color:#257951;font-size:12px;display:block;margin-top:4px}\n.meter{display:flex;gap:7px;align-items:center;color:#99552a;font-size:11.5px;line-height:1.22;margin-top:6px}\n.meter .miniProgress{height:6px;flex:1;background:#f3dab0}\n.medItem .equip,.medItem .claim,.medPrize{width:20%;min-width:56px;font-size:13px;padding:5px 2px;min-height:39px;margin-bottom:2px}\n.medItem .equip,.nameCard button{color:#713e20;background:linear-gradient(#fffbdf,#ffe19b);box-shadow:inset 0 1px white,0 2px #c48c4d;border:1px solid #ba7836;text-shadow:none}\n.medItem .equip.pinned{color:#1f704c;background:#e2f5d6;border:1px solid #5aaf84;box-shadow:0 2px #4a9067}\n.medPrize{color:#935626;display:flex;justify-content:center;align-items:center}\n.smallFoot{display:flex;align-items:center;justify-content:space-between;font-size:13px;color:#805124;text-align:left;gap:5px}\n.smallFoot button,.choosePin,.quitBoard{min-height:36px;color:#287551;padding:4px 5px;font-weight:900;white-space:nowrap}\n.badges footer{padding:3px 14px 7px}\n.boardTabs button{min-height:43px;font-size:clamp(13px,3.72vw,16px);white-space:nowrap}\n.boardTabs button:first-child{flex:.78}\n.boardSelf{gap:8px;padding:9px}\n.badgeAvatar{height:54px;width:54px;object-fit:contain}\n.boardSelf b{font-size:15px}\n.boardSelf>div:nth-child(2)>b,.scoreNick b,.scoreNick small{overflow-wrap:anywhere}\n.boardSelf small{font-size:13px}\n.selfScore{text-align:right}\n.selfScore b{font-size:20px;font-variant-numeric:tabular-nums;color:#23734d}\n.selfScore em{font-size:13px;font-style:normal}\n.selfScore small{display:block;font-weight:800;color:#ac561c;font-size:12px;margin-top:3px}\n.boardRule{font-size:13px;line-height:1.5;color:#854829;background:#fff2d6;padding:7px 9px;border-radius:12px}\n.softEmpty{display:flex;align-items:center;justify-content:center;flex-direction:column;min-height:100%;gap:8px;font-size:16px;color:#7b4026}\n.softEmpty img{height:clamp(75px,calc(17 * var(--viewH)),160px);width:76%;max-width:210px;animation:bob 2.5s infinite;filter:drop-shadow(0 4px 0 #ab592321)}\n.softEmpty small{font-size:13px;font-weight:600;line-height:1.42;color:#96572f}\n.scoreRow{display:flex;align-items:center;gap:9px;background:#fff5df;border-radius:15px;border:1px solid #edcf9d;text-align:left;padding:7px 10px 7px 6px;margin-bottom:6px;min-height:65px}\n.scoreRow.mine{background:#e5f7d9;border:2px solid #69a865}\n.scoreRow .badgeAvatar{height:45px;width:45px}\n.place{display:flex;align-items:center;justify-content:center;width:28px;height:28px;font-size:15px;line-height:1;color:#8b4c2b;border-radius:50%}\n.place.p1,.place.p2,.place.p3{background:linear-gradient(140deg,#fff6a1,#ffb335 85%);box-shadow:inset 0 0 0 2px #fff3bf,0 2px 0 #bd6621;border:1px solid #b9782a;color:#954400}\n.place.p2{filter:grayscale(1)}.place.p3{background:#ebad7f;color:#733f27;box-shadow:inset 0 0 0 2px #ffce9e,0 2px 0 #ad5f27}\n.scoreNick small{display:flex;align-items:center;gap:3px;font-weight:800}\n.scoreNick .seal{height:18px;width:17px}\n.atEnd{color:#9a6132;font-size:13px;line-height:2.3}\n.nameCard{background:linear-gradient(155deg,#ffdf97,#fff1c9);border:2px solid #e7b96b;border-radius:21px;padding:11px 13px 13px;box-shadow:inset 0 0 0 3px #fff6d5}\n.cardHead{display:flex;align-items:center;gap:9px;margin-bottom:9px}\n.cardHead .badgeAvatar{width:clamp(42px,14vw,64px);height:clamp(46px,15vw,65px);filter:drop-shadow(0 3px 0 #bc8b4c59)}\n.cardPrompt{text-align:left;min-width:0;flex:1}\n.cardPrompt label{font-size:17px;font-weight:950}\n.cardPrompt small{font-size:12px;margin-top:2px}\n.nameCard button{min-height:39px;padding:7px 10px;font-size:13.5px}\n.nameField{background:#fffef5;box-shadow:0 2px 0 #fff8d9,inset 0 2px #fae7c8;display:flex;gap:4px;padding:0 11px;border-radius:14px;border:1.7px solid #bd8548;align-items:center}\n.nameField:focus-within{border-color:#2f8558;box-shadow:0 0 0 3px #33915831}\n#cardInput{font:inherit;font-size:17px;text-align:left;flex:1;width:0;min-width:0;height:47px;border:0;padding:0;outline:none;background:transparent;color:#69391d;caret-color:#287551;user-select:text;-webkit-user-select:text;-webkit-touch-callout:default;touch-action:auto}\n#cardInput::placeholder{color:#9b7150;opacity:1;font-size:15.5px;font-weight:600}\n#nameCount{color:#906444;font-size:12px;white-space:nowrap;font-variant-numeric:tabular-nums}\n#cardInput[aria-invalid=true]+#nameCount,#nameWarning{color:#a13d26}\n#nameWarning:not(:empty){margin-top:9px;font-size:13px;text-align:left}\n.profileFaces{margin:13px auto 6px}\n.editBoard .content p.note{font-size:13px;line-height:1.53;text-align:left;margin:6px 3px}\n.editBoard .choosePin{font-size:14px}\n.editBoard footer .errMsg:not(:empty){margin:0 0 9px}\n#dialog.typing[open]{margin:0 auto;position:fixed;inset:var(--typeTop) 0 auto;max-height:var(--typeH);padding-top:6px}\n#dialog.typing #sheet.editBoard{max-height:calc(var(--typeH) - 18px)}\n#dialog.typing .cap{min-height:40px;padding:6px 40px}\n#dialog.typing .content{padding-top:6px}\n#dialog.typing .editBoard footer{padding:6px 12px 10px}\n#dialog.typing .cardHead .badgeAvatar{height:38px;width:38px}\n#dialog.typing .cardHead{margin-bottom:5px}\n#dialog.typing .nameCard{padding-block:6px 9px}\n@media(max-width:355px),(max-height:660px){\n .nameCard{padding:8px 9px 9px;border-radius:17px}\n .cardHead{gap:6px;margin-bottom:6px}\n .cardPrompt label{font-size:15.5px}.cardPrompt small{font-size:11px}\n .nameCard button{font-size:12.5px;padding:6px 7px}\n .editBoard .content p.note{font-size:12px;line-height:1.44}\n .editBoard .choosePin{margin:2px auto}.profileFaces{margin:9px auto 4px}\n .editBoard .content{padding-bottom:4px}\n #cardInput{font-size:16px;height:42px}\n}\n.profileFaces button,.profileFaces button[aria-pressed=true]{padding:5px 3px}\n.profileFaces img{width:100%;height:clamp(36px,calc(6 * var(--viewH)),56px)}\n.profileFaces button[aria-pressed=true] img{width:95%}\n.choosePin{display:flex;align-items:center;gap:5px;margin:4px auto}.choosePin img{height:23px}\n.quitBoard,.errMsg{color:#b74430;font-size:14px}.errMsg:empty{display:none}\n@media(max-height:690px),(max-width:350px){\n .medInfo{padding:5px 7px;gap:6px}.medInfo>img{width:18%;height:54px}.medInfo h3{font-size:15px}.medInfo small{font-size:11px}\n .medInfo .softText{font-size:11px}.medInfo>div>span,.takeAll{font-size:12px}\n .badges .content,.ranks .content{padding:8px 8px 0;gap:6px}\n .metalTabs button{gap:2px;font-size:13px}.metalTabs .seal{height:24px}\n .medText b,.scoreNick b{font-size:14px}.medText small,.scoreNick small{font-size:12px}.medItem{gap:6px;padding:8px 6px;min-height:73px}\n .medItem .claim,.medItem .equip,.medPrize{min-width:49px;font-size:12px}\n .smallFoot{font-size:12px}.boardSelf{gap:6px;padding:6px 8px}.boardSelf b{font-size:14px}\n .boardSelf .selfScore b{font-size:17px}.boardSelf .badgeAvatar{width:42px;height:42px}\n .scoreRow{gap:6px;padding-inline:4px 7px}.scoreRow .badgeAvatar{width:37px;height:37px}.scoreNick .seal{height:16px;width:16px}\n .filters button,.boardRule{font-size:12px}\n #sheet.pause .btn{font-size:14px}.hostIntro b{font-size:16px}.hostIntro span{font-size:12px}\n}\n@media(max-height:480px){\n .badges .content,.ranks .content{display:block;overflow:auto}\n .badges .scrollBox,.ranks .scrollBox{overflow:visible}\n .metalTabs,.filters,.boardTabs,.boardSelf{margin:6px 0}\n .medInfo>img{height:40px}.metalTabs img{display:none}.badges .smallFoot{min-height:30px}\n}\n@media(prefers-reduced-motion:reduce){.softEmpty img,.hostIntro img{animation:none}}\n/* Keep the worn frame visible even if the viewer does not own this outfit. */\n.portrait8{display:inline-grid;place-items:center;flex-shrink:0;vertical-align:middle;position:relative;isolation:isolate;width:55px;height:55px;line-height:0}\n/* Only the rim grows outwards. Every grade shares exactly the same art box. */\n.portrait8:not([data-frame=\"0\"])::before,.portrait8:not([data-frame=\"0\"])::after{content:'';position:absolute;pointer-events:none;z-index:-1}\n.portrait8:not([data-frame=\"0\"])::before{inset:-7%;background:var(--metal);border-radius:26%;box-shadow:inset 0 0 0 1.3px var(--rim),0 2px 0 #73452b57}\n.portrait8:not([data-frame=\"0\"])::after{inset:1%;background:radial-gradient(circle at 35% 25%,#fffef6,var(--shade));border-radius:22%;box-shadow:0 0 0 1px var(--rim),inset 0 0 0 1px white}\n.portrait8 img.badgeAvatar,.profileFaces button[aria-pressed=true] .portrait8 img{height:100%;width:100%;min-width:0;min-height:0;position:absolute;inset:0;object-fit:contain;animation:none}\n.scoreRow{width:100%;font:inherit}.scoreRow .portrait8{width:46px;height:46px}\n.profileFaces .portrait8{height:clamp(35px,calc(var(--viewH)*6),55px);width:100%}\n#cardPortrait .portrait8{width:clamp(44px,14vw,64px);height:clamp(44px,14vw,64px)}\n#dialog.typing #cardPortrait .portrait8{width:38px;height:38px}\n.chooseLook8{width:100%;background:linear-gradient(#fff9e3,#ffe3a2);border:1.5px solid #bb772d;border-radius:14px;box-shadow:0 2px 0 #aa6637;display:flex;align-items:center;justify-content:space-between;color:#744423;gap:4px;padding:8px 12px;font-size:14px;min-height:40px}\n.chooseLook8 small{color:#8f4524;white-space:nowrap;font-weight:800;font-size:13px}\n.pinWait8{margin-top:10px;font-size:13px;color:#825d43}\n#sheet.stylePicker{height:min(calc(89 * var(--viewH)),730px)}\n.stylePicker .content{display:flex;flex-direction:column;gap:10px;overflow:hidden;flex:1;min-height:0;padding:10px}\n.lookTabs8{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}\n.lookTabs8 button,.lookGrid8 button{background:#fff2cf;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font-size:15px;padding:7px 0;border-radius:14px;border:1px solid #e5b166}\n.lookTabs8 small,.lookGrid8 small{color:#834f2c;font-size:12px}\n.lookTabs8 button:disabled{opacity:.5}\n.lookGrid8{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-content:start;overflow:auto;gap:6px;padding:2px;overscroll-behavior:contain}\n.lookGrid8 button{min-width:0;font-size:clamp(12px,3.7vw,15px);padding:6px 1px}\n.lookGrid8 .portrait8{width:clamp(64px,18vw,93px);height:clamp(64px,18vw,93px);margin:1px 0 4px}\n.lookTabs8 button[aria-pressed=true],.lookGrid8 button[aria-pressed=true]{background:#deefad;box-shadow:inset 0 0 0 2px #37975a;border-color:#39975c}\n.stylePicker footer p{margin:0 0 9px;font-weight:600;font-size:13px}\n.public8{padding:14px 0 0}.public8 .portrait8{width:min(53vw,calc(var(--viewH)*30),228px);height:min(53vw,calc(var(--viewH)*30),228px);margin-bottom:25px;border-radius:29%}\n.public8 .portrait8:not([data-frame=\"0\"])::after{box-shadow:0 0 0 1.8px var(--rim),inset 0 0 0 3px #fffbdc}\n.public8 h3{overflow-wrap:anywhere}.outfitName8,.badge8{display:flex;align-items:center;justify-content:center;gap:7px;color:#754125;margin:10px auto;font-size:16px}\n.badge8{background:#ffedc3;padding:7px 13px;border:1px solid #f0c679;border-radius:18px;width:fit-content}\n.badge8 img{height:36px;width:34px}\n#ranks.locked8 span,#medals.locked8 span,#village.locked8{filter:saturate(.46)}\n#ranks.locked8:after,#village.locked8:after,#medals.locked8:after{position:absolute;top:-6px;right:-4px;font-weight:900;font-size:11px;line-height:1.28;padding:1px 4px;color:#fff8d4;background:#785039;box-shadow:0 1px 2px #713e1e55;border:1px solid #ffecad;border-radius:12px}\n#ranks.locked8:after{content:attr(data-unlock);right:-2px;top:-5px;font-variant-numeric:tabular-nums;pointer-events:none}#medals.locked8:after{content:attr(data-unlock)}#village.locked8:after{content:attr(data-unlock);right:auto;left:-8px;top:-7px}\n@media(max-width:354px),(max-height:650px){\n .scoreRow .portrait8{height:39px;width:39px}.boardSelf .portrait8{height:42px;width:42px}\n .stylePicker .content{gap:6px;padding:6px 8px}\n .lookGrid8 button{font-size:12px}.lookGrid8 small{font-size:11px}\n .chooseLook8{min-height:35px}\n}\n\n\n/* Hidden discoveries and the group dressing room */\n.secretGoal{background:linear-gradient(108deg,#f5eefa,#fff8ed)!important;border:1px dashed #cba3be}\n.secretGoal .medIcon{position:relative}.secretGoal .medIcon img{filter:grayscale(.6) brightness(.77)!important;opacity:.5!important}\n.secretGoal .medIcon i{position:absolute;top:42%;left:50%;transform:translate(-50%,-50%);font-style:normal;color:#753b79;font-size:23px;font-weight:1000;text-shadow:0 1px 5px white}\n.secretGoal b{color:#835085}.secretGoal small{color:#795966}\n.quickBar{display:flex;align-items:center;gap:5px;justify-content:space-between;margin:0 1px 5px;height:36px}\n.quickBar button{display:flex;align-items:center;justify-content:center;gap:5px;height:100%;font-size:14px;border:1px solid #b96a21;color:#773a0a;border-radius:15px;padding:0 12px;background:linear-gradient(#fff8c7,#ffd278);box-shadow:0 2px #ba7129,inset 0 2px #fff}\n.quickBar button img{height:89%;transform:rotate(-8deg)}\n.quickBar button:disabled{color:#855c44;filter:saturate(.42);opacity:.76}\n.quickBar .artReplay{background:linear-gradient(#f9ebff,#dec1fa);color:#62367e;border-color:#af72c3;box-shadow:0 2px #9260a8,inset 0 2px #fff}\n.quickBar span{font-size:12px;font-weight:600;color:#815539}\n#sheet .rack .look.locked:not(.rarity4){background:linear-gradient(140deg,#ede9df,#e2dfda);border-color:#b8ae9f;color:#766758;box-shadow:0 2px #b4a99d;opacity:1}\n#sheet .rack .look.locked img{filter:grayscale(.85) brightness(.76) contrast(.92);opacity:.74}\n#sheet .look.locked:not(.active) .rank{filter:saturate(.65)}\n#sheet .rack .look.locked:before{display:none}\n#sheet .rack .look.locked.rarity4{background:linear-gradient(150deg,#eadcdf,#e2e0df,#dcd4e6);border-color:#b299c2;box-shadow:0 2px #ac98ac}\n#sheet .look.locked .lockmark{background:#fff9ea;color:#825839;border:1px solid #cab49a;border-radius:50%;width:20px;height:20px;display:grid;place-items:center;top:3px;right:3px}\n#sheet .look.locked .lockmark svg{height:13px;width:11px}\n.undrawn img{filter:grayscale(.36) brightness(.94)}\n@media(max-height:690px),(max-width:346px){.quickBar{height:32px}.quickBar button{font-size:12px;padding:0 8px}.quickBar span{font-size:11px}}\n.flips .pack{perspective:950px}\n.flips .back{background:radial-gradient(ellipse,#ffefad 0%,#ffad6d 45%,#ed7155 90%);border:2px solid #8b4426;box-shadow:inset 0 0 0 2px #ffd479,inset 0 0 0 4px #feeac3,0 3px #88311e}\n.flips .back:after,.flips .back:before{content:\"✦\";position:absolute;font-size:18px;color:#fff4b7;text-shadow:0 1px #ad5d24;top:4%;left:15%}\n.flips .back:after{top:auto;left:auto;bottom:4%;right:15%}\n.turnNew{animation:turnOut .48s cubic-bezier(.17,.6,.25,1.12) both;z-index:5}\n.flips .cardview.small{animation:none}\n.glow2{--glow:#b765f5}.glow3{--glow:#ffae14}.glow4{--glow:#fa73d7}\n.flips .turnNew.glow2 .cardview,.flips .turnNew.glow3 .cardview,.flips .turnNew.glow4 .cardview{animation:rareGlow 1.02s .05s both}\n.turnName{min-height:2.8em;display:grid;place-items:center}\n@keyframes turnOut{0%{transform:rotateY(-92deg) scale(.84);opacity:.05}38%{transform:rotateY(-47deg) scale(1.02)}69%{transform:rotateY(8deg) translateY(-7px) scale(1.06)}100%{transform:none}}\n@keyframes rareGlow{0%,100%{filter:none}42%{filter:drop-shadow(0 0 10px var(--glow)) brightness(1.28)}}\n/* Full-bleed costume premieres */\n#sheet.unveil{height:100%;max-height:none;overflow:hidden;border:0;border-radius:0;box-shadow:0 0 100px #241433a0;animation:none;background:#291b52}\n.unveil .cap{position:absolute;width:1px;height:1px;padding:0;left:-100vw;visibility:hidden}\n.unveil .content{height:100%;padding:0;overflow:hidden}\n.premiere{--gold:#ffe5a1;--gem:#f3c4ff;--deep:#371254;--line:#9081fe;position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;background:radial-gradient(ellipse,#d4a1ff,#563281 60%,#1b103f);color:white;container-type:inline-size}\n.premiere.debut3{--gold:#fff197;--gem:#ffe580;--deep:#811f0e;--line:#ff9720;background:radial-gradient(ellipse,#ffea93,#d9731b 55%,#7d1e1b)}\n.premiere.debut4{--gold:#70fffa;--gem:#ffa7ff;--deep:#351149;--line:#f77bfc;background:radial-gradient(ellipse,#fff3c3,#8762c8,#241043)}\n.premiere.waiting *{animation-play-state:paused!important}\n@media(pointer:coarse){.openGift:focus-visible{outline:none}}\n.artBackdrop,.artShade,.artFx,.veil{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n.artBackdrop{object-fit:fill;animation:zoomSet 2.1s cubic-bezier(.19,.75,.2,1) both}\n.artShade{background:linear-gradient(#180b39a8 0%,#220f3b22 20%,transparent 36%,transparent 59%,#24134269 69%,#1c0a33dc 85%,#1c0f36f7)}\n.debut3 .artShade{background:linear-gradient(#47101477,transparent 32%,transparent 59%,#47120e88 70%,#4e0a09dd 84%,#421113f2)}\n.debut4 .artShade{background:linear-gradient(#17124a7a,transparent 36%,transparent 61%,#1a105582 70%,#191139e6 85%,#1d1044fa)}\n.rays5,.orbit5,.starPop{position:absolute;pointer-events:none;left:50%;top:45%;transform:translate(-50%,-50%);border-radius:50%}\n.rays5{width:147%;aspect-ratio:1/1;background:repeating-conic-gradient(from 16deg,#ffffef90 0deg,transparent 9deg,transparent 18deg);mask-image:radial-gradient(closest-side,black 35%,transparent 91%);-webkit-mask-image:radial-gradient(closest-side,black 35%,transparent 91%);animation:appearSet .48s .59s both,haloTurn 26s linear infinite}\n.orbit5{width:84%;aspect-ratio:1/1;box-shadow:0 0 18px var(--gem),inset 0 0 7px white;border:2px solid #fff4ca99;animation:orbitOpen 1.35s .34s cubic-bezier(.14,.85,.32,1) both}\n.orbit5.second{width:79%;border:2px dashed #fffecc;box-shadow:none;animation:appearSet .7s .69s both,haloTurn 44s linear infinite reverse}\n.debut4 .orbit5{border-color:#fff;border-width:3px;box-shadow:0 0 12px #7afffa,inset 0 0 8px #fe7df3}\n.posterBody{position:absolute;top:19%;bottom:33.9%;left:7%;width:86%;pointer-events:none;animation:landOnStage 1.24s cubic-bezier(.2,.72,.12,1) both}\n.newCostume{position:absolute;left:0;bottom:0;width:100%;height:100%;object-fit:contain;object-position:50% 99%;filter:drop-shadow(0 0 2px #fff) drop-shadow(0 0 5px var(--gold)) drop-shadow(0 6px 3px #62334769);animation:costumeFloat 3.4s 1.25s ease-in-out infinite;transform-origin:50% 94%}\n.shoeShadow{position:absolute;left:19%;bottom:-1.2%;width:62%;height:7%;background:radial-gradient(ellipse,#3916337d,#71343f4a 45%,transparent 70%);animation:fogShadow 3.4s 1.25s infinite ease-in-out}\n.veil{background:radial-gradient(circle at 50% 45%,var(--line),var(--deep) 55%,#190d2b 90%);animation:veilLift 1.24s both}\n.starPop{width:125%;aspect-ratio:1/1;background:radial-gradient(closest-side,#fff 17%,#fffeebbb 28%,transparent 83%);opacity:0;animation:goldBurst 1.22s both}\n.artFx{z-index:1}\n.presentTop{position:absolute;z-index:5;inset:max(2.4%,calc(env(safe-area-inset-top) + 10px)) 5% auto 5%;display:flex;align-items:center;justify-content:space-between;gap:10px}\n.presentTop span,.presentTop button{border-radius:30px;border:1px solid #fff5b088;font-size:14px;letter-spacing:1px;color:#fff5c9;padding:7px 12px;background:#230d388c;text-shadow:0 1px 1px #562755}\n.presentTop button{color:white;height:38px;background:#241333aa}\n.artTitle{position:absolute;left:3%;top:9.8%;width:94%;z-index:3;animation:stampIn .65s .78s both;line-height:1}\n.artTitle strong{display:block;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:clamp(46px,min(17vw,calc(8.9 * var(--viewH))),88px);font-weight:1000;letter-spacing:.035em;color:#fff6db;background:linear-gradient(165deg,white 28%,var(--gem) 50%,white 59%,var(--gold) 82%);background-clip:text;-webkit-background-clip:text;-webkit-text-fill-color:transparent;-webkit-text-stroke:1.25px #fffbc1;filter:drop-shadow(0 3px 0 var(--deep)) drop-shadow(0 0 6px var(--deep));padding:0 .16em .04em}\n.debut4 .artTitle strong{font:1000 clamp(32px,min(11.9vw,calc(6.5 * var(--viewH))),60px)/1.3 \"PingFang SC\",\"Microsoft YaHei\",\"Noto Sans CJK SC\",sans-serif;-webkit-text-stroke:.8px #fffbd2;background-image:linear-gradient(98deg,#ffe098 18%,#ffc3f6 35%,#ffffff 52%,#b9faff 66%,#fff6a2 79%)}\n.artTitle i{display:inline-block;line-height:1;font-size:clamp(16px,calc(2.8 * var(--viewH)),30px);margin:0 4px;color:var(--gold);font-style:normal;text-shadow:0 2px 3px var(--deep),0 0 5px var(--deep);animation:pingStars .38s calc(.98s + var(--ix) * .10s) both}\n.artWords{position:absolute;left:4%;right:4%;top:69.3%;z-index:2;text-shadow:0 2px 5px var(--deep),0 2px 2px var(--deep);animation:wordLift .56s 1s both}\n.artWords small{display:inline-flex;align-items:center;gap:8px;font-size:clamp(14px,calc(2.05 * var(--viewH)),20px);letter-spacing:.11em;color:#fff8d8;font-weight:900;text-shadow:0 1px 3px #260d28}\n.artWords small:before,.artWords small:after{content:'';width:2.55em;height:1.8px;background:linear-gradient(90deg,transparent,var(--gold))}\n.artWords small:after{transform:rotate(180deg)}\n.artWords h3{font-weight:1000;letter-spacing:.075em;margin:4px 0 5px;line-height:1.29;font-size:clamp(23px,min(8.5vw,calc(4.5 * var(--viewH))),42px);color:#fff6dc;text-shadow:0 3px 0 var(--deep),0 0 8px var(--deep)}\n#sheet .artWords p{font-size:clamp(13px,min(3.93vw,calc(2.1 * var(--viewH))),19px);margin:0 auto;line-height:1.42;color:#fff5f9;max-width:97%;font-weight:800}\n.artCTA{position:absolute;bottom:max(4%,calc(env(safe-area-inset-bottom) + 10px));left:6%;right:6%;display:flex;justify-content:center;z-index:6;animation:wordLift .42s .95s both}\n.artCTA .btn{flex:none;width:70%;min-height:clamp(43px,calc(6.55 * var(--viewH)),62px);background:linear-gradient(#fffbd2,#ffd680 60%,#ffb14d);color:#77400e;font-weight:1000;border-radius:32px;border:2px solid #fff6c9;text-shadow:0 1px white;box-shadow:0 3px 0 #ac5018,inset 0 3px white,inset 0 -3px #eb862f,0 5px 22px #ffcf7859;overflow:hidden}\n.artCTA .btn:after{content:'';position:absolute;top:0;bottom:0;width:45%;left:-60%;transform:skew(-25deg);background:linear-gradient(90deg,transparent,#fff5,transparent);animation:buttonGleam 3s 1.55s linear infinite}\n.artCTA .btn span{font-size:23px;line-height:.7}\n@keyframes appearSet{from{opacity:0}to{opacity:1}}\n@keyframes haloTurn{to{transform:translate(-50%,-50%) rotate(360deg)}}\n@keyframes zoomSet{from{transform:scale(1.35)}to{transform:scale(1)}}\n@keyframes orbitOpen{0%{transform:translate(-50%,-50%) scale(.15);opacity:0}40%{opacity:1}100%{transform:translate(-50%,-50%) scale(1);opacity:.8}}\n@keyframes landOnStage{0%{opacity:0;transform:translateY(10%) scale(.28)}43%{opacity:.45;transform:translateY(4%) scale(.56)}60%{opacity:1;transform:scale(.66)}77%{transform:translateY(-2.7%) scale(1.07)}95%{transform:translateY(.45%) scale(.995)}100%{transform:none}}\n@keyframes veilLift{0%{opacity:.98}43%{opacity:.83}60%{opacity:.36}80%,100%{opacity:0}}\n@keyframes goldBurst{0%,35%{opacity:0;transform:translate(-50%,-50%) scale(.01)}59%{opacity:1;transform:translate(-50%,-50%) scale(.85)}100%{opacity:0;transform:translate(-50%,-50%) scale(1.55)}}\n@keyframes costumeFloat{50%{transform:translateY(-1.6%)}}\n@keyframes fogShadow{50%{transform:scale(.86);opacity:.7}}\n@keyframes stampIn{from{opacity:.01;transform:translateY(45%) scale(1.5)}55%{transform:scale(.92)}75%{transform:scale(1.05)}to{opacity:1;transform:none}}\n@keyframes pingStars{0%{transform:scale(.01) rotate(-35deg)}74%{transform:scale(1.38) rotate(14deg)}100%{transform:none}}\n@keyframes wordLift{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}\n@keyframes buttonGleam{0%{left:-60%}28%,100%{left:140%}}\n@media(max-height:680px){\n .presentTop{top:max(10px,env(safe-area-inset-top))}\n .presentTop span,.presentTop button{font-size:12px;padding:5px 11px}\n .artTitle{top:9.6%}.artWords{top:68.2%}\n .artWords h3{margin:1px 0 2px}.artCTA{bottom:max(3%,calc(env(safe-area-inset-bottom) + 6px))}\n .artCTA .btn{min-height:40px;padding:.45em}\n}\n@media(orientation:landscape) and (max-height:485px){\n #dialog.cinema:has(.unveil){width:min(100vw,760px)}\n .artBackdrop{width:52%}.posterBody{width:44%;left:4%;top:16%;bottom:31%}\n .artTitle{width:47%;left:52%;top:18%}.artWords{width:47%;left:52%;top:47%}\n .artCTA{width:47%;left:52%}.artTitle strong{font-size:40px}\n .orbit5,.rays5{left:26%}.artShade{background:linear-gradient(90deg,transparent 36%,var(--deep) 52%)!important}\n}\n@media(prefers-reduced-motion:reduce){\n .premiere *,.premiere *:after,.turnNew,.flips .turnNew .cardview{animation:none!important}\n .premiere .veil,.premiere .starPop{display:none}\n}\n\n/* Gem rewards and the meadow shortcut */\n.crystal{display:inline-block;vertical-align:-.22em;width:1.42em;height:1.24em}\n.gems{display:inline-flex;align-items:center;justify-content:center;gap:3px;white-space:nowrap;font-variant-numeric:tabular-nums}\nheader{gap:6px;max-width:890px}\n#brand{min-width:0;font-size:clamp(14px,4.3vw,29px)}\n#brand img{width:var(--s);height:var(--s)}\n#village{height:var(--s);display:flex;align-items:center;justify-content:center;border:2px solid #673a1d;box-shadow:0 3px #96521e,inset 0 2px #e4ffa8,inset 0 -3px #3b9752;border-radius:23px 24px 21px 16px;background:linear-gradient(#94d966,#56b16b);position:relative;padding:0 5px 0 calc(.82 * var(--s));margin:0 auto;white-space:nowrap;gap:4px}\n#village .cabin7{position:absolute;left:calc(-.28 * var(--s));height:126%;width:calc(var(--s)*1.07);object-fit:contain;bottom:0;filter:drop-shadow(0 1px 0 #fff7e0)}\n#village>b{color:#fffdec;font-weight:1000;font-size:clamp(14px,3.9vw,21px);text-shadow:0 1.5px #286239}\n#walletGems{display:flex;align-items:center;color:#285067;height:68%;font-weight:950;font-size:clamp(12px,3.5vw,18px);background:#fff8de;border-radius:30px;padding:0 6px 0 2px;box-shadow:inset 0 2px #ad8a4c66}\n#walletGems .gems{gap:1px}\n#village.canBuild:after,.fairEntry.hasTicket:after{content:'';position:absolute;right:-3px;top:-4px;box-shadow:0 1px 0 #7d3024;background:#f7534f;border-radius:50%;border:2px solid #fff3d4;width:10px;height:10px}\n#purse{font-size:clamp(13px,3.9vw,23px);padding-right:.55em}\n#level.diamondDay{background:linear-gradient(#71e2f2,#328cca);box-shadow:inset 0 2px #c1fffa,inset 0 -3px #1865af,0 2px #854622;text-shadow:0 1px 1px #265594;padding-inline:.34em}\n#map{display:flex;gap:3px;align-items:center}\n#map .crystal{width:1.18em}\n.day.hasGem:not(.shut):not(.ballDay){background:linear-gradient(#ebfff9,#a1e8fb);border-color:#5583ab;box-shadow:0 3px #5882a9}\n.day.hasGem b{display:flex;align-items:center;justify-content:center;font-size:clamp(14px,4.25vw,18px)}\n.day.hasGem svg{width:1.08em;margin-right:2px}\n.result .earn{display:flex;justify-content:center;align-items:center;gap:10px}\n.result .earn .gems{color:#2082a6}\n.result .content .btn{min-width:0;padding-inline:5px}\n.result .content .row{gap:6px}\n@media(max-width:560px){\n header{width:94%}\n #brand{flex:1;justify-content:start}\n #brand img{display:none}\n #wallet{gap:6px}\n #village{margin-right:auto}\n #purse{min-width:0;padding-left:calc(.78 * var(--s))}\n #purse img{left:-.33em;width:calc(.98 * var(--s))}\n}\n@media(max-width:470px){\n #brand{flex:0;min-width:4.8em}\n #village{margin-inline:auto}\n #brand span{font-size:clamp(12.5px,4.05vw,18px)}\n header{gap:9px}\n #village>b{font-size:clamp(13px,3.7vw,17px)}\n #purse{padding-left:calc(.65 * var(--s))}\n #purse img{left:-.35em;width:calc(.8 * var(--s))}\n}\n@media(max-width:385px){\n #brand{font-size:13px;min-width:32px}\n #brand img{display:block}\n #brand span{display:none}\n #village{padding-left:calc(.85 * var(--s))}\n}\n/* Fullscreen meadow */\n#dialog.wide6{width:100vw;max-width:none;height:calc(100 * var(--viewH));max-height:none;padding:0;background:#406742;overflow:hidden;inset:0}\n#dialog.wide6::backdrop{backdrop-filter:none;background:#264035}\n#sheet.grove,#sheet.spriteGame{height:100%;max-height:none;max-width:none;border:none;border-radius:0;box-shadow:none;animation:none;padding:0}\n.wide6 #sheet>.cap{position:absolute;opacity:0;pointer-events:none}\n.wide6 #sheet>.content{overflow:hidden;display:flex;flex:1;min-height:0;flex-direction:column;padding:0;margin:0;align-items:center}\n#sheet.grove{background:#597c39}\n.grove>.content{background:linear-gradient(180deg,#456b3d,#a5c759 38%,#80a249 61%,#5fa88b);padding-top:env(safe-area-inset-top)!important}\n.villageBar,.villageDock{width:100%;background:repeating-linear-gradient(3deg,#ffe0a224 0 6px,#e4a96321 7px 8px),linear-gradient(#ffd782,#f7b466);box-shadow:inset 0 3px #fff4bb,inset 0 -3px #dc8644,0 4px 12px #553d152b;border-bottom:3px solid #794328;z-index:4;flex-shrink:0}\n.villageBar{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:5px;padding:7px max(10px,calc((100vw - 600px)/2));height:clamp(52px,calc(var(--viewH) * 8),72px)}\n.villageBar h3{font-weight:1000;letter-spacing:.02em;white-space:nowrap;color:#723714;font-size:clamp(20px,5.6vw,29px);paint-order:stroke fill;-webkit-text-stroke:.21em #fff5d5;text-shadow:0 3px 0 #b76a31}\n.woodBtn,#plotWallet,.meadowTools>button{background:linear-gradient(#fffcdf,#ffe59c);border:2px solid #854722;border-radius:18px;box-shadow:inset 0 2px #fffbee,inset 0 -3px #ffcb72,0 2px #af6535;display:flex;gap:4px;align-items:center;justify-content:center;min-height:37px;color:#67391a;font-weight:900}\n.woodBtn{justify-self:start;font-size:15px;padding:0 13px;min-width:72px}\n#plotWallet{justify-self:end;min-width:82px;padding:0 7px;background:#fff7db;color:#214f73;line-height:1;font-size:16px}\n#plotWallet em{font:900 12px/17px sans-serif;background:#539eb9;border-radius:50%;color:#fff;width:17px;height:17px}\n#lawn6{width:min(100%,calc(var(--viewH) * 62),720px);min-height:0;position:relative;flex:1;isolation:isolate;touch-action:none;overflow:hidden;box-shadow:0 0 50px #1e3e2277;cursor:grab}\n#land6,.glade6,.glade6 img,.glints6{position:absolute;inset:0;height:100%;width:100%;touch-action:none;pointer-events:none}\n#land6{pointer-events:auto;transform-origin:center;will-change:transform}\n.glade6{background:#c8e97b}.glade6 img{object-fit:fill}\n.glints6 i{position:absolute;border-radius:50%;width:5px;height:5px;background:#fffce6;box-shadow:0 0 6px 3px #ffff8a;animation:glow6 4s infinite ease-in-out}\n@keyframes glow6{0%,100%{opacity:0;transform:translate(0)}45%{opacity:.9;transform:translate(3px,-14px)}75%{opacity:0;transform:translate(-1px,-28px)}}\n.lot6{position:absolute;display:flex;flex-flow:column nowrap;align-items:center;justify-content:center;padding:0;transform:translate(-50%,-50%);width:46%;height:26%;isolation:isolate;touch-action:none;overflow:visible}\n/* Pressing a lot must never replace the map anchor with a plain button scale. */\n#land6 .lot6:active,#land6 .pal6:active{transform:translate(-50%,-50%);filter:brightness(1.06)}\n#land6 .lot6:active .building6,#land6 .pal6:active>span{scale:.97}\n#land6 .lot6,#land6 .pal6{transition:filter .12s}\n#lawn6{overflow:clip}\n.l6-0,.l6-2{left:25.4%}.l6-1,.l6-3{left:74.6%}.l6-0,.l6-1{top:27%}.l6-2,.l6-3{top:67%}\n.plotRing{position:absolute;width:83%;height:63%;top:24%;border-radius:50%;background:radial-gradient(ellipse at 50% 35%,#ffeea836,#a6cc4142),#ffeab026;box-shadow:inset 0 2px 7px #71973646,0 1px 5px #6693334d;border:2px dashed #fffde4;z-index:-2}\n.plotPlus{border-radius:50%;font:900 clamp(29px,8.4vw,41px)/1 sans-serif;width:1.32em;height:1.32em;display:flex;align-items:center;justify-content:center;background:linear-gradient(#9ed763,#409f5b);color:ivory;border:2px solid #805128;box-shadow:inset 0 3px #d9f783,inset 0 -4px #2b8652,0 0 0 2px #fffde1,0 5px 0 #86553479;margin-bottom:6px;text-shadow:0 2px #377944}\n.vacant.enough .plotPlus{animation:plotplus6 2.5s ease-in-out infinite}\n@keyframes plotplus6{50%{transform:translateY(-4px)}}\n.plotSign{position:relative;z-index:2;border:1.8px solid #915421;box-shadow:inset 0 2px #fffbdd,0 2px #935725;border-radius:9px;background:linear-gradient(#fff3c7,#ffc574);white-space:nowrap;font-size:clamp(13px,3.55vw,19px);font-weight:950;line-height:1.25;padding:.25em .6em}\n.plotSign strong{border-radius:8px;padding:.12em .37em;color:#fffee8;background:#418264;font-size:.85em}\n.plotSign em{position:absolute;right:-9px;top:-8px;padding:2px 4px;color:white;background:#369354;border:1px solid #fdf7d6;box-shadow:0 1px 0 #905123;border-radius:50%;font-weight:900;font-style:normal}\n.costTag,.workClock{font-size:clamp(12px,3.4vw,16px);font-weight:900;border:1.6px solid #704326;border-radius:12px;padding:4px 10px 2px;display:inline-flex;align-items:center;gap:3px;background:#fffbee;color:#28516e;box-shadow:0 2px #85431b6b}\n.costTag{margin-top:-1px;border-radius:0 0 12px 12px}\n.building6{height:86%;width:100%;object-position:center bottom;filter:drop-shadow(0 3px 0 #688a2840);margin-bottom:-3%}\n.workClock{position:absolute;top:5%;right:4%;background:#fff4c9;z-index:3;letter-spacing:.02em}\n.workClock i{font-style:normal;color:#c77725}\n.lot6.work img{filter:sepia(.18);opacity:.85}\n.pal6{position:absolute;transform:translate(-50%,-50%);width:14%;aspect-ratio:1/1;touch-action:none;line-height:1}\n.pal6:before{content:'';position:absolute;bottom:0;left:18%;width:64%;height:19%;border-radius:50%;background:#688a2852;filter:blur(1px)}\n.pal6 span,.pal6 img{display:block;width:100%;height:100%;position:relative}\n.pal6 img{filter:drop-shadow(0 1px #fff4bd)}\n.pal6 span{transform-origin:center bottom;animation:palBreathe6 2.3s ease-in-out infinite}\n.pal6.running span{animation:hop6 .45s ease-in-out infinite}\n.p6-0 span,.p6-3 span{animation:float6 2.1s ease-in-out infinite}\n.p6-0.running span,.p6-3.running span{animation:float6 .87s ease-in-out infinite}\n@keyframes palBreathe6{50%{transform:scale(1.03,.97)}}\n@keyframes hop6{0%,100%{transform:rotate(-5deg)}50%{transform:translateY(-14%) rotate(5deg)}}\n@keyframes float6{0%,100%{transform:translateY(-4%)}50%{transform:translateY(-21%) rotate(4deg)}}\n.hello6{position:absolute;left:40%;top:-44%;font-size:23px;text-shadow:0 1px #772c18;-webkit-text-stroke:1.2px white;color:#fd516c;animation:floatHeart 1.15s both;font-style:normal}\n@keyframes floatHeart{0%{opacity:0;transform:scale(.3)}35%{opacity:1;transform:scale(1.3)}100%{opacity:0;transform:translateY(-22px)}}\n.villageDock{position:relative;border-top:3px solid #7a4722;border-bottom:0;padding:0 9px max(11px,env(safe-area-inset-bottom));box-shadow:0 -3px 9px #4e2c132a,inset 0 3px #fff2ba}\n.villageDock #walkHint{font-size:clamp(12px,3.3vw,16px);margin:0 auto;line-height:1.26;min-height:34px;display:flex;align-items:center;justify-content:center;padding:5px 0;color:#6b3c1c;font-weight:850;text-wrap:balance}\n.villageDock #walkHint.live{color:#633020}\n.meadowTools{display:flex;justify-content:space-evenly;align-items:stretch;max-width:525px;margin:auto;gap:6px}\n.meadowTools>button{font-size:clamp(13px,3.72vw,18px);min-height:46px;line-height:1.12;border-radius:16px;flex:1;padding:0 4px;white-space:nowrap}\n.meadowTools>.fairEntry{position:relative;background:linear-gradient(#fff4fc,#f2bfff);box-shadow:inset 0 2px #fffbee,inset 0 -3px #de9bd8,0 2px #af6535;color:#713f71;flex:1}\n.fairEntry img,.gather6 img{height:39px;width:clamp(27px,9.8vw,48px)}\n.fairEntry small{display:block;font-size:11px;font-weight:750;margin-top:3px}\n\n\n\n\n.grove #detail6[hidden]{display:none}\n#detail6{position:absolute;inset:0;z-index:8;background:#40321278;display:grid;place-items:center;padding:8px;backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}\n.forestCard{background:var(--paper);position:relative;overflow:hidden;display:flex;flex-direction:column;border-radius:26px;border:3px solid #764021;width:min(94vw,435px);max-height:calc(var(--viewH) * 93 - env(safe-area-inset-bottom) - env(safe-area-inset-top));box-shadow:0 5px #ca8046,0 8px #774121,inset 0 0 0 4px #ffd486;animation:popIn .22s ease-out}\n.detailBody{padding:12px 14px 4px;overflow-x:hidden;overflow-y:auto;min-height:0;overscroll-behavior:contain}\n.detailBody p{font-size:14px}\n.gemSavings{font-size:20px;color:#20618a;display:flex;justify-content:center;align-items:center;gap:7px}\n.detailBody p.plotTerms{font-weight:950;font-size:16px;margin:6px auto;line-height:1.5}\n.plotTerms .gems{vertical-align:middle;color:#2675a0}\n.detailBody p.shortGem,.detailBody p.plotQuote{color:#a0492a;font-size:13px;line-height:1.45}\n.detailBody p.plotQuote{color:#85603b}\n@media(max-height:666px),(max-width:350px){\n .villageBar{height:49px;padding:4px 8px 6px}.woodBtn,#plotWallet{font-size:14px;min-height:34px;min-width:64px}\n .villageBar h3{font-size:19px}.villageDock{padding-inline:5px}\n .meadowTools>button{min-height:40px;padding-inline:2px;gap:1px}.meadowTools{gap:4px}\n .meadowTools img{height:32px}\n .detailBody{padding:9px 10px 4px}\n .forestCard footer{padding-inline:11px}.villageDock #walkHint{min-height:29px}\n .detailBody p.plotTerms{font-size:14px}\n}\n@media(orientation:landscape) and (max-height:560px){\n #lawn6{width:100%;max-width:100%;height:100%}\n #sheet.grove>.content{width:100%;padding-left:calc((100vw - var(--viewH)*92)/2);padding-right:calc((100vw - var(--viewH)*92)/2)}\n #sheet.grove .villageBar{position:absolute;left:1%;top:15%;width:18%;display:flex;flex-direction:column;height:auto;gap:12px;border-radius:15px;padding:12px 1px}\n #sheet.grove .villageBar h3{font-size:15px}.villageDock{position:absolute;right:1%;top:8%;width:20%;border-radius:15px}.meadowTools{flex-direction:column}\n .lot6 .building6{margin-bottom:-6px}.pal6{width:12%}\n}\n@media(prefers-reduced-motion:reduce){.grove *{animation:none!important}}\n.detailBody .gift7{color:#1f6860;background:#e6f5cc;border:1px solid #abca75;border-radius:12px;line-height:1.6;padding:7px 0;font-size:13px}\n.gift7 .gems,.detailBody .shortGem .gems{vertical-align:middle;color:#246688}\n.vacancy7{width:100%;height:min(25vh,208px);position:relative;border-radius:18px;overflow:hidden;border:2px solid #cd9047;background:#ace46b center 48%/116% auto}\n.vacancy7:before{content:'';position:absolute;left:21%;bottom:14%;height:28%;width:58%;border-radius:50%;border:2px dashed #fffcc3;background:#fce57255;box-shadow:0 2px 4px #5475244a,inset 0 4px 4px #55720727}\n.vacancy7 img{position:absolute;width:48%;height:67%;left:26%;bottom:24%;filter:drop-shadow(0 3px 1px #8853284d);animation:palBreathe6 2s ease-in-out infinite}\n.detailBody p.plotQuote{font-size:15px;margin:14px auto 10px;color:#703f23}\n#detail6 .row{margin:0}\n.forestCard .btn{min-width:0;white-space:nowrap;padding-inline:6px}\n.forestCard footer .gems{gap:0}\n.inside7{width:min(96vw,510px);background:linear-gradient(#ffebbc,#fff9e7 76%,#fff1cb)}\n.inside7 .detailBody{padding:9px 10px 0}\n.room7{width:min(100%,calc(var(--viewH) * 66));position:relative;isolation:isolate;border-radius:18px;overflow:hidden;border:2px solid #97552c;margin:auto;background:#f6deb0}\n#canvasTap7{display:block;padding:0;margin:0;width:100%;touch-action:manipulation;border:0}\n#canvasTap7:active{transform:none}\n#scene7{width:100%;height:auto;display:block;pointer-events:none}\n.tag7{position:absolute;pointer-events:none;top:8px;left:8px;font-size:clamp(12px,3.4vw,15px);padding:.32em .69em;border-radius:13px;background:#fffbdfed;box-shadow:0 2px 0 #73402557;color:#754321;font-weight:900;border:1.6px solid #915730}\n.chat7{display:flex;align-items:center;justify-content:center;font-size:clamp(14px,4vw,18px);line-height:1.45;font-weight:800;min-height:3.65em;text-wrap:balance;padding:5px 8px}\n.terms7{padding:7px 2px;color:#447239;font-size:clamp(12px,3.4vw,15px);line-height:1.4;font-weight:850;border-top:1.5px dashed #e8c783;font-variant-numeric:tabular-nums}\n.terms7.lack{color:#a3512b}\n.terms7 .gems{vertical-align:middle;color:#2a648b}\n.inside7 footer{padding-top:4px}\n@media(max-height:640px){\n .inside7 .detailBody{padding:6px 7px 0}\n .inside7 .room7{width:min(100%,calc(var(--viewH)*59))}\n .chat7{padding:4px;font-size:14px;min-height:3.3em}\n .terms7{padding:4px 0}\n}\n@media(orientation:landscape) and (max-height:560px){\n .inside7{width:min(94vw,790px)}\n .inside7 .detailBody{display:grid;grid-template-columns:auto 1fr;align-items:center;gap:3px 11px}\n .inside7 .room7{grid-row:1/3;max-width:43vw;width:calc(var(--viewH)*62)}\n .inside7 .terms7,.inside7 .chat7{grid-column:2}\n .inside7 .chat7{align-self:end}\n .inside7 .terms7{align-self:start}\n .inside7 .cap{min-height:38px;padding-block:6px}\n .inside7 .cap h2{font-size:18px}\n .inside7 footer{padding:4px 13px 12px}\n .inside7 footer .btn{min-height:35px}\n .forestCard:not(.inside7) .vacancy7{height:18vh}\n}\n@media(max-height:670px) and (orientation:portrait){\n .result .content{padding-block:6px 5px}\n .result .photo{padding:5px;margin:5px 0}\n .result .photo .group{padding-block:4px;min-height:66px}\n .result .photo p{margin:3px 0;line-height:1.35}\n .result .earn{margin-top:5px;font-size:24px}\n .result .toParty{margin-top:4px;padding-block:6px}\n .result .content>.row{margin-top:7px;margin-bottom:4px}\n .result .medQuick{margin-top:4px}\n}\n\n.fairCover{position:relative;display:flex;align-items:center;justify-content:center;border:2px solid #9858a0;border-radius:19px;gap:4%;padding:8px 5px;background-color:#89528d;background-size:cover;background-position:50% 62%;box-shadow:inset 0 0 36px #4f256399}\n.fairCover>img{width:37%;height:clamp(98px,calc(var(--viewH)*16),166px);filter:drop-shadow(0 3px 3px #49235899);animation:bob 3.2s infinite}\n.fairCover>div:last-child{position:relative;display:flex;flex-direction:column;align-items:center;color:white;line-height:1.35;gap:5px;text-shadow:0 2px 4px #3f125a,0 2px 1px #692145}\n.fairCover small{font-size:14px}\n.fairCover strong{font-size:clamp(20px,5.65vw,30px);color:#fff7c1;-webkit-text-stroke:4px #683167;paint-order:stroke fill}\n.fairCover b{display:inline-flex;align-items:center;border-radius:20px;padding:.23em .65em;background:#fff7c3;gap:4px;color:#96430c;text-shadow:none;border:2px solid #a75537}\n.fairExample{display:flex;align-items:center;justify-content:center;gap:.45em;background:#ffefc8;border-radius:15px;padding:5px}\n.fairExample>img{height:40px;width:40px}\n.fairExample>.coin{font-size:18px}\n.fairStars{position:relative;border-radius:20px;background:radial-gradient(#fffdcb,#ffe5a2,#ffebbe)}\n.fairStars>img{margin:auto;width:60%;height:min(180px,calc(22 * var(--viewH)))}\n.fairEarn{font-size:33px;color:#a8591b}\n.alsoFair{display:flex;justify-content:center;align-items:center;gap:5px;font-size:14px;background:linear-gradient(#fce8ff,#f5cbff);border:1.5px solid #b677b0;border-radius:15px;padding:4px 12px;margin:6px auto;color:#75376a}\n.alsoFair img{width:33px;height:35px}\n#sheet.spriteGame{background:#352352}\n.spriteGame>.content{justify-content:center}\n.fairBg{position:absolute;inset:0;z-index:-1;background-position:center;background-size:cover;opacity:.85;filter:saturate(.85)}\n#fairScene{--fw:min(91vw,calc((100 * var(--viewH) - env(safe-area-inset-top) - env(safe-area-inset-bottom)) * .564),468px);width:var(--fw);margin:env(safe-area-inset-top) auto env(safe-area-inset-bottom);color:#fff8ce;font-size:clamp(13px,calc(var(--fw)*.04),19px);text-shadow:0 2px 3px #48204e}\n.fairHeader,.score6,.fairHeader button,#fairCoins,#fairScene #fairText,#hold6{display:flex;align-items:center;justify-content:center}\n.fairHeader{position:relative;gap:2%;padding-right:10%;margin-bottom:1.7%;height:calc(var(--fw)*.21)}\n.fairHeader>img{width:23%;height:110%;filter:drop-shadow(0 2px 5px #47225677)}\n.fairHeader small{color:#fff8ee;font-size:1em}\n.fairHeader h3{font-size:2em;letter-spacing:.05em;line-height:1.25;color:#fff4bc;paint-order:stroke fill;-webkit-text-stroke:.14em #743c68;text-shadow:0 4px 0 #622b58}\n.fairHeader button{position:absolute;right:0;font-size:1.25em;top:25%;width:12%;aspect-ratio:1;border:2px solid #481e59;background:linear-gradient(#fae4ff,#c9a3f0);color:#532668;box-shadow:inset 0 2px white,0 2px #482059;border-radius:50%;min-width:38px;min-height:38px}\n.score6{gap:8px;justify-content:space-between;font-variant-numeric:tabular-nums;background:#39205abb;padding:1.5% 4%;border:1.5px solid #ffe3af;border-radius:19px}\n#fairCoins{gap:.35em;white-space:nowrap}\n#fairCoins img{width:1.7em;height:1.7em}\n#fairCoins b{font-size:1.52em}\n#fairCoins small{font-size:1em}\n#fairSeconds{font-size:1.26em;color:white;text-align:right}\n.hourglass6{height:calc(var(--fw)*.035);box-shadow:0 2px 0 #663866;border-radius:12px;margin:2.3% auto 3%;background:#563572;border:2px solid #ffeec2;overflow:hidden}\n.hourglass6 div{height:100%;background:linear-gradient(90deg,#a1ffd3,#d4ff76);box-shadow:inset 0 2px #ffffff91;transform-origin:left;transition:transform .08s linear}\n.urgent .hourglass6 div{background:#ff7353}.urgent #fairSeconds{color:#ffbd91}\n.sweetBoard{isolation:isolate;position:relative;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));grid-template-rows:repeat(7,minmax(0,1fr));width:100%;aspect-ratio:6/7;gap:.4%;padding:1.7%;border-radius:6.3%;background:linear-gradient(158deg,#ffe5aa,#ffbc91 35%,#fff2cf 80%);border:2px solid #7a3d64;box-shadow:0 0 0 2px #fff3bc,0 5px 0 #663162,inset 0 0 0 3px #eeaa69;touch-action:none}\n.sweet6{isolation:isolate;border-radius:27%;border:1.45px solid #ad7159;box-shadow:inset 0 -3px #71382429,inset 0 3px #fff9;display:grid;place-items:center;background:#ffece2;touch-action:manipulation}\n.sweet6[data-type=\"0\"]{background:#ffc0ca}.sweet6[data-type=\"1\"]{background:#fff1c5}.sweet6[data-type=\"2\"]{background:#bcedff}.sweet6[data-type=\"3\"]{background:#d4f5aa}.sweet6[data-type=\"4\"]{background:#efd3ff}\n.sweet6 img{position:absolute;width:86%;height:86%;filter:drop-shadow(0 1px 0 #fffbda)}\n.sweet6.good6{background:#fffddd;box-shadow:0 0 5px 1px #fff765,inset 0 0 0 2px #fffb9a;border:2px solid #f77d00;z-index:1}\n.sweet6.good6 img{animation:popHint .9s ease-in-out infinite}\n@keyframes popHint{50%{transform:scale(1.09) rotate(6deg)}}\n#fairScene #fairText{margin:4% auto 0;border-radius:30px;background:#4c235dba;color:#fffbe1;font-weight:850;line-height:1.25;min-height:2.5em;padding:.37em .45em}\n.pop6{position:absolute;z-index:4;font-size:1.7em;color:#fffc96;paint-order:stroke fill;-webkit-text-stroke:.16em #a9513e;text-shadow:0 2px #c15f30;pointer-events:none;animation:pop6 .52s ease-out both}\n@keyframes pop6{0%{transform:translate(-50%,-20%) scale(.4)}24%{transform:translate(-50%,-68%) scale(1.15)}100%{transform:translate(-50%,-160%);opacity:0}}\n#hold6{position:absolute;inset:0;background:#35234198;z-index:10;backdrop-filter:blur(3px)}\n#hold6[hidden]{display:none}\n#hold6>section{max-width:340px;width:86%;background:#fffae7;padding:20px 14px;border:3px solid #884326;box-shadow:0 4px #d78d44,inset 0 0 0 4px #ffd087;border-radius:28px;color:#703d24;text-shadow:none}\n#hold6 img{height:min(140px,calc(var(--viewH)*19));margin:10px auto}\n@media(orientation:landscape) and (max-height:580px){\n #fairScene{width:min(94vw,calc(var(--viewH)*176));display:grid;grid-template-columns:auto calc(var(--viewH)*78);align-items:center;column-gap:4%}\n .sweetBoard{grid-area:1/2/5/3}.fairHeader{height:calc(var(--viewH)*22)}#fairScene #fairText{font-size:12px}\n}\n@media(prefers-reduced-motion:reduce){.sweet6.good6 img,.fairCover>img{animation:none}}\n\n/* A small kitchen stage. The whole timing strip and the button accept the same tap. */\n#sheet.mischief{background:#fff8e5}\n.mischief .cap{background:repeating-linear-gradient(90deg,#ffca7b 0 25px,#ffd88b 25px 50px);border-bottom:2px solid #b9713d;min-height:46px;padding:10px 0;gap:13px}\n.mischief .cap::before,.mischief .cap::after{content:'✦';color:#fcf7bc;font-size:22px;text-shadow:-1px 0 #c2742d,0 1px #c2742d,1px 0 #c2742d,0 -1px #c2742d}\n.mischief .content{padding:0 0 13px;line-height:1.5}\n.snatchStage{position:relative;height:clamp(106px,calc(18 * var(--viewH)),159px);isolation:isolate;overflow:hidden;background:radial-gradient(ellipse at 48% 100%,#fff5c6 0%,#ffe4cd70 42%,transparent 70%),radial-gradient(#fff3d999 1.8px,transparent 2.4px) 0 0/19px 19px,linear-gradient(#edbede,#ffdbb3);border-bottom:2px solid #a85a2f}\n.snatchTable{position:absolute;bottom:0;left:-10%;right:-10%;height:24%;background:repeating-linear-gradient(90deg,#f0875e45 0 17px,transparent 17px 34px),repeating-linear-gradient(0deg,#ff8f5b45 0 13px,transparent 13px 26px),#ffebba;border-top:2px solid #ab5d39;box-shadow:inset 0 3px #fff1bd}\n.snatchGhost{position:absolute;left:11%;bottom:9%;width:37%;height:85%;filter:drop-shadow(0 4px 0 #753b5526);animation:guardFloat 1.6s ease-in-out infinite;transform-origin:50% 80%}\n.snatchLine{position:absolute;color:#6c382a;background:#fffeee;border:2px solid #8f5236;top:12%;left:48%;padding:6px 10px;font-size:clamp(14px,4vw,18px);box-shadow:0 3px #ad6c513d;border-radius:22px;transform:rotate(3deg);font-weight:950;white-space:nowrap}\n.snatchLine::before{position:absolute;content:'';left:-5px;bottom:6px;width:9px;height:9px;background:#fffeee;transform:rotate(27deg) skew(-16deg);border-left:2px solid #8f5236;border-bottom:2px solid #8f5236}\n.snatchStars{position:absolute;top:23%;left:6%;color:#fffec2;font-size:26px;line-height:1;text-shadow:0 2px 0 #ea9046,1px 0 #ea9046,-1px 0 #ea9046,0 -1px #ea9046;transform:rotate(-9deg)}\n.snatchDish{position:absolute;bottom:5%;left:51%;width:31%;height:49%;isolation:isolate;transform-origin:50% 74%;animation:guardPlate 1.45s infinite ease-in-out}\n.snatchDish::before{content:'';position:absolute;inset:50% 4% 1%;border:2px solid #854527;border-radius:50%;background:#fffdf3;box-shadow:0 3px #f3b45d,0 5px #964e35,0 8px 2px #81392238,inset 0 0 0 3px #fffdf3,inset 0 0 0 5px #8fd8cf;z-index:-1}\n.snatchDish img{width:100%;height:88%;filter:drop-shadow(0 3px 1px #85452736)}\n.snatchTalk{padding:13px 4px 0;display:grid;gap:3px}\n.snatchTalk b{font-size:clamp(17px,4.85vw,21px);color:#4a2a1d}\n#guardExplain{font-size:clamp(13px,3.75vw,16px);color:#895039;font-weight:750;display:flex;justify-content:center;align-items:center;line-height:1.5}\n#guardExplain .coin{font-size:1.07em;color:#bc5613;font-weight:950;margin-left:.33em}\n#guardControls{display:flex;flex-direction:column;width:100%;overflow:hidden;overflow:clip;padding:32px clamp(17px,6vw,33px) 9px}\n#guardPress:not(:disabled):active{transform:none;filter:none}\n.guardFrame{display:block;padding:4px;border:2px solid #794229;border-radius:20px;background:#ffd084;box-shadow:0 3px #a45a35,inset 0 2px #fff9c1}\n#guardRail{position:relative;display:block;height:clamp(25px,calc(3.7 * var(--viewH)),33px);background:repeating-linear-gradient(-48deg,#f69162 0 9px,#ffab7b 9px 18px);border-radius:13px;box-shadow:inset 0 3px #cd6743,0 0 0 1.6px #93422a}\n#guardZone{position:absolute;display:grid;place-items:center;top:0;bottom:0;background:linear-gradient(#86e869,#27b76c);box-shadow:inset 0 3px #56be64,inset 0 -3px #219756,0 0 0 1.5px #286035;border-inline:2px solid #f9ffe2}\n#guardZone .check{position:static;padding:0;width:auto;height:85%;background:transparent;filter:drop-shadow(0 1px 1px #1b603b)}\n#guardNeedle{position:absolute;inset:0;will-change:transform;z-index:2}\n#guardNeedle i{position:absolute;width:8px;left:-4px;top:-4px;bottom:-6px;background:#fffdec;border-radius:6px;border:2px solid #592126;box-shadow:1px 2px 0 #6b323565}\n#guardNeedle i::before{content:'';position:absolute;left:50%;top:-19px;width:17px;height:17px;border:2px solid #602330;border-radius:55% 55% 14% 55%;background:radial-gradient(circle at 38% 36%,#fffee9 0 19%,transparent 24%),linear-gradient(135deg,#ff8a9c,#e73340);transform:translateX(-50%) rotate(45deg);box-shadow:inset 2px 1px #ffdbad}\n#guardPress{width:100%;margin-top:21px;touch-action:none;filter:none;opacity:1;font-size:clamp(17px,4.95vw,21px);min-height:49px;letter-spacing:.04em;border-radius:19px;transition:background-color .1s}\n#guardControls:not(.inGreen) #guardPress{background:linear-gradient(#ff9966,#ef6445);box-shadow:0 3px #783e20,inset 0 3px #ffce9f,inset 0 -3px #d25237;text-shadow:0 2px #ad452e}\n#guardControls.inGreen #guardZone{background:linear-gradient(#a5fa67,#2acf75)}\n.guardTime{display:flex;align-items:center;justify-content:center;gap:4px;color:#8d6447;font-size:13px;font-weight:700;margin-top:4px}\n.guardTime img{height:16px;width:16px}\n.dishLost .snatchDish{animation:stolen .45s ease-in forwards}\n.dishLost .snatchGhost{animation:gulp .55s .22s ease-in-out}\n.dishSafe .snatchDish{animation:guardSave .6s ease-in-out forwards}\n.dishSafe .snatchGhost{animation:ghostAway .4s ease-out forwards}\n.dishSafe #guardTitle{color:#23865d}\n.dishLost #guardTitle{color:#b04729}\n@keyframes guardFloat{0%,100%{transform:rotate(-7deg)}50%{transform:translate(5%,-4%) rotate(8deg)}}\n@keyframes guardPlate{0%,100%{transform:rotate(3deg)}50%{transform:rotate(-3deg) translateY(-3%)}}\n@keyframes stolen{60%{transform:translate(-51%,-60%) rotate(-17deg)}100%{transform:translate(-117%,-53%) rotate(-24deg) scale(.08);opacity:0}}\n@keyframes gulp{40%{transform:scale(1.18,.88)}65%{transform:scale(.93,1.08)}}\n@keyframes guardSave{40%{transform:translateY(-37%) scale(1.05)}78%{transform:translateY(-7%)}100%{transform:translateY(-13%) scale(1.15);filter:drop-shadow(0 0 6px #ffed64)}}\n@keyframes ghostAway{to{transform:rotate(-13deg) translateX(-12%)}}\n@media(max-height:610px){.snatchTalk{padding-top:9px}.snatchLine{padding:4px 8px}.mischief .cap{padding:7px 0;min-height:40px}#guardPress{min-height:42px;margin-top:16px}.mischief .content{padding-bottom:8px}}\n@media(max-height:455px){.mischief .content{display:grid;grid-template-columns:36% 64%;align-items:center;padding:0}.snatchStage{grid-row:1/4;height:100%;border-right:2px solid #a85a2f;border-bottom:0}.snatchGhost{height:48%;left:11%;bottom:28%;width:75%}.snatchDish{left:29%;width:61%;height:27%}.snatchLine{top:4%;left:6%;width:88%;font-size:13px}.snatchStars{top:28%;font-size:19px}#guardControls{padding:28px 18px 6px}#guardPress{height:42px;min-height:0;padding:4px}#guardExplain{font-size:13px}.snatchTalk{gap:1px;padding-top:5px}.snatchTalk b{font-size:16px}.guardTime{margin:1px 0 5px;font-size:11px}}\n@media(prefers-reduced-motion:reduce){.dishLost .snatchDish{opacity:0}}\n#guardPress:focus-visible{outline:3px solid #227564;outline-offset:3px}\n\n/* The full outfit and title live on the ranking line, including for visitors. */\n#sheet.ranks{background:linear-gradient(#fff6dd,#ffebc7);box-shadow:0 5px #b96732,0 8px #693413,0 12px 36px #47200e80,inset 0 0 0 3px #ffd196}\n.ranks .content{gap:6px;padding:10px 9px 0}\n.rankHead{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:clamp(15px,4.15vw,18px);font-weight:950;color:#814326;margin:2px 2px 0}\n.rankHead button{background:linear-gradient(#fffaea,#fff3cd);border:1px solid #d49852;border-radius:25px;color:#925228;padding:4px 12px;font-weight:900;font-size:14px;min-height:34px;box-shadow:0 2px #efbd82}\n.ranks .boardRule{font-size:clamp(12px,3.35vw,14px);padding:0 2px 1px;line-height:1.42;background:none;color:#805336;text-align:left}\n.ranks .boardTabs{margin:0}\n.ranks .boardScroll{padding:1px 1px 4px}\n.ranks .scoreRow{font-size:clamp(12px,3.45vw,14px);gap:clamp(7px,2.26vw,11px);padding:8px 8px 8px 6px;min-height:83px;border-radius:17px;background:#fffaf0;border:1px solid #e8c392;margin-bottom:6px;line-height:1.3;box-shadow:inset 0 1px #ffffed;transition:filter .15s}\n.ranks .scoreRow.top1{background:linear-gradient(105deg,#ffedaa,#fff4bc)}\n.ranks .scoreRow.top2{background:#fff9e8}\n.ranks .scoreRow.top3{background:#fff2df}\n.ranks .scoreRow.mine{box-shadow:inset 0 0 0 1.3px #74ac61;border-color:#74ac61}\n.ranks .scoreRow .place{width:26px;flex:none;height:26px;font-weight:950;position:relative;background:none;box-shadow:none;border:0;color:#9a6544;font-size:15px;filter:none;isolation:isolate}\n.ranks .place.p1{--disc:#ffc22e;--edgeM:#d08003;--core:#ffdf55}\n.ranks .place.p2{--disc:#cfdded;--edgeM:#93a7bf;--core:#f2f6ff}\n.ranks .place.p3{--disc:#eaaa7b;--edgeM:#ba734b;--core:#ffd9a4}\n.ranks .scoreRow:is(.top1,.top2,.top3) .place{margin-bottom:7px;color:#713612}\n.ranks .scoreRow:is(.top1,.top2,.top3) .place::before{content:'';position:absolute;inset:54% 2px -9px;z-index:-2;clip-path:polygon(12% 0%,88% 0%,100% 100%,50% 76%,0 100%);background:linear-gradient(#ac3021,#ea5539)}\n.ranks .scoreRow:is(.top1,.top2,.top3) .place::after{content:'';position:absolute;inset:0;z-index:-1;border-radius:50%;background:linear-gradient(150deg,var(--core),var(--disc));border:2px solid var(--edgeM);box-shadow:inset 0 0 0 1px #fffce7}\n.ranks .scoreRow .scoreNick{display:grid;grid-template-columns:minmax(0,1fr);gap:4px;align-content:center;text-align:left;overflow-wrap:anywhere}\n.ranks .scoreNick b{font-size:clamp(15px,4.5vw,19px);color:#582f22;font-weight:950;letter-spacing:.005em;line-height:1.12}\n.ranks .scoreNick b em{display:inline-block;font-size:11px;color:#23714f;background:#e2f7d6;padding:1px 4px;border-radius:5px;vertical-align:middle;font-style:normal;margin-left:4px}\n.skinLine{display:inline-flex;align-items:center;flex-wrap:wrap;gap:3px 5px;font-weight:850;color:#844830;line-height:1.3;min-width:0}\n.skinLine span{max-width:100%}\n.skinLine .trimWord{white-space:nowrap}\n.skinLine .rank,.skinLine .plainFace{border-radius:5px;padding:1px .36em;min-width:1.95em;font-size:.88em;line-height:1.27;box-shadow:none;font-weight:900;text-align:center}\n.skinLine .plainFace{color:#7e5a36;background:#f5e5c3}\n.skinLine .r1{background:#8352a7}.skinLine .r2{background:#aa560b}.skinLine .r3{background:#bf3964}\n.awardChip{--badge-bg:linear-gradient(125deg,#fff8ea,#ffe2cd);--border:#bd7344;--badge-ink:#804325;display:inline-flex;gap:3px;align-items:center;font-size:.94em;font-weight:850;width:fit-content;max-width:100%;padding:1px 7px 1px 3px;line-height:1.26;border:1.4px solid var(--border);border-radius:16px;background:var(--badge-bg);color:var(--badge-ink);overflow-wrap:anywhere}\n.awardChip.grade1{--badge-bg:linear-gradient(120deg,#fcffff,#e5eefa);--border:#8297ae;--badge-ink:#405778}\n.awardChip.grade2{--badge-bg:linear-gradient(120deg,#fffdcc,#ffdf92);--border:#db9b37;--badge-ink:#8a4811}\n.awardChip.grade3{--badge-bg:linear-gradient(112deg,#ffe1eb,#fff4bf 26%,#defbda 47%,#dceeff 65%,#f8dfff 90%);--border:#974886;--badge-ink:#823770;box-shadow:inset 0 0 0 1px #fff8}\n.awardChip img.seal{width:1.44em;height:1.5em;flex:none;object-fit:contain}\n.public8 .awardChip{font-size:16px;padding:4px 12px 4px 6px;margin:1px auto 6px}\n.public8 .awardChip img.seal{height:27px;width:27px}\n.ranks .selfScore{flex:none;white-space:nowrap;font-variant-numeric:tabular-nums}\n.ranks .selfScore b,.ranks .selfScore em{font-size:clamp(15px,4.45vw,19px);color:#9c3621;font-weight:950;font-style:normal}\n.ranks .selfScore small{font-size:clamp(12px,3.4vw,14px);color:#834125;margin-top:4px;font-weight:850}\n.ranks footer{display:flex;align-items:center;gap:8px;padding:7px 12px 13px;background:linear-gradient(#fff7e9,#ffe8b8);border-top:1px solid #e3ba77}\n.ranks .boardSelf{background:none;box-shadow:none;border:0;margin:0;padding:3px;gap:9px;flex:1;text-align:left;min-width:0}\n.ranks .boardSelf .portrait8{width:39px;height:39px}\n.ranks .boardSelf #myCardName{font-size:14px;display:block;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}\n.ranks .boardSelf #myRank{display:block;font-size:12px;margin-top:2px}\n.ranks .boardSelf .selfScore b,.ranks .boardSelf .selfScore em{font-size:15px;color:#357456}\n.ranks .boardSelf .selfScore small{font-size:11px;margin-top:2px}\n.ranks footer .btn{font-size:14px;padding:.5em .74em;min-height:41px;border-radius:18px;white-space:nowrap}\n@media(max-width:369px),(max-height:650px){\n .ranks .content{padding:6px 7px 0;gap:5px}\n .ranks .boardTabs button{min-height:36px}\n .ranks .rankHead{margin:0 1px}.ranks .rankHead button{font-size:13px;min-height:30px;padding:2px 9px}\n .ranks .scoreRow{padding:7px 5px;gap:7px;min-height:75px;font-size:12px}\n .ranks .scoreRow .place{width:22px;height:22px;font-size:13px}\n .ranks .scoreRow .scoreNick{gap:3px}\n .ranks .scoreRow .awardChip{font-size:11.5px;gap:2px;padding:1px 5px 1px 2px}\n .ranks .scoreRow .skinLine{gap:2px 3px}\n .ranks footer{padding:6px 9px 10px;gap:6px}.ranks footer .btn{font-size:13px;padding:.5em .46em}\n .ranks .boardSelf .portrait8{width:33px;height:33px}\n .ranks .boardSelf{gap:6px}\n}\n@media(max-height:480px){.ranks .boardScroll{overflow:visible}.ranks .content{display:block;overflow:auto}.rankHead{padding-block:5px}}\n/* Four models, three judges, one reusable stage. */\n.hosts10{display:flex;align-items:flex-end;justify-content:center;gap:3%;margin:10px auto 12px}\n.hosts10 div{display:grid;justify-items:center;gap:3px;width:29%;font-size:15px}\n.hosts10 img{width:100%;height:clamp(48px,calc(var(--viewH)*10),90px);object-position:bottom}\n.hosts10 small{font-size:12px;color:#884920}\n.juryRules .content p{text-align:left;font-size:15px;margin:9px 2px}\n.party .tally{padding:4px 11px;margin:7px 0}\n.party .tally button{font-size:14px;font-weight:850;min-height:34px;color:#884414}\n.partyLook small{display:flex;align-items:center;gap:3px;font-size:12px}\n.partyLook .rank{line-height:1.25;font-size:11px;border-radius:5px}\n.party .content p.note{line-height:1.37}\n.party .dresshead{margin:7px 3px}\n#sheet.parade{background:linear-gradient(#fff4da,#fff9e9);box-shadow:0 5px #b96732,0 8px #693413,0 12px 36px #47200e80,inset 0 0 0 4px #ffdc99}\n.parade .cap{background:repeating-linear-gradient(90deg,#ffd683 0 24px,#ffcc6d 24px 48px);padding:10px 38px;min-height:46px;border:none;box-shadow:0 2px #ad6329;z-index:2}\n.parade .content{padding:0 0 2px}\n.catwalk10{position:relative}\n.catwalk10>b{position:absolute;top:8%;left:50%;transform:translateX(-50%);white-space:nowrap;background:#612b24ce;padding:4px 14px;border-radius:18px;color:#fff1be;border:1px solid #ffdf8e;font-size:clamp(12px,3.6vw,15px);font-weight:900;z-index:1;box-shadow:0 2px 4px #66251766}\n.catwalk10 .stageRow{border:0;border-radius:0;height:clamp(121px,calc(21 * var(--viewH)),204px);padding:0 6px 8px;align-items:flex-end;box-shadow:inset 0 -8px 18px #89431c33}\n.catwalk10 .portrait>img{height:69%;width:25%;object-position:center bottom;animation:partyHop 2.7s ease-in-out infinite;filter:drop-shadow(0 3px 1px #6934159a)}\n.catwalk10 .portrait>img:nth-child(even){animation-delay:-1.3s}\n.judging10{display:flex;position:relative;isolation:isolate;align-items:flex-end;justify-content:space-evenly;background:radial-gradient(#fcf7a8 1.4px,transparent 1.8px) 0 0/18px 18px,linear-gradient(#ec934d,#ffd994 17%,#fff1be 80%);border-block:2px solid #9b5229;min-height:134px;height:clamp(140px,calc(22.5 * var(--viewH)),211px)}\n.judging10::before{content:'';position:absolute;inset:auto 0 0;height:19%;background:repeating-linear-gradient(96deg,#d88743 0 22px,#de914f 23px 57px,#c2733b 58px 59px);border-top:2px solid #ab5b2c;box-shadow:inset 0 4px 0 #ffcf7b,inset 0 -3px #b76128}\n.critic10{width:32%;height:100%;display:flex;align-items:center;justify-content:flex-end;flex-direction:column;position:relative;isolation:isolate;gap:0;padding-bottom:1.2%;--paint:#c84663;--halo:#ffc0ac;--tilt:-6deg}\n.critic10.critic1{--paint:#2b8062;--halo:#caf69a;--tilt:2deg}\n.critic10.critic2{--paint:#bd5426;--halo:#ffba6b;--tilt:7deg}\n.critic10>img{position:absolute;width:90%;height:50%;bottom:15%;left:5%;object-position:center bottom;filter:drop-shadow(0 2px 0 #97533459);transform-origin:50% 90%}\n.sign10{display:inline-flex;align-items:center;justify-content:center;min-width:73%;position:relative;font-size:clamp(12px,3.6vw,16px);white-space:nowrap;font-weight:950;border-radius:8px;color:#633418;background:linear-gradient(#fff8da,#ffe4a6);border:1.5px solid #8d4b27;box-shadow:0 2px #9f5225;padding:3px 5px}\n.paddle10{position:absolute;isolation:isolate;left:50%;top:4%;height:28%;aspect-ratio:1.48;display:flex;justify-content:center;transform-origin:center bottom;opacity:0;transform:translate(-50%,90%) rotate(-20deg) scale(.6)}\n.paddle10::before{content:'';position:absolute;top:72%;left:45%;height:58%;width:10%;background:#f7b056;border:1.8px solid #793e21;border-radius:5px;box-shadow:inset 2px 0 #ffda79;z-index:-1}\n.paddle10 b{display:flex;align-items:center;justify-content:center;width:100%;height:100%;font-family:\"Arial Rounded MT Bold\",Arial,sans-serif;font-size:clamp(22px,calc(4 * var(--viewH)),34px);font-weight:1000;font-variant-numeric:tabular-nums;color:var(--paint);border:2.5px solid #713b22;border-radius:32%;box-shadow:0 3px #87451f,inset 0 0 0 3px var(--halo);background:#fffef1;letter-spacing:-.03em;text-shadow:0 1px var(--halo)}\n.critic10.up .paddle10{opacity:1;transform:translateX(-50%) rotate(var(--tilt));animation:lift10 .44s cubic-bezier(.25,.84,.42,1.54)}\n.critic10.up img{animation:nod10 .48s ease-out}\n.critic10.speaking .sign10{color:#fff;background:var(--paint);box-shadow:0 2px #9f5225,0 0 8px #fff3a7}\n#comment10{font-size:clamp(13px,3.7vw,16px);font-weight:750;line-height:1.4;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;min-height:3.05em;padding:4px 10px;margin:6px 11px 0;border-radius:15px;background:#ffedc4;color:#874723}\n#comment10 b{color:#33724b;font-weight:950;white-space:nowrap}\n#prize10{display:flex;flex-direction:column;align-items:center;justify-content:center;margin-top:4px;height:clamp(59px,calc(var(--viewH)*9),78px);line-height:1.2}\n#prize10 small{font-size:clamp(12px,3.4vw,14px);color:#865539;margin-top:4px}\n.waiting10{font-size:16px;color:#9e603a;animation:bob 1s infinite}\n.total10{display:flex;align-items:center;justify-content:center;gap:12px;color:#805435;font-size:17px;font-weight:850;animation:nod10 .42s ease-out}\n.total10>b{font-weight:1000;font-size:clamp(29px,8.9vw,38px);line-height:1;color:#b04924;text-shadow:0 2px #fbdca4}\n.total10 em{font-style:normal;font-size:19px}\n.total10 .coin{color:#ad5508;font-size:clamp(23px,7.3vw,31px);font-weight:950}\n.parade footer{padding-top:5px}\n.parade .sparkRain{top:23%;bottom:auto;height:50%;opacity:.8}\n@keyframes lift10{0%{opacity:0;transform:translate(-50%,117%) rotate(-20deg) scale(.58)}45%{opacity:1}100%{transform:translate(-50%,0) rotate(var(--tilt))}}\n@keyframes nod10{0%,100%{transform:translateY(0)}40%{transform:translateY(-5px) rotate(3deg)}75%{transform:translateY(1px) rotate(-1deg)}}\n@media(max-height:690px){\n .parade .cap{min-height:39px;padding:6px 39px}\n .catwalk10 .stageRow{height:calc(20 * var(--viewH));min-height:93px;padding-bottom:6px}\n .catwalk10>b{font-size:12px;padding:3px 10px;top:5%}\n .judging10{height:calc(23.5 * var(--viewH));min-height:119px}\n .sign10{font-size:12px;padding:2px 4px}\n #comment10{font-size:13px;padding:2px 7px;margin-top:5px;min-height:3.1em}\n #prize10{margin-top:1px}#prize10 small{margin-top:2px}\n .party .tally{padding:1px 8px;margin:5px 0}.party .dresshead{margin:4px 2px}\n}\n@media(max-height:490px){\n .parade .content{display:grid;grid-template-columns:40% 60%;gap:0;align-items:center}\n .catwalk10 .stageRow,.judging10{height:121px;min-height:0}\n .paddle10 b{font-size:20px}\n .catwalk10>b{font-size:11px}\n .sign10{font-size:11px}\n .judging10{border-top:none}\n #comment10{font-size:12px;display:block;padding:5px;margin:4px 2px 1px 9px}\n .total10{gap:7px}\n .total10>b{font-size:23px}\n #prize10{height:62px;padding:1px 9px}\n .parade footer{padding:4px 12px 10px}\n}\n\n#jurySet10{position:relative}\n.playing10>.catwalk10,.playing10>.judging10{visibility:hidden}\n#comment10{gap:5px}\n#comment10>span{flex:1;min-width:0;text-wrap:pretty}\n#comment10 button{font-size:clamp(12px,3.5vw,15px);white-space:nowrap;min-height:34px;font-weight:850}\n.watch10,.backVotes10{background:#8c447f;color:#fff9f6;padding:4px 10px;border:1px solid #643151;border-radius:15px;box-shadow:inset 0 2px #e6a6d44a,0 2px #632851}\n.backVotes10{color:#77411d;background:#fffaf0;border-color:#cb914b;box-shadow:0 2px #bf7834}\n.reelShelf{margin-bottom:13px;border:2px solid #e2abca;border-radius:19px;padding:9px 6px;background:linear-gradient(155deg,#fff0eb,#fae2ff)}\n.reelShelf h3{font-size:17px;color:#87355d;display:flex;align-items:center;justify-content:space-between;padding:0 6px 6px}\n.reelShelf small{font-size:13px}\n.reelShelf>div{display:flex;gap:7px;overflow-x:auto;overscroll-behavior:contain;touch-action:pan-x;scrollbar-width:thin;padding:0 2px 4px}\n.reelShelf button{min-width:92px;padding:4px;display:grid;justify-items:center;gap:5px;color:#73395f;background:#fffaf1;border:1px solid #ddacc6;border-radius:13px;font-size:12px}\n.reelShelf img{height:63px;width:64px}\n#jurySet10 .film10{position:absolute;inset:0;z-index:2}\n.bonusFilm .content{padding:0}\n.bonusFilm .film10{height:clamp(265px,calc(54 * var(--viewH)),445px)}\n.film10{display:flex;flex-direction:column;isolation:isolate;animation:popIn .2s ease-out}\n.act10{flex:1;position:relative;isolation:isolate;overflow:hidden;background:radial-gradient(ellipse at 50% 90%,#ffeebb,#ffb3a8 50%,#c77680);min-height:0;--twinkle:#fffccb}\n.act10::after{content:'';position:absolute;inset:77% -3% -22%;background:repeating-linear-gradient(0deg,#ed9949c9 0 3px,transparent 3px 28px),linear-gradient(15deg,#dc8147,#ffd595);border-radius:50% 50% 0 0;box-shadow:0 -4px #ffdf95,0 -6px #9f4e3694;z-index:-1}\n.act10 h3{display:flex;justify-content:center;gap:7px;text-align:center;align-items:center;position:relative;z-index:5;font-size:clamp(15px,4.2vw,20px);color:#763541;border-radius:17px;margin:9px auto 0;width:fit-content;max-width:95%;background:linear-gradient(110deg,#fffce5,#ffedae);border:2px solid #863e3b;padding:4px 12px 4px 6px;box-shadow:0 3px 0 #87434475;white-space:nowrap}\n.act10 h3 small{font-size:12px;font-weight:850;color:#fffaf1;border-radius:13px;background:#a44367;padding:3px 7px}\n.hero10,.fan10{position:absolute;width:42%;height:58%;left:5%;bottom:11%;transform-origin:center bottom}\n.fan10{left:auto;right:5%;width:37%;height:47%;animation:applause10 1.6s ease-in-out infinite}\n.hero10 img,.fan10 img{height:100%;width:100%;object-position:bottom;filter:drop-shadow(0 4px 1px #4921304f)}\n.signPost10{display:grid;place-items:center;position:absolute;bottom:68%;left:-12%;width:41%;min-width:37px;height:40%;min-height:27px;border:2px solid #793e29;background:#fffcec;color:#aa423a;border-radius:10px;box-shadow:inset 0 0 0 2px #ffbd65,0 2px #934925;font-size:clamp(16px,5vw,23px);font-weight:1000;transform:rotate(-11deg);transform-origin:50% 135%}\n.signPost10::after{content:'';position:absolute;top:100%;left:42%;width:14%;height:61%;background:#f7b96d;border:1.6px solid #773415;border-radius:6px}\n.talk10{text-align:left;padding:8px 15px 10px;background:#fff7d9;border-block:2px solid #b57144}\n.talk10 b{font-size:clamp(15px,4.1vw,18px);display:flex;align-items:center;justify-content:space-between;color:#974666}\n.talk10 b small{font-size:13px;color:#91623e}\n.content .talk10 p{font-size:clamp(14px,4vw,17px);font-weight:800;margin:3px 0 0;line-height:1.42;text-wrap:pretty}\n.props10{position:absolute;inset:0;pointer-events:none}\n.props10 i{position:absolute;left:var(--left);top:68%;opacity:0;font-style:normal;font-weight:950;color:var(--twinkle);font-size:24px;animation:floatMark10 2.1s linear infinite;animation-delay:calc(var(--j) * -.36s)}\n.garlic .act10,.turnip .act10{background:radial-gradient(ellipse at bottom,#fff9cc,#b6ebac 48%,#56b998)}\n.garlic .hero10{animation:flying10 2.2s ease-in-out infinite}\n.garlic .fan10{animation:sneeze10 2.2s ease-in-out infinite}\n.lantern .act10,.sleep .act10,.saucer .act10{background:radial-gradient(ellipse at bottom,#f79496 0%,#80518f 42%,#332551 92%)}\n.lantern .hero10{animation:glow10 1.8s ease-in-out infinite}\n.lantern .fan10{transform-origin:center;animation:invert10 3s ease-in-out infinite}\n.stew .hero10{animation:boil10 .24s ease-in-out infinite}\n.stew .fan10{animation:run10 2.4s ease-in-out infinite}\n.stew .props10 i{left:calc(10% + var(--j)*5%);font-size:40px;color:white}\n.sleep .hero10,.sleep .fan10{animation:nap10 2.7s ease-in-out infinite}\n.sleep .fan10{animation-delay:-.6s}\n.sleep .props10 i{left:calc(23% + var(--j)*10%);font-size:19px}\n.gumball .act10,.bath .act10{background:radial-gradient(ellipse at 50% 90%,#fff9be,#9ae7e5 55%,#5298d5)}\n.gumball .hero10{animation:shakeMachine10 2.8s ease-in-out infinite}\n.minis10{position:absolute;left:21%;bottom:8%;width:45%;height:20%;display:flex;align-items:flex-end}\n.minis10 img{height:100%;width:33%;animation:capsule10 2.8s ease-out infinite}\n.minis10 img:nth-child(2){animation-delay:.14s;filter:hue-rotate(80deg)}\n.minis10 img:nth-child(3){animation-delay:.28s;filter:hue-rotate(196deg)}\n.turnip .hero10{animation:tug10 2.7s ease-out infinite;bottom:4%}\n.turnip .fan10{animation:heave10 2.7s ease-out infinite}\n.egg .hero10{transform-origin:50% 50%;animation:flipEgg10 2.5s ease-in-out infinite}\n.egg .fan10{animation:applause10 .8s ease-out infinite}\n.sword .hero10{animation:swish10 2.3s ease-in-out infinite}\n.sword .fan10{animation:duck10 2.3s ease-in-out infinite}\n.sword .beam10{position:absolute;width:110%;height:14%;top:53%;left:-10%;background:white;clip-path:polygon(0 100%,45% 40%,100% 0,60% 53%);animation:slice10 2.3s ease-in-out infinite;z-index:2}\n.bath .act10::after{background:linear-gradient(#def9fd,#64d5da);box-shadow:0 -5px #fff}\n.bath .fan10,.bath .hero10{animation:flying10 2s ease-in-out infinite}\n.bath .hero10{animation-delay:-1.1s}\n.bath .props10{z-index:3}\n.bath .props10 i{width:29px;height:29px;border-radius:50%;box-shadow:inset 0 0 0 2px white,inset -3px -4px 4px #dfa6ff;color:transparent;background:radial-gradient(circle at 32% 24%,white 11%,#bcfaff50 16%)}\n.saucer .hero10{height:51%;left:10%;bottom:27%;animation:hoverUfo10 3.2s ease-in-out infinite;z-index:3}\n.saucer .fan10{width:33%;height:42%;transform-origin:center;animation:beamUp10 3.2s ease-in-out infinite}\n.saucer .signPost10{animation:offer10 3.2s ease-out infinite}\n.saucer .beam10{position:absolute;inset:47% 5% 4% 22%;background:linear-gradient(130deg,#fff6af,#72fff377);clip-path:polygon(10% 13%,26% 2%,100% 76%,43% 100%);animation:beam10 3.2s linear infinite}\n.riceWrap .act10{background:radial-gradient(ellipse at 50% 90%,#fcf5b8,#bcd98e 52%,#4d9c91)}\n.riceWrap .hero10{animation:wrap11 2.8s ease-in-out infinite}\n.riceWrap .fan10{animation:heave10 2.8s ease-in-out infinite}\n.cashOtter .act10{background:radial-gradient(ellipse at 50% 80%,#fff8bd,#ffcb6f 52%,#e38253)}\n.cashOtter .hero10{animation:coin11 2.6s ease-in-out infinite}\n.cashOtter .fan10{animation:run10 2.6s ease-in-out infinite}\n.bunBasket .hero10{animation:hiccup11 2.4s ease-in-out infinite}\n.bunBasket .fan10{animation:nap10 2.4s ease-in-out infinite}\n.bunBasket .props10 i{left:calc(10% + var(--j)*5%);font-size:35px;color:white}\n.popAha .act10{background:radial-gradient(ellipse at 50% 90%,#fff1a3,#ffa789 55%,#db4862)}\n.popAha .hero10{animation:glow10 2.8s ease-in-out infinite}\n.popAha .fan10{animation:jumpCrab11 2.8s ease-in-out infinite}\n@keyframes wrap11{32%{transform:translate(16%,-14%) rotate(12deg)}48%{transform:translate(-5%,3%) rotate(-5deg)}72%{transform:translate(-3%,-13%) rotate(-9deg)}}\n@keyframes coin11{0%,20%,85%,100%{transform:translateX(0)}43%{transform:translateX(29%) rotate(10deg)}58%{transform:translateX(4%) rotate(-9deg)}70%{transform:translateX(-8%) rotate(4deg)}}\n@keyframes hiccup11{0%,47%,68%,100%{transform:none}51%{transform:scale(1.04,.9)}56%{transform:translateY(-17%) rotate(4deg)}60%{transform:translateY(2%)}64%{transform:translateY(-4%)}}\n@keyframes jumpCrab11{25%,75%{transform:none}42%{transform:translateX(-6%) rotate(-10deg)}49%{transform:translate(5%,-24%) rotate(9deg)}58%{transform:translateY(3%) scaleY(.92)}66%{transform:rotate(-4deg)}}\n@keyframes applause10{0%,100%{transform:rotate(-3deg)}50%{transform:translateY(-9%) rotate(5deg)}}\n@keyframes floatMark10{0%{transform:scale(.45)}25%{opacity:.95}100%{transform:translate(10px,-130px) scale(1.1);opacity:0}}\n@keyframes flying10{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(6deg) translateY(-14%)}}\n@keyframes sneeze10{10%{filter:brightness(1)}45%{filter:brightness(1.8) saturate(.1);transform:rotate(11deg)}53%{transform:rotate(-12deg) scale(1.09,.9)}64%{transform:translateY(-16%) rotate(3deg)}}\n@keyframes glow10{50%{filter:drop-shadow(0 0 13px #ffe145) brightness(1.25);transform:translateY(-8%)}}\n@keyframes invert10{0%,12%{transform:rotate(0)}42%,76%{transform:rotate(180deg) translateY(29%)}100%{transform:rotate(360deg)}}\n@keyframes boil10{50%{transform:translateY(-3px) rotate(-2deg)}}\n@keyframes run10{20%{transform:translateX(-12%)}38%,59%{transform:translate(20%,-12%) rotate(15deg)}}\n@keyframes nap10{50%{transform:scale(1.02,.92) rotate(6deg)}}\n@keyframes shakeMachine10{9%,18%{transform:rotate(-6deg)}13%,24%{transform:rotate(6deg)}29%{transform:scale(.99,1.08)}34%{transform:scale(1.06,.93)}}\n@keyframes capsule10{0%,24%{transform:translate(-50%,-100%) scale(0);opacity:0}37%{opacity:1;transform:translateY(-80%) scale(1.1) rotate(34deg)}52%,78%{transform:translateY(0)}63%{transform:translateY(-33%) rotate(-24deg)}89%{opacity:1}100%{opacity:0}}\n@keyframes tug10{0%,38%{transform:translateY(16%) rotate(-6deg)}45%,56%{transform:rotate(7deg) translateY(10%)}67%{transform:translateY(-26%) rotate(12deg)}80%{transform:translateY(0)}}\n@keyframes heave10{0%,38%{transform:translateX(-28%) rotate(-17deg)}56%{transform:translateX(-13%) rotate(10deg)}67%{transform:translate(11%,-8%) rotate(22deg)}}\n@keyframes flipEgg10{0%,20%{transform:rotate(0)}49%{transform:translateY(-22%) rotate(180deg)}78%,100%{transform:rotate(360deg)}}\n@keyframes swish10{28%{transform:rotate(-12deg)}43%,55%{transform:translateX(14%) rotate(8deg)}}\n@keyframes duck10{34%,76%{transform:scale(1)}43%,61%{transform:scale(1.05,.64)}}\n@keyframes slice10{0%,30%{transform:translateX(-100%);opacity:0}40%{transform:translateX(0);opacity:.95}59%,100%{transform:translateX(90%);opacity:0}}\n@keyframes hoverUfo10{0%,100%{transform:rotate(-7deg)}45%,65%{transform:translate(-5%,-9%) rotate(6deg)}}\n@keyframes beamUp10{0%,17%,95%,100%{transform:none}45%,62%{transform:translate(-38%,-49%) rotate(-10deg) scale(.88)}78%{transform:translate(0,7%) rotate(4deg)}}\n@keyframes offer10{0%,90%{transform:rotate(-6deg)}22%,65%{transform:rotate(-25deg) translate(5%,-19%)}}\n@keyframes beam10{0%,12%,73%,100%{opacity:0}22%,63%{opacity:1}}\n@media(max-height:690px),(max-width:355px){\n .act10 h3{font-size:14px;margin-top:5px;padding:2px 10px 2px 5px}.act10 h3 small{font-size:11px;padding:2px 5px}\n .talk10{padding:5px 11px 7px}.talk10 b{font-size:14px}.talk10 b small{font-size:12px}.content .talk10 p{font-size:13px;margin:1px 0 0}\n #comment10{gap:3px;padding-inline:6px}#comment10 button{font-size:12px;min-height:32px;padding:5px 7px}\n .signPost10{font-size:15px}\n}\n@media(max-height:490px){\n #jurySet10{grid-column:1/-1;display:grid;grid-template-columns:40% 60%}\n .bonusFilm .film10{height:calc(55 * var(--viewH))}\n .film10{flex-direction:row}.talk10{width:40%;display:flex;flex-direction:column;justify-content:center;padding:5px 8px}\n .talk10 b{display:grid;font-size:13px}.talk10 p{font-size:12px}\n .act10 h3{font-size:12px;margin-top:3px}\n .act10 h3 small{font-size:10px}\n .signPost10{min-width:29px;min-height:21px;bottom:61%;left:6%;font-size:12px}\n #comment10{display:flex;font-size:12px;line-height:1.15}\n .parade .content{grid-template-columns:45% 55%}\n}\n@media(prefers-reduced-motion:reduce){.sword .beam10{opacity:0}.lantern .fan10{transform:rotate(180deg);transform-origin:center 40%}}\n\n#sheet.pause .hostIntro{padding:3px 6px}\n#sheet.pause .hostIntro img{height:clamp(54px,10vh,98px)}\n#sheet.pause .settings,#sheet.pause .content .row{margin:10px auto 6px;gap:8px}\n#sheet.pause .content .btn{min-height:40px;padding-block:7px}\n#sheet.pause .content p.note{margin:11px auto 2px}\n.songBox{background:#ffedbd;border:1.6px solid #dfa051;border-radius:19px;padding:8px 9px 4px;color:#7c4526;margin:11px 0 2px}\n.songTitle,.songLevel{display:flex;align-items:center;justify-content:space-between;gap:7px;padding:0 3px;font-size:14px}\n.songTitle span{font-size:12px;color:#965522}\n.songRow{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:6px auto}\n.songPick{position:relative;display:flex;align-items:center;flex-direction:column;justify-content:center;border:1.4px solid #e9b777;background:linear-gradient(#fffef0,#fff3d9);font-weight:bold;border-radius:14px;box-shadow:0 2px 0 #d59957;color:#824628;padding:4px 2px}\n.songPick.chosen{border-color:#b3692d}\n.songPick[aria-pressed=true]{border-color:#448050;box-shadow:0 2px 0 #448050;background:linear-gradient(#f5ffcd,#bcf0b6);color:#265a38}\n.songPick[aria-pressed=true]:after{content:'♫';position:absolute;right:5px;top:3px;color:#398355;font-size:16px}\n.songPick img{height:clamp(30px,5.6vh,53px);max-width:80%;margin-bottom:2px}\n.songPick b{white-space:nowrap;font-size:clamp(11px,3.45vw,15px)}\n.songLevel{font-size:13px;height:35px;font-weight:700;white-space:nowrap}\n.songLevel input{flex:1;width:0;min-width:0;height:33px;padding:0;margin:0;accent-color:#408d54;touch-action:pan-y}\n.songLevel b{width:40px;text-align:right}\n.serving51{border-top:1px dashed #dda761;margin-top:11px;padding-top:2px}\n#serveToggle{display:flex;align-items:center;width:100%;text-align:left;min-height:41px;padding:1px 0;gap:8px;color:#74401e}\n#serveToggle b{font-size:15px;font-weight:850}\n#serveToggle small{font-size:12px;color:#89532f}\n#serveToggle i{margin-left:auto;flex:none;position:relative;font-style:normal;font-size:13px;font-weight:850;line-height:27px;border-radius:18px;background:#328158;color:white;width:54px;text-align:left;padding-left:9px;box-shadow:inset 0 1px 2px #81421b30}\n#serveToggle i::after{content:\"\";position:absolute;top:3px;right:3px;width:21px;height:21px;background:#fffef4;border-radius:50%;box-shadow:0 1px 2px #6d432770}\n#serveToggle[aria-checked=false] i{background:#8b766c;text-align:right;padding:0 9px 0 0}\n#serveToggle[aria-checked=false] i::after{left:3px;right:auto}\n.op47 .serveGuests{grid-template-columns:repeat(3,minmax(0,1fr));margin:0 0 2px}\n.op47 .serveGuests button{gap:4px;min-height:43px;color:#633117}\n.op47 .serveGuests img{width:30px;height:32px;object-fit:contain}\n.op47 .serveGuests svg{width:14px;height:14px;color:#a96031}\n.op47 .serveGuests .calling51{background:linear-gradient(#f3ffd0,#b9edb6);border-color:#559762;box-shadow:0 2px #438456}\n.op47 .serveGuests button:disabled{opacity:.48}\n@media(max-width:375px){.op47 .serveGuests button{gap:2px}.op47 .serveGuests img{width:24px;height:26px}.op47 .serveGuests svg{width:11px}}\n@media(max-width:340px){.op47 .serveGuests svg{display:none}}\n.serving51 .serveDial{margin:-2px 0 6px}\n.serving51 #serveLevel{white-space:nowrap}\n.serving51 #serveVolume{accent-color:#328158}\n.op47{background:linear-gradient(140deg,#fff3ce,#ffebbd);padding:8px 9px 9px;color:#74401e;border:1.6px solid #dfa051;border-radius:19px;margin:11px auto 0}\n.op47 .songTitle{gap:1px}\n.op47 #earHint47{font-size:clamp(11px,3.2vw,13px)}\n.op47 .songTitle b{display:flex;gap:4px;align-items:center;font-size:15px}\n.op47 svg{width:18px;height:18px;color:#a44c20}\n.dial47{display:grid;grid-template-columns:auto 38px minmax(0,1fr) 38px 40px;align-items:center;gap:5px;margin:4px 0}\n.dial47 label,.picks47>span{font-size:14px;font-weight:800;text-align:center;letter-spacing:1px}\n.dial47 b{font-size:14px;text-align:right;font-variant-numeric:tabular-nums}\n.dial47 input{width:100%;min-width:0;height:38px;margin:0;accent-color:#398956;padding:0;touch-action:pan-y;cursor:pointer}\n.dial47 button{font:bold 22px/1 Arial,sans-serif;display:grid;place-content:center;min-height:38px;color:#84421e;border-radius:50%}\n.dial47 button:before{content:\"\";position:absolute;inset:3px;z-index:-1;background:linear-gradient(#fffefa,#ffe5a3);border:1.5px solid #d79c4a;border-radius:50%;box-shadow:0 2px #b9793d}\n.dial47 button{isolation:isolate}\n.dial47 button:disabled{opacity:.48}\n.picks47{display:grid;grid-template-columns:auto repeat(3,minmax(0,1fr));gap:6px;align-items:center;margin-top:6px}\n.picks47 button{display:flex;justify-content:center;align-items:center;gap:2px;padding:0 1px;border:1.5px solid #e1a968;box-shadow:0 2px #d59555;border-radius:13px;background:linear-gradient(#fffdf1,#ffedcc);font-size:clamp(12px,3.38vw,15px);font-weight:800;white-space:nowrap;min-width:0;min-height:38px}\n.picks47 button[aria-pressed=true]{color:#205d36;background:linear-gradient(#f4ffcf,#b8edb4);border-color:#4c8b58;box-shadow:0 2px #438456}\n.picks47 button[aria-pressed=true]:before{content:'✓';color:#2e7942;font-size:12px}\n.op47 button:focus-visible,.dial47 input:focus-visible{outline:2px solid #31755b;outline-offset:1px}\n@media(max-height:735px),(max-width:355px){\n .op47{padding:5px 6px 7px;margin-top:9px}\n .op47 .songTitle b{font-size:14px}\n .dial47{gap:3px;margin:2px auto}\n .picks47{margin-top:4px;gap:4px}\n .picks47 button{min-height:34px}\n .dial47 label,.picks47>span,.dial47 b{font-size:13px}\n}\n@media(max-width:330px){.picks47 button{font-size:12px}.picks47 button[aria-pressed=true]:before{font-size:10px}}\n@media(max-height:735px){\n #sheet.pause .content{padding-top:8px;padding-bottom:6px}\n #sheet.pause .content .row,#sheet.pause .settings{margin:7px auto 4px}\n #sheet.pause .content .btn{min-height:35px;padding-block:4px;font-size:14px}\n #sheet.pause .hostIntro img{height:52px}\n #sheet.pause .songBox{margin-top:8px;padding:5px 7px 1px}\n #sheet.pause .songPick img{height:29px}\n #sheet.pause .songRow{margin:5px 0}\n #sheet.pause .content .note{font-size:12px;margin:7px auto 0}\n}\n@media(max-height:625px){\n #sheet.pause .hostIntro{display:none}\n #sheet.pause .cap{min-height:38px;padding:6px 42px}\n #sheet.pause .content{padding-top:1px}\n #sheet.pause .songLevel{height:33px}\n #sheet.pause .songPick{flex-direction:row;gap:3px;min-height:43px}\n #sheet.pause .songPick img{display:none}\n #sheet.pause .songPick[aria-pressed=true]:after{display:none}\n #sheet.pause .songPick[aria-pressed=true] b:before{content:'♪ '}\n #sheet.pause footer{padding-block:6px 12px}\n}\n\n\n#starting{\n position:fixed;top:0;right:0;bottom:0;left:0;z-index:1000;display:flex;\n overflow:auto;overscroll-behavior:contain;touch-action:pan-y;\n padding:12px;padding:max(12px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) max(18px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));\n color:#572e1f;text-align:center;background-color:#ae673a;\n background-image:linear-gradient(#30131b1a,#36120742),var(--ball,none);\n background-size:cover;background-position:center 42%;-webkit-text-size-adjust:100%;\n}\n.readyGame #starting,html:not(.readyGame) #scene{display:none}\n.welcome13{margin:auto;flex:none;width:100%;max-width:468px}\n.chefs13{width:93%;margin:0 auto -6%;display:flex;align-items:flex-end;justify-content:center;filter:drop-shadow(0 2px 3px #4c231e66)}\n.chefs13 img{width:25%;height:auto;aspect-ratio:4/5;object-position:bottom}\n.chefs13 img:first-child{transform:rotate(-8deg) translateY(3%)}\n.chefs13 img:last-child{transform:rotate(8deg) translateY(3%)}\n.advice13{\n position:relative;padding:1.24em .65em 1.4em;font-size:16px;font-size:clamp(14px,5.18vw,24px);\n background:linear-gradient(#fffdf1,#fff6db);border:3px solid #804221;border-radius:1.45em;\n box-shadow:inset 0 0 0 4px #ffcd7b,inset 0 0 0 6px #fff2c7,0 6px #a95a27,0 13px 26px #34130b63;\n}\n.advice13 h1{display:flex;justify-content:center;align-items:center;gap:.45em;font-size:1.38em;font-weight:1000;line-height:1.35;color:#773919;letter-spacing:.045em}\n.advice13 h1:before,.advice13 h1:after{content:\"\";width:.44em;height:.44em;transform:rotate(45deg);border-radius:25%;background:#ffb83d;box-shadow:inset -2px -2px 0 #e88623}\n#adviceCopy{width:14.6em;max-width:100%;margin:.74em auto 1.04em;padding-top:.7em;border-top:2px dashed #ebc496;line-height:2.06;font-weight:700}\n#adviceCopy span{display:block}\n#enterKitchen{min-height:46px;padding:.56em 2.45em .62em;border-radius:3em;border:2px solid #18583d;color:white;background:linear-gradient(#31835a,#20714f);font-size:1.04em;font-weight:900;letter-spacing:.07em;box-shadow:inset 0 2px #84c995,0 4px #164e36,0 6px 6px #48230630}\n#enterKitchen:disabled{opacity:.7}\n#slow{margin-top:1em;font-size:14px}\n@media(max-height:540px),(max-height:625px) and (min-width:430px){\n .advice13{font-size:clamp(14px,min(5.18vw,4.35vh),20px);padding:.9em .6em 1.05em}\n #adviceCopy{line-height:1.85;margin:.48em auto .74em;padding-top:.48em}\n .chefs13{width:min(90%,68vh);margin-bottom:-3.8vh}\n}\n@media(max-height:410px){\n .chefs13{display:none}\n .advice13{font-size:clamp(14px,min(5.18vw,5.2vh),19px)}\n}\n@media(max-height:312px){\n .advice13{padding:.65em .5em .84em}\n #adviceCopy{line-height:1.6;margin:.35em auto .55em;padding-top:.35em}\n}\n\n#previewGarden{display:block;border-radius:2em;background:#ffe8b2;border:2px solid #914820;color:#824018;font-size:.8em;font-weight:900;min-height:43px;padding:.48em 1.6em;margin:1.04em auto 0;box-shadow:0 3px #a34e25,inset 0 2px white}\n.field15{display:flex;justify-content:space-between;align-items:center;gap:4px;max-width:520px;margin:2px auto}\n.field15 #walkHint{font-size:clamp(12px,3vw,14px);text-align:center;flex:1}\n.gatherBtn{height:37px;font-size:14px;min-width:48px;color:#7a3819;border-radius:14px;font-weight:900}\n.gatherBtn:first-child:before{content:\"♡ \";font-weight:1000}.gatherBtn:last-child:before{content:\"★ \";color:#91512f}\n.new15dot:after{content:\"\";border:1px solid #fffbdf;background:#f64e30;border-radius:50%;position:absolute;height:10px;width:10px;top:4px;right:-3px}\n.meadowTools>.gather6{flex:1;background:linear-gradient(#fff9e4,#ffba96);box-shadow:inset 0 2px #fffbee,inset 0 -3px #fb8d74,0 2px #af6535}\n.gather6 small{display:block;font-size:12px;line-height:1.2;color:#8a4333}\n.gather6 img{object-fit:contain;animation:bbox15 3s infinite ease-in-out}\n@keyframes bbox15{50%{transform:translateY(-4%) rotate(-6deg)}}\n.new15 .cap h2{font-size:clamp(19px,5.4vw,24px);letter-spacing:.02em}\n.new15 .cap{min-height:48px;padding-block:10px}\n.new15 footer{padding:10px 12px 15px}.new15 .row{gap:6px}\n.new15 .btn{font-size:clamp(14px,3.8vw,17px);min-height:44px}\n.new15 .detailBody{padding:10px 12px 4px;text-align:center}\n#sheet.badges .filters{grid-template-columns:repeat(6,minmax(0,1fr))}#sheet.badges .filters button:nth-child(4){font-size:clamp(10px,2.7vw,12px);white-space:normal;line-height:1.04}\n.honors15 .detailBody{max-height:calc(var(--viewH)*70);padding:10px}\n.honors15 .medItem{gap:6px}\n.honors15 .medText small{line-height:1.28}\n.visit15,.editing15,.upgrade15{width:min(96vw,485px);background:linear-gradient(#ffe3ae,#fff7dc 76%,#ffeecb)}\n.visit15 .detailBody,.editing15 .detailBody,.upgrade15 .detailBody{padding:8px 8px 0}\n.nest15{width:min(100%,calc(var(--viewH)*88 - 234px));min-width:175px;aspect-ratio:1;isolation:isolate;position:relative;overflow:hidden;border-radius:18px;border:2px solid #804625;background:#f2ce9b;margin:auto;touch-action:manipulation}\n.walls15,.aura15,.particles15,#puff15,.whole15{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n.walls15{object-fit:cover;z-index:-2}.whole15{pointer-events:auto;z-index:0}\n.roomTop15{position:absolute;top:7px;left:7px;right:7px;display:flex;align-items:flex-start;justify-content:space-between;z-index:245;pointer-events:none}\n.roomTop15>*{background:#fffae6f5;box-shadow:0 2px 0 #86502d63;border:1.5px solid #925c37;font-size:clamp(12px,3.3vw,15px);border-radius:16px;padding:6px 10px;font-weight:900}\n.roomTop15 button{pointer-events:auto;min-height:36px;color:#88421d;background:linear-gradient(#fffbd4,#ffcb80)}\n.tenant15,.letter15,.obj15{position:absolute;transform:translate(-50%,-100%);width:32%;aspect-ratio:1;left:50%;top:76%;display:flex;align-items:flex-end;justify-content:center;z-index:211;touch-action:manipulation}\n#stage15 .tenant15:active,#stage15 .letter15:active,#stage15 .obj15:active{transform:translate(-50%,-100%);filter:brightness(1.1)}\n.letter15{width:17%;top:54%;left:13%;z-index:208;max-height:23%}\n.letter15 span{position:absolute;right:2%;top:0;font-weight:1000;font-size:16px;border-radius:100%;width:22px;height:22px;color:#fff;background:#e2544a;border:1.6px solid white;animation:float6 2s infinite}\n.tenant15 img,.letter15 img,.obj15 img{width:100%;height:100%;object-fit:contain;object-position:center bottom;filter:drop-shadow(0 3px 1px #3c1c2352);transform-origin:center bottom;pointer-events:none;position:relative}\n.tenant15:before{content:\"\";position:absolute;width:66%;height:11%;bottom:-2%;border-radius:50%;background:#4e243542;filter:blur(2px)}\n.tenant15 img{animation:palBreathe6 2.1s ease-in-out infinite}\n.a0 .tenant15 img,.a3 .tenant15 img{animation:float6 2.5s infinite ease-in-out}\n.a1 .tenant15 img{animation:bbox15 2.6s infinite ease-in-out}\n.tenant15 b{display:none}.a3.act15 .tenant15 b{position:absolute;left:45%;top:12%;display:block;color:#ffdc50;text-shadow:1px 2px #9a5025;font-size:24px;animation:bbox15 .3s infinite}\n.particles15{z-index:0}\n.particles15 i,#puff15 i{position:absolute;animation:spark15 3.1s ease-in-out infinite;color:#fff4ad;font-size:clamp(12px,4vw,20px);text-shadow:0 0 6px white;font-style:normal;line-height:1}\n@keyframes spark15{0%,100%{opacity:0;transform:scale(.4)}42%{opacity:.9;transform:translateY(-6px) scale(1.1)}}\n#puff15{z-index:236}#puff15 i{top:61%;left:50%;font-size:27px;animation:none}\n.aura15{transition:background .4s;z-index:204}.a0.act15 .aura15{background:radial-gradient(ellipse at 48% 40%,#6959b220,#15042abf)}\n.a1.act15 .aura15{background:linear-gradient(transparent 55%,#57e5ffad)}.a2.act15 .aura15{background:#fffbc958}.a3.act15 .aura15{background:#c294e445}\n.obj15 img{transform:scaleX(var(--face))}.obj15{animation:item15 .18s ease-out}\n@keyframes item15{from{opacity:.3;scale:.94}}\n#talk15{display:flex;align-items:center;justify-content:center;gap:5px;min-height:3.8em;font-size:clamp(14px,3.8vw,17px);padding:7px 6px;font-weight:750;line-height:1.4;text-align:left}\n#talk15 strong{display:inline-block;flex:0 0 25%;padding:4px;background:#fbd9ad;color:#963c27;border-radius:12px;font-size:13px;text-align:center}\n.entry15,.log15{background:#fff4d4;border:1.5px solid #eecc9e;margin:3px 0 8px;border-radius:16px;text-align:left;padding:12px 14px;font-weight:700;font-size:15px;line-height:1.5}\n.entry15 b{display:block;margin-bottom:3px;color:#ae4e22}\n.editing15 .nest15{touch-action:none;width:min(100%,calc(var(--viewH)*88 - 312px));min-width:185px}\n.editing15 .letter15,.editing15 .tenant15,.editing15 .whole15,.editing15 .roomTop15,.editing15 .particles15{display:none}\n.editing15 .obj15{touch-action:none;animation:none;cursor:grab}.editing15 .focus15{background:#fff7cf69;outline:2.5px dashed #fff;box-shadow:0 0 0 4px #299779;border-radius:14px;z-index:222!important}\n#tools15,.filters15{display:flex;align-items:center;gap:4px;justify-content:space-between;padding:4px 0}\n#tools15 small{flex:1;text-align:left;font-weight:900;font-size:clamp(12px,3.4vw,15px);padding-left:4px}\n#tools15 button,.filters15 button,.text15,.balance15 button{min-height:36px;font-size:clamp(12px,3.4vw,15px);white-space:nowrap;color:#7a4527;font-weight:900;border-radius:14px;padding-inline:8px;background:#fff7e3;border:1.5px solid #e2b985}\n#tools15 button:disabled{opacity:.55}\n.filters15{padding:0 0 3px}.filters15 button{padding:0;flex:1;background:none;border:none;min-height:33px}\n.filters15 button.hot15{background:#398367;color:white}\n#tray15{display:flex;gap:6px;overflow-x:auto;overscroll-behavior:contain;min-height:85px;align-items:center;padding:2px 3px;scrollbar-width:thin}\n.empty15{margin:auto;color:#9c5a3c;font-size:14px;grid-column:1/-1;line-height:1.5}\n.tone0{--rim15:#d7ab77;--base15:#ffedca}.tone1{--rim15:#5895bd;--base15:#bfe8f8}.tone2{--rim15:#aa71ce;--base15:#e6c4fe}.tone3{--rim15:#f19527;--base15:#ffd873}.tone4{--rim15:#e468a2;--base15:#ffb4ec}\n.stock15,.slot15,.drop15,.bigArt15{border-radius:15px;border:2px solid var(--rim15);background:linear-gradient(#fffdf4 25%,var(--base15));position:relative;box-shadow:0 2px 0 #ae643929,inset 0 0 0 2px #fff6ee70}\n.stock15{flex:0 0 80px;height:80px;padding:4px 1px;font-size:12px;font-weight:850;touch-action:pan-x}\n.stock15 img{height:52px;width:94%;display:block;margin:auto;object-fit:contain}\n.stock15 small,.slot15 i,.drop15 i{position:absolute;top:2px;right:1px;border-radius:11px;font-size:12px;color:#fff;background:#af582f;font-style:normal;padding:2px 4px}\n.stock15.used15{filter:saturate(.5);opacity:.77}\n.stock15 span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.balance15,.album15{display:flex;width:100%;align-items:center;justify-content:space-between;font-weight:900;gap:5px;font-size:clamp(15px,4.25vw,18px)}\n.balance15 .coin{margin-right:auto}.balance15 button,.text15{background:#fff1cc;min-height:36px}\n.shopStage15{margin:9px 0 5px;border:2px solid #ae713c;border-radius:18px;position:relative;overflow:hidden;height:min(50vw,calc(var(--viewH)*29),228px);background:linear-gradient(transparent 69%,#ac6837 69% 71%,transparent 71%),repeating-linear-gradient(84deg,#fff7e128 0 14px,#be804017 14px 16px),linear-gradient(#95d5c2,#b5e6cf 70%,#f8d997 71%,#efae64)}\n.awning15{position:absolute;top:-7px;left:0;width:100%;height:18%;background:repeating-linear-gradient(90deg,#ff8e7e 0 7.69%,#fff6d0 7.69% 15.38%);box-shadow:0 3px #8a4d2499,0 8px #87501a2f;z-index:5}\n.awning15:after{content:\"\";position:absolute;bottom:-11px;width:100%;height:20px;left:0;background:inherit;mask:radial-gradient(ellipse closest-side,#000 99%,#0000) 0 0/7.69% 20px}\n.shopStage15 i{position:absolute;width:100%;top:22%;left:0;color:white;font-size:24px;text-shadow:0 0 6px gold}\n.shopStage15 img{position:absolute;object-position:center bottom;bottom:7%;filter:drop-shadow(0 3px 1px #7c3b2644)}\n.swing15{left:31%;width:39%;height:72%;animation:bbox15 3s ease-in-out infinite}.bed15{left:2%;width:32%;height:62%}.screen15{right:2%;width:32%;height:54%}\n.shopStage15 .keeper15{height:49%;width:29%;right:8%;bottom:2%;animation:palBreathe6 2s ease-in-out infinite}.shopStage15 .plant15{width:18%;height:35%;bottom:3%;left:23%}\n.album15{padding:6px 2px;min-height:42px}.album15 b,.shopText15 b{color:#c5502d}.album15 span+span{color:#306b54;font-size:15px}\n.line15{height:9px;border-radius:9px;background:#efdbac;overflow:hidden}.line15 i{display:block;height:100%;background:#58b978;border-radius:9px}\n.shopText15{line-height:1.55;font-size:15px;margin:10px 0 8px}\n.text15{background:none;color:#875338;border:0;min-height:34px}\n.log15{display:flex;align-items:center;gap:12px;padding:4px 9px}.log15 img{width:55px;height:55px}\n.log15 div{flex:1}.log15 small{display:block}.sticky15{position:sticky;top:0;z-index:3;background:var(--paper);padding-block:6px}\n.shelf15 .detailBody{padding-block:0;height:min(570px,calc(var(--viewH)*68))}.inventory15,.unbox15{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;padding:4px 0}\n.slot15,.drop15{font-weight:900;font-size:clamp(12px,3.3vw,15px);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:7px 0 5px;gap:4px;line-height:1.3}\n.slot15 .rank,.drop15 .rank{position:absolute;top:3px;left:3px;z-index:1;font-size:12px}\n.slot15 img,.slot15 strong,.drop15 img{width:86%;height:min(21vw,90px);margin-top:8px;object-fit:contain}\n.slot15 strong{display:grid;place-items:center;color:#894879;font-size:33px}.slot15 i,.drop15 i{z-index:2}\n.slot15.locked15{background:#f3e6d3;border-color:#e3cfb2}.slot15.locked15 img{filter:saturate(.24) brightness(.77);opacity:.65}\n.bigArt15{width:70%;max-width:250px;padding:15px;margin:6px auto 12px}\n.bigArt15 img{width:100%;aspect-ratio:1;animation:bbox15 4s infinite}\n.unbox15{margin:12px 0 6px;perspective:1050px}\n.single15{grid-template-columns:1fr;width:80%;margin:18px auto}\n.drop15{animation:open15 .46s cubic-bezier(.2,.85,.45,1.15) var(--delay) both;gap:1px}\n@keyframes open15{0%{opacity:0;transform:rotateY(-120deg) scale(.52)}70%{transform:rotateY(6deg) scale(1.045)}100%{opacity:1;transform:none}}\n.drop15 small{font-size:12px;color:#81452b}.drop15 i{background:#db532e}\n.drop15.tone2,.drop15.tone3,.drop15.tone4{box-shadow:0 0 7px var(--rim15),inset 0 0 6px white}\n.drop15.tone4{background:linear-gradient(135deg,#ffd8f6,#ffedb5,#dcfff8,#dcd2ff,#ffdafa)}\n.drop15.tone2:before,.drop15.tone3:before,.drop15.tone4:before{content:\"✦\";position:absolute;color:#fffabf;font-size:31px;left:9%;top:33%;animation:spark15 2s infinite;z-index:1;text-shadow:0 2px 4px #ff8f36}\n.single15 .drop15{padding:22px 0 15px;font-size:18px}.single15 .drop15 img{height:min(calc(var(--viewH)*27),240px);margin-bottom:10px}\n.single15 .rank,.single15 i{font-size:16px;top:7px}\n.ten15{grid-template-columns:repeat(6,minmax(0,1fr));gap:5px}\n.ten15 .drop15{grid-column:span 2;padding:4px 0}\n.ten15 .drop15:last-child{grid-column:3/5}\n.ten15 img{height:min(19vw,calc(var(--viewH)*8.3),77px);margin-top:12px}\n.use15{font-size:13px!important;padding:3px 0}\n@media(max-width:360px){.new15 footer{padding-inline:7px}.new15 .row{gap:4px}.new15 .btn{padding-inline:3px;gap:2px}.new15 .detailBody{padding-inline:6px}.meadowTools>.gather6,.meadowTools>.fairEntry{font-size:12px}.field15 #walkHint{font-size:12px}.gatherBtn{min-width:42px;font-size:12px}.field15{min-height:38px}.slot15 span,.drop15 b{font-size:12px}.roomTop15>*{padding:4px 7px}.ten15 img{height:min(16vw,calc(var(--viewH)*7))}}\n@media(max-height:680px){.new15 .cap{min-height:42px;padding-block:6px}.new15 footer{padding-block:6px 11px}.new15 .btn{min-height:40px}.editing15 .nest15{width:min(100%,calc(var(--viewH)*90 - 288px))}#tray15{min-height:74px}.stock15{height:70px}.stock15 img{height:44px}.shopText15{margin:4px 0}.ten15{margin:4px 0}.ten15 .drop15{line-height:1.15;font-size:12px}.ten15 .drop15 small{font-size:12px}}\n@media(max-height:520px) and (min-aspect-ratio:13/10){.field15{flex-wrap:wrap;justify-content:center}.field15 #walkHint{flex-basis:100%;order:1}.new15{max-height:95dvh}.new15 .detailBody{overscroll-behavior:contain}}\n@media(prefers-reduced-motion:reduce){.new15 *{animation:none!important;transition:none!important}}\n/* Keep all ten rewards on a single small phone screen. */\n#dialog.wide6 .panelToast{bottom:auto;top:max(env(safe-area-inset-top),6%);max-width:90%;padding:7px 12px;font-size:14px}\n.results15 .ten15{grid-template-columns:repeat(8,minmax(0,1fr));gap:6px;margin:7px 0}\n.results15 .ten15 .drop15{grid-column:span 2;min-width:0;gap:1px;font-size:clamp(12px,3.2vw,14px)}\n.results15 .ten15 .drop15:nth-child(9){grid-column:3/5}\n.results15 .ten15 .drop15:last-child{grid-column:5/7}\n.results15 .ten15 img{height:min(17vw,calc(var(--viewH)*10.25),76px);margin-top:17px}\n.ten15 .rank{padding:0 3px;left:2px}.ten15 .tone4 .rank{left:50%;transform:translateX(-50%);white-space:nowrap;font-size:11px}\n.ten15 .drop15 b{font-size:inherit;overflow-wrap:anywhere;letter-spacing:-.03em}.ten15 .drop15.tone4 i{top:20px}\n.ten15 .drop15.tone4 .rank{left:50%}\n.letter15 img{filter:drop-shadow(-1px 0 white) drop-shadow(1px 0 white) drop-shadow(0 2px 2px #5c332abe)}\n#stage15 .obj15 img{filter:drop-shadow(0 2px 1px #5b2a365c)}\n#stage15 .tenant15{transition:left .4s ease}\n#stage15 .whole15{touch-action:manipulation}\n.nest15 .letter15{width:18%;min-width:42px;top:53%}\n#talk15{color:#603522}\n@media(max-width:370px),(max-height:670px){\n.results15 .ten15{gap:4px;margin:3px 0}\n.results15 .ten15 .drop15{letter-spacing:-.03em;padding-block:2px;font-size:12px}\n.results15 .ten15 img{height:min(16vw,calc(var(--viewH)*8.4));margin-top:16px}\n.results15 .use15{font-size:12px!important;line-height:1.25;margin:2px 0}\n.results15 .drop15 .rank,.results15 .drop15 i{font-size:11px}.results15 .drop15 i{padding:1px 2px}\n#sheet.badges .filters{gap:3px}#sheet.badges .filters button{font-size:12px}\n}\n@media(max-height:580px){.results15 .use15{display:none}.results15 .detailBody{padding-top:5px}.results15 .ten15 img{height:min(14vw,calc(var(--viewH)*7.5))}}\n#hold34{z-index:2147483647;width:min(340px,90vw);max-height:86dvh;overflow:auto;box-sizing:border-box;padding:24px 20px;border:3px solid #b97640;border-radius:26px;background:#fff4d8;text-align:center;color:#633820}\n#hold34::backdrop{background:#381b10bc;backdrop-filter:blur(4px)}\n#hold34 h3{font-size:21px;margin:0 0 14px}#hold34 p{font-size:15px;line-height:1.5;margin:10px 0}#hold34 b{display:block;letter-spacing:.8px;overflow-wrap:anywhere;margin:8px auto 20px;font-size:16px}#hold34 button{min-height:44px;width:100%}\n/* The tray opens in place. No additional media, timers or preloaded scene. */\n#sheet.bake37{--p37:#793c26;--cream37:#fff8df;--berry37:#c34d42;color:var(--p37);border-color:var(--p37);background:radial-gradient(ellipse at 50% 68%,#fffdf1 0,#fff3cf 74%,#ffde9c);box-shadow:0 6px #ae592e,0 9px #663217,0 18px 48px #4d1e1373,inset 0 0 0 4px #ffdc95}\n#sheet.bake37 .cap{padding:16px 45px 10px;min-height:51px;border:0;background:radial-gradient(ellipse 10px 7px at 10px 100%,transparent 97%,#c9473c 100%) bottom left/20px 8px repeat-x,linear-gradient(#df6450,#c9473c) left top/100% calc(100% - 7px) no-repeat;box-shadow:none}\n#sheet.bake37 h2{font-size:clamp(21px,5.85vw,29px);letter-spacing:.08em;color:#fff9df;text-shadow:0 2px #902e26,1px 0 #902e26,-1px 0 #902e26;margin-bottom:4px;white-space:nowrap}\n#sheet.bake37 .cap:before{content:\"\";position:absolute;left:5%;right:5%;top:7px;height:1px;border-top:2px dashed #ffb995}\n#sheet.bake37 .cap .ex{background:#fff2d1;color:#9a4532;right:9px;width:34px;height:34px;margin-top:-1px;font-size:23px;border-color:#8a3729;box-shadow:0 2px #9c3528}\n#sheet.bake37 .content{padding:0 13px;overflow-x:hidden}\n.kicker37{display:flex;align-items:center;justify-content:center;font-size:clamp(13px,3.6vw,17px);font-weight:900;gap:7px;margin:6px auto 10px}\n.kicker37 i{font-style:normal;background:linear-gradient(#ad75d5,#8254b8);color:#fff;border:1px solid #663999;letter-spacing:.045em;padding:1px 7px 2px;line-height:1.24;border-radius:7px;box-shadow:inset 0 1px #e6b9fc;text-shadow:0 1px #62389a}\n.kicker37:before,.kicker37:after{content:\"✦\";color:#ed9d24;font-size:1.17em}\n.bake37wrap{position:relative;margin:auto;width:100%;max-width:390px}\n.tray37{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:10px;border:2px solid #995438;border-radius:23px;background:linear-gradient(90deg,#ffffff3f 50%,transparent 50%) 0 0/29px 29px,linear-gradient(#ffffff3f 50%,transparent 50%) 0 0/29px 29px,#edb671;box-shadow:inset 0 3px 3px #98481a8c,0 3px #e49a52,0 5px #91472d}\n.oneBake37{background:var(--tray);border:1.5px solid #bc784c;box-shadow:inset 0 0 0 2px #fff8e8,0 1px 2px #8e431a60;border-radius:16px;position:relative;min-width:0;display:grid;justify-items:center;align-items:center;padding:6px 0 7px;isolation:isolate}\n.cake37-0{--tray:#ffe2da;--ink37:#993c37;--spin:-9deg}\n.cake37-1{--tray:#e1f4dc;--ink37:#3e6f4b;--spin:9deg}\n.cake37-2{--tray:#ffe8ef;--ink37:#a44563;--spin:7deg}\n.cake37-3{--tray:#ede6ff;--ink37:#785191;--spin:-12deg}\n.oneBake37>div{height:clamp(76px,min(calc(var(--viewH)*19),36vw),161px);width:100%;display:grid;place-items:center;position:relative;animation:hop37 .7s calc(.62s + var(--i)*.15s) cubic-bezier(.2,.75,.28,1) backwards}\n.oneBake37>div:before{content:\"\";position:absolute;left:20%;right:20%;bottom:1%;background:#aa5f3930;border-radius:50%;height:10%;z-index:-1}\n.oneBake37 img{position:absolute;width:95%;height:100%;object-fit:contain;left:2.5%;bottom:2px;filter:drop-shadow(0 2px 0 #7a351d20);transform-origin:50% 95%;animation:rock37 3.6s calc(1.55s + var(--i)*.39s) infinite}\n.oneBake37.cake37-3 img{animation:float37 2.34s 2s infinite ease-in-out}\n.oneBake37 b{display:block;position:relative;font-size:clamp(12px,3.63vw,16px);color:var(--ink37);font-weight:900;white-space:nowrap;line-height:1.23;letter-spacing:.03em}\n.oneBake37:after{position:absolute;content:\"✦\";top:12%;left:7%;color:#ffa912;font-size:19px;text-shadow:0 0 3px #fff,0 0 5px #fff;animation:tw37 1.9s calc(.86s + var(--i)*.38s) ease-in-out infinite both}\n.oneBake37:nth-child(even):after{left:auto;right:6%;top:23%}\n.lid37{display:flex;position:absolute;z-index:3;inset:-2px -1px -2px;align-items:center;justify-content:center;border:3px solid #833922;box-shadow:inset 0 0 0 5px #ffcb75,inset 0 0 0 8px #d68349,0 5px 1px #66331d66;background:linear-gradient(90deg,transparent 44%,#a83b36 44.2%,#ec6454 45%,#ef7157 54%,#b7423c 55%,transparent 55.2%),linear-gradient(transparent 43%,#d64546 43.2%,#ff8168 54%,#d64546 55%,transparent 55.2%),repeating-linear-gradient(45deg,#a2dcc5 0 15px,#c7ead8 15px 30px);border-radius:23px;animation:openTin37 1.05s cubic-bezier(.33,.01,.49,1) both;pointer-events:none}\n.bow37{position:absolute;width:37%;top:47%;transform:translateY(-42%);filter:drop-shadow(0 3px 0 #7f3e202d)}\n.lid37 b{padding:6px 15px;border-radius:24px;border:2px solid #7c3829;position:absolute;bottom:19%;background:#fff7de;box-shadow:0 2px #ba6a3c;font-size:clamp(14px,4.4vw,21px);font-weight:900;transform:rotate(-4deg)}\n#bakeHint37{margin:14px auto 1px;font-size:clamp(12px,3.33vw,15px);font-weight:750;color:#905033;line-height:1.4}\n#sheet.bake37 footer{padding:9px 19px 18px}\n#sheet.bake37 .get37{font-size:clamp(16px,4.2vw,20px);min-height:46px;color:#fffceb;background:linear-gradient(#f68558,#da4640);box-shadow:inset 0 3px #ffc77e,inset 0 -3px #b43a2b,0 3px #793d2d;text-shadow:0 1px #aa3527;position:relative;overflow:hidden}\n.get37:before,.get37:after{content:\"✦\";color:#ffe897}\n#sheet.bake37 .get37:disabled{opacity:.74}\n#sheet.bake37.unboxed37 .lid37{display:none}\n.unboxed37 .oneBake37>div{animation:pop37 .5s calc(var(--i)*.095s) ease-out}\n#bakeLink37{margin:8px 0 2px;text-align:left;display:flex;align-items:center;gap:7px;width:100%;background:linear-gradient(110deg,#fff8d2,#ffd6b6);border:2px solid #d58154;color:#823921;border-radius:15px;padding:4px 10px;min-height:50px;font-size:15px}\n#bakeLink37 img{width:40px;height:40px}#bakeLink37 span{margin-left:auto;color:#8b479e;font-weight:900;font-size:13px}\n@keyframes openTin37{0%,20%{transform:translateY(0) rotate(0)}28%{transform:translateY(-1%) rotate(-2deg)}39%{transform:translateY(0) rotate(2deg)}51%{transform:translateY(-2%) rotate(-1.5deg)}63%{opacity:1;transform:translateY(-1%) scale(1.02)}100%{transform:translateY(-110%) rotate(-10deg);opacity:0;visibility:hidden}}\n@keyframes hop37{0%{opacity:0;transform:translateY(28%) scale(.6)}46%{opacity:1;transform:translateY(-11%) scale(1.07) rotate(var(--spin))}70%{transform:translateY(2%) scale(.98)}86%{transform:translateY(-3%)}100%{opacity:1;transform:none}}\n@keyframes rock37{0%,35%,100%{transform:none}12%{transform:translateY(-4%) rotate(-4deg)}25%{transform:rotate(3deg)}}\n@keyframes float37{0%,100%{transform:translateY(1%) rotate(3deg)}50%{transform:translateY(-5%) rotate(-4deg)}}\n@keyframes tw37{0%,100%{opacity:.12;transform:scale(.45)}45%{opacity:1;transform:scale(1.13) rotate(36deg)}}\n@keyframes pop37{0%,100%{transform:none}46%{transform:translateY(-7%) rotate(var(--spin))}}\n@media(max-height:695px){\n #sheet.bake37 .cap{padding:12px 35px 9px;min-height:44px}\n #sheet.bake37 h2{font-size:20px}.kicker37{margin:3px 0 6px}\n #sheet.bake37 .tray37{gap:6px;padding:7px}.oneBake37{padding:4px 0}\n #sheet.bake37 footer{padding:7px 14px 13px}\n .oneBake37>div{height:min(calc(var(--viewH)*18.5),34vw)}\n}\n@media(max-height:500px) and (min-width:500px){\n .bake37wrap{max-width:none}.tray37{grid-template-columns:repeat(4,1fr)}\n .oneBake37>div{height:min(calc(var(--viewH)*25),17vw)}.oneBake37 b{font-size:11px;letter-spacing:0}\n #sheet.bake37 .cap{min-height:34px;padding-block:7px 4px}\n .kicker37{margin:3px auto 4px;font-size:12px}\n .bow37{width:18%;top:30%}.lid37 b{bottom:8%;font-size:13px}\n #bakeHint37{margin:8px auto 0}\n}\n@media(prefers-reduced-motion:reduce){\n .lid37{display:none!important}\n #sheet.bake37 *{animation:none!important}\n}\n.cover37{position:absolute;z-index:3;inset:-3px -3px -7px;overflow:hidden;pointer-events:none;border-radius:24px}\n.cover37 .lid37{inset:1px 2px 5px}\n\n\n\n.fitting .stitches>div>span{display:inline;font-variant-numeric:tabular-nums}\n.stitches .thread.step151{border-radius:9px;overflow:hidden;background:#efdfbd;box-shadow:inset 0 1px 2px #78370533;display:block;height:9px}\n.stitches .thread.step151 i{display:block;height:100%;min-width:0;box-shadow:inset 0 1px 0 #fff5;border-radius:8px}\n.step151.t1 i{background:linear-gradient(90deg,#ad6239,#e9a567)}\n.step151.t2 i{background:linear-gradient(90deg,#8198b9,#bccfe2)}\n.step151.t3 i{background:linear-gradient(90deg,#ea9518,#ffce45)}\n.step151.t4 i{background:linear-gradient(100deg,#ff7a92,#f5c651,#75d796,#70baf6,#ce81e3)}\n@media(max-width:368px){.milestones{gap:4px}.milestones span{font-size:12px;padding:5px 0;letter-spacing:-.055em}}\n\n\n/* Illustrated special shifts */\n#brand.event16{transform:rotate(-2deg);min-height:32px;min-width:5.25em;position:relative;justify-content:center;padding:0;filter:drop-shadow(0 2px 0 #76381391)}\n#brand.event16 span{display:block;letter-spacing:0;line-height:1.6;background:var(--wash16);color:var(--ink16);padding:.11em .52em;border-radius:1.4em;border:2px solid #fffce9;box-shadow:inset 0 -2px #0001,0 0 0 1px var(--ink16);-webkit-text-stroke:0;text-shadow:0 1px white}\n#brand.event16 img{display:none}\n@media(max-width:385px){#brand.event16{font-size:clamp(10.5px,3.25vw,12px);min-width:4.4em}#brand.event16 span{font-size:inherit;padding:2px 4px;border-width:1px;white-space:nowrap}}\n#sheet.shift16{background:linear-gradient(115deg,#fffdf1,#fff1d2)}\n#sheet.shift16 .content{padding:12px 15px 0}\n.shift16 footer{padding:12px 16px 17px}\n.shift16 .btn.soft{flex:0 1 26%;font-size:16px}\n.card16{text-align:center;color:var(--ink16)}\n.pic16{margin:0 auto;position:relative;width:100%;overflow:hidden;border-radius:19px;border:2px solid #fffdf0;box-shadow:0 0 0 1.6px #a06537,0 4px 0 #d89c5c}\n.pic16 img{display:block;width:100%;height:clamp(136px,min(56vw,calc(32 * var(--viewH))),285px);object-fit:cover;object-position:50% 49%}\n.pic16 i{position:absolute;color:#fffccc;filter:drop-shadow(0 0 3px #fc982c);font-size:24px;font-style:normal;left:9%;top:20%;animation:twinkle16 1.9s infinite ease-in-out}\n.pic16 i:nth-of-type(2){left:82%;top:61%;animation-delay:-.6s;font-size:32px}\n.pic16 i:nth-of-type(3){left:74%;top:5%;animation-delay:-1.3s;font-size:20px}\n.card16 h3{color:var(--ink16);font-size:clamp(23px,6vw,30px);margin:13px 0 0;letter-spacing:.05em;font-weight:1000;text-shadow:0 2px #fff}\n.card16 h3:before,.card16 h3:after{display:inline-block;content:\"✦\";font-size:.63em;vertical-align:middle;color:#e29a33;margin:0 .6em}\n.card16 .voice16{margin:4px auto 9px;font-size:clamp(13px,3.6vw,16px);font-weight:800;line-height:1.35}\n.card16 .rule16{background:var(--wash16);border-radius:13px;margin:0 auto;font-size:clamp(14px,4vw,17px);line-height:1.55;text-align:left;font-weight:750;padding:10px 14px;color:#55311c}\n.card16 small{display:block;line-height:1.45;color:#845431;margin-top:9px;font-size:13px;font-weight:700}\n#board .cell.ice16:not(.chosen){background:linear-gradient(145deg,#a4edff,#ebfdff 48%,#76bde6);box-shadow:inset 0 0 0 2px #d4faff,0 2px 0 #267db6,0 0 0 1.4px #4188b7}\n#board .cell.wet16{background:linear-gradient(160deg,#e2faff,#9edfea);box-shadow:inset 0 3px 5px #3784b7ba,0 0 0 1.5px #47839a}\n.cell .frost16,.cell .pond16{position:absolute;z-index:2;inset:0;height:100%;width:100%;pointer-events:none}\n.cell .ripple16{animation:ripple16 1.65s infinite;transform-origin:49% 55%}\n.cell.wet16:nth-child(even) .ripple16{animation-delay:-.8s}\n#board[data-shift=ghost] img.ghost{animation-duration:1.95s}\n#board[data-shift=ghost] .cell:nth-child(3n) img.ghost{animation-delay:-.6s}\n#board[data-shift=ghost] .cell:nth-child(3n+1) img.ghost{animation-delay:-1.1s}\n#board[data-shift=feast],#board[data-shift=luck]{outline:2px solid #fff3ad;outline-offset:-3px}\n.shiftFx16{position:absolute;line-height:1;font-weight:1000;text-shadow:0 2px #fff,0 -2px #fff,2px 0 #fff,-2px 0 #fff;pointer-events:none}\n.tag16{font-style:normal;font-weight:850;color:#894226;letter-spacing:0}\n.day.event16:not(.current){background:linear-gradient(140deg,#fffae3,#fbd6be);border-color:#c57245}\n.day.event16.shut{background:linear-gradient(140deg,#fff3dc,#edd1b3)}\n.day.event16 span{font-size:clamp(10px,3vw,13px)}\n.specialNotice16{display:flex;gap:9px;align-items:center;text-align:left;background:#fff0c2;border-radius:14px;padding:8px;font-size:14px;margin:8px 0}\n.specialNotice16 img{width:30%;border-radius:10px;flex-shrink:0}\n@keyframes twinkle16{0%,100%{transform:rotate(-20deg) scale(.1);opacity:.2}50%{transform:rotate(24deg) scale(1.12);opacity:1}}\n@keyframes ripple16{from{transform:scale(.5);opacity:1}to{transform:scale(1.5);opacity:0}}\n@media(max-height:625px){#sheet.shift16 .content{padding:9px 11px 0}.card16 .rule16{font-size:14px;line-height:1.4;padding:7px 10px}.card16 small{margin-top:6px;font-size:12px}.card16 h3{margin-top:7px;font-size:21px}.card16 .voice16{margin:2px auto 5px;font-size:13px}.shift16 footer{padding:8px 12px 13px}.shift16 .cap{padding:7px 32px}}\n@media(orientation:landscape) and (max-height:550px){#dialog:has(.shift16){width:min(94vw,680px)}.card16{display:grid;grid-template-columns:42% 1fr;column-gap:12px;align-items:center}.pic16{grid-row:1/5}.pic16 img{height:clamp(110px,calc(44 * var(--viewH)),184px)}.shift16 .btn{min-height:32px;padding-block:4px}.card16 h3{margin:0}.card16 .rule16{font-size:13px}.card16 small{margin-top:2px}}\n@media(prefers-reduced-motion:reduce){.pic16 i,.cell .ripple16,#board[data-shift=ghost] img.ghost{animation:none}}\n@media (max-height:560px) and (orientation:landscape){\n #brand,#brand.event16{font-size:clamp(12px,min(calc(4.2 * var(--viewH)),3.2vw),21px);min-height:0}\n #brand.event16 span{line-height:1.5}\n}\n\n\n\n#opening17{position:fixed;inset:0;z-index:1010;overflow:hidden;display:grid;place-items:center;background:#ffc77a;isolation:isolate;transition:opacity .29s ease-out}\n#opening17::before{content:\"\";position:absolute;inset:-10%;background:var(--cafe17) center center/cover;filter:blur(24px) brightness(.76);z-index:-1}\n#opening17.done17{opacity:0}\n#opening17 .stage17{--dw:min(100vw,66.66667vh);--dw:min(100vw,66.66667dvh);position:relative;width:min(100vw,66.66667vh);width:var(--dw);height:100%;background:#ffc38c;overflow:hidden;box-shadow:0 0 48px #44200450;pointer-events:none}\n#opening17 .stage17 *{position:absolute}\n#opening17 .stage17 img{display:block;object-fit:contain}\n#opening17 .stage17 .back17{inset:0;width:100%;height:100%;object-fit:fill}\n.sign17{inset:0 0 auto;height:calc(var(--dw)*.33);background:var(--cafe17) center top/100% auto no-repeat}\n.sky17{inset:calc(var(--dw)*.33 - .5px) 0 49.8%;background:var(--cafe17) 50% 30.55555%/100% 357.142857% no-repeat}\n.haze17{inset:0;background:linear-gradient(115deg,#fff0 24%,#fffabd49 34%,#fff0 41%);animation:sheen17 4.3s ease both}\n@keyframes sheen17{from{transform:translateX(-75%)}to{transform:translateX(100%)}}\n.cook17{inset:20% 0 49.75%;overflow:hidden}\n.cook17 img{bottom:calc(var(--dw)*-.082);width:32%;max-height:95%;height:auto;transform-origin:50% 90%}\n.otter17{left:14%;animation:stir17 1.25s infinite ease-in-out}\n.boo17{right:13%;animation:jump17 1.38s .06s infinite ease-in-out}\n@keyframes stir17{0%,100%{transform:rotate(-6deg)}24%{transform:translateY(-9%) rotate(-2deg)}50%{transform:scale(1.03,.95) rotate(7deg)}73%{transform:translateY(-12%) rotate(5deg)}}\n@keyframes jump17{0%,70%,100%{transform:translateY(1%) rotate(-5deg)}9%{transform:scale(1.07,.91)}29%{transform:translateY(-15%) rotate(7deg)}50%{transform:translateY(-6%) rotate(3deg)}65%{transform:scale(1.06,.94)}}\n.counter17{width:100%;top:53.6%;left:0;height:0}\n.counter17>*{transform-origin:center bottom;bottom:0}\n.jams17{left:2%;width:14%}.grain17{right:1%;width:11%}.berry17{left:46%;width:8%;transform:rotate(25deg)}\n.heat17,.pan17:before{background:#78391570;filter:blur(2px);border-radius:100%;height:calc(var(--dw)*.027);width:23%;left:18.5%;bottom:calc(var(--dw)*-.011)}\n.pot17{width:26%;left:17%;aspect-ratio:235/193;animation:pot17 .38s ease-out infinite alternate}\n.pot17 img{width:100%;bottom:0}\n.pot17 b{height:28%;width:12%;bottom:85%;left:43%;border-radius:50%;background:#fff;filter:blur(2px);animation:vapor17 1.26s linear infinite;opacity:0}\n.pot17 b:nth-child(3){left:64%;animation-delay:-.86s}.pot17 b:last-child{left:30%;animation-delay:-.42s}\n@keyframes vapor17{0%{opacity:0;transform:translateY(25%) scale(.45)}30%{opacity:.92}70%{opacity:.5;transform:translate(55%,-112%) scale(1.5)}100%{opacity:0;transform:translate(-35%,-189%) scale(2)}}\n@keyframes pot17{to{transform:translateY(-3%) rotate(2deg)}}\n.pan17{width:28%;left:60%;aspect-ratio:25/11;animation:flip17 1.38s ease-in-out infinite}\n.pan17:before{content:'';position:absolute;width:65%;left:4%}\n.pan17 svg{inset:0;width:100%;height:100%}\n@keyframes flip17{0%,69%,100%{transform:rotate(-4deg)}10%{transform:translateY(2%) rotate(-10deg)}22%{transform:translateY(-43%) rotate(14deg)}44%{transform:rotate(-2deg)}}\n.toast17{width:15%;left:63%;bottom:calc(var(--dw)*.052);animation:toss17 1.38s infinite linear;transform-origin:50% 70%}\n@keyframes toss17{0%,10%{transform:translateY(2%) rotate(-8deg)}11%{animation-timing-function:cubic-bezier(.2,.55,.48,1)}38%{transform:translate(-69%,-177%) rotate(-197deg);animation-timing-function:ease-in}66%{transform:translateY(1%) rotate(-365deg)}76%{transform:translateY(-12%) rotate(-357deg)}86%,100%{transform:rotate(-368deg)}}\n.floor17{top:52%;bottom:8%;left:0;right:0}\n.staff17{width:42%;bottom:16%;aspect-ratio:1/.945;transform-origin:50% 100%}\n.staff17:after{position:absolute;content:'';left:9%;bottom:-3%;width:81%;height:10%;border-radius:100%;background:#78330f66;filter:blur(3px);animation:shadow17 .59s ease-in-out infinite}\n.staff17.left17{left:6%;--way:-1;animation:scurry17 4.45s both}\n.staff17.right17{right:6%;--way:1;animation:scurry17 4.45s .19s both;bottom:12%}\n.staff17 .bounce17{inset:0;animation:hop17 .59s ease-in-out infinite;transform-origin:50% 97%;z-index:1}\n.staff17 img{width:100%;bottom:0;filter:drop-shadow(0 2px 1px #73341453)}\n.staff17.right17 .bounce17,.staff17.right17:after{animation-delay:-.32s}\n@keyframes shadow17{50%{opacity:.51;transform:scale(.7,.81)}}\n@keyframes scurry17{0%{transform:translateX(calc(var(--way) * 115%)) scale(.84)}21%{transform:translateX(calc(var(--way) * -6%)) scale(.96)}29%{transform:translateX(0)}51%{transform:translate(calc(var(--way) * 9%),-7%) scale(.97)}78%{transform:translate(calc(var(--way) * -3%),9%) scale(1.055)}100%{transform:scale(1)}}\n@keyframes hop17{0%,100%{transform:scale(1.025,.956) rotate(-3deg)}25%{transform:translateY(-13%) rotate(.5deg)}50%{transform:scale(.98,1.03) translateY(-17%) rotate(4deg)}80%{transform:translateY(-7%) rotate(1deg)}}\n.chat17{font-weight:1000;font-size:clamp(12px,calc(var(--dw)*.042),28px);background:#fff9e8;letter-spacing:.02em;color:#71371d;line-height:1.2;padding:.46em .8em;border:.13em solid #8f451e;border-radius:2em;white-space:nowrap;box-shadow:0 .16em 0 #a662375c;opacity:0;animation:bubble17 2s ease both}\n.chat17:after{content:'';position:absolute;top:92%;left:46%;width:.45em;height:.45em;transform:rotate(45deg);background:#fff9e8;border-right:.13em solid #8f451e;border-bottom:.13em solid #8f451e}\n.chat17.hi17{top:6%;left:13%;--angle:-6deg;animation-delay:1.01s}.chat17.yum17{right:12%;top:9%;--angle:6deg;animation-delay:2.12s}\n@keyframes bubble17{0%,100%{opacity:0;transform:scale(.5)}12%,83%{opacity:1;transform:scale(1) rotate(var(--angle))}8%{transform:scale(1.08)}}\n.dust17{inset:0}.dust17 i{font-size:calc(var(--dw)*.049);color:#ffec75;text-shadow:0 1px 3px #d2480f;animation:star17 1.65s both infinite}\n@keyframes star17{0%,86%,100%{transform:scale(.2) rotate(10deg);opacity:0}42%{transform:scale(1.2) translateY(-35%) rotate(60deg);opacity:1}}\n#skip17{display:flex;align-items:center;gap:6px;position:absolute;right:max(14px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom));height:42px;padding:0 17px;border:1.5px solid #fff5d8;border-radius:24px;font-size:15px;color:#fff8e5;background:#683119cd;box-shadow:0 2px 6px #742e1f38}\n#opening17:not(.live17) *{animation-play-state:paused!important}\n@media(prefers-reduced-motion:reduce){#opening17.live17 *{animation:none!important}.staff17{transform:none!important}}\n\n#sheet.pause .hostIntro{position:relative;padding-right:85px;justify-content:space-evenly}\n#sheet.pause .hostIntro img{width:25%}\n#sheet.pause .hostIntro .coupon17{position:absolute;right:8px;top:50%;transform:translateY(-50%);display:flex;gap:4px;align-items:center;justify-content:center;border-radius:14px;min-height:42px;width:78px;border:2px solid #923f22;background:linear-gradient(#fb8c6c,#db5137);color:white;box-shadow:inset 0 2px #ffcda4,0 2px #8f422c;font-size:14px;font-weight:900;text-shadow:0 1px #a42d1b}\n.coupon17 svg{width:19px;height:19px}\n#sheet.pause .hostIntro span{font-size:12px}\n#sheet.pause .hostIntro b{font-size:16px}\n@media(max-width:365px){#sheet.pause .hostIntro span{display:none}#sheet.pause .hostIntro img{width:32%}#sheet.pause .hostIntro b{font-size:14px;margin:0}}\n#sheet.gift17 .content,#sheet.received17 .content{text-align:center}\n.mail17{display:flex;align-items:center;justify-content:center;height:clamp(75px,17vh,165px);background:radial-gradient(ellipse closest-side,#ffdc86,transparent);margin-bottom:10px}\n.mail17 img{height:100%;max-width:80%;animation:bob 2.7s ease-in-out infinite}\n#input17{display:block;width:100%;height:52px;background:#fffefa;border:2px solid #ce8f4c;color:#592d17;line-height:1.25;font-family:inherit;font-size:17px;font-weight:700;user-select:text;-webkit-user-select:text;-webkit-touch-callout:default;touch-action:manipulation;border-radius:16px;margin:13px 0 2px;box-shadow:inset 0 2px 4px #89492219;text-align:center;padding:0 10px}\n#input17:focus{outline:3px solid #98ce906e;border-color:#47934c}\n#input17[aria-invalid=true]{border-color:#c35532}\n#message17{min-height:1.6em;color:#ac401c;font-size:14px;margin:.35em 0 0}\n#prizes17 p{color:#337148;background:#e8f4ce;padding:7px 8px;border-radius:12px;font-weight:900}\n#dialog.typing #sheet.gift17{max-height:calc(var(--typeH) - 14px)}\n#dialog.typing .gift17 .mail17,#dialog.typing .gift17 #help17{display:none}\n#dialog.typing #sheet.gift17 footer{padding:4px 12px 11px}\n@media(max-height:490px){.mail17{display:none}}\n@media(max-height:625px){\n #sheet.pause .hostIntro{display:flex;padding:1px 90px 1px 4px;min-height:49px;margin:6px 0 5px}\n #sheet.pause .hostIntro img{height:44px;width:28%}\n #sheet.pause .hostIntro b{font-size:14px;margin:0}\n #sheet.pause .hostIntro span{display:none}\n #sheet.pause .hostIntro .coupon17{min-height:36px}\n}\n\n\n\n#guide18{position:fixed;inset:0;z-index:100000;isolation:isolate;pointer-events:none;color:#6f361d}\n#guide18 .halo18{position:absolute;border-radius:22px;box-shadow:0 0 0 3px #ffe773,0 0 0 5px #fff8c4,0 0 12px 4px #ffc85655,0 0 0 160vmax #341b18ad;animation:glow18 1.25s ease-in-out infinite}\n#guide18 article{position:absolute;width:min(304px,calc(100vw - 20px));border:3px solid #935128;background:linear-gradient(#fff4c4,#fff9e6 65%);border-radius:23px;box-shadow:0 5px 0 #64341f,0 8px 20px #46251452,inset 0 0 0 3px white;padding:12px 12px 7px;text-align:center;animation:show18 .42s cubic-bezier(.19,1.5,.42,1) both}\n#guide18.guideHome18 article{background:linear-gradient(#dbf6c6,#fffbe5 65%);border-color:#647d3a}\n#guide18 .ribbon18{display:inline-block;padding:3px 17px;background:#b34e2e;color:white;border-radius:50px;font-size:13px;line-height:1.35;font-weight:900;letter-spacing:.06em}\n#guide18.guideHome18 .ribbon18{background:#427653}\n#guide18 .say18{display:flex;text-align:left;align-items:center;gap:8px;margin-top:7px}\n#guide18 .say18 img{width:27%;height:76px;object-fit:contain;filter:drop-shadow(0 3px 1px #7e461d40);animation:nini18 1.8s .15s infinite}\n#guide18 .say18 strong{font-size:clamp(16px,4.5vw,19px);font-weight:1000;line-height:1.4}\n#guide18 p{line-height:1.5;font-size:14px;margin:2px 0 0;font-weight:650}\n#later18{pointer-events:auto;padding:4px 14px;min-height:36px;color:#845239;text-decoration:underline;text-underline-offset:3px;font-size:14px;font-weight:bold}\n#guide18 .arrow18{position:absolute;width:44px;height:36px;animation:point18 .8s ease-in-out infinite;filter:drop-shadow(0 2px 2px #582c22a8)}\n#guide18.below18 .arrow18{--angle18:180deg;--step18:6px;transform:rotate(180deg)}\n@keyframes show18{from{opacity:0;transform:scale(.76) translateY(10px)}to{opacity:1;transform:scale(1)}}\n@keyframes glow18{50%{box-shadow:0 0 0 3px #fff5b1,0 0 0 8px #ffc742cf,0 0 30px 10px #ffc85677,0 0 0 160vmax #341b18ad}}\n@keyframes point18{0%,100%{transform:translateY(0) rotate(var(--angle18,0deg))}50%{transform:translateY(var(--step18,-6px)) rotate(var(--angle18,0deg))}}\n@keyframes nini18{0%,35%,100%{transform:translateY(0)}14%{transform:translateY(-6px) rotate(-5deg)}24%{transform:translateY(-1px) rotate(3deg)}}\n@media(prefers-reduced-motion:reduce){#guide18 *{animation:none!important}}\n/* Furniture and the resident share one depth plane. Only the outline floats. */\n#interior15{position:absolute;inset:0;pointer-events:none}\n#stage15 .obj15{pointer-events:auto;aspect-ratio:auto;padding:0;border:0}\n#stage15 .obj15>img{display:block;object-fit:contain}\n#stage15 .tenant15{z-index:760}\n#stage15 .letter15{z-index:1010}\n#stage15 .aura15{z-index:1000}\n#stage15 #puff15{z-index:1080}\n#stage15 .roomTop15{z-index:1110}\n#stage15 #focus18{position:absolute;pointer-events:none;transform:translate(-50%,-100%);z-index:1060!important;border-radius:12px;outline:2px dashed #fff;box-shadow:0 0 0 4px #168769,inset 0 0 0 1px #166548}\n#tools15 [data-act=\"layers18\"]{background:#e6f9e4;color:#24664d;border-color:#70ac89}\n#tools15 [data-act=\"layers18\"][aria-pressed=\"true\"]{background:#328767;color:white}\n#tools15 small{font-size:clamp(11px,3.25vw,14px);line-height:1.18;min-width:0}\n#tools15 button{padding-inline:clamp(4px,1.7vw,8px);min-width:40px}\n#tray15 .layer18[aria-pressed=true]{border:3px solid #268c69;box-shadow:inset 0 0 0 2px white,0 2px 0 #1c734f;background:#d7f5c3}\n#tray15 .layer18[aria-pressed=true] small{background:#14734d}\n.layersTip18{font-size:clamp(11px,3.2vw,14px);color:#794124;font-weight:800;padding-left:3px}\n\n\n\n#sheet.pause .storage19{color:#215941;background:#e0f5d6;border:1.5px solid #75a865;box-shadow:0 2px #529365;border-radius:15px;margin:6px auto 1px;min-height:42px;display:flex;padding:6px 10px;align-items:center;width:100%;justify-content:space-between;font-size:15px;font-weight:900}\n.storage19 small{font-size:12px;color:#556635}.storage19 i{font-style:normal;font-size:20px}\n#safe19{margin:auto;width:min(92vw,385px);max-width:96vw;padding:0;color:#652f1e;background:#fff7df;border:3px solid #8f4628;border-radius:24px;max-height:90vh;max-height:90dvh;overflow:auto;box-shadow:0 6px #c47c45,0 15px 50px #4b241959;overscroll-behavior:contain;text-align:left;touch-action:pan-y;z-index:200000}\n#safe19::backdrop{background:#351c15a0;backdrop-filter:blur(3px)}\n#safe19 header,#safe19 footer{position:static;display:flex;align-items:center;justify-content:center;gap:10px;height:auto;min-height:unset;margin:0}\n#safe19 header{background:repeating-linear-gradient(90deg,#ffcf83 0 26px,#ffdb9e 26px 52px);position:relative;padding:11px 39px;border-bottom:2px solid #e4a860}\n#safe19 h2{font-size:20px;line-height:1.3;margin:0;text-align:center}\n#safe19 section{padding:14px 15px 2px}\n#safe19 h3{font-size:15px;margin:14px 0 8px}#safe19 h3 small{float:right}\n#safe19 button,#file19{font:inherit;display:block;text-decoration:none;text-align:center;background:#ffe9b3;color:#713519;border:1.6px solid #b76637;box-shadow:0 2px #b76637;min-height:42px;padding:8px 9px;line-height:1.3;border-radius:15px;font-size:15px;font-weight:800;flex:1;touch-action:manipulation}\n#safe19 button:active,#file19:active{transform:translateY(2px);box-shadow:none}\n#safe19 footer{padding:6px 15px 16px;background:none}\n#safe19 .file19{display:flex;gap:10px;margin:10px 0}\n#safe19 .leave19{position:absolute;right:8px;top:6px;padding:2px 5px;width:34px;min-height:34px;font-size:21px;border-radius:50%;background:#fff7de}\n#safe19 .sum19,#safe19 .snap19{background:#ffefcc;border:1.5px solid #eac28a;border-radius:16px;padding:10px 11px;font-size:14px;line-height:1.6}\n#safe19 .sum19{background:#fffdf2}\n#safe19 small{color:#865036;font-size:12px;display:block;font-weight:650}\n#safe19 .snap19{width:100%;margin:7px 0;box-shadow:none;display:flex;align-items:center;justify-content:space-between;text-align:left;padding:7px 10px}#safe19 em{font-style:normal;color:#517535}\n#safe19 .green19{background:#358962;color:#fff;border-color:#1b6749;box-shadow:0 2px #19563b}\n#safe19 .soft19{background:#fffefa}\n#safe19 p,#safe19 .warn19,#alert19{font-size:13px;font-weight:650;line-height:1.55;margin:9px 0;color:#7b4b2e}\n#safe19 .warn19,#alert19{color:#ac371d}#safe19 label{margin:14px 0;display:block;font-size:14px;font-weight:800}\n#safe19 input{width:100%;display:block;margin:6px 0 0;background:#fff;border:1.6px solid #deac60;border-radius:12px;padding:10px 8px;font-size:16px;color:#582812;user-select:text;touch-action:auto}\n#safe19 #file19{margin:10px 0}\n#safe19 .sum19 small{user-select:all;-webkit-user-select:all}\n#safe19 #alert19:empty{display:none}\n@media(max-height:645px){#sheet.pause .storage19{margin-top:3px;padding:2px 9px;min-height:35px}#sheet.pause .content{padding-block:0}#safe19 section{padding-top:8px}#safe19 .snap19{margin:4px 0;padding:4px 9px}}\n#safe19 .status43,#safe19 .tabs43{display:flex;align-items:center;justify-content:space-between;gap:7px;margin:10px 0}\n#safe19 .status43{font-size:12.5px;color:#416947;line-height:1.5;font-weight:800}\n#safe19 .status43 .now43{flex:none;min-height:38px;font-size:13px;padding:6px 9px}\n#safe19 .tabs43 button{flex:1;font-size:14px;padding:7px 2px;white-space:nowrap}\n#safe19 .help43,#safe19 .local43{font-size:12px;line-height:1.5}\n#safe19 .local43{border-top:1px dashed #e1bc87;margin-top:11px;padding-top:8px}\n#safe19 .snap19 em{font-weight:800;font-size:13px;white-space:nowrap;font-style:normal}\n#safe19 .snap19 small{font-size:11.5px}\n@media(max-width:350px){#safe19 .snap19{font-size:12.5px;padding:6px 8px}#safe19 .tabs43 button{font-size:13px}#safe19 .sum19{font-size:13px}}\n#safe19 header{width:100%;top:0;inset:auto}\n#safe19 .badge51{display:flex;align-items:center;gap:10px;background:#e0f3e6;border:1.5px solid #91c4a9;border-radius:16px;padding:10px 12px;line-height:1.5;text-align:left;color:#215946}\n#safe19 .badge51 svg{flex:none}\n#safe19 .badge51 small{color:#35614f;margin-top:1px}\n#safe19 .link51{width:100%;display:flex;align-items:center;justify-content:space-between;background:#e1f5ed;border:1.7px solid #68a484;box-shadow:0 2px #539275;margin:10px 0 13px;padding:6px 12px 6px 9px}\n#safe19 .link51 .badge51{border:0;padding:0;background:none;gap:8px}\n#safe19 .link51 em{font-size:26px;color:#24694d}\n#safe19 .row51{display:flex;gap:8px;margin:10px 0;align-items:stretch}\n#safe19 .row51 button{font-size:14px;padding-inline:5px;min-height:44px}\n#safe19 .minor51{box-shadow:none;border-color:transparent;background:none;color:#934732;font-weight:650;text-decoration:underline}\n#safe19 .danger51{background:#ad402a;color:white}\n#safe19 footer button{min-height:43px}\n#safe19 #code51,#safe19 textarea{width:100%;display:block;font:700 16px/1.65 ui-monospace,SFMono-Regular,Consolas,monospace;letter-spacing:.04em;background:#fffef8;border:2px dashed #cf9653;color:#60341c;border-radius:14px;padding:10px;user-select:text;-webkit-user-select:text;touch-action:auto;overflow-wrap:anywhere;word-break:break-word;text-align:center}\n#safe19 #code51{user-select:all;-webkit-user-select:all;max-width:27ch;margin:auto}\n#safe19 textarea{margin-top:8px;resize:none;border-style:solid;text-align:left}\n#safe19 .check51{display:flex;align-items:center;gap:8px;padding:6px 0;min-height:44px;margin:6px 0;line-height:1.5}\n#safe19 input[type=checkbox]{display:block;flex:none;margin:0;width:22px;height:22px;padding:0;accent-color:#2c865a;appearance:auto;-webkit-appearance:checkbox}\n#safe19 button:disabled{filter:none;background:#e5e1cb;color:#8d795a;border-color:#bba58b;box-shadow:none;opacity:1}\n#safe19 .ok51{color:#286143;font-weight:700;font-size:14px;line-height:1.5;margin:11px 0}\n#safe19 .restore51{width:100%;margin:8px 0;font-size:13px}\n@media(max-width:350px){#safe19 .badge51{gap:6px;padding:8px}#safe19 .badge51 small{font-size:11px}#safe19 .row51 button{font-size:13px}}\n\n#rankNotice19{margin:3px 0 5px;padding:7px 9px;background:#ffedc5;border-radius:12px;font-size:13px;font-weight:bold;line-height:1.4;color:#864523;text-align:center}\n#rankNotice19:empty{display:none}\n\n\n\n.notice20{pointer-events:none;user-select:none;position:fixed;z-index:125;top:calc(env(safe-area-inset-top,0px) + 5px);left:0;right:0;margin:0 auto;width:min(352px,calc(100vw - 88px));padding:3px;box-sizing:border-box;border:1px solid #925039;border-radius:28px;background:linear-gradient(110deg,#ff94c1,#ffba6b,#ffe680,#76e0a7,#75d5ff,#c9a1fd,#ff94c1);background-size:180% 100%;box-shadow:0 2px 0 #96532d,0 4px 12px #935b3233;display:flex;align-items:center;justify-content:center;isolation:isolate;animation:gleam20 3.5s linear alternate infinite}\n.notice20:before{content:\"\";position:absolute;inset:3px;z-index:-1;border:1px solid #fff;border-radius:inherit;background:linear-gradient(115deg,#fff2bb,#fffdf0 42%,#fff0f8)}\n.pearl20{width:40px;flex:none;margin-left:6px}.pearl20 svg{width:100%}\n.copy20{min-width:0;flex:1;text-align:center;padding:2px 12px 2px 2px;line-height:1.28;color:#6f3824;font-size:14px;font-weight:900}\n.copy20>div{display:flex;align-items:center;justify-content:center;gap:5px}\n.copy20 bdi{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;max-width:100%}\n.copy20 em{font-size:11px;line-height:16px;color:#fff;background:#bb4771;font-style:normal;border-radius:8px;padding:0 6px;white-space:nowrap;flex:none}\n.copy20 strong{display:block;font-size:15px;line-height:1.3;color:#923972;font-weight:1000}.notice20[data-pool=\"1\"] strong{color:#09695d}\n.stars20{position:absolute;inset:1px;overflow:visible}.stars20 i{position:absolute;font-style:normal;font-size:15px;left:calc(3% + var(--i)*13%);top:-9px;color:#fff09e;text-shadow:0 1px #c0843c,1px 0 #e39229,-1px 0 #e39229,0 -1px #e39229;animation:twink20 1.5s ease-in-out infinite both;animation-delay:calc(var(--i)*-.37s)}.stars20 i:nth-child(2n){top:auto;bottom:-10px}\n@keyframes twink20{0%,100%{transform:translateY(3px) scale(.25) rotate(-35deg);opacity:.15}50%{opacity:1;transform:translateY(-3px) scale(1.05) rotate(20deg)}}\n@keyframes gleam20{to{background-position:100% 50%}}\n#sheet.pause .switch20{margin:9px 0 4px;display:flex;align-items:center;justify-content:space-between;width:100%;border:1.5px solid #c6869f;border-radius:15px;text-align:left;min-height:44px;padding:6px 11px;background:linear-gradient(110deg,#fff0d5,#fff4e7,#ffedf5);box-shadow:0 2px #b9647c;color:#71332b}\n.switch20 b{font-size:15px;font-weight:950}.switch20 small{display:block;font-size:11px;line-height:1.5;color:#774d40}.switch20 i{position:relative;font-style:normal;color:white;font-size:12px;font-weight:900;line-height:24px;border-radius:15px;flex:none;width:47px;padding-left:8px;background:#308461}.switch20 i:after{content:\"\";position:absolute;top:3px;right:3px;width:18px;height:18px;border-radius:50%;background:#fffdee;box-shadow:0 1px 2px #6d4327}\n.switch20[aria-checked=false] i{padding:0 7px 0 0;text-align:right;background:#927b71}.switch20[aria-checked=false] i:after{right:auto;left:3px}\n.waiting20{pointer-events:none}.waiting20:after{position:absolute;inset:0;display:grid;place-content:center;border-radius:inherit;background:#ffeece;color:#73411e;content:\"正在开包…\";font-size:14px;text-shadow:none}\n@media(max-width:370px),(max-height:640px){.notice20{top:calc(env(safe-area-inset-top,0px) + 3px)}.copy20{font-size:12px;padding-right:8px}.copy20 strong{font-size:13px}.copy20 em{font-size:10px;line-height:14px;padding:0 4px}.pearl20{width:31px;margin-left:3px}.switch20 small{font-size:10px}.storage19 small{font-size:11px}}\n@media(prefers-reduced-motion:reduce){.notice20,.notice20 i{animation:none}.stars20 i:nth-child(odd){opacity:.38}}\n.notice20.long20 .copy20 em{display:none}.notice20.long20 bdi{font-size:clamp(11px,3.7vw,14px)}\n\n/* Give the title the space left after showing the player's balances. */\n@media(max-width:760px){\n #scene>header{gap:7px}\n #brand:not(.event16){container-type:inline-size;flex:1 1 auto;min-width:0;min-height:34px;justify-content:flex-start;padding-right:5px}\n #brand:not(.event16) img{display:none}\n #brand:not(.event16) span{display:block;white-space:normal;word-break:keep-all;line-height:1.12;letter-spacing:0;font-size:clamp(12px,3.7vw,18px);font-size:clamp(12px,15.5cqw,19px);text-align:center}\n @container (max-width:76px){#brand:not(.event16) span{font-size:min(14px,24cqw);max-width:4.3em}}\n #wallet,#pause,#purse,#village{flex-shrink:0}\n #brand.event16{margin-right:5px}\n}\n@media(max-width:365px){\n #scene>header{gap:6px}\n #purse{padding-right:5px;font-size:12px}\n #village{gap:2px;padding-right:3px}\n #wallet{gap:4px}\n #walletGems{padding-right:4px}\n}\n@media(max-width:345px){#village>b{display:none}#walletGems{font-size:11px}}\n@media(min-width:471px){\n #scene>header{gap:15px}\n #brand:not(.event16){padding-right:7px}\n}\n@media(min-width:471px) and (max-width:760px){\n #brand:not(.event16) span{font-size:clamp(12px,3.35vw,22px);font-size:clamp(12px,15cqw,22px)}\n #scene>header{--s:min(clamp(35px,calc(5.6 * var(--viewH)),66px),9vw)}\n #purse{font-size:min(3.55vw,22px)}\n}\n/* One uninterrupted, locally embedded label from the first frame until Enter. */\n#age23{\n --edge23:max(6px,1.8vmin);position:fixed;z-index:1020;\n width:46px;width:max(44px,12.25vmin);height:auto;top:8px;right:8px;\n top:calc(env(safe-area-inset-top,0px) + var(--edge23));\n right:calc(env(safe-area-inset-right,0px) + var(--edge23));\n background:white;line-height:0;border-radius:12% / 10%;overflow:hidden;\n box-shadow:0 2px 5px #47241258;touch-action:manipulation\n}\n#age23 img{display:block;width:100%;height:auto;object-fit:contain}\n#age23:active{transform:none}\n.readyGame #age23{display:none}\nhtml.read23 #opening17 *,html.read23 #opening17 *:before,html.read23 #opening17 *:after{animation-play-state:paused!important}\nhtml.read23 #starting,html.read23 #opening17,html.read23 #age23{pointer-events:none}\n#guide23{\n position:fixed;inset:0;margin:auto;padding:0;border:0;border-radius:24px;\n background:none;color:#5b311d;width:min(92vw,414px);max-width:94vw;max-height:none;overflow:hidden;\n box-shadow:0 6px #9a5027,0 12px 40px #3d1e1280;z-index:1030;-webkit-text-size-adjust:100%\n}\n#guide23::backdrop{background:rgba(51,24,8,.60)}\n#guide23.legacy23[open]{display:block;height:fit-content;box-shadow:0 6px #9a5027,0 0 0 250vmax #361809a6}\n#guide23 .ageCard{display:flex;flex-direction:column;border:3px solid #814424;border-radius:24px;background:#fff9e9;overflow:hidden;max-height:90vh;max-height:min(90dvh,calc(100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 25px))}\n.ageCap{flex:none;position:relative;display:flex;align-items:center;justify-content:center;background:repeating-linear-gradient(90deg,#ffcb7f 0 24px,#ffdb97 24px 48px);border-bottom:2px solid #dfa05b;min-height:53px}\n.ageCap h2{font-weight:1000;letter-spacing:.07em;color:#713817;font-size:21px}\n#guide23X{display:grid;place-items:center;position:absolute;right:4px;top:50%;width:44px;height:44px;transform:translateY(-50%);color:#783f1e}\n#guide23X svg{box-sizing:content-box;padding:5px;background:#fffae7;border:2px solid #914c27;border-radius:50%}\n.ageText{padding:13px 16px 12px;overscroll-behavior:contain;overflow-y:auto;min-height:0;touch-action:pan-y;line-height:1.53;font-size:15px;font-weight:500;color:#55321d;scrollbar-color:#dbb082 transparent;scrollbar-width:thin}\n.ageText:focus-visible{outline:2px solid #47865a;outline-offset:-3px}\n#guide23Lead{padding:9px 12px;border-radius:16px;color:#254c33;background:#e6f5d7;border:1px solid #a4ce93}\n#guide23Lead strong{display:block;font-size:19px;font-weight:950;color:#245739}\n#guide23Lead p{margin-top:2px}\n.ageText h3{display:flex;align-items:center;gap:.45em;margin:10px 0 2px;font-size:16px;font-weight:900;color:#7b411d}\n.ageText h3:before{content:\"\";width:9px;height:9px;border-radius:8px 2px;background:#69a559;transform:rotate(10deg)}\n.ageCaveat{margin:6px 0 1px;color:#90421d;font-size:14px;font-weight:700}\n.ageFoot{display:flex;flex:none;justify-content:center;align-items:center;border-top:1px dashed #dfa873;background:#fff4d8;padding:10px 0 14px}\n#guide23Back{min-height:44px;padding:5px 40px;background:linear-gradient(#33855c,#23734f);color:white;border:2px solid #1b583e;box-shadow:inset 0 2px #91d19b,0 3px #144529;border-radius:60px;font-weight:900;letter-spacing:.06em}\n@media(max-height:460px){\n .ageCap{min-height:44px}.ageCap h2{font-size:18px}.ageFoot{padding:5px 0 9px}.ageText{padding:10px 15px}\n}\n\n#host24,#game24,#studio.mini24 #diners,#studio.mini24 #board{display:none}\n#studio.mini24{grid-template-rows:minmax(0,26fr) minmax(0,6fr) minmax(0,51fr) minmax(0,6fr) minmax(0,11fr)}\n#studio.mini24 #host24{display:flex;align-items:center;justify-content:center;padding:clamp(50px,calc(8 * var(--viewH)),104px) 1% 0;gap:1%;position:relative}\n#host24>img{height:101%;width:32%;filter:drop-shadow(0 4px 1px #65221057);animation:bob24 2.8s ease-in-out infinite;z-index:1}\n#host24>div{background:linear-gradient(#fffff5,var(--wash));border:2px solid #7d4229;border-radius:24px;padding:.52em .92em;color:var(--color);box-shadow:inset 0 0 0 3px #fff9dc,0 4px #a85c30;display:grid;gap:.36em;font-size:clamp(14px,min(4.2vw,2.5vh),26px);white-space:nowrap;position:relative;text-align:center}\n#host24>div:before{content:'';position:absolute;left:-8px;bottom:28%;transform:rotate(45deg);width:12px;height:12px;background:var(--wash);border:solid #7d4229;border-width:0 0 2px 2px}\n#host24>div>span{font-size:.86em;display:flex;align-items:center;justify-content:center}\n#host24 .coin{color:#a85514}\n#host24 .coin img{height:1.45em}\n.pic16 .stage24{filter:brightness(.94) saturate(1.13)}\n.pic16 .star24,.pic16 .prop24{position:absolute;bottom:4%;height:88%;width:50%;left:23%;object-fit:contain;filter:drop-shadow(0 4px 2px #72382782);animation:bob24 2.5s ease-in-out infinite}\n.pic16 .prop24{height:42%;bottom:3%;left:56%;width:26%;animation-delay:-1s;transform:rotate(12deg)}\n@keyframes bob24{50%{translate:0 -4%;rotate:-3deg}}\n#studio.mini24 #game24{display:block;position:relative;isolation:isolate;min-height:0;margin:2.4% 1.2% .8%;background:#c1e897;border:3px solid #804321;border-radius:24px;overflow:hidden;box-shadow:0 4px 0 #a45526,0 6px 6px #8e390a40}\n#game24:before,#game24:after{content:'';position:absolute;inset:0;pointer-events:none;z-index:-1}\n#game24:before{background:var(--bg24) center/cover;opacity:.58;filter:saturate(1.2)}\n#game24:after{z-index:4;box-shadow:inset 0 0 0 3px #fff0c9c7,inset 0 0 28px #76422347;border-radius:21px}\n#game24[data-kind=cake]{background:#ffdbc6}\n#game24[data-kind=cake]:before{opacity:.47}\n#game24[data-kind=night]{background:#362952}\n#game24[data-kind=night]:before{opacity:.46}\n#game24 .start24{position:absolute;inset:0;z-index:3;display:grid;place-content:center;text-align:center;background:#49241040;backdrop-filter:blur(1px);font-size:clamp(19px,5vw,32px);color:#fffeed;text-shadow:0 2px #487b28}\n#game24 .start24:before{content:'';width:10em;height:2.8em;background:linear-gradient(#abe75f,#3caa66);position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:-1;border:3px solid #643d25;border-radius:2em;box-shadow:0 4px #78401e,inset 0 0 0 3px #fff4ba}\n#game24 .start24:active,.cakeZone24:active{transform:none}\n#supply.mode24 img{display:none}\n#supply.mode24 b{bottom:50%;transform:translateY(50%)}\n#supply.mode24:disabled{filter:saturate(.18)}\n#studio.mini24 #hint{font-size:clamp(12px,3.5vw,21px)}\n.holes24,.tickets24,.dishes24{position:absolute;inset:5%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr));gap:4%}\n#game24[data-kind=treasure] .start24[hidden]{display:none}\n#game24[data-kind=treasure] .holes24,.holes24 button{touch-action:none}\n.holes24 button:active:not(:disabled){transform:none}\n.holes24 button *{pointer-events:none}\n.holes24 button{display:flex;justify-content:center;align-items:flex-start;min-height:0;isolation:isolate}\n.holes24 button:before{content:'';position:absolute;inset:52% 1% 0;border-radius:50%;background:linear-gradient(#674635,#a26a40);box-shadow:inset 0 6px #602e2b70,0 3px #ebff9c,0 -3px #83b34c,inset 0 -3px #fed6928c;border:2px solid #664631;z-index:-1}\n.holes24 button:after{content:'';position:absolute;left:4%;bottom:7%;width:15%;height:19%;background:#9dd25f;box-shadow:9px 0 #6fb450;border-radius:80% 0;transform:rotate(-24deg);border:1px solid #608934}\n.holes24 button svg,.holes24 button img{height:86%;width:88%;animation:find24 .16s ease-out;filter:drop-shadow(0 2px #fff4ca)}\n.holes24 button b,.tag24{position:absolute;right:0;bottom:0;background:#fffbe2;border:2px solid #784322;border-radius:2em;padding:.06em .39em;color:#854021;font-size:clamp(13px,3.8vw,22px)}\n@keyframes find24{from{opacity:.45;transform:translateY(18%) scale(.8)}}\n.point24{pointer-events:none;position:fixed;z-index:30;animation:points24 .55s ease-out forwards;font-size:24px;text-shadow:0 0 4px white,1px 2px white,-1px -1px white}\n@keyframes points24{from{transform:translate(-50%,-50%)}to{transform:translate(-50%,-260%);opacity:0}}\n#game24[data-kind=cake]{background:#ffebd9}\n#game24[data-kind=cake]:before{opacity:.51;filter:saturate(.85)}\n#game24 .cakeZone24{display:block;position:absolute;inset:0;width:100%;height:100%;overflow:hidden;touch-action:manipulation;isolation:isolate;background:radial-gradient(ellipse at 50% 52%,#fffbed80,#fff9e815 75%);-webkit-user-select:none;user-select:none}\n.cakeZone24 *{pointer-events:none}\n.cloth25{position:absolute;inset:89% 0 0;border-top:2px solid #b46d50;background:repeating-linear-gradient(90deg,#f69d8d45 0 5%,transparent 5% 10%),repeating-linear-gradient(#f69d8d45 0 25%,transparent 25% 50%),#fff3dd;box-shadow:inset 0 3px #fffdf3}\n.plinth25{position:absolute;bottom:2.5%;left:34%;width:32%;height:5%;border-radius:50%;background:#fff8e2;border:2px solid #88472c;box-shadow:0 2px #de8a62,0 5px 4px #95583866}\n.plinth25:before{content:'';position:absolute;left:32%;width:36%;bottom:40%;height:140%;background:linear-gradient(90deg,#f7c494,#fff9e1,#fed39c);border:2px solid #945433;border-top:none;border-radius:0 0 42% 42%}\n.plinth25 i{position:absolute;bottom:90%;height:140%;left:-26%;width:152%;background:#fffdeb;box-shadow:0 3px #ffc872,0 5px #975339,inset 0 0 0 2px #ffcc89;border:2px solid #844223;border-radius:50%}\n.stack25{position:absolute;inset:0;transform-origin:50% 89%}\n.layer25,.carrier25{position:absolute;display:block;width:30%;height:10.2%;transform:translateX(-50%)}\n.cakeArt25{position:absolute;width:100%;height:100%;left:0;top:0;overflow:visible}\n.carrier25{left:0;bottom:0;transform-origin:center bottom;will-change:transform}\n.carrier25[data-state=swing] .cakeArt25{filter:drop-shadow(0 4px 2px #90432a45)}\n.ribbon25{position:absolute;left:45%;width:10%;bottom:96%;height:245%;border-radius:7px;background:repeating-linear-gradient(135deg,#ed7c84 0 5px,#fff1cd 5px 10px);border:1.5px solid #995235}\n.ribbon25 i{position:absolute;bottom:-3%;left:50%;width:200%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,#fff7c0 23%,#edaf51 26% 100%);border:2px solid #844326;transform:translateX(-50%)}\n.carrier25:not([data-state=swing]) .ribbon25,.carrier25:not([data-state=swing]) .trail25{display:none}\n.trail25{position:absolute;inset:0}\n.trail25:before,.trail25:after{content:'';position:absolute;right:105%;top:32%;width:18%;height:6%;background:#fff7de;border-radius:9px;box-shadow:0 1px 2px #8b462d8f}\n.trail25:after{top:56%;width:11%}\n.lane25{position:absolute;height:2.35%;border-radius:10px;transform:translateY(-51%);background:#64e4bf;border:1.5px solid #2f775d;box-shadow:0 0 0 1.6px #fffee1,0 3px 3px #83432b61;z-index:1}\n.lane25 i{position:absolute;left:50%;height:150%;top:50%;transform:translate(-50%,-50%);border-radius:4px;border:1.4px solid #b4690d;background:linear-gradient(#fff4a4,#ffc023)}\n.lane25 i:after{content:'';width:6px;height:6px;border:1.5px solid #a35b1f;position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(45deg);background:#fffdee}\n.impact25{position:absolute;width:32%;height:4%;opacity:0;font-size:clamp(20px,6vw,30px);line-height:.5;color:#ffdb4f;text-shadow:0 0 3px #d25214,0 2px 0 #ee8b28}\n.impact25:after,.impact25:before{content:'';position:absolute;top:30%;width:.36em;height:.25em;border-radius:50%;background:white;box-shadow:0px -10px #fff9ae,6px 4px #ffc998}\n.impact25:before{left:0;transform:rotate(-30deg)}\n.impact25:after{right:0;transform:rotate(30deg)}\n.cream24{position:relative}\n.cream24:after{content:'';position:absolute;width:54px;height:18px;background:#fffefa;box-shadow:inset 0 -5px #ffddc5,0 2px #82482b;border-radius:60% 40%;top:15%;left:47%;transform:rotate(15deg)}\n.tickets24{inset:6% 4% 73%;grid-template:1fr/repeat(5,minmax(0,1fr));gap:2%}\n.tickets24 span,.dishes24 button{position:relative;display:grid;place-items:center;min-height:0;background:#fff6d9;border:2px solid #62394f;border-radius:18px;box-shadow:0 3px #9e6448,inset 0 0 0 3px #ffdea1}\n.tickets24 span{background:#705380;border-color:#ead8f9;color:#e3ccff;box-shadow:0 3px #342338;font-size:clamp(22px,6vw,38px)}\n.tickets24 .lit24{color:#824d42;background:#fff6ce;border-color:gold;box-shadow:0 0 12px #fff7a3}\n.tickets24 img,.dishes24 img{position:absolute;width:90%;height:90%}\n.tickets24 .check{position:absolute;right:-3%;bottom:-1%;width:40%;border-radius:50%;background:#39ac78}\n.dishes24{inset:34% 5% 6%;grid-template-rows:repeat(2,minmax(0,1fr));row-gap:8%}\n.dishes24 button:disabled{opacity:.47}\n.dishes24 img{height:71%;top:2%}\n.dishes24 b{position:absolute;bottom:6%;font-size:clamp(12px,min(3.8vw,2.2vh),24px)}\n#board .actor24{--t:#e55560;background:#ffeee9;box-shadow:inset 0 0 0 3px var(--t),0 2px 0 #a26c40}\n#board .actor24.a241{--t:#3885ce;background:#e4f6ff}\n#board .actor24.a242{--t:#d68a10;background:#fff4bb}\n#board .tag24{font-size:clamp(10px,min(3vw,1.7vh),17px);border:1px solid white;background:var(--t);color:white;pointer-events:none;z-index:2}\n#board .warn24:after{content:'❄';position:absolute;right:2%;top:1%;color:#217693;background:#dafdff;border-radius:50%;padding:0 .2em;font-size:1.3em;animation:ice24 .5s alternate infinite}\n@keyframes ice24{to{transform:scale(1.23);box-shadow:0 0 0 4px #46bcff95}}\n#brand.event16 span{font-size:clamp(13px,3.8vw,23px)}\n@media (prefers-reduced-motion:reduce){#host24>img,.pic16 .star24,.pic16 .prop24,.holes24 button img,.holes24 button svg,#board .warn24:after{animation:none}}\n@media(max-width:760px){\n #brand.event16{flex:1 1 auto;min-width:0;container-type:inline-size;justify-content:flex-start;margin-right:6px}\n #brand.event16 span{line-height:1.21;font-size:clamp(11px,3.65vw,18px);font-size:clamp(11px,13.3cqw,18px);padding:.18em .41em;white-space:normal;word-break:keep-all;max-width:100%;border-radius:15px}\n @container (max-width:95px){#brand.event16 span{font-size:min(13.5px,18cqw);padding:.18em .23em}}\n}\n#studio.mini24 #host24{padding-top:calc(env(safe-area-inset-top) + clamp(54px,calc(8.8 * var(--viewH)),104px))}\n@media(max-height:620px){#host24>div{padding:.26em .7em;font-size:13px}#host24>img{height:92%}}\n\n\n#pause{position:relative}\n#pause.dot26:after{content:\"\";position:absolute;top:-4px;right:-4px;width:12px;height:12px;border:2px solid #fff5d7;box-shadow:0 0 0 1.5px #914827;background:#ec5142;border-radius:50%}\n#sheet.pause .link26,.address26{width:100%;display:flex;align-items:center;gap:8px;color:#743d29;text-align:left;border:1.8px solid #dc9766;border-radius:16px;background:linear-gradient(110deg,#fff9e6,#ffedcf);padding:6px 11px;box-shadow:0 2px #c67e4b}\n#sheet.pause .link26{margin:8px 0 10px;min-height:46px;font-size:16px}\n.link26 span{margin-left:auto;color:#986041;font-weight:700;font-size:13px}\n.link26 span.on26{padding:4px 8px;background:#ce493b;color:white;border-radius:20px}\n.link26 i{font:bold 22px/1 sans-serif}\n.env26{display:block;width:34px;flex:none}\n.address26{border:2px solid transparent;background:linear-gradient(#fff9e4,#ffefd4) padding-box,repeating-linear-gradient(130deg,#d56e63 0 9px,#ffe8cc 9px 17px,#6caf9b 17px 26px,#ffe8cc 26px 34px) border-box;padding:10px;gap:6px;box-shadow:0 2px 0 #a356392b}\n.address26 .env26{width:42px}\n.address26 small{font-size:12px;display:block;line-height:1.3}\n.address26 strong{display:block;font:800 clamp(12px,3.7vw,16px)/1.6 ui-monospace,monospace;user-select:text;-webkit-user-select:text;-webkit-touch-callout:default;letter-spacing:0}\n.address26 button{touch-action:manipulation;flex:none;margin-left:auto;height:38px;min-width:48px;padding:4px 9px;border-radius:14px;color:#744425;background:#ffda8e;border:1.5px solid #bb7143;box-shadow:0 2px #b87041;font-weight:900;font-size:14px}\n.quiet26{display:flex;align-items:center;flex-direction:column;padding:20px 0 16px;gap:7px}\n.quiet26 img{width:88px;height:88px;object-fit:contain;filter:drop-shadow(0 3px 1px #b16f4326)}\n.quiet26 b{font-size:17px}\n.quiet26 small,.letter26 small,.tip26{font-size:13px;line-height:1.5;color:#88553d;display:block}\n.tip26{font-size:12px;margin-top:12px}\n.letter26,.status26{margin-top:12px;border:1.5px solid #dfac7d;border-radius:18px;background:#fffdf2;text-align:left;padding:12px;box-shadow:0 2px #eacd99;overflow-wrap:anywhere}\n.letter26 .stamp26{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:#88563d}\n.letter26 .stamp26 b{border-radius:16px;padding:3px 10px;color:#a43a2a;background:#ffdecc}\n.letter26.done26 .stamp26 b,.status26{color:#28613d;background:#e6f5d6}\n.letter26.done26{background:#fffaec;border-color:#e8cd9d}\n.status26{font-size:14px;text-align:center;padding:8px 10px;border-color:#94ba76;box-shadow:none}\n.status26.error26{color:#973320;background:#ffebda;border-color:#f4ae86}\n.letter26 p{font-size:16px}\n.letter26 .row{margin:12px 0 2px}\n.gifts26{display:flex;gap:6px;flex-wrap:wrap;margin:9px 0}\n.gifts26>span{display:flex;align-items:center;gap:4px;min-height:38px;background:#fff2ce;border-radius:12px;padding:3px 8px;font-size:14px;color:#693c27;max-width:100%}\n.gifts26>span>img{width:42px;height:42px;object-fit:contain;flex:none}\n.gifts26 .coin img,.gifts26 .crystal{width:22px;height:22px;flex:none}\n.gifts26 .coin{font-size:15px}\n@media(max-width:370px){.address26 .env26{width:28px}.address26{padding:8px 6px;gap:4px}.address26 button{min-width:42px;padding:3px 5px}.letter26{padding:10px}#sheet.pause .link26{padding:4px 9px;gap:5px;font-size:15px}}\n@media(max-width:319px){.address26 .env26{display:none}}\n\n\n#sheet .cash27{display:inline-flex;align-items:center;justify-content:center;color:#7c3b0d;background:linear-gradient(180deg,#fff3b9,#ffd979);border-radius:1em;box-shadow:inset 0 0 0 1px #e4af4b;font-weight:900;padding:.06em .5em;gap:.25em;white-space:nowrap;text-shadow:none;line-height:1.45}\n#sheet .cardview.small .cash27{padding:0 .38em;font-size:clamp(10px,2.8vw,12px)}\n#sheet .cashback27{margin:.12em 0 .22em}\n#sheet .cashback27 .cash27{padding:.16em .72em;font-size:clamp(12px,3.4vw,15px)}\n#sheet .cashback27 .coin img{width:1.25em;height:1.25em}\n#sheet .refundTip27{font-size:clamp(13px,3.5vw,15px)}\n\n\n/* A fixed-size strip keeps the room stationary when selection changes. */\n.editing15 .nest15{width:min(100%,calc(var(--viewH)*93 - 352px - env(safe-area-inset-bottom) - env(safe-area-inset-top)));min-width:160px}\n#scale29{display:flex;align-items:center;gap:clamp(3px,1.2vw,7px);height:42px;margin:5px 0 1px;padding:2px 4px 2px 8px;border:1.5px solid #e6ba78;border-radius:16px;background:#fff6d8;box-shadow:inset 0 1px 3px #cb873923;font-size:clamp(12px,3.3vw,15px);color:#774326;font-weight:900}\n#scale29 .hint29,#scale29.empty29>:not(.hint29){display:none}\n#scale29.empty29 .hint29{display:block;margin:auto;color:#85532f}\n#scale29 button{display:grid;place-items:center;flex:none;width:36px;height:34px;border-radius:12px;background:#e0f5da;border:1.5px solid #70ac89;box-shadow:0 1px #629478;color:#23664e;font-size:21px;font-weight:900}\n#scale29 button:last-child{width:46px;background:#ffe3ae;border-color:#dba35d;box-shadow:0 1px #c8904e;color:#834724;font-size:inherit}\n#scale29 button:disabled{opacity:.48}\n#scale29 output{font-variant-numeric:tabular-nums;color:#21634b;width:3.25em}\n#range29{flex:1;width:0;min-width:0;height:36px;margin:0;padding:0;appearance:none;-webkit-appearance:none;background:transparent;touch-action:none;cursor:pointer;--track29:linear-gradient(to right,#53ae80 0 var(--fill29),#eed6ac var(--fill29) 100%);--thumb29:radial-gradient(circle,#fff9db 0 22%,#379369 25%)}\n#range29::-webkit-slider-runnable-track{height:8px;border-radius:8px;background:var(--track29);box-shadow:inset 0 1px 2px #91470e36}\n#range29::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;border-radius:50%;border:2px solid #fffee8;box-shadow:0 1px 3px #7643208a,0 0 0 1px #247658;background:var(--thumb29);margin-top:-8px}\n#range29::-moz-range-track{height:8px;border-radius:8px;background:var(--track29)}\n#range29::-moz-range-thumb{width:20px;height:20px;border-radius:50%;border:2px solid #fffee8;box-shadow:0 1px 3px #7643208a,0 0 0 1px #247658;background:var(--thumb29)}\n@media(max-height:680px){.editing15 .nest15{width:min(100%,calc(var(--viewH)*93 - 320px - env(safe-area-inset-bottom) - env(safe-area-inset-top)))}}\n\n\n/* Super-hidden outfits sway on first acquisition. The border still reflects actual copies. */\n.customer .avatar.secret30,.cell.secret30 img.ghost,\n.look.rarity4:not(.locked)>img,.fitting.fitTier4:not(.undrawn)>img,\n.cardview.small.rarity4>img,.cardview.big.rarity4>img{\n  animation:sway 2.8s ease-in-out infinite;transform-origin:50% 77%\n}\n\n\n/* Reuse the category bar so the room stays still when sorting. */\n#editCat15.order31{gap:4px}\n#editCat15.order31 button{border-radius:11px;color:#61401e;background:#ffedc5;border:1px solid #d4a467;box-shadow:0 1px #c38b47;padding:0 1px;touch-action:manipulation}\n#editCat15.order31 button:nth-child(2),#editCat15.order31 button:nth-child(3){color:#155d46;background:#dcf5d6;border-color:#64ab82;box-shadow:0 1px #4b9066}\n#editCat15.order31 button:disabled{opacity:.48;box-shadow:none}\n#editCat15.order31 button:last-child{color:#784c87;background:#f5e8ff;border-color:#c7a1d3;box-shadow:0 1px #a882bc}\n#editCat15.order31 button[aria-pressed=true]{opacity:1;background:#846194;color:white;box-shadow:none}\n#tools15 .depth31{display:block;color:#26704e;font-size:11px;line-height:1.2;margin-top:2px;font-variant-numeric:tabular-nums}\n#tools15 small:has(.depth31){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#tools15 [data-act=\"layers18\"][aria-pressed=\"true\"]{min-width:51px}\n\n\n/* The approved card has tap targets only over its two illustrated controls. */\n#dialog.nini42{width:min(96vw,calc(60 * var(--viewH)),470px);max-height:none}\n#sheet.daily42{display:block;max-height:none;padding:0;color:#683519;background:transparent;box-shadow:none;border:none;border-radius:0;overflow:visible}\n#sheet.daily42 .cap{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(100%);padding:0;min-height:0;border:none}\n#sheet.daily42 .content{position:relative;display:block;padding:0 0 150%;height:0;overflow:visible}\n.card42{position:absolute;inset:0;filter:drop-shadow(0 10px 13px #35170575)}\n.art42{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;clip-path:url(#cardOutline42);-webkit-clip-path:url(#cardOutline42)}\n.art42:not(.ready){visibility:hidden}\n.alt42{position:absolute;inset:4% 2%;background:linear-gradient(#ffdf91,#fff7dd 64%);border:4px solid #934c29;border-radius:8%;display:flex;align-items:center;flex-direction:column;justify-content:space-evenly;padding:3% 2% 25%;font-size:clamp(14px,4.6vw,23px);line-height:1.38}\n.alt42 img{height:37%;width:auto}\n.alt42 strong{font-size:1.4em}\n.alt42 b{font-size:1.1em}\n.alt42 small{position:absolute;bottom:4%;font-size:.82em}\n.ready+.alt42{display:none}\n#take42,#exit42{position:absolute;border-radius:999px;display:grid;place-items:center}\n#take42{top:77.98%;left:19.4%;width:60.5%;height:10.38%;min-height:42px;background:#ff8952;color:#fffdf3;font-size:clamp(18px,6vw,29px);line-height:1.1;font-weight:1000;border:2px solid #be541f;box-shadow:inset 0 4px #ffc689,0 3px #943818}\n#exit42{right:1.9%;top:3.3%;width:12.7%;height:8.9%;min-width:42px;min-height:42px;background:#fffbdf;font-size:26px;border:2px solid #944916}\n#sheet .ready~#exit42,#sheet .ready~#take42:not(:disabled){background:none;color:transparent;border:none;box-shadow:none}\n#sheet .ready~#take42:not(:disabled):active,#sheet .ready~#exit42:active{background:#92340930}\n#sheet #take42:disabled{opacity:1}\n#hint42{pointer-events:none;position:absolute;left:5%;width:90%;top:57%;padding:.7em .6em;border-radius:1em;color:white;background:#602f20f5;box-shadow:0 3px 12px #5a291e40;font-size:clamp(14px,4vw,17px);line-height:1.5}\n#hint42:empty{display:none}\n#link42{display:flex;align-items:center;gap:7px;padding:6px 11px;width:100%;min-height:43px;background:linear-gradient(110deg,#ffecb3,#fff3d5);border:1.8px solid #d88542;border-radius:15px;box-shadow:0 2px #db995c;margin:10px 0;font-size:15px}\n#link42 img{width:28px;height:28px}\n#link42 span{margin-left:auto;color:#a34119;font-size:13px}\n#link42:disabled{filter:saturate(.56);opacity:.88}\n.fly42{position:fixed;z-index:100;pointer-events:none;width:31px;height:31px;filter:drop-shadow(0 2px 2px #77330ea0)}\n@media(orientation:landscape) and (max-height:500px){#dialog.nini42{width:calc(63 * var(--viewH))}#take42{min-height:32px;font-size:16px}.alt42{font-size:12px}}\n";document.head.appendChild(style);document.body.insertAdjacentHTML("beforeend","\n<button type=\"button\" id=\"age23\" aria-label=\"8 岁以上适龄提示，点击查看说明\" aria-haspopup=\"dialog\" aria-controls=\"guide23\" aria-expanded=\"false\">\n <img src=\"data:image/webp;base64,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\" width=\"864\" height=\"1070\" alt=\"8+ CADPA 适龄提示\" fetchpriority=\"high\">\n</button>\n<dialog id=\"guide23\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"guide23Title\" aria-describedby=\"guide23Lead\">\n <div class=\"ageCard\">\n  <div class=\"ageCap\"><h2 id=\"guide23Title\">适龄提示</h2><button id=\"guide23X\" type=\"button\" aria-label=\"关闭适龄提示\"><svg width=\"19\" height=\"19\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\" aria-hidden=\"true\"><path d=\"m5 5 14 14M19 5 5 19\"/></svg></button></div>\n  <div class=\"ageText\" tabindex=\"0\" role=\"region\" aria-label=\"游戏内容与家长指引\">\n   <div id=\"guide23Lead\"><strong>甜心魔法厨房</strong><p>适合年满 <b>8 周岁</b>的玩家。建议未成年人在家长监护下游玩。</p></div>\n   <h3>和四位甜心开食堂</h3>\n   <p>合成食材，限时上菜。在这款模拟经营游戏里，还可装扮小屋、换装参加甜心宴会。</p>\n   <h3>随机抽取与消费</h3>\n   <p>游戏金币可随机抽取服装和家具，可能重复。钻石用于建房和升级。没有充值或付费购买。</p>\n   <h3>排行榜与隐私</h3>\n   <p>上榜会公开昵称、头像、成就和成绩。全服喜报可能显示昵称，可在设置中关闭。没有自由聊天，请勿用真名或联系方式作昵称。</p>\n   <h3>实名与游戏时间</h3>\n   <p>网络游戏须实名登录。按规定，未成年人仅可在周五、周六、周日和法定节假日 20:00 至 21:00 游玩。</p>\n   <p class=\"ageCaveat\">测试版尚未接入实名验证和限时功能。</p>\n  </div>\n  <div class=\"ageFoot\"><button id=\"guide23Back\" type=\"button\">我知道了</button></div>\n </div>\n</dialog>\n\n<section id=\"opening17\" aria-label=\"甜心魔法厨房开张啦\">\n <div class=\"stage17\" role=\"img\" aria-label=\"美琪煮汤，方块翻煎吐司。小兰和丝丝蹦蹦跳跳地端来蛋糕和三明治。\">\n  <img class=\"back17\" data-graphic=\"diner22\" fetchpriority=\"high\" alt=\"\">\n  <div class=\"sky17\"></div><div class=\"sign17\"></div>\n  <div class=\"haze17\"></div>\n  <div class=\"cook17\">\n   <img class=\"otter17\" data-graphic=\"p1-1\" alt=\"\">\n   <img class=\"boo17\" data-graphic=\"p3-1\" alt=\"\">\n  </div>\n  <div class=\"counter17\">\n   <img class=\"jams17\" data-graphic=\"dec28\" alt=\"\">\n   <img class=\"grain17\" data-graphic=\"dec26\" alt=\"\">\n   <div class=\"heat17\"></div>\n   <div class=\"pot17\"><img data-graphic=\"dec25\" alt=\"\"><b></b><b></b><b></b></div>\n   <div class=\"pan17\">\n    <svg viewBox=\"0 0 250 110\" fill=\"#824329\" stroke=\"#613420\" stroke-width=\"6\" stroke-linejoin=\"round\">\n     <path fill=\"#ad6751\" d=\"M150 62l57-32 15 12-58 35Z\"/>\n     <path fill=\"#d88754\" d=\"M188 36l39-24q17-6 19 13l-3 6-42 25Z\"/>\n     <ellipse cx=\"234\" cy=\"24\" rx=\"4\" ry=\"3\" stroke=\"none\"/>\n     <path d=\"M7 55q12 50 56 50h58q44 0 55-50\" fill=\"#936063\"/>\n     <ellipse fill=\"#58393c\" cx=\"91\" cy=\"55\" rx=\"85\" ry=\"23\"/><ellipse fill=\"#cc8743\" cx=\"91\" cy=\"51\" rx=\"65\" ry=\"13\" stroke-width=\"4\"/>\n     <path d=\"M29 81q12 11 32 12\" stroke=\"#f5c6a0\" stroke-linecap=\"round\" fill=\"none\"/>\n    </svg>\n   </div>\n   <img class=\"toast17\" data-graphic=\"f5\" alt=\"\">\n   <img class=\"berry17\" data-graphic=\"f0\" alt=\"\">\n  </div>\n  <div class=\"floor17\">\n   <div class=\"staff17 left17\"><div class=\"bounce17\"><img data-graphic=\"chef0\" alt=\"\"></div></div>\n   <div class=\"staff17 right17\"><div class=\"bounce17\"><img data-graphic=\"chef2\" alt=\"\"></div></div>\n   <span class=\"chat17 hi17\">上菜啦！</span><span class=\"chat17 yum17\">小心烫～</span>\n  </div>\n  <div class=\"dust17\"></div>\n </div>\n <button id=\"skip17\" type=\"button\" aria-label=\"跳过动画，阅读健康游戏忠告\">跳过 <svg viewBox=\"0 0 18 16\" width=\"15\" height=\"14\" fill=\"currentColor\"><path d=\"M2 2v12L11 8zM11 2v12L18 8z\"/></svg></button>\n</section>\n<section id=\"starting\" inert aria-hidden=\"true\" aria-labelledby=\"adviceHeading\">\n <div class=\"welcome13\">\n  <div class=\"chefs13\" aria-hidden=\"true\">\n   <img data-graphic=\"p0-1\" alt=\"\"><img data-graphic=\"p1-1\" alt=\"\"><img data-graphic=\"p2-1\" alt=\"\"><img data-graphic=\"p3-1\" alt=\"\">\n  </div>\n  <div class=\"advice13\">\n   <h1 id=\"adviceHeading\">健康游戏忠告</h1>\n   <p id=\"adviceCopy\"><span>抵制不良游戏，拒绝盗版游戏。</span><span>注意自我保护，谨防受骗上当。</span><span>适度游戏益脑，沉迷游戏伤身。</span><span>合理安排时间，享受健康生活。</span></p>\n   <button id=\"enterKitchen\" type=\"button\" disabled aria-describedby=\"adviceCopy\">进入游戏</button>\n   <div id=\"slow\" hidden role=\"status\">游戏仍在加载，请稍候或刷新页面重试。</div>\n   <noscript>请用支持 JavaScript 的浏览器打开。</noscript>\n  </div>\n </div>\n</section>\n\n<main id=\"scene\">\n<div id=\"light\" aria-hidden=\"true\"></div>\n<header>\n<button id=\"brand\" aria-label=\"甜心魔法厨房，查看玩法\"><img data-graphic=\"i6\" alt=\"\"><span>甜心<wbr>魔法厨房</span></button>\n<button id=\"village\" aria-label=\"家园和钻石\"><svg class=\"cabin7\" viewBox=\"0 0 72 72\" aria-hidden=\"true\"><g stroke=\"#743d23\" stroke-width=\"3.3\" stroke-linejoin=\"round\"><path fill=\"#ffcf7e\" d=\"M11 31 36 10 61 31V61Q36 67 11 61Z\"/><path fill=\"#aa6b3e\" d=\"M25 63V46a11 11 0 1 1 22 0v17Z\"/><circle cx=\"40\" cy=\"51\" r=\"2\" stroke=\"none\" fill=\"#fff1a1\"/><path fill=\"#f78348\" d=\"M3 32Q9 16 36 7q25 7 33 25Q64 45 53 34q-8 7-17-1-9 8-17 1Q9 43 3 32Z\"/><path fill=\"#ffe391\" d=\"m36 13 3 5 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1Z\" stroke-width=\"2\"/><path fill=\"#a1db52\" d=\"M5 63Q-1 53 8 54q3-12 10-3 9 0 5 11-10 4-18 1Zm44 0q-5-12 3-10 3-13 10-4 13 0 5 13Z\"/></g></svg><b>家园</b><span id=\"walletGems\"></span></button>\n<div id=\"wallet\"><button id=\"purse\" aria-label=\"金币，去抽卡\"><img data-graphic=\"i5\" alt=\"\"><b id=\"gold\"></b></button><button id=\"pause\" aria-label=\"暂停和设置\"><svg viewBox=\"0 0 24 24\" role=\"presentation\"><rect x=\"5\" y=\"4\" rx=\"1.8\" width=\"5\" height=\"16\"/><rect x=\"14\" y=\"4\" rx=\"1.8\" width=\"5\" height=\"16\"/></svg></button></div>\n</header>\n<div id=\"studio\">\n <section id=\"diners\" aria-label=\"客人和订单\"></section>\n <section id=\"rail\">\n   <button id=\"level\" aria-label=\"选择关卡\"><span id=\"map\"></span><svg viewBox=\"0 0 14 10\" aria-hidden=\"true\"><path d=\"M2 2L7 7L12 2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg></button>\n   <button id=\"timer\" aria-label=\"剩余时间和完美奖励\"><img data-graphic=\"i7\" alt=\"\"><span id=\"bar\"><i></i><em></em></span><b id=\"seconds\"></b></button>\n   <button id=\"num\" aria-label=\"查看上菜进度\"><svg aria-hidden=\"true\" viewBox=\"0 0 40 36\"><g stroke=\"#79432b\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"20\" cy=\"5\" r=\"3\" fill=\"#ffb446\"/><path d=\"M4 25C4 2 36 2 36 25\" fill=\"#ffbc52\"/><path d=\"M10 19Q11 15 16 14\" stroke=\"#fffae2\" stroke-width=\"3\"/><path d=\"M2 25h36l-3 5H5Z\" fill=\"#fff3c9\"/></g></svg><span></span></button>\n </section>\n <section id=\"board\" aria-label=\"合成案板\"></section>\n <div id=\"hints\"><div id=\"hint\" aria-live=\"polite\"></div></div>\n <nav aria-label=\"厨房菜单\">\n   <button id=\"ranks\" class=\"circle\"><span><img data-graphic=\"cup\" alt=\"\"></span><b>排行榜</b></button>\n   <button id=\"medals\" class=\"circle\"><span><img data-graphic=\"pins\" alt=\"\"></span><b>成就</b></button>\n   <button id=\"supply\"><img data-graphic=\"i1\" alt=\"\"><b>取食材</b></button>\n   <button id=\"gacha\" class=\"circle\"><span><img data-graphic=\"i2\" alt=\"\"></span><b>抽卡</b></button>\n   <button id=\"closet\" class=\"circle\"><span><img data-graphic=\"i3\" alt=\"\"></span><b>衣橱</b></button>\n </nav>\n</div>\n</main>\n<div id=\"fx\" aria-hidden=\"true\"></div>\n<dialog id=\"dialog\" aria-labelledby=\"heading\"><div id=\"sheet\"></div></dialog>\n<div id=\"snack\" aria-live=\"polite\"></div>\n\n")})();
;

const ageGuide23=(()=>{
 const doc=document,root=doc.documentElement,btn=doc.getElementById('age23'),info=doc.getElementById('guide23');
 const body=info.querySelector('.ageText'),back=doc.getElementById('guide23Back'),x=doc.getElementById('guide23X');
 let onChange=null,open=false;
 const native=typeof info.showModal==='function';
 function toggle(value){
  if(open===value)return;
  open=value;
  root.classList.toggle('read23',value);
  btn.setAttribute('aria-expanded',String(value));
  if(onChange)onChange(value);
 }
 function dismiss(){
  if(!open)return;
  if(native){if(info.open)info.close()}
  else info.removeAttribute('open');
  toggle(false);btn.focus({preventScroll:true});
 }
 btn.onclick=()=>{
  if(open||root.classList.contains('readyGame'))return;
  if(native)info.showModal();
  else {info.classList.add('legacy23');info.setAttribute('open','')}
  toggle(true);body.scrollTop=0;
  x.focus({preventScroll:true})
 };
 x.onclick=back.onclick=dismiss;
 info.oncancel=e=>{e.preventDefault();dismiss()};
 info.onclose=()=>{if(open&&!info.open)toggle(false)};
 info.onclick=e=>{
  if(e.target!==info)return;
  const r=info.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss()
 };
 doc.addEventListener('keydown',e=>{
  if(!open)return;
  if(e.key==='Escape'){e.preventDefault();dismiss()}
  if(e.key==='Tab'){
   if(e.shiftKey&&doc.activeElement===x){e.preventDefault();back.focus()}
   else if(!e.shiftKey&&doc.activeElement===back){e.preventDefault();x.focus()}
  }
 },true);
 return {get open(){return open},listen(fn){onChange=fn}};
})();

setTimeout(function(){
 const kiosk=document.getElementById('opening17'),gate=document.getElementById('starting');
 if(kiosk&&!ageGuide23.open&&!kiosk.classList.contains('live17')){kiosk.remove();gate.removeAttribute('inert');gate.removeAttribute('aria-hidden')}
 if(document.getElementById('enterKitchen').disabled&&!document.documentElement.classList.contains('readyGame'))document.getElementById('slow').hidden=false},4500)
;
const songPaths=["media50/track0-b6557efc40ce.mp3","media50/track1-8151bf714568.mp3","media50/track2-7d44044f14eb.mp3"];const motif={"2":"eco32/reveal-2-2f73406b3962.mp3","3":"eco32/reveal-3-699a30bc93b2.mp3","4":"eco32/reveal-4-ab8dd07bb6c4.mp3"};const samples47=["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/Pz9/f39/v8BAgMDAwMDAwMDAgH//v39/fz8/P39/f7/AQIDAwMDAwMDAwIB//79/f38/Pz9/f3+/gECAwMDAwQDAwMDAgH//v39/f39/f39/f7/AAICAwMDAwMDAwMCAgH//v79/f39/f7+/v8BAQICAgIDAgICAgEB//7+/v7+/v7+/v7//wEBAgICAgICAgICAQH///7+/v7+/v7+//8BAQICAgICAgICAgEBAP///v7+/v7+/v7///8BAQECAgICAgICAQEB///+/v7+/v7///8BAQECAgICAgEBAP////7+/v7+////AQEBAQICAgIBAQEB//////7+/v////8AAQEBAQEBAQEBAQEBAP//////////////AAABAQEBAQEBAQEBAQAA//////////////8AAAEBAQEBAQEBAQEBAP//////////////AAABAQEBAQEBAQEBAAD///////////8AAAABAQEBAQEBAQEAAAAA/////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==","AAECAf79/v78/fv8+/v7+wEBAwQFBggHBwgGBgP9+/v9+/n5+Pn9AwUFBQUDBf79/vn49/f39/j5+f0GCQkJCAkKCwkICAcIBgH59/b19fX19fb3+PoCBgkKCgsMDAoJBAT9/Pz7+Pf29PTz8/Pz8/P09vj7BwkMDhARERISEhEODAkF+vXy8O/v7+7t7u7w8vX4/QYJDQ8SExMUExISEA8NCQL6+gQF/vr5+fv9+vr49fTz8fHx8fT2+Pn39/j6BQIGDA4ODgsLDxEQDQIF9/j28/Tv8evy8PQI+QoLDw4TDhYVDg7w/AoMFwIMD/ISCBET9/nx8vnv7eri6t/l4Nzs3/4T8xwMGCwQIicYJRsdGwsSEP0O5Obr5xXe69Pc8dLm2d3k1+Do7BMcHxofGywqMSIYLCY4KSbv6OvrJvfn3dTj29/j1NXSzsrPy8vLyNbY2tsjQEpSO0RNa1lSQkpXPSXb7ecvydGfrLquvKq1urqkyrLW2sQ0v9USNUM71D8wSkhBMkodND8PWOdI6dMzGD7e5cMnsg3Z2/Ch1LXIxNXMxau+78Q019T1zjJBI1A4Fk8SWEhETUYeRjfpUrkwwtQqycK7v67YqdbNu+y30M7Q8ir4HR7pUAgwOytLPDRbMiw2GTwjMDoXzffO5NLC7MLLuMnBwsW/8sLq0SwW9igsPh5KNE4uOEMjPRNAIPPx6PLFB9sNxM3M19nNFMTjzdYb2g0VHxwXBDAeBjILNf4oLuUf+SEdHuUr2NcP2S3f4xbi3OfpFg7PJOLi79oh4OPzGxgn5CL43CISLg/vGgvcFhYi9tgp5eDpDQbe3h8f4xLW+dLfGgYd4eLb3s0HFQsN1Sfg4u8gJfATJCwVHw8eBwozKCEc7A/f4yoUHeHz7NrR4AXV59UI5s3k3PbgESgeEuktGBsgMjMkMyEq+iofBR74H97pz9nXzdHN5Mvk1tPUzArkJhEoIRImITovNjI4NSooDy/5Ih0b9M/azdXIztPU1Mfa0dfM3Q3yKB4wICEnLzg3PDo3ICIsJh4XJejWztrQxc3Q0cDK09LNz+zn8PsuMCQmLDcwOD9AMicyKikgLCDm3NfezcvL0ca9yc3PxNXd19nwKx0cITMvJjU9Py40NDEZHTAdCd0W2c3O2drGzs/YyNHj5N/VGg8XEC0yHiEmMx4mMDMg7CMU7dkaGuLX3PzU0d0W6NoJGOzY9hsI8xkqGwgKHvvgDxwa5gQP4djdFu308RwN3+4JHxEeKicb9yYjHhAqKRQNDBfZ2dvq3dXf1s/D1tbX2ekW2uYRKiMgNjgzKz4+OC8wNSEfFCT129TQz8LLycvFxMvGzs3k5fUUFikpNjM6Ojg8Oz8zNisnGhAN6O/W0sjJx8LJyNLHy87U1tsXFB0XKy8rLjQ+MC81Oy4jKyAG4hEK49jU18nJ0tvTzNjb19TwFwcJHS4kHiovKRgnLyoWFCEM3twU893c7OPO1+X93ugZGu/mIiMZDikuGRMbJvboCxnx2uvq3c/b5N7Y3xLr4uQeFu4dLS4ZKjAsGCEyKh0TJxfi4vbq0dTc2sjM2dfIyeXi2uIeIfUXKjQsMj1ANCw2Ny0kMC8U3+Pk1cnM0se/wcvIwsjR19TiGyQYHzAzLzZCPjQzNzIlKC0k69/o3s7N19PFxc3Syc3b3djaFR4WHCkuJCs0OzMvMjAnHiooGe/z79zZ3N7RzNDX2NPd4N/X4hEUFhwpIBceKysiKiojCxIV+ezpCOXe2+Pd09nh6N7tEA7s7RwWGR8sKh0eHyAGDxwfC+n25dvV4uTd3uPn2dzk+fX6Gx0dFyQlIyInLSUlJSYU8AoC7eTs5NrU1NXT1tjd29je5e3tFSAjIiUtKy0uMzEqLComFxcW8uXd39bQzM/Ny9DT1NLc4eXwFyQjKCkvLjA0NTMsLyceEhcS4+Df4NLP0dPOzNja29jj5+TqDSQiJCUsKiYqLS4mKSgiFg4S8eXi5+HZ1djX1Nfd4tve5e/t+BweGxonKSYiJyohHSAmGff49+bd5ejg19nd2Nje7Ojk7QsP+xkkJSAiKycgHSYiFRUaF+nl6OPa2ODh3Nrg49zd5Qr9EBshHRciJSUjKSskHBYaCfDw++7f4d/b0tbc29zg7+bi5PgOEB4mKiIjJicjICspIxodFOnk4+nf3t3d19HU1trd6PP18fQWGSAkLzArKSosIiEgIhr59Org1tfY1dPV29fV1dzj5vUZIBsbIiYmKC4uKiYmJBsVEw3q5Ofi3djZ2NbV2eDf3uDs6+wKHSEcIScpJSYrKiQhJiMaCwny4uDi5tvX19jU0tzi5ePvBvsGFyQiIyguKiQnJyAWHR0W9e7r3djW3NrY2tzc19vh6OkMHh8bHSUkJCgvLiknJR8PDA8N7Obo4tnU19fU1N3j4ODn7envFSIjJCkqJR8kKCUhJCMW8u3s4t3e39rW19nW1Njf5Ob4FRcTGCEiJCowLionJiAYGRoZ/e3m3tfU1tXV1dnb2drd5ef0GSQkJSgoJyctLy4pJyIVCvj35+Lg3NfT1dPS09rg4ubr8/ELGiMnKS0qJSQoKiYkJCEN9PPt497g3NnV19fV1trg4ufyDxAUHCEkJywtKykpJiEeIB8S9Ovl3NjZ2dfV1tfX2N3i5ekEFx0gIycnJicsLCooJiAUEAvz5+Xl39nW2NXU1tzh4ufs8vAJGiIkJisrJyQnJyMhIiAU/O3m3tvd3dvY2djW1Nnh5ez8FRQWGyEjJSotLCgmJB8YFRgQ8unl3tfW19fV2Nvc293k6O8JGyAiJCgpJyksLCgmJiAVBvnt4+Dg3dfV1dXT1dvf4eTuAgoTHSMlKCssKycoJyQgHx0R8ern39ra29rX2NnY19zi5+0GFxgYGyElJyosLCglIyAaFhYQ8+nl39jW1tfX2dzd29zh5u8MHSIiIiUnJigrLSomJB4S9PDq5OHh3tbT09TT197j5efv9goVICUnKiwsKCYmJSIgHhsS8uji3Nna29nY2NjW19vi6fQQGBocHyIlKCsuLCknJBwUEhD67urj29XU1NTW2t3d3ODl6vIUHyIkKCooJykrKigoJR0P9e3m4d/f29bU1NPS1tzi4+n0BAoVICUoKy4tKignJiIgHhkJ7Obg2tfY19bV1tfW2N3l6/UVHR4fJCcoKS0uKygmIxsSDwzy5+Tg2tXV1tXW2d7d3uLo6/ITHyMkJykmJCcqKScmIxsJ8Ozm4d/f29bT1NPT1tzj5+4FDxEXICcqLC8vKiclJCAdHBf86OLd2NXX2NfX2NrY2t/o8AsZHyAgIyUnKCssKickIBYMBPbt5uTf2tXU1dXX2t/g4ubu8gcYICQmKSopJycoJiQiIBj87Ofi3Nzd29fW19bW2eDn7PcRFhgdIycoKy4tKSclIRwYFxHz6ePd2NbX19fX2dra3OHq8w4ZHyEiJScnKCorKCQgGxL38O7o4d7d2NTU1tfZ3+Tl5+38DhYfJSgoKSkoJiYnJSIeGg/v5+Th3Nvb29fW19jZ2+Pr9AgTGBkcIigpKy0sKCMhHhgUEgru5N7a1dPV19fY2tzd3uXwChcgJSYmJygoKSorKSQfGAru6unl4d3b19TU1tja3+bp6/EIDxUeJSgoKSknJCQkIx8cGAvs5OHd2tra2dfX19na3+fv+g8YHB4hJigpKisqJyMgHBQNB/Ho4d7a1tXW2Nja3d/g4+v6ERkgJCUmJykoKCgoJB8bFPnr5+Tg3Nva1tTV19nc4+nt8gwUGR0kKSoqKyomIyIhHhoWDe/k39za2drb29nZ2tze5fALEhgcHh4iJigpKiooIh4aFQ0E9u3k3tvY1dXX2drc4OLi5vAJFR8mKCgoKCgnKCkoJB4XDOzk4uDc2dnX1dPV19re5O71CBQaHR8lKSopKikmIR8dGRIO/Ozj39zZ19ja2trb3d/h5vEMFRsgIiIkJicnKCknIh0YEfjv7Oji3dvZ1tbY2tzf5Ojr8AoWGyAlKCgoKCglJCQiHhgR9+ji4N7c2trZ19bX297j6vQGDxYbHiImKSkpKCcjIB0bFg757ubg3Nva2Nnb29zd4OPn7woVGh4iIyMlJicnJiYjHRcS/u7q6OTf3dvY19fa3N/i5+rt9A0WGyAlJycnJyYkIyMgHBYO8+fh3tza2dnZ19bY2t7i7QoTGB0gISQoKywsKigjHhoVDvnw6eLc2djX19jb3N3g5Oft+hIZHiEkJSUmJycmJSMfGhMK8url4+Dc2tnY19jb3eDk6vD3DRcdICQnKSkoKCclIyEdFw/36+Pf3dvZ2NjY19jb3uLo8QsUGR0hIyUnKSkpJyUhHBYQCPPs5uHc2dfW19jb3d/h5OjvCBUcISMlJicnJygoJiMeGRD27enl4d7c2dfW19ja3uLn6/EFEBcdIyYoKSooJiUkIh8cGA/y6OPf3Nva2djX2Nna3ePq8gwWHB4hJSgpKisrKSYjHhcN+O7m4N3a19TT1NXX2t/j5u36DxcfJCcoKSopJyYmIx8bFQnu5+Pg3dva2NfX2Nrc4OXr8QYSGBsfJCcoKCkoJSMiHxsWEPzr5OHe2tna2tnZ2tze4ejyChMaHiAiJSgoKSopJSIeGRIH9O3m4N3a19bW2Nnb3eHj5+8HExkfIyUmJygoJyYlIx8aFQnu6OTg3dzb2dfX2drc4Oft8wkTGBwgJScoKSknJSIgHRgUDfTp49/b2djY2dna293e4unzDRcdICIjJScoKSkpJiEcFgry7Onj3tvZ1tTV19nb4OTo7fcQGB0jJykpKikoJiUkIBsVC/Ho4+Dc2tnZ2Nna3N7h5ez1DBUbHiAjJSYnJyYlIR4bFw/98uvk4N7c2tna29vd4OLk6fEKExkeISIjJSYmJiYlIR0YEfvv6ufi39za2NfY2dze4ubq7/sQFxwhJScnJyclIyIhHhoUC/Dn4uDd29vb2tna297h5+/+DxYbHiAjJigoKCgmIh8bFxEH8+vk39za2NjZ2tvc3+Hl6vQOFhwgIyQlJicnJyYkIBsWDvTr5uPf3NrZ19bX2dve5Orx/RAXGyAkJykpKSgmIyAeGhUM8+ni3tvZ2NjZ2drb3uDl7PsSGB0gIiMlJygoJyUiHRgUDfbt6OPf3Nva2drb3d7h5Onu9xAXHB8iJCQlJSYlJCIfGxQM9u3o5OLf3Nva2dna3eDj6O/3CxMZHSAkJicnJiUjIB4bFxEF8Oji3tzb2trb29vd3+Pn7gcTGBwgIiMlJicnJiUiHRgSCvPs5+Tf3NrZ2dnb3d/i5uvw+xEYHSAkJiYmJiYkIyEfGhMI8enk4d/d29rZ2dna3eHm7fYKERcbHyMmKCgoJiQhHhsYEwnx6ePf3NrZ2dna293f4ubt+REYHSAjJSUmJycmJSIfGRMK8uvm4t/d29ra2tvc3+Pn7vUJERYbHiEkJSUkIyEfHRsXEgjx6uXh397d3dzc3N3f4uft9w0SFhodICIlJiclJCEeGxgVD/zv6OPf3dzb29zd3t/h5enwBRIZHSAiJCQlJSUkIyEdFw747ujk4d/d29nZ2drd4OTp7/sNFBkeIiQmKCcmJSMhHhsXEfru5+Lf3dzb2trb29zf4+jv+g8VGRwgIiQmJyclIyEeGRQPAfDp5ODd2tnZ2drc3uDj5+32DhcdICMlJiYmJiUkIh8aEwPv6eTh393b2dnZ2dvf4+ju+Q4UGB0hJCYnKCclIyAdGhYQ/O7o4+Dd3Nvb29zd3uHk6O74DhUZHB8hIyQlJSQiIR4ZFQ8G8uzn4+Dd3Nvb293f4eTn7PEEERgdICMkJCQkJCMiIR0YEPjt5+Ti4N7c2trZ2t3h5eryBg8VGh4hJCYnJyYkIh8cGRQN9ezm4d7c29ra29zd3+Hl6vEJFBkdICIjJCUlJSQiHxsVD/3x6+fj4N3b2tra3N7h5Ofs8vwPFxwgIyQlJCQjIyEgHRoTBvDp5OHg3t3b29rb3N/j6O75DhQYHCAiJCYnJyUjIR0ZFRAG8erl4N3b29vb3d7g4uXp7/oQGBweICIiIyMjIyEfHBcP/vHs6OXi4N7c3Nzc3uHl6Ozy+w0TGR0gIyQkIyIhIB8dGhYO9ezn4+Hg3t3c3Nzd3+Lm6/MJEhYaHSAiJCUmJSMhHhoVEAn07efj39zb29vc3uDh4+br8gkUGh0gIiMjJCQkIyIfHBYO9+/p5uPg3tzb2tvc3uLm6u/3CxIXHCAiJCUkIyIgHxwaFhD77+nk4d/e3d3d3d7f4eXp8P0QFRkcHiEiJCUlJCIgHBgTDfzx6+bi39zb29zd3uDi5enu9w4WGx8hIyQkJCMjIiAcGBIE8Onl4uDf3dzb29ze4OXq7/gLEhYaHiEjJCQjIiAeHBkVEQnz7Ofj4d/e3t7f4OHi5Ojt9gwUGRsdHyEiIyQkIyEeGRQN/PPt6OTg3dva29ze4OLl6Oz0ChMZHSAiIyMjIyIhIB0ZFAzz6+fk4eDf3t3c3N7g4+ju9gkQFRkcHyIjJCQjIR8cGhYSC/ft5+Pg3t3c3d3e3+Hj5uvzChMYHB4gISIjJCQjIR4aFQ778ezo5OHe3dvb3N7g4uXp7fMIEhccHyIjJCQjIyEgHhsXEQPw6eXi4N/e3dzc3d/i5evxAg8UGRweISMjJCMiIB0aFhAH9O3o5OHf3dzc3t/h4+Xo7PMJEhcbHh8gISIiISEfHRoVEAfz7enm4+Hf3t7e3+Di5enu9AcPFRkcICIjJCMiIR8dGhcSCfLq5eLg3t3d3d3e3+Hk6e/7DhQYHB4gIiMjIyIhHhsXEQr27+vm4+De3d3d3+Di5ejr7/gNFBkdHyEhIiIiISAfHBgTCvTt6ebj4d/e3dzd3+Hk6O30Bg8VGR0gIiQkJCMhIB0bGBMM9u3n4+Hf3t3e3t7f4OPn7PQKEhYaHB4gIiMjIyEfHBgTDfzy7Ojk4N7d3N3e3+Hj5urv9w0UGR0fISIiIiIhIB4cGBIK9O3o5ePh397e3t7g4uXp7vUHDxQYGx4gIiMiISAfHBoXEwz37unl4uDf3t7e3t/h5Ofr8QUQFhodHyEiIyMjIiEeGhUO+/Dr5+Th3t3c3N3e4ePn6/D4DBMYHB8hIiMiIiEgHhsYEw347+rm4+Hf3t7e3t/h5Ofr8QIOFBgbHiAhIyMjIiAeGxcTDfrw6ubi4N7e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"];const thumbMap32={"p0-0":"eco32/rack-p0-0-27f853f3cae3.webp","p0-1":"eco32/rack-p0-1-06200a070436.webp","p0-2":"eco32/rack-p0-2-a188c0683c20.webp","p0-3":"eco32/rack-p0-3-7eff31f9de61.webp","p0-4":"eco32/rack-p0-4-30d5d6a69146.webp","p0-5":"eco32/rack-p0-5-6a806c70405f.webp","p1-0":"eco32/rack-p1-0-f2bfe656f471.webp","p1-1":"eco32/rack-p1-1-ac0bedc0bb41.webp","p1-2":"eco32/rack-p1-2-0006f7cb8553.webp","p1-3":"eco32/rack-p1-3-b686c0404019.webp","p1-4":"eco32/rack-p1-4-a1655ac25d7c.webp","p1-5":"eco32/rack-p1-5-b1fb46ba4c4d.webp","p2-0":"eco32/rack-p2-0-eb3e7c9ac732.webp","p2-1":"eco32/rack-p2-1-85128b358671.webp","p2-2":"eco32/rack-p2-2-ea48c29909f1.webp","p2-3":"eco32/rack-p2-3-3e491232ddfa.webp","p2-4":"eco32/rack-p2-4-22e67b52c534.webp","p2-5":"eco32/rack-p2-5-0a3e812effd0.webp","p3-0":"eco32/rack-p3-0-d6832c5d066d.webp","p3-1":"eco32/rack-p3-1-81e2346cb124.webp","p3-2":"eco32/rack-p3-2-3620c8893ad8.webp","p3-3":"eco32/rack-p3-3-617eb380f8fe.webp","p3-4":"eco32/rack-p3-4-7af555223a92.webp","p3-5":"eco32/rack-p3-5-0056e097ef0e.webp","p0-10":"eco32/rack-p0-10-c90d5d64ec1d.webp","p0-11":"eco32/rack-p0-11-59a14249dacc.webp","p0-12":"eco32/rack-p0-12-15ac2ef56c32.webp","p0-13":"eco32/rack-p0-13-0c8663882ea2.webp","p0-14":"eco32/rack-p0-14-dc0c51ea84b4.webp","p0-15":"eco32/rack-p0-15-c7861a8729eb.webp","p0-16":"eco32/rack-p0-16-944d9dd4c012.webp","p0-17":"eco32/rack-p0-17-2524984ba4c5.webp","p0-18":"eco32/rack-p0-18-2b7548c686e6.webp","p0-19":"eco32/rack-p0-19-d7e2077cfa74.webp","p0-20":"eco32/rack-p0-20-76db5ca20c5e.webp","p0-21":"eco32/rack-p0-21-dc9f6e076275.webp","p0-22":"eco32/rack-p0-22-dda37fd0e4e2.webp","p0-23":"eco32/rack-p0-23-321bea1d0169.webp","p0-24":"eco32/rack-p0-24-0e3ba751d1de.webp","p0-25":"eco32/rack-p0-25-8655432c9a9c.webp","p0-26":"eco32/rack-p0-26-05ae1b553734.webp","p0-27":"eco32/rack-p0-27-0d1125507b3d.webp","p0-6":"eco32/rack-p0-6-3e961cda6631.webp","p0-7":"eco32/rack-p0-7-46a49dacaaa1.webp","p0-8":"eco32/rack-p0-8-175129ca0f71.webp","p0-9":"eco32/rack-p0-9-c8d9901b8c59.webp","p1-10":"eco32/rack-p1-10-6b189de1f94b.webp","p1-11":"eco32/rack-p1-11-016ba10b54c7.webp","p1-12":"eco32/rack-p1-12-ecb63190d011.webp","p1-13":"eco32/rack-p1-13-7793c374bfa7.webp","p1-14":"eco32/rack-p1-14-64415df22a72.webp","p1-15":"eco32/rack-p1-15-a1ed89fde72e.webp","p1-16":"eco32/rack-p1-16-ed447e85ddea.webp","p1-17":"eco32/rack-p1-17-edf7270e4312.webp","p1-18":"eco32/rack-p1-18-4cb9a9c9959d.webp","p1-19":"eco32/rack-p1-19-0b2689987cbc.webp","p1-20":"eco32/rack-p1-20-de83ca8cea2d.webp","p1-21":"eco32/rack-p1-21-afd4b5a94a2b.webp","p1-22":"eco32/rack-p1-22-8a68915d8183.webp","p1-23":"eco32/rack-p1-23-e562daf414b6.webp","p1-24":"eco32/rack-p1-24-07d001a71cf4.webp","p1-25":"eco32/rack-p1-25-dcd4cbcd9d9c.webp","p1-26":"eco32/rack-p1-26-1a1c1e98d738.webp","p1-27":"eco32/rack-p1-27-6bb624406bce.webp","p1-28":"eco32/rack-p1-28-cccce661a007.webp","p1-6":"eco32/rack-p1-6-c753752b9173.webp","p1-7":"eco32/rack-p1-7-9ddac6519a8e.webp","p1-8":"eco32/rack-p1-8-9ae8cc250e2f.webp","p1-9":"eco32/rack-p1-9-32861c509f57.webp","p2-10":"eco32/rack-p2-10-a6bebbecab2e.webp","p2-11":"eco32/rack-p2-11-919b3a0f4172.webp","p2-12":"eco32/rack-p2-12-e2485b479409.webp","p2-13":"eco32/rack-p2-13-5c9c822da178.webp","p2-14":"eco32/rack-p2-14-147fb2c2db8e.webp","p2-15":"eco32/rack-p2-15-e1625bf27698.webp","p2-16":"eco32/rack-p2-16-92f145da4fc3.webp","p2-17":"eco32/rack-p2-17-7a2bbec50919.webp","p2-18":"eco32/rack-p2-18-ea0f6f1b66f2.webp","p2-19":"eco32/rack-p2-19-655386ba221e.webp","p2-20":"eco32/rack-p2-20-14fa24d4273e.webp","p2-21":"eco32/rack-p2-21-b799f9703774.webp","p2-22":"eco32/rack-p2-22-1068f18f95d4.webp","p2-23":"eco32/rack-p2-23-f932d34f063b.webp","p2-24":"eco32/rack-p2-24-f39792c3a0a4.webp","p2-25":"eco32/rack-p2-25-297696bd8992.webp","p2-26":"eco32/rack-p2-26-6954c790b2f0.webp","p2-27":"eco32/rack-p2-27-84542bb529a7.webp","p2-6":"eco32/rack-p2-6-e25b5ed31dfc.webp","p2-7":"eco32/rack-p2-7-a03511be5998.webp","p2-8":"eco32/rack-p2-8-f63bc857dfda.webp","p2-9":"eco32/rack-p2-9-d5a81b67cfe6.webp","p3-10":"eco32/rack-p3-10-d4cb7ade033f.webp","p3-11":"eco32/rack-p3-11-f7ba56e28888.webp","p3-12":"eco32/rack-p3-12-6380df1151d5.webp","p3-13":"eco32/rack-p3-13-4a71504c6240.webp","p3-14":"eco32/rack-p3-14-9d2c9decf03f.webp","p3-15":"eco32/rack-p3-15-e9665870323b.webp","p3-16":"eco32/rack-p3-16-48cbf7944978.webp","p3-17":"eco32/rack-p3-17-bc7ef1f62f1f.webp","p3-18":"eco32/rack-p3-18-1989cf1b4a75.webp","p3-19":"eco32/rack-p3-19-616d31fceb61.webp","p3-20":"eco32/rack-p3-20-2d2163126478.webp","p3-21":"eco32/rack-p3-21-4d17b45f8498.webp","p3-22":"eco32/rack-p3-22-9ccb61372d39.webp","p3-23":"eco32/rack-p3-23-12f2b47cad9f.webp","p3-24":"eco32/rack-p3-24-302ccac4cdce.webp","p3-25":"eco32/rack-p3-25-fc78f58eb4a8.webp","p3-26":"eco32/rack-p3-26-e0af41b1a331.webp","p3-27":"eco32/rack-p3-27-c74b2f9b8452.webp","p3-28":"eco32/rack-p3-28-2da5b9eaeee0.webp","p3-6":"eco32/rack-p3-6-669aefafa035.webp","p3-7":"eco32/rack-p3-7-febba25558b1.webp","p3-8":"eco32/rack-p3-8-4bd6a1e826a3.webp","p3-9":"eco32/rack-p3-9-580828f12e89.webp","p0-28":"eco32/rack-p0-28-b4f116a202dc.webp","p0-29":"eco32/rack-p0-29-2b8b7666d892.webp","p0-30":"eco32/rack-p0-30-ede8656ff76d.webp","p0-31":"eco32/rack-p0-31-19b60f8a1623.webp","p0-32":"eco32/rack-p0-32-b6a4e84e0773.webp","p1-29":"eco32/rack-p1-29-00c3342425b0.webp","p1-30":"eco32/rack-p1-30-862c44f807d7.webp","p1-31":"eco32/rack-p1-31-0283e71e038c.webp","p1-32":"eco32/rack-p1-32-c8b2f4934867.webp","p1-33":"eco32/rack-p1-33-5f3c46d9cf42.webp","p2-28":"eco32/rack-p2-28-dec06532faec.webp","p2-29":"eco32/rack-p2-29-e2cc2915d0c5.webp","p2-30":"eco32/rack-p2-30-38851b39619c.webp","p2-31":"eco32/rack-p2-31-4e1a1fd2526d.webp","p2-32":"eco32/rack-p2-32-94483895ae38.webp","p3-29":"eco32/rack-p3-29-61bf7c5c07bf.webp","p3-30":"eco32/rack-p3-30-a18af7dcf08c.webp","p3-31":"eco32/rack-p3-31-7d010331d972.webp","p3-32":"eco32/rack-p3-32-b34b040628d5.webp","p3-33":"eco32/rack-p3-33-e65b26d9a583.webp","p0-33":"eco32/rack-p0-33-334c0cd5d827.webp","p1-34":"eco32/rack-p1-34-a3071fa6b32b.webp","p2-33":"eco32/rack-p2-33-70433657350c.webp","p3-34":"eco32/rack-p3-34-94603823d272.webp","p0-34":"eco32/rack-p0-34-0066676c66ec.webp","p1-35":"eco32/rack-p1-35-f56f881f787f.webp","p2-34":"eco32/rack-p2-34-7053dfa39785.webp","p3-35":"eco32/rack-p3-35-4c26c70c7b0e.webp","p0-35":"eco32/rack-p0-35-b65f1213fce7.webp","p1-36":"eco32/rack-p1-36-68e51ffb883f.webp","p2-35":"eco32/rack-p2-35-a2918f74cd35.webp","p3-36":"eco32/rack-p3-36-1417422a7834.webp","p0-36":"eco32/rack-p0-36-7c7b753202a4.webp","p1-37":"eco32/rack-p1-37-53ad71e51145.webp","p2-36":"eco32/rack-p2-36-91b88e55da12.webp","p3-37":"eco32/rack-p3-37-d724ba2c3e99.webp","p0-37":"eco32/rack-p0-37-e883208fd3b5.webp","p1-38":"eco32/rack-p1-38-b11b60884d9e.webp","p2-37":"eco32/rack-p2-37-fc76ae66474f.webp","p1-39":"eco32/rack-p1-39-e795bde8d9fe.webp","p2-38":"eco32/rack-p2-38-5aaa7f997be0.webp","p0-38":"eco32/rack-p0-38-d4e838ccd6dc.webp","p3-38":"eco32/rack-p3-38-5cf4888b5cbd.webp","p2-39":"eco32/rack-p2-39-a1b72c2f033c.webp","p0-39":"eco32/rack-p0-39-180117cae5f6.webp","p1-40":"eco32/rack-p1-40-d0c843822ba2.webp","p2-40":"eco32/rack-p2-40-517ad69c5e04.webp","p3-39":"eco32/rack-p3-39-9f5e1d868000.webp","p1-41":"eco32/rack-p1-41-2c5e70047125.webp","p0-40":"eco32/rack-p0-40-76fbb69d2749.webp","p1-42":"eco32/rack-p1-42-b1efddd6a811.webp","p2-41":"eco32/rack-p2-41-957d16607583.webp","p3-40":"eco32/rack-p3-40-dcdaaf8bc836.webp","p0-41":"eco32/rack-p0-41-665b362f0df5.webp","p1-43":"eco32/rack-p1-43-2307c7b27e12.webp","p2-42":"eco32/rack-p2-42-ae5d8a85dc14.webp","p3-41":"eco32/rack-p3-41-ee22e66f6759.webp","p0-42":"eco32/rack-p0-42-6f08334b0853.webp","p1-44":"eco32/rack-p1-44-555a9e103f69.webp","p2-43":"eco32/rack-p2-43-29522426142a.webp","p3-42":"eco32/rack-p3-42-6cb41f933bac.webp","p0-43":"eco32/rack-p0-43-bc4b04b6bf98.webp","p1-45":"eco32/rack-p1-45-7793e5b21444.webp","p2-44":"eco32/rack-p2-44-c7dbfa6b7619.webp","p3-43":"eco32/rack-p3-43-48e0dd4e47c4.webp","p0-44":"eco32/rack-p0-44-648a4377827b.webp","p1-46":"eco32/rack-p1-46-9f9cf2ad9cea.webp","p2-45":"eco32/rack-p2-45-23c849b6712d.webp","p3-44":"eco32/rack-p3-44-2f8fe75ae37f.webp","p0-45":"eco32/rack-p0-45-58b504af04eb.webp","p1-47":"eco32/rack-p1-47-dbfed2f3805d.webp","p2-46":"eco32/rack-p2-46-d29fa1f4eb1b.webp","p3-45":"eco32/rack-p3-45-5226a56a47a2.webp","p0-46":"eco32/rack-p0-46-7d7fe1208fd3.webp","p1-48":"eco32/rack-p1-48-ffca0a059e28.webp","p2-47":"eco32/rack-p2-47-51354a939eac.webp","p3-46":"eco32/rack-p3-46-463ba6410d8f.webp","p0-47":"eco32/rack-p0-47-2dbb871b8e5d.webp","p1-49":"eco32/rack-p1-49-f7d2ace85cb9.webp","p2-48":"eco32/rack-p2-48-14b96c74e085.webp","p3-47":"eco32/rack-p3-47-14caffb0ee33.webp","p0-48":"eco32/rack-p0-48-64672cdea6fd.webp","p1-50":"eco32/rack-p1-50-a3612bcfee9b.webp","p2-49":"eco32/rack-p2-49-a33cd57d772b.webp","p3-48":"eco32/rack-p3-48-b4322da0a407.webp","p0-49":"eco32/rack-p0-49-72b1ab2fa73c.webp","p1-51":"eco32/rack-p1-51-3dc18ddd336b.webp","p2-50":"eco32/rack-p2-50-8ef23f4b3477.webp","p3-49":"eco32/rack-p3-49-12291bfcc00a.webp","p0-50":"eco32/rack-p0-50-06f8b39149ff.webp","p1-52":"eco32/rack-p1-52-ed734f6e5cb6.webp","p2-51":"eco32/rack-p2-51-66ed88467f1a.webp","p3-50":"eco32/rack-p3-50-d0ffc011fce1.webp","p0-51":"eco32/rack-p0-51-a6bc513d5b19.webp","p1-53":"eco32/rack-p1-53-eccfcc6aef15.webp","p2-52":"eco32/rack-p2-52-c6bd01c1d7ea.webp","p3-51":"eco32/rack-p3-51-09a97843185b.webp","p0-52":"eco32/rack-p0-52-fee8a459db7f.webp","p1-54":"eco32/rack-p1-54-f2ef5c5d4d38.webp","p2-53":"eco32/rack-p2-53-104bea2687a4.webp","p3-52":"eco32/rack-p3-52-e98b73db4e44.webp","p0-53":"eco32/rack-p0-53-ae244d2a96ee.webp","p1-55":"eco32/rack-p1-55-27d84e21bbab.webp","p2-54":"eco32/rack-p2-54-9447f2945c24.webp","p3-53":"eco32/rack-p3-53-9814934a29ba.webp","p0-54":"eco32/rack-p0-54-532b00158a92.webp","p1-56":"eco32/rack-p1-56-f24e1ec4f097.webp","p2-55":"eco32/rack-p2-55-45f2b63348ea.webp","p3-54":"eco32/rack-p3-54-d46a1f2645e2.webp","p0-55":"eco32/rack-p0-55-af2a8000e8a6.webp","p1-57":"eco32/rack-p1-57-62b8ae4a735b.webp","p2-56":"eco32/rack-p2-56-de539b973b49.webp","p3-55":"eco32/rack-p3-55-1e74cb7b9d23.webp","p0-56":"eco32/rack-p0-56-867cefca4fad.webp","p1-58":"eco32/rack-p1-58-2aa699327de8.webp","p2-57":"eco32/rack-p2-57-0975fd120917.webp","p3-56":"eco32/rack-p3-56-d4146bda75b8.webp","p0-57":"eco32/rack-p0-57-a3b4a2a0ebc2.webp","p1-59":"eco32/rack-p1-59-d50952bbf51e.webp","p2-58":"eco32/rack-p2-58-4e5d91bd5002.webp","p3-57":"eco32/rack-p3-57-e61a4f452a26.webp","p0-58":"eco32/rack-p0-58-dc628111297b.webp","p1-60":"eco32/rack-p1-60-25e8914cca84.webp","p2-59":"eco32/rack-p2-59-27254819d752.webp","p3-58":"eco32/rack-p3-58-28a4d64a8a29.webp","p0-59":"eco32/rack-p0-59-e4da179bc787.webp","p1-61":"eco32/rack-p1-61-7921c1cbc930.webp","p2-60":"eco32/rack-p2-60-104bcdbb9838.webp","p3-59":"eco32/rack-p3-59-d8436cf67d8c.webp","p0-60":"eco32/rack-p0-60-85f921deac57.webp","p1-62":"eco32/rack-p1-62-4a1283899ae3.webp","p2-61":"eco32/rack-p2-61-ce5c635f38a4.webp","p3-60":"eco32/rack-p3-60-97f991e5865c.webp","p0-61":"eco32/rack-p0-61-97bab8812a33.webp","p1-63":"eco32/rack-p1-63-ab65f4c58892.webp","p2-62":"eco32/rack-p2-62-b96314c3d9dd.webp","p3-61":"eco32/rack-p3-61-f718b4a849ec.webp","p0-62":"eco32/rack-p0-62-cf2ed34d3003.webp","p1-64":"eco32/rack-p1-64-ebc848080351.webp","p2-63":"eco32/rack-p2-63-166eed0a5f8e.webp","p3-62":"eco32/rack-p3-62-798280ad727c.webp","p0-63":"eco32/rack-p0-63-668ecc8a1e7e.webp","p1-65":"eco32/rack-p1-65-2053d68afbf2.webp","p2-64":"eco32/rack-p2-64-4585134f8c0e.webp","p3-63":"eco32/rack-p3-63-67cd323ff583.webp","p0-64":"eco32/rack-p0-64-70e1c92aec1e.webp","p1-66":"eco32/rack-p1-66-b39f2ea38947.webp","p2-65":"eco32/rack-p2-65-0379eb4d21eb.webp","p3-64":"eco32/rack-p3-64-a8df14349bec.webp","p0-65":"eco32/rack-p0-65-f0d284128901.webp","p1-67":"eco32/rack-p1-67-2233f2c36d2c.webp","p2-66":"eco32/rack-p2-66-6fef835aa519.webp","p3-65":"eco32/rack-p3-65-196dd8b3b2aa.webp","p0-66":"eco32/rack-p0-66-798b95ef42c1.webp","p1-68":"eco32/rack-p1-68-efad02c01697.webp"};const standalone=false;const artMap={"diner22":"media50/diner22-e809001b8cbc.webp","event16feast":"media50/event16feast-48ec59682008.webp","event16ghost":"media50/event16ghost-05b928a7edc0.webp","event16ice":"media50/event16ice-b2393fbc86a1.webp","event16luck":"media50/event16luck-db9bccedf492.webp","event16rain":"media50/event16rain-090f80a27ad1.webp","event16welcome":"media50/event16welcome-c6ce6c67b27f.webp","f0":"eco32/f0-072a044a8ee7.webp","f1":"eco32/f1-35094dfafa9d.webp","f10":"eco32/f10-bde461d2d98b.webp","f11":"eco32/f11-c24ec2c38410.webp","f12":"eco32/f12-e1dd4bc9147f.webp","f13":"eco32/f13-806f2b8a770a.webp","f14":"eco32/f14-ec462472e546.webp","f15":"eco32/f15-f28c3d26c2dc.webp","f2":"eco32/f2-720b2437828e.webp","f3":"eco32/f3-98f7a5050a1b.webp","f4":"eco32/f4-d00d3cb1f734.webp","f5":"eco32/f5-35ddd95c7a52.webp","f6":"eco32/f6-bf38155643d9.webp","f7":"eco32/f7-d8f9937b5ef9.webp","f8":"eco32/f8-433ceda212dc.webp","f9":"eco32/f9-853bf3c558b1.webp","i0":"media50/i0-3186d549c519.webp","i1":"eco32/i1-cced3dc48f99.webp","i2":"media50/i2-ec4a274f81d0.webp","i3":"eco32/i3-6a70aaee0c7f.webp","i4":"eco32/i4-fc274ee9ec9a.webp","i5":"eco32/i5-d7aee461a0a5.webp","i6":"eco32/i6-6ce4f244b794.webp","i7":"eco32/i7-56d06e83d4df.webp","i8":"eco32/i8-718818a04100.webp","kitchen":"media50/kitchen-e2d94446b43e.webp","p0-0":"media50/p0-0-0e159476b141.webp","p0-1":"media50/p0-1-bca149dce508.webp","p0-2":"eco32/p0-2-0a78a1a37179.webp","p0-3":"eco32/p0-3-9535b126bdc0.webp","p0-4":"eco32/p0-4-95e7ecc693f2.webp","p0-5":"eco32/p0-5-1445de827cea.webp","p1-0":"media50/p1-0-55e518b9755b.webp","p1-1":"eco32/p1-1-69a04ad5f022.webp","p1-2":"eco32/p1-2-fc846c5a48ac.webp","p1-3":"eco32/p1-3-d8af0f40a1a0.webp","p1-4":"eco32/p1-4-68a712f3f03b.webp","p1-5":"eco32/p1-5-72369bd8935b.webp","p2-0":"eco32/p2-0-3ea67d5f2497.webp","p2-1":"eco32/p2-1-7890a59b65c4.webp","p2-2":"eco32/p2-2-39cbe4aad802.webp","p2-3":"eco32/p2-3-18b5090f3367.webp","p2-4":"eco32/p2-4-e0e2e2127359.webp","p2-5":"eco32/p2-5-69e55969ba79.webp","p3-0":"eco32/p3-0-30a7db932d94.webp","p3-1":"media50/p3-1-ac8b7f6964cb.webp","p3-2":"eco32/p3-2-282f9de953d7.webp","p3-3":"eco32/p3-3-1fae832fe157.webp","p3-4":"eco32/p3-4-f082635869a8.webp","p3-5":"eco32/p3-5-9ede93377299.webp","bandit":"media50/bandit-0e6bf8bc0ce9.webp","cactus":"media50/cactus-dc3a6cc9b5eb.webp","chef0":"media50/chef0-d3d515731d5b.webp","chef1":"media50/chef1-3e789a81d6ac.webp","chef2":"media50/chef2-5467bbaeabec.webp","letter":"media50/letter-38ffc42747df.webp","p0-10":"festival3/p0-10.webp","p0-11":"festival3/p0-11.webp","p0-12":"festival3/p0-12.webp","p0-13":"festival3/p0-13.webp","p0-14":"festival3/p0-14.webp","p0-15":"festival3/p0-15.webp","p0-16":"festival3/p0-16.webp","p0-17":"festival3/p0-17.webp","p0-18":"festival3/p0-18.webp","p0-19":"festival3/p0-19.webp","p0-20":"festival3/p0-20.webp","p0-21":"festival3/p0-21.webp","p0-22":"festival3/p0-22.webp","p0-23":"festival3/p0-23.webp","p0-24":"festival3/p0-24.webp","p0-25":"festival3/p0-25.webp","p0-26":"festival3/p0-26.webp","p0-27":"festival3/p0-27.webp","p0-6":"festival3/p0-6.webp","p0-7":"festival3/p0-7.webp","p0-8":"festival3/p0-8.webp","p0-9":"festival3/p0-9.webp","p1-10":"festival3/p1-10.webp","p1-11":"festival3/p1-11.webp","p1-12":"festival3/p1-12.webp","p1-13":"festival3/p1-13.webp","p1-14":"festival3/p1-14.webp","p1-15":"festival3/p1-15.webp","p1-16":"festival3/p1-16.webp","p1-17":"festival3/p1-17.webp","p1-18":"festival3/p1-18.webp","p1-19":"festival3/p1-19.webp","p1-20":"festival3/p1-20.webp","p1-21":"festival3/p1-21.webp","p1-22":"festival3/p1-22.webp","p1-23":"festival3/p1-23.webp","p1-24":"festival3/p1-24.webp","p1-25":"festival3/p1-25.webp","p1-26":"festival3/p1-26.webp","p1-27":"festival3/p1-27.webp","p1-28":"festival3/p1-28.webp","p1-6":"festival3/p1-6.webp","p1-7":"festival3/p1-7.webp","p1-8":"festival3/p1-8.webp","p1-9":"festival3/p1-9.webp","p2-10":"festival3/p2-10.webp","p2-11":"festival3/p2-11.webp","p2-12":"festival3/p2-12.webp","p2-13":"festival3/p2-13.webp","p2-14":"festival3/p2-14.webp","p2-15":"festival3/p2-15.webp","p2-16":"festival3/p2-16.webp","p2-17":"festival3/p2-17.webp","p2-18":"festival3/p2-18.webp","p2-19":"festival3/p2-19.webp","p2-20":"festival3/p2-20.webp","p2-21":"festival3/p2-21.webp","p2-22":"festival3/p2-22.webp","p2-23":"festival3/p2-23.webp","p2-24":"festival3/p2-24.webp","p2-25":"festival3/p2-25.webp","p2-26":"festival3/p2-26.webp","p2-27":"festival3/p2-27.webp","p2-6":"festival3/p2-6.webp","p2-7":"festival3/p2-7.webp","p2-8":"festival3/p2-8.webp","p2-9":"festival3/p2-9.webp","p3-10":"festival3/p3-10.webp","p3-11":"festival3/p3-11.webp","p3-12":"festival3/p3-12.webp","p3-13":"festival3/p3-13.webp","p3-14":"festival3/p3-14.webp","p3-15":"festival3/p3-15.webp","p3-16":"festival3/p3-16.webp","p3-17":"festival3/p3-17.webp","p3-18":"festival3/p3-18.webp","p3-19":"festival3/p3-19.webp","p3-20":"festival3/p3-20.webp","p3-21":"festival3/p3-21.webp","p3-22":"festival3/p3-22.webp","p3-23":"festival3/p3-23.webp","p3-24":"festival3/p3-24.webp","p3-25":"festival3/p3-25.webp","p3-26":"festival3/p3-26.webp","p3-27":"festival3/p3-27.webp","p3-28":"media50/p3-28-2b59ff3a7ed1.webp","p3-6":"festival3/p3-6.webp","p3-7":"festival3/p3-7.webp","p3-8":"festival3/p3-8.webp","p3-9":"festival3/p3-9.webp","party":"eco32/party-dc65f3e9576d.webp","raccoon":"media50/raccoon-3d32cabb613d.webp","rag0":"media50/rag0-c438a718f60a.webp","rag1":"media50/rag1-bbce2121de0b.webp","rag2":"media50/rag2-c0b658957c20.webp","sack":"media50/sack-e931b336c799.webp","snail":"media50/snail-a94b78c1912a.webp","sorry":"media50/sorry-4e8fb41f06e0.webp","cup":"media50/cup-c98fe38c303f.webp","med0":"community4/med0.webp","med1":"community4/med1.webp","med2":"community4/med2.webp","med3":"community4/med3.webp","nini":"media50/nini-9c24edba194d.webp","pins":"media50/pins-96724123a199.webp","theatre2":"media50/theatre2-bffb9aeec8c7.webp","theatre3":"media50/theatre3-c4567f70e8ba.webp","theatre4":"media50/theatre4-e2917da294af.webp","glade":"media50/glade-d7cb70890123.webp","lot0v1":"home151/lot0v1.webp","lot0v2":"home151/lot0v2.webp","lot0v3":"home151/lot0v3.webp","lot0v4":"home151/lot0v4.webp","lot0v5":"home151/lot0v5.webp","lot1v1":"home151/lot1v1.webp","lot1v2":"home151/lot1v2.webp","lot1v3":"home151/lot1v3.webp","lot1v4":"home151/lot1v4.webp","lot1v5":"home151/lot1v5.webp","lot2v1":"home151/lot2v1.webp","lot2v2":"home151/lot2v2.webp","lot2v3":"home151/lot2v3.webp","lot2v4":"home151/lot2v4.webp","lot2v5":"home151/lot2v5.webp","lot3v1":"home151/lot3v1.webp","lot3v2":"home151/lot3v2.webp","lot3v3":"home151/lot3v3.webp","lot3v4":"home151/lot3v4.webp","lot3v5":"home151/lot3v5.webp","p0-28":"guofeng11/p0-28.webp","p0-29":"guofeng11/p0-29.webp","p0-30":"guofeng11/p0-30.webp","p0-31":"guofeng11/p0-31.webp","p0-32":"guofeng11/p0-32.webp","p1-29":"guofeng11/p1-29.webp","p1-30":"guofeng11/p1-30.webp","p1-31":"guofeng11/p1-31.webp","p1-32":"guofeng11/p1-32.webp","p1-33":"guofeng11/p1-33.webp","p2-28":"guofeng11/p2-28.webp","p2-29":"guofeng11/p2-29.webp","p2-30":"guofeng11/p2-30.webp","p2-31":"guofeng11/p2-31.webp","p2-32":"guofeng11/p2-32.webp","p3-29":"guofeng11/p3-29.webp","p3-30":"guofeng11/p3-30.webp","p3-31":"guofeng11/p3-31.webp","p3-32":"guofeng11/p3-32.webp","p3-33":"guofeng11/p3-33.webp","judge0":"media50/judge0-0369aa8d8d79.webp","judge1":"media50/judge1-1b3127465b3d.webp","judge2":"media50/judge2-7ac96195fb0e.webp","dec91":"home151/dec91.webp","dec0":"home151/dec0.webp","dec95":"home151/dec95.webp","dec82":"home151/dec82.webp","dec79":"home151/dec79.webp","dec35":"home151/dec35.webp","dec78":"home151/dec78.webp","dec49":"home151/dec49.webp","dec47":"home151/dec47.webp","room1v4":"media50/room1v4-d9f28c179e54.webp","dec6":"home151/dec6.webp","dec29":"home151/dec29.webp","room0v4":"media50/room0v4-7fa3e810e1b8.webp","dec5":"home151/dec5.webp","room2v4":"media50/room2v4-58a1e921cea2.webp","dec4":"home151/dec4.webp","dec50":"home151/dec50.webp","dec60":"home151/dec60.webp","room0v5":"media50/room0v5-40cb3f46a23c.webp","dec69":"home151/dec69.webp","dec90":"home151/dec90.webp","dec8":"home151/dec8.webp","room3v2":"media50/room3v2-dbd5ed8ccd38.webp","dec88":"home151/dec88.webp","dec65":"home151/dec65.webp","dec61":"home151/dec61.webp","dec20":"home151/dec20.webp","room2v1":"media50/room2v1-59cd4e04c4fe.webp","dec45":"home151/dec45.webp","mail0":"home151/mail0.webp","room1v3":"media50/room1v3-758d6171bae3.webp","dec67":"home151/dec67.webp","dec76":"home151/dec76.webp","room0v3":"media50/room0v3-60bbcf0622f9.webp","dec13":"home151/dec13.webp","dec18":"home151/dec18.webp","dec31":"home151/dec31.webp","dec38":"home151/dec38.webp","dec22":"home151/dec22.webp","dec63":"home151/dec63.webp","dec98":"home151/dec98.webp","room1v2":"media50/room1v2-447612be19ba.webp","dec53":"home151/dec53.webp","dec2":"home151/dec2.webp","dec7":"home151/dec7.webp","dec89":"home151/dec89.webp","dec10":"home151/dec10.webp","dec86":"home151/dec86.webp","dec80":"home151/dec80.webp","room0v1":"media50/room0v1-71948f20c419.webp","room3v4":"media50/room3v4-d102b9fcf74e.webp","dec14":"home151/dec14.webp","dec54":"home151/dec54.webp","dec16":"home151/dec16.webp","dec48":"home151/dec48.webp","dec3":"home151/dec3.webp","dec72":"home151/dec72.webp","room3v5":"media50/room3v5-381391beb8cd.webp","dec68":"home151/dec68.webp","room3v1":"media50/room3v1-e9f88900393f.webp","dec75":"home151/dec75.webp","dec42":"home151/dec42.webp","dec37":"home151/dec37.webp","dec15":"home151/dec15.webp","dec74":"home151/dec74.webp","dec87":"home151/dec87.webp","dec94":"home151/dec94.webp","dec70":"home151/dec70.webp","mail3":"home151/mail3.webp","dec84":"home151/dec84.webp","dec62":"home151/dec62.webp","dec83":"home151/dec83.webp","room2v2":"media50/room2v2-58d5a0684ee2.webp","room2v5":"media50/room2v5-4c2bff8c088e.webp","dec26":"media50/dec26-54002b6a501b.webp","dec92":"home151/dec92.webp","dec23":"home151/dec23.webp","dec34":"home151/dec34.webp","room2v3":"media50/room2v3-0a3536f82535.webp","dec55":"home151/dec55.webp","dec33":"home151/dec33.webp","dec12":"home151/dec12.webp","room3v3":"media50/room3v3-9d8812e594f8.webp","dec58":"home151/dec58.webp","dec21":"home151/dec21.webp","dec44":"home151/dec44.webp","dec73":"home151/dec73.webp","dec25":"media50/dec25-d1037b915ed4.webp","dec81":"home151/dec81.webp","dec77":"home151/dec77.webp","dec59":"home151/dec59.webp","dec99":"home151/dec99.webp","dec32":"home151/dec32.webp","dec28":"media50/dec28-3d39b10be4ea.webp","dec64":"home151/dec64.webp","dec24":"home151/dec24.webp","dec30":"home151/dec30.webp","dec96":"home151/dec96.webp","dec9":"home151/dec9.webp","dec97":"home151/dec97.webp","dec36":"home151/dec36.webp","dec27":"home151/dec27.webp","dec85":"home151/dec85.webp","dec19":"home151/dec19.webp","dec41":"home151/dec41.webp","room0v2":"media50/room0v2-ac4104f7b28b.webp","dec56":"home151/dec56.webp","dec52":"home151/dec52.webp","dec71":"home151/dec71.webp","dec46":"home151/dec46.webp","mail1":"home151/mail1.webp","dec51":"home151/dec51.webp","room1v1":"media50/room1v1-d823dc142b9f.webp","room1v5":"media50/room1v5-34b10dd57b18.webp","dec39":"home151/dec39.webp","dec57":"home151/dec57.webp","dec40":"home151/dec40.webp","dec93":"home151/dec93.webp","dec43":"home151/dec43.webp","dec17":"home151/dec17.webp","mail2":"home151/mail2.webp","dec11":"home151/dec11.webp","dec1":"home151/dec1.webp","dec66":"home151/dec66.webp","mA0":"media50/mA0-fadc53bbe784.webp","mA1":"media50/mA1-a92706d90bd5.webp","mA10":"media50/mA10-19292adcfa8e.webp","mA11":"media50/mA11-0fde74cc2003.webp","mA12":"media50/mA12-86743cecdeea.webp","mA13":"media50/mA13-65530ccb184e.webp","mA14":"media50/mA14-07055714b655.webp","mA15":"media50/mA15-7477659d7444.webp","mA2":"media50/mA2-55bb2c565ed9.webp","mA3":"media50/mA3-2a4647c64b01.webp","mA4":"media50/mA4-5bc04b627402.webp","mA5":"media50/mA5-6b7d63b62c45.webp","mA6":"media50/mA6-f3cf0825d15f.webp","mA7":"media50/mA7-179e6be59637.webp","mA8":"media50/mA8-ce49020cf71c.webp","mA9":"media50/mA9-8ef6361f3b97.webp","mB0":"media50/mB0-bf5ea8c917b3.webp","mB1":"media50/mB1-44726e438b4f.webp","mB10":"media50/mB10-5011dc78cea9.webp","mB11":"media50/mB11-eaa6eaea6ed2.webp","mB12":"media50/mB12-eab072a54c0c.webp","mB13":"media50/mB13-b81c10c4599f.webp","mB14":"media50/mB14-fcfb8bbff273.webp","mB15":"media50/mB15-6abcfdb1a35d.webp","mB2":"media50/mB2-595e0f6c2cb3.webp","mB3":"media50/mB3-255f0ab34fd3.webp","mB4":"media50/mB4-6af5a855f716.webp","mB5":"media50/mB5-8490e816b636.webp","mB6":"media50/mB6-422981865759.webp","mB7":"media50/mB7-293e0ebbe8de.webp","mB8":"media50/mB8-eda0b23851de.webp","mB9":"media50/mB9-6a2ae5e59db6.webp","mC0":"media50/mC0-e0227574ff7d.webp","mC1":"media50/mC1-3bc864732ea4.webp","mC10":"media50/mC10-1662a7686110.webp","mC11":"media50/mC11-d04fceed9dd3.webp","mC12":"media50/mC12-4c4661920ab8.webp","mC13":"media50/mC13-129be335b064.webp","mC14":"media50/mC14-a5596566ccc0.webp","mC15":"media50/mC15-a2a218737537.webp","mC2":"media50/mC2-f03f1eb3047f.webp","mC3":"media50/mC3-df620cc73558.webp","mC4":"media50/mC4-2027cb9fa11a.webp","mC5":"media50/mC5-8d3237ca4fbf.webp","mC6":"media50/mC6-42c436d126f7.webp","mC7":"media50/mC7-3ec966a8c9f4.webp","mC8":"media50/mC8-9e372a91287b.webp","mC9":"media50/mC9-2115d21fb1e6.webp","p0-33":"eco32/p0-33-a922e10b14ce.webp","p1-34":"eco32/p1-34-7fda88aba567.webp","p2-33":"eco32/p2-33-927e65f3a0f4.webp","p3-34":"eco32/p3-34-f52f0abba65c.webp","p0-34":"eco32/p0-34-88474a0e8f37.webp","p1-35":"eco32/p1-35-6327cd455998.webp","p2-34":"eco32/p2-34-0bf5a77f143f.webp","p3-35":"eco32/p3-35-8008ed31be01.webp","p0-35":"eco32/p0-35-05e4670cb7d5.webp","p1-36":"eco32/p1-36-631306ad6c34.webp","p2-35":"eco32/p2-35-81c668bd1aae.webp","p3-36":"eco32/p3-36-a9551323b2ab.webp","p0-36":"eco32/p0-36-364eb56be610.webp","p1-37":"eco32/p1-37-b3e77d4338a5.webp","p2-36":"eco32/p2-36-609f8b627069.webp","p3-37":"eco32/p3-37-b45a2838ee9a.webp","p0-37":"eco32/p0-37-0a6d1763bc9a.webp","p1-38":"eco32/p1-38-e4d038b64bd3.webp","p2-37":"eco32/p2-37-35f0384e24b0.webp","p1-39":"eco32/p1-39-2a22c4b41c94.webp","p2-38":"eco32/p2-38-02ea96555204.webp","p0-38":"eco32/p0-38-293ddb8fabf2.webp","p3-38":"eco32/p3-38-eebec89c2bb5.webp","p2-39":"eco32/p2-39-f53a6de186b7.webp","p0-39":"eco32/p0-39-3a5f3b4eae74.webp","p1-40":"eco32/p1-40-61b7b0854d6e.webp","p2-40":"eco32/p2-40-dda135068e17.webp","p3-39":"eco32/p3-39-7ace8f4e057d.webp","p1-41":"eco32/p1-41-035e4f614131.webp","p0-40":"eco32/p0-40-16be56051ce3.webp","p1-42":"eco32/p1-42-017d03a239b5.webp","p2-41":"eco32/p2-41-34380eda4ce3.webp","p3-40":"eco32/p3-40-f20c88f07804.webp","niniGift42":"media50/niniGift42-14f45bcbd091.webp","p0-41":"eco32/p0-41-64cb46f9b5cd.webp","p1-43":"eco32/p1-43-bcece0fa9d67.webp","p2-42":"eco32/p2-42-0e1679797c6d.webp","p3-41":"eco32/p3-41-2438534ebde0.webp","p0-42":"eco32/p0-42-e45874018d41.webp","p1-44":"eco32/p1-44-8808c6f8025d.webp","p2-43":"eco32/p2-43-72996390d555.webp","p3-42":"eco32/p3-42-cfd011dab8fa.webp","p0-43":"eco32/p0-43-0c9f84a913a9.webp","p1-45":"eco32/p1-45-c2a53bb53a2f.webp","p2-44":"eco32/p2-44-55fb4a781443.webp","p3-43":"eco32/p3-43-76cbb695a213.webp","p0-44":"eco32/p0-44-873613e92f66.webp","p1-46":"eco32/p1-46-9774aad4cb16.webp","p2-45":"eco32/p2-45-371a9a06a6d5.webp","p3-44":"eco32/p3-44-73dcf74f0c6b.webp","p0-45":"eco32/p0-45-a9801f7ffa94.webp","p1-47":"eco32/p1-47-da91f5eea13d.webp","p2-46":"eco32/p2-46-74e58a6da1d8.webp","p3-45":"eco32/p3-45-ecc8d838919e.webp","p0-46":"eco32/p0-46-bdd45a283d9a.webp","p1-48":"eco32/p1-48-f477f1d3c030.webp","p2-47":"eco32/p2-47-0348c73670a8.webp","p3-46":"eco32/p3-46-7aacfa6b07e0.webp","p0-47":"eco32/p0-47-8b82ec127d1d.webp","p1-49":"eco32/p1-49-8e1055f16a6c.webp","p2-48":"eco32/p2-48-c807ebde13df.webp","p3-47":"eco32/p3-47-13252bbd7b11.webp","p0-48":"eco32/p0-48-6cc04c0ea78f.webp","p1-50":"eco32/p1-50-3f08b995926f.webp","p2-49":"eco32/p2-49-20318dfb8cfc.webp","p3-48":"eco32/p3-48-d1e898395d15.webp","p0-49":"eco32/p0-49-1513fe3e5f09.webp","p1-51":"eco32/p1-51-9d2b4867a5ee.webp","p2-50":"eco32/p2-50-79c722a95ef7.webp","p3-49":"eco32/p3-49-70061aa53ce7.webp","p0-50":"eco32/p0-50-7a3fc30607ee.webp","p1-52":"eco32/p1-52-6da825462140.webp","p2-51":"eco32/p2-51-167000506791.webp","p3-50":"eco32/p3-50-f87e3b0e30c9.webp","p0-51":"eco32/p0-51-d719fb2e7b55.webp","p1-53":"eco32/p1-53-8c9cfbd9744e.webp","p2-52":"eco32/p2-52-9f1d52ee3e17.webp","p3-51":"eco32/p3-51-1abf4d665804.webp","p0-52":"eco32/p0-52-12f78330938b.webp","p1-54":"eco32/p1-54-92385bdcaea9.webp","p2-53":"eco32/p2-53-bef2f2f95318.webp","p3-52":"eco32/p3-52-6088182362a9.webp","p0-53":"eco32/p0-53-8139cf56bb00.webp","p1-55":"eco32/p1-55-7a5343990152.webp","p2-54":"eco32/p2-54-d3b82179eaa9.webp","p3-53":"eco32/p3-53-d5107db3d75d.webp","p0-54":"eco32/p0-54-c1b3d79ca815.webp","p1-56":"eco32/p1-56-e2d335bd03e6.webp","p2-55":"eco32/p2-55-896ec40e3a78.webp","p3-54":"eco32/p3-54-ba8a536a295c.webp","p0-55":"eco32/p0-55-83ad527639fa.webp","p1-57":"eco32/p1-57-2f9ec3a580c7.webp","p2-56":"eco32/p2-56-db84cf87e074.webp","p3-55":"eco32/p3-55-7c6fdfc50fd4.webp","p0-56":"eco32/p0-56-d6e816effe99.webp","p1-58":"eco32/p1-58-b3d98519da14.webp","p2-57":"eco32/p2-57-830f42e08dfa.webp","p3-56":"eco32/p3-56-6b81b410abed.webp","p0-57":"eco32/p0-57-46e3f09271cd.webp","p1-59":"eco32/p1-59-d2a83f3eb369.webp","p2-58":"eco32/p2-58-424cc21fc172.webp","p3-57":"eco32/p3-57-43ff227bf5b8.webp","p0-58":"eco32/p0-58-84709f309f95.webp","p1-60":"eco32/p1-60-ddef7e79d6bc.webp","p2-59":"eco32/p2-59-5f710c5858d9.webp","p3-58":"eco32/p3-58-38105f0f3c40.webp","p0-59":"eco32/p0-59-89d4887dcc46.webp","p1-61":"eco32/p1-61-6da5c61cf4fa.webp","p2-60":"eco32/p2-60-57a30bb8c842.webp","p3-59":"eco32/p3-59-01cce641b3b9.webp","p0-60":"eco32/p0-60-8bbed496b023.webp","p1-62":"eco32/p1-62-30fb6348f27e.webp","p2-61":"eco32/p2-61-51eafae11560.webp","p3-60":"eco32/p3-60-0c6ec96e7b3f.webp","p0-61":"eco32/p0-61-45176dbfa48b.webp","p1-63":"eco32/p1-63-2c66772d55a0.webp","p2-62":"eco32/p2-62-98d4fea6d0f1.webp","p3-61":"eco32/p3-61-205182140f25.webp","p0-62":"eco32/p0-62-5b284ffb0f65.webp","p1-64":"eco32/p1-64-53c38a3c260a.webp","p2-63":"eco32/p2-63-b22e91be8cbf.webp","p3-62":"eco32/p3-62-49d799a0ee50.webp","p0-63":"eco32/p0-63-c2a7242a89f1.webp","p1-65":"eco32/p1-65-edcdce8af916.webp","p2-64":"eco32/p2-64-0d4a14ffa9bd.webp","p3-63":"eco32/p3-63-0acae9a183d5.webp","p0-64":"eco32/p0-64-bcff3d5d279a.webp","p1-66":"eco32/p1-66-5b42fb155a04.webp","p2-65":"eco32/p2-65-3795d5ae9d1d.webp","p3-64":"eco32/p3-64-c51d79ff25fb.webp","p0-65":"eco32/p0-65-c7edebe209d9.webp","p1-67":"eco32/p1-67-959e66f95e9a.webp","p2-66":"eco32/p2-66-c81b910a676e.webp","p3-65":"eco32/p3-65-8380ff459484.webp","p0-66":"eco32/p0-66-1dfdfe399a6b.webp","p1-68":"eco32/p1-68-4f493158082b.webp"};if(standalone&&window.URL&&URL.createObjectURL){for(const k of Object.keys(artMap))if(k.indexOf('med')===0||k==='i5'){try{const pair=artMap[k].split(',');const bytes=Uint8Array.from(atob(pair[1]),c=>c.charCodeAt(0));artMap[k]=URL.createObjectURL(new Blob([bytes],{type:pair[0].slice(5,-7)}));}catch{}}}document.documentElement.style.setProperty('--kitchen-image','url('+artMap.kitchen+')');document.documentElement.style.setProperty('--ball','url('+artMap.party+')');document.querySelectorAll('img[data-graphic]').forEach(function(img){img.src=artMap[img.getAttribute('data-graphic')];});
;
'use strict';
const Kitchen = (() => {
 const names=['小兰','美琪','丝丝','方块'];
 const bios=['多做了一份，你顺手吃掉吧。','这个碗留着，万一有用呢？','我没摔，我在看蚂蚁！','方块！猜猜我藏了几块饼干？'];
 const looks=[
  ['小蝙蝠','草莓主厨','甜心邮差','白帆船长','星星睡衣','红绒国王',
   '格子面包','豌豆苗','甲板水手','波点瞌睡虫','小熊绒衫','荷包蛋围裙','叶子伞','浅湾救生员',
   '云端快递','糖苹果','橡果游侠','珊瑚寻宝师','发条学者','铃兰门童','玫瑰歌剧','银月观星师','蜂蜜王庭','珍珠人鱼','马戏团长','烈日神凰',
   '蒜你会飞','倒挂灯笼'],
  ['贝壳收藏家','蜂蜜烘焙师','青蛙雨衣','海钓专家','云朵好梦','嗡嗡小蜂',
   '橘子木匠','向日葵农夫','格纹小渔夫','小雪星','茶点店员','樱桃可丽饼','登山客','螃蟹泳圈',
   '星图向导','绵羊飞行员','焦糖布丁','红枫使者','海豚冲浪手','捕梦人','百合骑士','抹茶将军','潮汐之王','星河灵鹿','金焰狮王','冰晶神龙',
   '自带火锅','寿司被窝','扭蛋成精'],
  ['长耳朵','奶油甜心','蘑菇姑娘','小鸭雨衣','月亮睡裙','雏菊公主',
   '饼干围裙','雏菊花匠','水手小鸭','晚安小熊','秋日围巾','柠檬小摊','莓园花帽','海边假日',
   '月牙铃铛','红桃皇后','莓果千层','樱花和服','珍珠潜水员','紫绒小王子','糖霜花嫁','幻蝶花仙','水母公主','钟楼魔法师','红绸舞姬','月宫仙子',
   '拔不动的萝卜','蛋黄熟了吗'],
  ['小幽灵','辣椒大厨','树叶斗篷','海盐浪花','星夜魔术师','蜜桃花冠',
   '咖啡侍者','番茄小苗','条纹救生圈','紫薯被子','工地小队长','糯米团子','薄荷童军','会下雨的云',
   '小灯笼','蓝莓小丑','布丁王子','野花药师','章鱼船长','深夜侦探','雷电法师','草莓火焰王','翡翠龙灵','珊瑚祭司','日蚀神将','九尾幻狐',
   '天妇罗大侠','泡澡小黄鸭','外星来客']
 ];
 // Keep every previous save, card, photo and public avatar on its original slot.
 // Each row is ordered R, SR, SSR, HR, secret. The number is the banquet theme.
 const guofeng=[
  [['青竹书生',2],['斗笠飞侠',5],['月下听笛',4],['红缨小武生',6],['粽是不想飞',6]],
  [['茶馆小二',1],['元宝镖师',5],['青花藏家',3],['瑞狮采青',6],['攒钱攒成钱',6]],
  [['杏花春衫',2],['烟雨小侠',2],['桃花团扇',2],['飞天琵琶',5],['包子露馅了',6]],
  [['糖葫芦小贩',1],['葫芦小道童',5],['锦鲤花灯',4],['东海小龙王',3],['我先响为敬',6]]
 ];
 const themes=['日常','甜点','花园','海风','星夜','童话','奇趣'];
 const themesOf=[
  [0,1,2,3,4,5, 1,2,3,4,5,1,2,3, 4,1,2,3,5,2,5,4,1,3,6,5, 6,6],
  [0,1,2,3,4,2, 6,2,3,4,1,1,2,3, 4,6,1,2,3,4,5,1,3,4,5,5, 6,6,6],
  [0,1,2,3,4,2, 1,2,3,4,5,1,2,3, 4,5,1,2,3,4,1,2,3,4,6,5, 6,6],
  [0,1,2,3,4,5, 1,2,3,4,6,1,2,3, 6,6,1,2,3,4,5,1,2,3,4,5, 6,6,6]
 ];
 const guofengStart=looks.map(row=>row.length);
 guofeng.forEach((collection,n)=>collection.forEach(([name,t])=>{
   looks[n].push(name);themesOf[n].push(t);
 }));
 const isGuofeng=(n,x)=>x>=guofengStart[n]&&x<guofengStart[n]+guofeng[n].length||x>=start36[n]&&[35,135,136,234,335,51,153,252,351,56,158,257,356,60,162,261,360].includes(n*100+x);
 // V36 appends to each character's slots. Never renumber a saved look.
 const collection36=[
  [["星夜列车长",4,3],["黑键圆舞曲",5,3],["春风纸鸢",2,3],["流沙守时人",5,3],["晾一下就好",6,4],["一点都不苦",6,4],["拒绝拍照",6,4]],
  [["云鲸邮差",3,3],["百宝掌柜",6,3],["桂花茶仙",1,3],["橘子行星",4,3],["留着有用",6,4],["盘子也要",6,4],["夹到本人",6,4],["还有一个我",6,4]],
  [["极光雪铃",4,3],["荷塘听雨",2,3],["蜜桃芭蕾",1,3],["孔雀翎",2,3],["请绕兔行",6,4],["我点的微辣",6,4],["那是我耳朵",6,4],["我才没怕",6,4]],
  [["流星汽水",4,3],["一墨成山",5,3],["彩窗之灵",5,3],["最后一抽",6,4],["饭好了",6,4],["本店监控",6,4]]
 ];
 const start36=looks.map(row=>row.length);
 collection36.forEach((row,n)=>row.forEach(([name,t])=>{
   looks[n].push(name);themesOf[n].push(t)
 }));
 // Limited wardrobe items are separate from the random pool and from the
 // ordered V36 counts used by the refund and mailbox ledger.
 const bakes37=Object.freeze([40,142,241,340]);
 ['焦糖小伯爵','糖豆收藏家','草莓糖杖骑士','糖霜捣蛋鬼'].forEach((name,n)=>{
   if(n*100+looks[n].length!==bakes37[n])throw Error('Unexpected event slot');
   looks[n].push(name);themesOf[n].push(1)
 });
 // Append-only. The first 159 ledger slots are shared with V36–V45.
 const catalog46=[[41,"可颂拿铁",1,0],[143,"法棍囤货员",1,0],[242,"黄油吐司裙",1,0],[341,"果酱罐头",1,0],[42,"铅笔别耳边",2,0],[144,"陶土罐罐",2,0],[243,"拼布线团",2,0],[342,"蘸点蓝天",2,0],[43,"红土发球手",2,0],[145,"篮板收藏家",2,0],[244,"柠檬啦啦队",2,0],[343,"今天我判罚",2,0],[44,"提灯领队",4,0],[146,"整家搬来",4,0],[245,"烤棉花糖",4,0],[344,"夜间瞭望员",4,0],[45,"糖炒栗子",1,0],[147,"烤薯捂手",1,0],[246,"热可可手套",1,0],[345,"关东煮开锅",1,0],[46,"再保一条",6,1],[148,"胶片保管员",6,1],[247,"开拍请眨眼",6,1],[346,"爆米花特邀",6,1],[47,"青柠电吉他",4,1],[149,"黄铜小调",4,1],[248,"蝴蝶结主唱",4,1],[347,"慢半拍鼓手",4,1],[48,"菠萝吹海风",3,1],[150,"西瓜漂漂",3,1],[249,"橙子冰棒",3,1],[348,"奇异果阵雨",3,1],[49,"红巾机长",3,1],[151,"跑道指挥员",3,1],[250,"玫瑰乘务",3,1],[349,"红翼试飞",3,1],[50,"靛蓝浪花浴",4,1],[152,"洗发水试用装",4,1],[251,"甜牛奶浴袍",4,1],[350,"泡泡搓澡工",4,1],[51,"风过竹扇",2,2],[153,"收藏小印",2,2],[252,"玉兰花笺",2,2],[351,"一笔游鱼",2,2],[52,"深蓝潜航",3,2],[154,"红珊瑚指挥",3,2],[253,"珠贝独奏",3,2],[352,"橘纹小丑鱼",3,2],[53,"金格苹果派",1,2],[155,"薄荷巧克力",1,2],[254,"香芋马卡龙",1,2],[353,"柠檬喷火师",1,2],[54,"胡桃小鼓手",5,2],[156,"驯鹿滑雪队",5,2],[255,"冰面白天鹅",5,2],[354,"雪人值日生",5,2],[55,"倒挂金钟",2,2],[157,"四叶瓢虫",2,2],[256,"紫藤花房",2,2],[355,"萤火巡游",2,2],[56,"金乌破晓",5,3],[158,"碧岭藏峰",5,3],[257,"朝霞织云",5,3],[356,"天宫小雷鼓",5,3],[57,"黑桃戏法",5,3],[159,"发条骑士",5,3],[258,"木马圆舞曲",5,3],[357,"压轴喜剧",5,3],[58,"星轨仪",4,3],[160,"极光与小熊",4,3],[259,"月弦琴师",4,3],[358,"拖尾彗星",4,3],[59,"青金猎隼",6,3],[161,"流金沙商",6,3],[260,"榴花铃鼓",6,3],[359,"如意灯灵",6,3],[60,"燕归金缕",3,3],[162,"竞渡龙舟",3,3],[261,"茉莉青瓷",3,3],[360,"宫灯照夜",3,3],[61,"红铃检票员",6,2],[163,"蒸汽车头",6,2],[262,"紫莓茶车",6,2],[361,"绿旗发车",6,2],[62,"紫晶葡萄伯爵",2,3],[164,"琥珀梨王",2,3],[263,"红莓花冠",2,3],[362,"翠玉青苹",2,3],[63,"本人已签收",6,4],[165,"纽扣收留所",6,4],[264,"最后一卷",6,4],[363,"一键复印我",6,4],[64,"夹在中间",1,4],[166,"珍珠加我一颗",1,4],[265,"面条先动的",1,4],[364,"酱就这样吧",1,4],[65,"被窝封印术",6,4],[167,"冷藏私房菜",6,4],[266,"怎么又转弯",6,4],[365,"谁的袜子",6,4],[66,"武汉热干面",6,4],[168,"福建肉燕",6,4]],rare46=Object.create(null);
 for(const [code,name,t,z] of catalog46){
   const n=Math.floor(code/100);
   if(looks[n].length!==code%100)throw Error('Unexpected V46 costume slot '+code);
   looks[n].push(name);themesOf[n].push(t);rare46[code]=z
 }
 function unpack37(s,receipt){
   s.ginger37=receipt;
   s.owned=Array.from(new Set(s.owned.concat(bakes37)));s.pieces={...s.pieces};
   for(const k of bakes37)s.pieces[k]=1;
   delete s.waitBake37
 }
 const feasts=[
  ['莓果甜点会',1,'把甜点穿在身上，一起切蛋糕。','方块往第四把椅子下藏了个纸袋。这回装的是带给大家的饼干。'],
  ['春日花园会',2,'花朵、绿叶和林间的小客人。','抱抱伸开小短手。丝丝这次没躲，把雏菊插在了它头上。'],
  ['贝壳海风节',3,'海浪、贝壳和甲板上的风。','美琪把珍藏的贝壳放到桌上。大家轮流听了一遍海浪。'],
  ['星夜睡衣趴',4,'穿着星月和睡衣来数星星。','小兰守着最后一盏灯，直到朋友们的呼吸都变得好轻好轻。'],
  ['童话加冕礼',5,'童话里的公主、骑士和魔法。','丝丝把纸王冠剪成四个小的。谁也不用羡慕谁啦。'],
  ['奇趣大游行',6,'今天越奇怪，大家越喜欢。','方块在天上写了一个歪歪扭扭的“谢”。又折回来，补上第二个。']
 ];
 const themeOrder=[1,2,3,4,5,6];
 const id=(n,x)=>n*100+x;
 const owner=code=>Math.floor(code/100);
 const slot=code=>code%100;
 const feature=id(3,28);
 const theme=(n,x)=>themesOf[n][x];
 const ranks=['R','SR','SSR','HR','超级隐藏'];
 const weights=[8869,800,300,30,1];
 const pools=ranks.map(()=>[]);
 function rarity(n,x){
  if(rare46[id(n,x)]!==undefined)return rare46[id(n,x)];
  if(x===0)return -1;
  if(bakes37[n]===id(n,x))return 2;
  if(x>=start36[n])return collection36[n][x-start36[n]]?.[2]??-1;
  if(isGuofeng(n,x))return x-guofengStart[n];
  if(x>25)return 4;
  if(x<6)return [-1,0,0,1,2,3][x];
  if(x<=13)return 0;
  if(x<=19||x===24&&n%2===0)return 1;
  if(x<=23)return 2;
  return 3;
 }
 // Register future exclusive event costumes here. Mail rewards use the normal
 // draw catalogue and verified mail receipts, not this exclusion list.
 const exclusive41=new Set([...bakes37]);
 const all=[],drawAll37=[];
 looks.forEach((row,n)=>row.forEach((name,x)=>{if(x){
   const code=id(n,x);
   if(!exclusive41.has(code)&&rare46[code]===undefined){pools[rarity(n,x)].push(code);drawAll37.push(code)}
   all.push(code)
  }}));
 for(const [k,,,t] of catalog46){pools[t].push(k);drawAll37.push(k)}
 const tier=code=>rarity(owner(code),slot(code));
 const target=n=>Math.floor(n/30);
 const banquet=i=>feasts[i%feasts.length];
 const isParty=n=>n%30===29;
 // New saves keep the original kitchen save key. The record of first clears is
 // also the migration source for saves made before the garden existed.
 const buildCosts=[10,50,200,600,2000],buildMinutes=[0,5,20,60,200];
 const isGem=n=>(n+1)%5===0,isFair=n=>(n+1)%100===0;
 const gemPrize=5,roundSeconds=n=>isGem(n)?55:30,perfectBy=n=>isGem(n)?40:20;
 const homeAfter=50,medalsAfter=20;
 const canVisit=s=>!!s.best[homeAfter-1],canSeeMedals=s=>!!s.best[medalsAfter-1];
 // A prepared ingredient replaces work on longer orders. Time limits never change.
 function workload(n){
   const band=n<10?0:n<30?1:n<60?2:n<120?3:n<240?4:5;
   const gem=isGem(n);
   return (gem?[16,19,21,22,23,25]:[8,10,11,12,12,13])[band]+
     (gem?(Math.floor(n/5)%3-1):(n%5===0?-1:n%5===3?1:0));
 }
 function prepare(n,dishes){
   const groups=dishes.map(v=>[v-1,v-1]);
   let rest=workload(n)-dishes.length-(!isGem(n)&&dishes.length>=7?1:0);
   // Expand the recipes one step at a time so every order still takes a merge.
   while(rest>0){
     const prev=rest;
     for(const g of groups){
       const j=g.findIndex(x=>x%4!==0);
       if(j<0)continue;
       const x=g[j]-1;g.splice(j,1,x,x);
       if(--rest===0)break
     }
     if(rest===prev)break
   }
   return groups.flatMap((g,i)=>g.sort((a,b)=>a-b).map(x=>[dishes[i],x]))
 }
 const fairWidth=6,fairHeight=7,fairSize=fairWidth*fairHeight,fairTime=20000;
 function forestSave(s){
   if(!s.home){
    let credit=0,invites=[];
    for(let i=4;i<s.best.length;i+=5)if(s.best[i]){credit+=gemPrize;if(isFair(i))invites.push(i+1)}
    s.diamonds=credit;
    s.home={lots:[0,0,0,0],ends:[0,0,0,0],invites,credit,run:null,receipt:null,finished:0,noticed:[]}
   }
   return s.home
 }
 function settleLots(s,now=Date.now()){
   const h=forestSave(s),done=[];
   for(let i=0;i<4;i++)if(h.ends[i]>0&&h.ends[i]<=now){
    h.lots[i]=Math.min(5,h.lots[i]+1);h.ends[i]=0;done.push(i);
    if(!h.noticed.includes(i))h.noticed.push(i)
   }
   return done
 }
 function construct(s,i,expected,now=Date.now()){
   if(!canVisit(s)||!Number.isInteger(i)||i<0||i>=4)return false;
   const h=forestSave(s),lv=h.lots[i];
   if(lv!==expected||lv>=5||h.ends[i]!==0||!(s.diamonds>=buildCosts[lv]))return false;
   s.diamonds-=buildCosts[lv];
   if(!lv)h.lots[i]=1;
   else h.ends[i]=now+60000*buildMinutes[lv];
   return true
 }
 function awardChallenge(s,n){
   const h=forestSave(s);
   if(isGem(n))s.diamonds+=gemPrize;
   if(isFair(n)&&!h.invites.includes(n+1))h.invites.push(n+1)
 }
 function neighbors6(i){
   const v=[];if(i%6)v.push(i-1);if(i%6<5)v.push(i+1);
   if(i>=6)v.push(i-6);if(i+6<fairSize)v.push(i+6);
   return v
 }
 function cluster(board,i){
   if(!Number.isInteger(i)||i<0||i>=fairSize)return [];
   const g=[i],kind=board[i];
   for(let j=0;j<g.length;j++)for(const at of neighbors6(g[j]))if(kind===board[at]&&!g.includes(at))g.push(at);
   return g
 }
 function bestCluster(board){
   const seen=new Set();let best=[];
   for(let i=0;i<board.length;i++)if(!seen.has(i)){
    let group=cluster(board,i);group.forEach(x=>seen.add(x));
    if(group.length>best.length)best=group
   }
   return best
 }
 const randomSweet=()=>Math.floor(Math.random()*5);
 function seedPairs(board){
   if(bestCluster(board).length<3){
    const j=Math.floor(Math.random()*6)*6+Math.floor(Math.random()*5);
    board[j]=board[j+1]=board[j+6];
   }
   return board
 }
 function openFair(s,stage){
   const h=forestSave(s);
   if(h.receipt||!h.invites.includes(stage))return null;
   if(h.run)return h.run.stage===stage?h.run:null;
   const board=Array.from({length:fairSize},randomSweet);
   return h.run={stage,board:seedPairs(board),left:fairTime,cleared:0,moves:0,started:false}
 }
 function fairValue(f){return Math.min(1000,100+f.cleared*5)}
 function tapFair(s,i){
   const f=s.home.run;if(!f||f.left<=0||fairValue(f)>=1000)return;
   const group=cluster(f.board,i);if(group.length<2)return;
   const old=fairValue(f),gone=new Set(group),drop=Array(fairSize).fill(0);
   f.moves++;f.cleared+=group.length;f.started=true;
   if(group.length>=6)f.big46=true;
   if(f.moves<=5)f.flavours46=(f.flavours46||0)|(1<<f.board[i]);
   f.large46=group.length>=4?(f.large46||0)+1:0;
   if(f.large46>=6)f.ladle46=true;
   if(f.cleared===99)f.bunny46=true;
   if(group.length>=6&&group.some(p=>p%6===0)&&group.some(p=>p%6===5))f.across46=true;
   for(let c=0;c<fairWidth;c++){
    let to=fairSize-fairWidth+c;
    for(let x=to;x>=0;x-=fairWidth)if(!gone.has(x)){
     f.board[to]=f.board[x];drop[to]=(to-x)/fairWidth;to-=fairWidth
    }
    const dist=(to-c)/fairWidth+1;
    while(to>=0){f.board[to]=randomSweet();drop[to]=dist;to-=fairWidth}
   }
   seedPairs(f.board);
   return {group,drop,gain:fairValue(f)-old}
 }
 function advanceFair(s,ms){
   const f=s.home.run;
   if(!f||!f.started)return;
   f.left=Math.max(0,f.left-Math.max(0,ms));
   if(f.left>0&&fairValue(f)<1000)return;
   const index=s.home.invites.indexOf(f.stage);
   if(index===-1)return;
   const bonus=fairValue(f);
   s.coins+=bonus;s.home.finished++;s.home.invites.splice(index,1);
   s.home.run=null;
   return s.home.receipt={stage:f.stage,cleared:f.cleared,bonus,moves:f.moves}
 }
 function tuneDay(n){
   const row=menu[n];row[2]=roundSeconds(n);
   const d=row[1],last=d[d.length-1];
   if(isGem(n)){
    d.push((last-last%4+4)%16+(n<9?2:3));
    row[3]='judge';
   }
   if(n<30)return;
   let room=d.reduce((sum,v)=>sum+(1<<(v%4))-1,0);
   const floor=workload(n)-(isGem(n)?3:2);
   for(let step=1;step<3&&room<floor;step++)for(let k=0;k<d.length&&room<floor;k++){
     if(d[k]%4===step){d[k]++;room+=1<<step}
   }
 }
 const stageNames=['甜橙小径','清晨花露','浪花快车','晚风来信','许愿广场','旋转木马'];
  const food=['草莓','草莓酱','草莓蛋糕','生日蛋糕','面包','黄油吐司','三明治','汉堡','小鱼','饭团','寿司','海鲜饭','茶叶','热茶','抹茶奶茶','抹茶圣代'];
 // Internal level numbers start at zero. Dishes and pantry entries stay numeric across all menus.
 const menus152=[
   {title:'甜心招牌',prefix:'f',food},
   {title:'林间野餐',prefix:'mA',food:[
     '苹果','苹果片','苹果挞','苹果派',
     '蜂巢','蜂蜜罐','蜂蜜松饼','松饼塔',
     '牛油果','牛油果片','果片吐司','煎蛋吐司',
     '蓝莓','蓝莓酱','蓝莓酸奶','蓝莓芭菲']},
   {title:'海边小摊',prefix:'mB',food:[
     '西瓜','西瓜块','西瓜冰沙','西瓜刨冰',
     '土豆','土豆条','炸薯条','芝士薯条',
     '鲜虾','虾仁','酥炸虾','炸虾饭',
     '海蓝糖浆','冰糖浆','海盐汽水','漂浮汽水']},
   {title:'灯会夜市',prefix:'mC',food:[
     '山楂','山楂串','糖葫芦','糖串花束',
     '玉米','玉米段','烤玉米串','黄油玉米',
     '面团','饺子皮','饺子','一笼蒸饺',
     '芋头','芋头丁','芋圆','芋圆甜汤']}
 ];
 const menuAt=n=>menus152[Math.floor(n/100)%menus152.length];
 const foodKey=(n,id)=>menuAt(n).prefix+id;
 const menuSpan=n=>{const k=Math.floor(n/100)*100;return '第 '+(k+1)+'–'+(k+100)+' 关'};
 const menu=[
 ['开张啦',[2,9,6],0,'peek'],
 ['午后野餐',[5,10,13],0,'bun'],
 ['林间茶会',[14,2,6],0,'gift'],
 ['小兰的夜宵',[3,9,5,13],0,'sneeze'],
 ['林中小宴',[6,10,14,2],0,'judge'],
 ['晨光吐司',[7,13,2,9],0,'peek'],
 ['海边散步',[5,11,14,6],0,'gift'],
 ['贝壳小铺',[10,6,3,14],0,'bun'],
 ['草莓约定',[2,9,15,5,10],0,'sneeze'],
 ['满月晚餐',[7,14,10,2,13],0,'judge'],
 ['热闹早餐',[3,6,10,14,6],0,'peek'],
 ['吃掉夏天',[14,7,15,10,5],0,'gift'],
 ['悄悄许愿',[6,11,2,14,3],0,'bun'],
 ['星光派对',[15,10,7,2,14,6],0,'sneeze'],
 ['第四把椅子',[3,11,7,15,10,2],0,'judge']
 ];
 const specials=[
 ['新请柬',[2,5,14,9],0,'gift'],['草莓信封',[3,6,2,9],0,'bun'],['抱抱的午餐',[13,7,10,14],0,'sneeze'],
 ['棉花糖摊',[2,14,6,7,10],0,'peek'],['小蜗牛赶路',[15,6,11,2,5],0,'judge'],
 ['香草晚风',[14,10,7,3,13],0,'gift'],['湖畔铃声',[11,14,3,9,2],0,'peek'],['蝴蝶结',[7,2,15,6,10],0,'bun'],
 ['半张菜单',[3,10,14,11,5],0,'sneeze'],['亚梦的茶点',[15,3,7,2,6],0,'judge'],
 ['忙碌的后厨',[6,15,11,9,14,2],0,'bun'],['奶油雪山',[3,7,2,15,6,10],0,'gift'],['迟到的请柬',[11,3,15,6,14,10],0,'sneeze'],
 ['最后的彩排',[3,7,11,14,6,2],0,'peek'],['甜点开席',[3,6,15,7,11,2],0,'judge']
 ];
 menu.push(...specials);menu.forEach((_,i)=>tuneDay(i));
 const neighborhoods=['向日葵','树洞','果酱','马车','萤火','小溪','白云','面包','南瓜','薄荷','松果','浆果','青苔','奶油','桔梗','星星','珍珠','晚风','松鼠','蜂蜜','花瓣','胡桃','风车','月光','白桦','银杏','橡果','蜗牛','糖果'];
 const places=['早市','小馆','茶话会','邮局','露台','小摊','夜市','野餐','公园','舞台','果园','菜园','小站'];
 const modes=['peek','bun','gift','sneeze','judge'];
 function ensure(n){
  while(menu.length<=n){
   let k=menu.length,a=target(k),b=k%30,u=(Math.imul(k+73,2654435761)>>>0)||17;
   function next(size){u=(Math.imul(u,1664525)+1013904223)>>>0;return Math.floor(u/4294967296*size)}
   let dishes=[],length=4+Math.floor(b/10)+(b===29||b>=25&&a>=2?1:0);
   const fav=[0,12,8,12,4,0][a%6];
   for(let j=0;j<length;++j){
     const start=j===0?fav:(dishes[j-1]-(dishes[j-1]%4)+4*(1+next(3)))%16;
     let degree=j===0&&b%5===4?3:1+next(3);
     if(b>13&&degree===1&&next(3))degree=2;
     if(dishes.includes(start+degree))degree=degree%3+1;
     dishes.push(start+degree);
   }
   const name=b===29?themes[banquet(a)[1]]+'开席':neighborhoods[(b+a*7)%29]+places[(b*3+a*7)%13];
   menu.push([name,dishes,roundSeconds(k),modes[(b+2*a)%5]]);tuneDay(k);
  }
 }
 ensure(179);
 const period=n=>Math.min(30,30-n%30);
 const pranks={
  peek:['馋嘴方块','把食材和方块碰在一起就会被偷吃。喂到第三口，它会撑得飘走。'],
  bun:['假面包','哪只面包在眨眼？空手点一下就能识破方块。'],
  gift:['神秘赠菜','合成一次后，点抱着礼盒的方块，它会送一道客人要的菜。'],
  sneeze:['大喷嚏','第二次合成后，方块会打喷嚏，吹乱部分食材。'],
  judge:['小小监工','8 秒内连续合成 3 次，方块就会溜走，空出一个格子。']
 };
 function pranksAt(n){
   const item=menuAt(n).food[4];
   return {...pranks,bun:['假'+item,'看到眨眼的'+item+'了吗？点一下就能识破方块。']};
 }
 const G=16, DEAL=100;
 const pick=a=>a[Math.floor(Math.random()*a.length)];
 function shuffle(a){for(let i=a.length-1;i>0;--i){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 const flatten=(list,fn)=>[].concat(...list.map(fn));
 const bgmList=[
  {file:'acorn',title:'松果小跑',seconds:64},
  {file:'orange',title:'橘子午茶',seconds:80},
  {file:'stars',title:'星星打盹',seconds:60}
 ];
 const fresh=()=>({v:3,redeemed17:[],diamonds:0,coins:700,owned:[],pieces:{},wear:[0,0,0,0],pity:0,total:0,recent:[],pending:null,daily:null,best:[],clears:0,perfects:0,sfx:true,sfxLevel:100,tapStyle47:0,mergeStyle47:0,music:true,bgmIndex:0,bgmLevel:40,round:null,album:[],parties:{},plans:{},introSeen:false});
 function migrate(raw,detached=false){
   if(!raw||![2,3].includes(raw.v)||!raw.round||!Number.isInteger(raw.round.n)||raw.round.n<0||raw.round.n>99999||!Array.isArray(raw.round.board)||raw.round.board.length!==20||!Array.isArray(raw.best)||!Array.isArray(raw.owned)||!Array.isArray(raw.wear)||raw.wear.length!==4)return null;
   // The vault may pass a freshly parsed, private object. Other callers still get a copy.
   let a=detached?raw:JSON.parse(JSON.stringify(raw));
   if(a.v===2){
     const convert=c=>id(Math.floor(+c/10),+c%10);
     const prior=a.pieces||{};a.pieces={};
     for(let k in prior)if(all.includes(convert(k)))a.pieces[convert(k)]=prior[k];
     a.owned=a.owned.map(convert);
     for(let cards of [a.pending,a.recent])if(Array.isArray(cards))for(const c of cards){
       c.code=convert(c.code);c.t=tier(c.code);
     }
     a.v=3;a.introSeen=false;a.parties={};a.plans={};
   }
   a=Object.assign(fresh(),a);
   if(!Number.isInteger(a.bgmIndex)||!bgmList[a.bgmIndex])a.bgmIndex=0;
   if(!Number.isInteger(a.bgmLevel)||a.bgmLevel<0||a.bgmLevel>100)a.bgmLevel=40;
   if(!a.bgmLevel)a.music=false;
   if(!Number.isInteger(a.sfxLevel)||a.sfxLevel<0||a.sfxLevel>100||a.sfxLevel%5)a.sfxLevel=100;
   for(const k of ['tapStyle47','mergeStyle47'])if(![0,1,2].includes(a[k]))a[k]=0;
   a.owned=Array.from(new Set(a.owned.filter(k=>all.includes(k))));
   if(a.pieces)for(const [k] of catalog46)if(Number.isSafeInteger(a.pieces[k])&&a.pieces[k]>0&&!a.owned.includes(k))a.owned.push(k);
   const clips=Array.isArray(a.juryClips)?a.juryClips:[];
   a.juryClips=clips.filter((m,i)=>m&&a.owned.includes(m.code)&&tier(m.code)===4&&
     Array.isArray(m.votes)&&m.votes.length===3&&m.votes.every(p=>Number.isInteger(p)&&p>=10&&p<=100)&&
     clips.findIndex(c=>c?.code===m.code)===i);
   for(const c of a.owned)a.pieces[c]=Math.max(1,Number(a.pieces[c])||0);
   // Preserve each draw's count when resuming a reveal or reading the history.
   for(const cards of [a.pending,a.recent])if(Array.isArray(cards))for(const c of cards){
     if(c&&Number.isInteger(c.count)&&c.count>0){c.g=grade(c.count);c.label=clothingLabel(c.count,c.g,c.refund)}
   }
   a.wear=a.wear.map((x,n)=>looks[n][x]&&owns(a,n,x)?x:0);
   if(!a.parties)a.parties={};if(!a.plans)a.plans={};
   ensure(Math.max(a.round.n,a.best.length)+30);
   const turn=a.round;
   if(!turn.proof36&&!turn.started&&turn.status==='play')startProof36(turn);
   if(turn.interruption&&!validInterruption(turn))delete turn.interruption;
   if(turn.status==='play'&&turn.clockVersion!==8){
     const limit=roundSeconds(turn.n)*1000;
     // Preserve work on the board. Give over-time legacy games a playable clock.
     if(!turn.started||!Number.isFinite(turn.spent)||turn.spent>=limit){turn.spent=0;turn.beats=[]}
     turn.left=limit-turn.spent;turn.clockVersion=8
   }
   forestSave(a);
   // Older layouts omit scale. Only repair entries with new size information.
   const rooms=a.home.decor?.layouts;
   if(Array.isArray(rooms))for(const list of rooms)if(Array.isArray(list)){
     const custom=manual31(list);
     for(const item of list){
       if(!custom&&item&&typeof item==='object')delete item.layer31;
       if(item?.scale!==undefined&&Number.isInteger(item.id)&&catalog[item.id]&&Number.isFinite(item.x)&&Number.isFinite(item.y))boundFurniture(item)
     }
   }
   settleLots(a);a.closed21=closedShift(a);restoreShift(a,turn);
   // Honor existing balances. Never create a new test grant during migration.
   delete a.gardenTest7;delete a.home.testMail7;
   if(!Array.isArray(a.redeemed17))a.redeemed17=[];
   return a;
 }
 function unlocked(s,n){
   if(!Number.isInteger(n)||n<0||n>0&&!s.best[n-1])return false;
   return !n||n%30!==0||!!s.parties[target(n)-1];
 }
 const entryAllowed=(s,i)=>Number.isInteger(i)&&i>=0&&!!s.best[i*30+29];
 function defaultPlan(s,i){
   const saved=s.plans[i]||(s.parties[i]&&s.parties[i].wear)||s.wear;
   return saved.map((x,n)=>owns(s,n,x)&&looks[n][x]?x:0);
 }
 // Frames do not affect votes. Use the catalogue, never the player's inventory,
 // for the best matching outfit of each partner. Some themes have no HR.
 const outfitPoints=[0,2,5,9,11,13]; // default, R, SR, SSR, HR, secret
 const stylePoints=(n,x)=>outfitPoints[rarity(n,x)+1];
 const topStyle=themes.map((_,t)=>looks.reduce((sum,row,n)=>
   sum+Math.max(...row.map((_,x)=>theme(n,x)===t?stylePoints(n,x):0)),0));
 const judges=[
   {name:'变色龙',taste:'看重稀有度',fashion:58,theme:8},
   {name:'仙人掌抱抱',taste:'看重主题',fashion:34,theme:14},
   {name:'小螃蟹',taste:'两项都看',fashion:46,theme:11}
 ];
 function evaluate(s,i,wear){
   if(!Array.isArray(wear)||wear.length!==4||!wear.every((x,n)=>Number.isInteger(x)&&!!looks[n][x]&&owns(s,n,x)))return null;
   const key=banquet(i)[1],hits=wear.map((x,n)=>x!==0&&theme(n,x)===key);
   const count=hits.filter(Boolean).length;
   const style=wear.reduce((v,x,n)=>v+stylePoints(n,x),0);
   // With three matches the best possible average is 89. Only four
   // best-in-theme looks earn a unanimous 100, including on later rotations.
   const perfect=count===4&&style===topStyle[key];
   const fashion=Math.min(style,40)/40;
   const votes=judges.map(j=>perfect?100:Math.min(99,10+j.theme*count+Math.round(j.fashion*fashion)));
   const rating=Math.round(votes.reduce((sum,v)=>sum+v,0)/votes.length);
   const total=rating*10,paid=s.parties[i]?.score||0;
   const clips=wear.map((slot,n)=>id(n,slot)).filter(c=>tier(c)===4);
   return {count,hits,style,votes,rating,total,paid,clips,pay:Math.max(0,total-paid)};
 }
 function choose(s,i,n,x){
   if(!entryAllowed(s,i)||!Number.isInteger(n)||n<0||n>3||!Number.isInteger(x)||!looks[n][x]||!owns(s,n,x))return false;
   const v=defaultPlan(s,i);v[n]=x;s.plans[i]=v;return true;
 }
 function matchAll(s,i){
   if(!entryAllowed(s,i))return;
   const t=banquet(i)[1],current=defaultPlan(s,i);
   // For each partner the strongest matching and non-matching looks dominate
   // all the others. At most 16 outfits need to go before the judges.
   const choices=names.map((_,n)=>{
     const set=[0,...s.owned.filter(c=>owner(c)===n).map(slot)];
     const weight=x=>(rarity(n,x)+1)*12+frame(s,id(n,x))*2+Number(current[n]===x);
     const sorted=set.sort((a,b)=>weight(b)-weight(a));
     return [sorted.find(x=>theme(n,x)===t),sorted.find(x=>theme(n,x)!==t)].filter(Number.isInteger)
   });
   let best=-1;
   function walk(v){
     if(v.length<4){for(const x of choices[v.length])walk([...v,x]);return}
     const a=evaluate(s,i,v),result=a.rating*1000+a.count*100+a.style;
     if(result>best){best=result;s.plans[i]=v}
   }
   walk([]);
 }
 function enter(s,i){
   if(!entryAllowed(s,i))return;
   const wear=defaultPlan(s,i),res=evaluate(s,i,wear);if(!res)return;
   const old=s.parties[i];
   // score is the lifetime coins paid for this party, also on older saves.
   // Keep the best-scoring photo and remember theme achievements independently.
   const full=!!old?.full||old?.count===4||res.count===4;
   if(!old||res.total>=old.score)s.parties[i]={wear:wear.slice(),score:res.total,rating:res.rating,votes:res.votes.slice(),count:res.count,full};
   else old.full=full;
   // Every secret actually worn gets its own keepsake, even on a lower-scoring replay.
   const archive=s.juryClips||(s.juryClips=[]);
   res.discoveries=res.clips.filter(code=>!archive.some(m=>m.code===code));
   for(const code of res.discoveries)archive.push({code,votes:res.votes.slice()});
   s.coins+=res.pay;s.wear=wear.slice();delete s.plans[i];
   ensure(i*30+60);
   return Object.assign({wear,repeat:!!old},res);
 }
 // Eight shifts per 64 days. Only record a block once a player actually opens it.
 const shiftTypes=['ice','rain','feast','ghost','luck','treasure','cake','night'];
 const isShift=n=>Number.isInteger(n)&&n>=0&&(n+1)%8===0;
 // Stages unlock in order. This high-water mark only tracks completed eight-stage shifts.
 function closedShift(s){
   // Stop at the last completed stage even when the entire history is perfect.
   let cleared=s.best.length;
   while(cleared&&s.best[cleared-1]!==1&&s.best[cleared-1]!==2)--cleared;
   const receipt=s.round?.status==='won'?s.round.n+1:0;
   const prior=Number.isSafeInteger(s.closed21)&&s.closed21>=0&&s.closed21<=100000?s.closed21:0;
   return Math.floor(Math.max(cleared,receipt,prior)/8)*8
 }
 function replayAt(s,n){
   return !!s.best[n]||isShift(n)&&n<closedShift(s)
 }
 function mergeClosed(s,value=0){
   s.closed21=Math.max(closedShift(s),Number.isSafeInteger(value)&&value>=0&&value<=100000?Math.floor(value/8)*8:0);
   if(s.round&&s.round.status!=='won'&&(s.round.replay||replayAt(s,s.round.n)))restoreShift(s,s.round)
 }
 function shiftAt(s,n,draw=false){
   if(!isShift(n)||replayAt(s,n))return '';
   const group=Math.floor(n/64),slot=Math.floor(n%64/8);
   let d=s.shift24?.[group];
   if(!Array.isArray(d)||d.length!==8||!shiftTypes.every(k=>d.includes(k))){
     if(!draw)return '';
     if(!s.shift24||typeof s.shift24!=='object'||Array.isArray(s.shift24))s.shift24={};
     d=shuffle(shiftTypes.slice());
     if(d[0]===s.shift24[group-1]?.[7])[d[0],d[1]]=[d[1],d[0]];
     if(d[7]===s.shift24[group+1]?.[0])[d[7],d[6]]=[d[6],d[7]];
     s.shift24[group]=d
   }
   return d[slot]
 }
 const wet=(r,i)=>!!r.special?.wet.includes(i);
 const iced=(r,i)=>!!r.special?.ice.includes(i);
 const plateIndex=(r,v)=>r.board.findIndex((x,i)=>x===v&&!iced(r,i));
 const room=r=>r.board.some((x,i)=>x===null&&!wet(r,i));
 function neighbors(a,b,cols){
   const d=Math.abs(a-b);return d===cols||(d===1&&Math.floor(a/cols)===Math.floor(b/cols))
 }
 const miniKinds=['treasure','cake','night'];
 const isMini=r=>miniKinds.includes(r.special?.kind);
 const eventSeconds=r=>r.special?.seconds||menu[r.n][2];
 const mealSet=()=>shuffle([1,2,5,6,9,10,13,14]);
 function replenish(r,i){
   const f=r.special;
   const offer=mealSet().filter(id=>!r.orders.includes(id)&&id!==f.last);
   const v=r.orders[i]=offer[0];f.last=v;
   const places=shuffle(r.board.flatMap((x,j)=>x===null?[j]:[]));
   for(let j=0;j<2&&places.length;j++)r.board[places.pop()]=v-1;
 }
 function wave24(f){
   const ids=shuffle([0,1,2,3,4,5,6,7,8]);
   f.holes=Array(9).fill(0);
   f.holes[ids[0]]=pick([5,5,10,10,10,30]);
   f.holes[ids[1]]=pick([5,5,10,10,30]);
   f.holes[ids[2]]=-10;
 }
 function setup24(r){
   const f=r.special,k=f.kind;
   f.v24=1;
   if(k==='ghost'){
     f.caught=0;
     f.trio=shuffle(r.board.flatMap((x,i)=>x===G?[i]:[])).map((i,c)=>({i,c,due:3000+c*1600}));
   }
   if(k==='ice'){f.noBlow36=true;f.next=5000;f.warn=-1;f.combo=0;f.melted=false}
   if(isMini(r)||k==='feast'){
     f.seconds=k==='feast'?45:30;
     r.left=f.seconds*1000;r.board.fill(null);r.pantry=[];
     f.score=0;
     if(k==='feast'){
       f.served=0;r.orders=[-1,-1,-1];
       for(let i=0;i<3;i++)replenish(r,i)
     }
     if(k==='treasure'){f.next=1150;f.fast28=0;f.errors28=0;f.waveStart28=0;wave24(f)}
     if(k==='cake'){f.layers=[];f.lives=3;f.perfect=0;f.origin=0;f.combo=0}
     if(k==='night'){
       f.dishes=mealSet().slice(0,6);f.list=shuffle(f.dishes.slice()).slice(0,5);
       f.step=0;f.peek=1;f.peekUntil=0;f.errors=0;f.show=0
     }
   }
 }
 const eligibleIce=(r,i)=>r.board[i]!=null&&r.board[i]<G&&r.board[i]%4<3&&!iced(r,i);
 function spread24(r,cols){
   const f=r.special;
   if(!f.ice.length||f.ice.length>=5)return;
   if(f.warn<0&&r.spent>=f.next-2000){
     const spots=r.board.flatMap((v,i)=>eligibleIce(r,i)&&f.ice.some(p=>neighbors(i,p,cols))?[i]:[]);
     if(spots.length)f.warn=pick(spots);
     else {f.next=r.spent+5000;return}
     f.next=Math.max(f.next,r.spent+1900);
     return {msg:'冰要蔓延了！在闪光格旁合成'}
   }
   if(r.spent>=f.next){
     const p=f.warn;f.warn=-1;f.next=r.spent+5000;
     if(eligibleIce(r,p)&&f.ice.some(i=>neighbors(p,i,cols)))f.ice.push(p);
     return {}
   }
 }
 function haunt24(r){
   const f=r.special;
   const t=f.trio.find(o=>!o.done&&!o.hidden&&o.due<=r.spent);
   if(!t)return;
   const spots=shuffle(r.board.flatMap((x,i)=>x!=null&&x<G?[i]:[]));
   const [a,b]=spots;
   if(t.c===2){
     t.disguise=pick(wants(r));t.due=60000;t.hidden=true;
     return {msg:'黄方块装成了一道菜，找找小尾巴！'}
   }
   t.done=true;r.board[t.i]=null;
   if(t.c===0&&a!=null){if(r.k46?.slots)r.k46.slots[a]=0;r.board[a]=null;r.bites++;return {msg:'红方块叼走了一份食材，快补货！'}}
   if(t.c===1&&b!=null){
     const tags=r.k46?.slots;if(tags){[tags[a],tags[b]]=[(tags[b]||0)&~15,(tags[a]||0)&~15];if(r.k46.next?.fresh===a||r.k46.next?.fresh===b)delete r.k46.next}
     [r.board[a],r.board[b]]=[r.board[b],r.board[a]];return {msg:'蓝方块交换了两份食材！'}}
   return {}
 }
 function catch24(r,i){
   const f=r.special,t=f?.trio?.find(o=>o.i===i&&!o.done);
   if(r.status!=='play'||!t||r.board[i]!==G||r.interruption)return;
   r.started=true;t.done=true;r.board[i]=null;r.extra+=8;f.caught++;
   if(f.caught===3)return '全抓到了！「我们只是来洗盘子的！」共 +24';
   return ['红','蓝','黄'][t.c]+'方块被逮住了！通关 +8'
 }
 // V28. Qualification and perfect clears use the original targets.
 // Collection points are independent of paid coins. Only skill unlocks the last tier.
 const feastPay28=n=>Math.min(300,16*Math.min(10,n)+10*Math.max(0,n-10));
 const cakePay28=f=>15*f.layers.length+17*f.perfect+(f.layers.length===8&&f.perfect===8&&f.lives===3?44:0);
 function treasurePay28(f){
   if(f.fast28>=23&&!f.errors28)return 300;
   const pts=f.score;
   return Math.min(260,Math.floor(Math.min(pts,100)*.9+Math.max(0,Math.min(pts,220)-100)*.5+Math.max(0,pts-220)*.25))
 }
 function canCash24(r){
   const f=r.special;
   return r.status==='play'&&!!f&&(f.kind==='feast'&&f.served>=5||f.kind==='treasure'&&f.score>=100)
 }
 function cash24(s,manual=true){
   const r=s.round;
   if(!canCash24(r))return false;
   const f=r.special,feast=f.kind==='feast';
   f.manual36=manual&&r.left>0;
   finish24(s,feast?f.served>=9:f.score>=220,0,0,feast?feastPay28(f.served):treasurePay28(f),
     feast?'狂欢 · 已上 '+f.served+' 份':f.score+' 分 · 双收 '+f.fast28+' 波');
   return true
 }
 function eventStep(s,ms,cols=4){
   const r=s.round,f=r.special;
   if(!r.started||r.status!=='play'||r.interruption||ms<=0)return;
   if(!f||!f.v24)return step(r,ms);
   r.spent+=Math.min(ms,r.left);r.left=Math.max(0,r.left-ms);
   if(f.kind==='cake')return cakeStep(s,ms);
   if(!r.left){
     if(!cash24(s,false))r.status='lost';
     return {}
   }
   if(f.kind==='ice')return spread24(r,cols);
   if(f.kind==='ghost')return haunt24(r);
   if(f.kind==='treasure'&&r.spent>=f.next){wave24(f);f.waveStart28=r.spent;f.next=Math.max(f.next+1150,r.spent+1000);return {}}
   if(f.kind==='night'){
     const j=Math.min(5,Math.floor(r.spent/1000));
     if(f.show!==j){f.show=j;if(j===5)f.answerAt28=r.spent;return {}}
     if(f.peekUntil&&r.spent>=f.peekUntil){f.peekUntil=0;return {}}
   }
 }
 // Positions in percent of playfield width, velocity in widths × 100 per second.
 // Each support must hold the centre of mass of the cake above it. Reserve
 // the remaining layers at the candidate x so at least that placement stays
 // feasible for the next cut, even on an extremely crooked tower.
 function cakeGoal(f){
   const a=f.layers,n=a.length,top=n?a[n-1]:50,load=Math.max(1,8-n);
   let lo=Math.max(16,top-(n?14:18)),hi=Math.min(84,top+(n?14:18)),mass=0;
   for(let j=n-1;j>=0;j--){
     mass+=a[j];
     const count=n-j+load;
     const left=Math.max(j?a[j-1]-15:31,a[j]-15);
     const right=Math.min(j?a[j-1]+15:69,a[j]+15);
     lo=Math.max(lo,(left*count-mass)/load);
     hi=Math.min(hi,(right*count-mass)/load);
   }
   // A pre-25 saved tower may predate support checks. Keep its earned layers.
   if(hi-lo<9){lo=Math.max(16,top-10);hi=Math.min(84,top+10)}
   return {lo,hi,mid:(lo+hi)/2,gold:3.25}
 }
 function cakeCarrier(f,elapsed){
   const turn=f.layers.length+3-f.lives;
   const period=[1630,1810,1490,1720,1540,1790,1570,1670][turn%8];
   const w=Math.PI*1000/period,dir=turn%2?1:-1;
   const phase=w*Math.max(0,elapsed)/1000;
   return {x:50+dir*30*Math.cos(phase),v:-dir*30*w*Math.sin(phase)}
 }
 function cakeRelease(f,elapsed){
   const {x,v}=cakeCarrier(f,elapsed),height=70-7.6*f.layers.length;
   const ms=480*Math.sqrt(height/70);
   const decay=Math.exp(-ms/300),land=x+.30*v*(1-decay),end=land+.041*v*decay;
   const {lo,hi,mid,gold}=cakeGoal(f);
   const miss=end<lo||end>hi,perfect=Math.abs(end-mid)<=gold;
   const sign=end<mid?-1:1;
   return {elapsed,x,v,ms,land,end,miss,perfect,sign,mid,age:0,stop:ms+(miss?530:f.layers.length===7?540:245)}
 }
 function cakeFrame(r,advance=0){
   const f=r.special,d=f.drop,n=f.layers.length,base=11+7.6*n;
   if(!d){
     const elapsed=Math.max(0,r.spent-f.origin+advance);
     return {...cakeCarrier(f,elapsed),elapsed,y:81,angle:0,scale:1,mode:'swing'}
   }
   const age=Math.min(d.stop,d.age+advance),t=Math.min(1,age/d.ms);
   const x=d.x+.30*d.v*(1-Math.exp(-age/300));
   if(t<1)return {mode:'fall',x,v:d.v*Math.exp(-age/300),y:81-(81-base)*t*t,angle:d.v*.047*Math.sin(Math.PI*t),scale:1};
   const contact=age-d.ms,p=Math.min(1,contact/82),at=d.land+(d.end-d.land)*p*(2-p);
   if(d.miss){
     const q=Math.min(1,contact/530);
     const clear=Math.max(2,31-Math.abs(d.end-(f.layers.at(-1)??50)));
     const slide=clear*Math.min(1,q*2.2)+12*q;
     return {mode:'slip',x:at+d.sign*slide,y:base+3*Math.sin(q*Math.PI)-Math.pow(Math.max(0,(q-.18)/.82),2)*(base+21),
        angle:d.sign*(q*103+65*q*q),scale:1-.09*Math.sin(p*Math.PI),q}
   }
   const q=Math.min(1,contact/245);
   return {mode:'land',x:at,y:base,angle:Math.sign(d.v)*Math.sin(q*Math.PI*2)*(1-q)*3,
      scale:1-.23*Math.sin(q*Math.PI*2.25)*(1-q),q}
 }
 function cakeStep(s,ms){
   const r=s.round,f=r.special,d=f.drop;
   if(!d){if(!r.left){r.status='lost';return {}}return}
   d.age+=ms;
   if(d.age<d.stop)return;
   delete f.drop;f.origin=r.spent;
   let msg;
   if(d.miss){
     f.combo=0;
     if(--f.lives<=0)r.status='lost';
     msg=d.sign*d.v>0?'滑过头啦，下次早一点放':'没够到，下次晚一点放';
   }else{
     f.layers.push(d.end);
     f.combo=d.perfect?(f.combo||0)+1:0;
     if(d.perfect)f.perfect++;
     const gain=cakePay28(f)-f.score;
     f.score+=gain;
     msg=d.perfect?(f.combo>1?'连续正中 ×'+f.combo:'正中！')+' +'+gain:
       (Math.abs(d.end-d.mid)>7?'接住了！下一层往'+(d.end>d.mid?'左':'右')+'补':'稳稳落下')+' +'+gain;
     if(f.layers.length===8)finish24(s,f.perfect>=5,0,0,f.score,'八层蛋糕 · 正中 '+f.perfect+' 次');
   }
   if(!r.left&&r.status==='play')r.status='lost';
   return {cake:true,bad:d.miss,perfect:d.perfect,msg}
 }
 function miniAct(s,i,shown){
   const r=s.round,f=r.special;
   if(!isMini(r)||r.status!=='play'||r.interruption||!Number.isInteger(i))return;
   if(!r.started){
     if(i!==-1)return;
     r.started=true;return {}
   }
   if(f.kind==='treasure'&&i>=0&&i<9){
     const points=f.holes[i];if(!points)return;
     const type46=points===5?1:points===10?2:points===30?4:0;
     f.types46=(f.types46||0)|type46;
     f.seq46=((f.seq46||'')+type46).slice(-6);
     if(f.seq46==='124124')f.twice46=true;
     if(points===10)f.shells36=(f.shells36||0)+1;
     f.holes[i]=0;f.score=Math.max(0,f.score+points);
     if(points<0)f.errors28++;
     else if(!f.holes.some(x=>x>0)&&r.spent-f.waveStart28<=800)f.fast28++;
     if(treasurePay28(f)===300)cash24(s,false);
     return {points,bad:points<0}
   }
   if(f.kind==='cake'&&i===0){
     if(f.drop||!r.left||f.layers.length>=8)return;
     const now=Math.max(0,r.spent-f.origin);
     const elapsed=Number.isFinite(shown)&&shown>=0&&shown<=now+1&&now-shown<=140?shown:now;
     f.drop=cakeRelease(f,elapsed);
     return {released:true}
   }
   if(f.kind==='night'&&f.show===5){
     if(i===-1&&f.peek){f.peekAt46=f.step;f.peek=0;f.peekUntil=r.spent+2500;return {msg:'就看一眼，别跟别人说。'}}
     if(i<0||i>5)return;
     if(f.dishes[i]!==f.list[f.step]){
       if(++f.errors===3)r.status='lost';
       return {bad:true,msg:'这位没点这个。再想想？'}
     }
     if(f.step===0)f.first36=f.errors;
     f.step++;
     if(f.step===5){
       const perfect=!f.errors&&!!f.peek,ms=Math.max(0,r.spent-(f.answerAt28??5000));
       const pay=perfect?(ms<=1800?300:220+Math.max(0,Math.floor((6000-ms)/100))):220-40*(1-f.peek)-30*f.errors;
       const label=perfect?'点菜用时 '+(Math.ceil(ms/10)/100).toFixed(2)+' 秒':(f.peek?'没偷看':'偷看 1 次')+' · 错 '+f.errors+' 次';
       finish24(s,perfect,0,0,pay,label)
     }
     return {msg:'第 '+f.step+' 份送到啦'}
   }
 }
 function installShift(s,r){
   const kind=shiftAt(s,r.n,true);if(!kind)return;
   const f=r.special={kind,wet:[],ice:[],lucky:0,seen:false};
   r.mode='special';r.pranked=false;
   const v=r.board,indices=shuffle(v.map((_,i)=>i));
   for(const i of indices)if(v[i]===G)v[i]=null;
   const empty=indices.filter(i=>v[i]===null);
   const pairs=indices.filter(i=>v[i]!=null&&v[i]<G&&v[i]%4<3&&v.indexOf(v[i])!==v.lastIndexOf(v[i]));
   if(kind==='ghost'){
     for(const i of empty.slice(0,3))v[i]=G
   }else if(kind==='rain'){
     // Prefer puddles by a matching pair so the first move can open space.
     const score=i=>[4,5].reduce((t,c)=>t+Number(pairs.some(p=>neighbors(i,p,c))),0);
     f.wet=empty.sort((a,b)=>score(b)-score(a)).slice(0,2)
   }else if(kind==='ice'){
     const choices=pairs.sort((a,b)=>Number(r.orders.includes(v[a]))-Number(r.orders.includes(v[b])));
     for(const i of choices){
       if(f.ice.some(j=>v[j]===v[i]))continue;
       f.ice.push(i);if(f.ice.length===3)break
     }
     for(const i of indices)if(f.ice.length<3&&eligibleIce(r,i))f.ice.push(i)
   }
   setup24(r)
 }
 function restoreShift(s,r){
   if((r.replay||replayAt(s,r.n))&&r.status!=='won'){
     if(isMini(r)||r.special?.served!=null){
       const normal=begin(s,r.n);
       for(const k of Object.keys(r))delete r[k];
       s.round=Object.assign(r,normal);return
     }
     // Resume an existing V17 replay without reactivating its event or undoing served dishes.
     r.replay=true;r.extra=0;delete r.tipDue18;delete r.guardOutcome;
     delete r.interruption;
     if(r.special||r.mode==='special'){
       delete r.special;r.mode=menu[r.n][3];
       let kept=false;
       r.board.forEach((v,i)=>{if(v===G){if(kept)r.board[i]=null;kept=true}});
       if(!kept&&!r.started&&r.board.includes(null))r.board[r.board.indexOf(null)]=G;
     }
     return
   }
   if(!isShift(r.n)){delete r.special;return}
   if(!r.special){
     // Don't change a legacy board in the middle of a timed run.
     if(r.status==='play'&&!r.started&&!r.interruption)installShift(s,r);
     return
   }
   const f=r.special;
   if(!shiftTypes.includes(f.kind)){delete r.special;return}
   if(!f.v24&&r.status!=='won'){
     shiftAt(s,r.n,true);
     const deck=s.shift24[Math.floor(r.n/64)],slot=Math.floor(r.n%64/8),j=deck.indexOf(f.kind);
     [deck[slot],deck[j]]=[deck[j],deck[slot]];
     if(!r.started&&r.status==='play'&&!r.interruption){installShift(s,r);return}
     if(f.kind==='ghost'||f.kind==='ice')setup24(r)
   }
   if(f.kind==='feast'&&f.served!=null&&r.status==='play')f.score=feastPay28(f.served);
   if(f.kind==='treasure'&&r.status==='play'){
     f.fast28??=0;f.errors28??=0;f.waveStart28??=Math.max(0,f.next-1150);
   }
   if(f.kind==='cake'&&r.status==='play'){
     if(!Array.isArray(f.layers)||f.layers.length>7||f.layers.some(x=>!Number.isFinite(x)||x<15||x>85)
         ||![1,2,3].includes(f.lives)||!Number.isInteger(f.perfect)||f.perfect<0||f.perfect>f.layers.length)throw Error('Invalid cake');
     if(!Number.isFinite(f.origin)||f.origin>r.spent||f.origin<0)f.origin=r.spent;
     f.score=cakePay28(f);
     if(f.drop){
       const {elapsed,age}=f.drop;
       if(!Number.isFinite(elapsed)||elapsed<0||elapsed>30001||!Number.isFinite(age)||age<0)throw Error('Invalid cake time');
       f.drop=cakeRelease(f,elapsed);
       f.drop.age=Math.min(age,f.drop.stop)
     }
   }
   const safe=(list,check)=>Array.isArray(list)?[...new Set(list)].filter(i=>Number.isInteger(i)&&i>=0&&i<20&&check(i)).slice(0,f.kind==='ice'?5:2):[];
   f.wet=f.kind==='rain'?safe(f.wet,i=>r.board[i]===null):[];
   f.ice=f.kind==='ice'?safe(f.ice,i=>Number.isInteger(r.board[i])&&r.board[i]<G&&r.board[i]%4<3):[];
   f.lucky=Number.isSafeInteger(f.lucky)?f.lucky:0;r.mode='special'
 }
 function shiftMerge(r,a,b,x,cols,rng){
   const f=r.special,fx=[];
   if(f.kind==='ice'&&f.ice.length){
     r.beats=r.beats.filter(t=>r.spent-t<=4000);r.beats.push(r.spent);
     const blow=r.beats.length>=3;
     if(blow)f.noBlow36=false;
     const near=i=>i===a||i===b||neighbors(a,i,cols)||neighbors(b,i,cols);
     if(f.warn>=0&&near(f.warn)){f.warn=-1;f.next=r.spent+5000}
     f.ice=f.ice.filter(i=>{
       if(!blow&&!near(i))return true;
       fx.push(i);return false
     });
     if(!f.ice.length&&!f.melted){
       f.melted=true;r.extra+=35;f.warn=-1;
       return {fx,msg:(blow?'小兰吹风机出动！':'全部解冻！')+'通关 +35'}
     }
     if(fx.length)return {fx,msg:'咔嚓！冰块融化啦'}
   }
   if(f.kind==='rain'){
     f.wet=f.wet.filter(i=>{
       if(!neighbors(a,i,cols)&&!neighbors(b,i,cols))return true;
       fx.push(i);return false
     });
     if(fx.length>=2)f.wiped36=true;
     if(fx.length)return {fx,msg:f.wet.length?'擦干一格积水！':'案板全擦干啦！'}
   }
   if(f.kind==='luck'){
     const next=x+1;
     // Never skip a requested dish, cross families or exceed the last tier.
     if(next%4<3&&!r.orders.includes(next)&&r.orders.some(o=>o>next&&base(o)===base(next))&&(!f.lucky||rng()<.25)){
       ++r.board[b];++f.lucky;
       return {fx:[b],lucky:true,msg:'幸运连升！直接做出'+menuAt(r.n).food[next+1]}
     }
   }
   return {}
 }
 function begin(s,n){
   forestSave(s);ensure(n);s.closed21=closedShift(s);
   const [title,dishes,t,mode]=menu[n];
   const board=Array(20).fill(null);
   const r=s.round={n,board,orders:dishes.slice(),mode,clockVersion:8,left:t*1000,spent:0,started:false,merges:0,bites:0,status:'play',beats:[],pranked:false,extra:0};
   if(n===0) r.board=[0,0,4,12,8,1,null,5,G,null,12,8,null,0,4,null,13,4,null,8];
   else{
    const pantry=prepare(n,dishes);
    const pool=[G,...pantry.splice(0,isGem(n)?14:13).map(p=>p[1])];
    r.pantry=pantry;
    const free=shuffle(Array.from({length:20},(_,i)=>i));
    while(pool.length<Math.max(12,Math.min(16,dishes.length+9)))pool.push(pick([0,4,8,12]));
    pool.forEach(x=>board[free.pop()]=x);
   }
   if(replayAt(s,n))r.replay=true;
   else installShift(s,r);
   startProof36(r);
   return r;
 }
 const count=r=>r.orders.filter(d=>d<0).length;
 const order=(r,n)=>r.orders.findIndex((d,i)=>d>=0&&i%3===n);
 const guestFor=(r,id)=>id===null||id<0||id>=G?-1:names.slice(0,3).findIndex((_,n)=>r.orders[order(r,n)]===id);
 const wants=r=>[0,1,2].map(n=>r.orders[order(r,n)]).filter(v=>v!==undefined);
 const base=v=>v-(v%4);
 function deficit(r,d){
   let q=1<<(d%4);
   for(const x of r.board)if(x!==null&&x>=base(d)&&x<=d)q-=1<<(x%4);
   return Math.max(0,q);
 }
 const canPerfect=r=>{
   const f=r.special;
   if(f?.served!=null)return f.served>=9;
   if(f?.kind==='treasure')return f.score>=220;
   if(f?.kind==='night')return !f.errors&&!!f.peek;
   if(f?.kind==='cake')return f.perfect>=5;
   return r.spent<=perfectBy(r.n)*1000
 };
 function step(r,ms){
   if(!r.started||r.status!=='play'||r.interruption||ms<=0)return;
   r.spent+=ms;r.left=Math.max(0,r.left-ms);
   if(!r.left)r.status='lost';
 }
 function stock(r,id){
    if(isMini(r))return [];
    const free=shuffle(flatten(r.board,(v,i)=>v===null&&!wet(r,i)?[i]:[]));
    if(!free.length||r.status!=='play'||r.interruption)return [];
    const missing=wants(r).filter(v=>deficit(r,v)>0);
    const ids=missing.length?missing:wants(r);
    if(id!==undefined){const i=ids.indexOf(id);if(i>=0)ids.splice(i,1);ids.unshift(id)}
    const portion=[];
    for(const p of r.special?.ice||[]){
      const x=r.board[p];
      if(plateIndex(r,x)<0&&portion.length<free.length)portion.push(x)
    }
    for(let v of ids){
      const b=base(v);
      let need=deficit(r,v);
      for(const p of portion)if(p>=b&&p<=v)need-=1<<(p%4);
      if(need<=0){if(missing.length)continue;need=2}
      for(let k=0;k<2&&portion.length<Math.min(free.length,4)&&need>0;k++){
        const index=r.pantry?r.pantry.findIndex(([dish,x])=>dish===v&&(1<<(x%4))<=need):-1;
        const item=index<0?(r.pantry&&need>=4&&v%4>=2?b+1:b):r.pantry.splice(index,1)[0][1];
        portion.push(item);need-=1<<(item%4)
      }
    }
    r.started=true;
    const placed=free.slice(0,portion.length);
    placed.forEach((p,i)=>r.board[p]=portion[i]);
    return placed;
 }
 function trick(r,i){
   if(r.status!=='play'||r.interruption||r.board[i]!==G||r.pranked)return;
   if(r.mode==='bun'){r.pranked=true;r.board[i]=null;if(r.replay)return '被你发现啦！方块溜走了。';r.extra+=10;return '抓到假'+menuAt(r.n).food[4]+'啦！通关再加 10 金币'}
   if(r.mode==='gift'&&r.merges>0){
     const list=wants(r).sort((a,b)=>deficit(r,b)-deficit(r,a));
     r.pranked=true;r.board[i]=list[0];
     return '方块悄悄放下了'+menuAt(r.n).food[list[0]];
   }
 }
 // Progress that belongs to one attempt stays on that round, including on reload.
 function startProof36(r){
   const t=r.proof36={path:''};
   if(!r.special&&!isGem(r.n)&&menuAt(r.n).food[0]==='草莓')
     t.berries=r.board.flatMap((v,i)=>v===0?[i]:[]);
 }
 function ready36(r){
   if(r.special||isGem(r.n)||count(r)!==0)return false;
   const want=wants(r),available=r.board.slice();
   if(want.length!==3)return false;
   for(const dish of want){
     const j=available.indexOf(dish);
     if(j<0)return false;
     available[j]=null
   }
   return true
 }
 function touched36(r,positions){
   const t=r.proof36;
   if(t?.berries?.length)t.berries=t.berries.filter(i=>!positions.includes(i));
 }
 function noteDish36(r,n,id,p){
   const t=r.proof36||(r.proof36={path:''});
   if(ready36(r))t.ready=true;
   if(typeof t.path==='string'&&t.path.length<24)t.path+=n;
   const g=t.miss;
   if(g){
     if(n===g.n&&id===g.id&&r.spent>=g.at&&r.spent-g.at<=5000&&g.made.includes(p))t.remade=true;
     g.made=g.made.filter(j=>j!==p)
   }
 }
 function move(r,a,b,cols=4,rng=Math.random){
   const v=moveBoard36(r,a,b,cols,rng);
   if(!v||v.kind==='no')return v;
   touched36(r,[a,b]);
   const t=r.proof36,g=t?.miss;
   if(g&&r.spent-g.at<=5000){
     if(v.kind==='move')g.made=g.made.map(j=>j===a?b:j===b?a:j);
     else{
       g.made=g.made.filter(j=>j!==a&&j!==b);
       if(v.kind==='merge'&&r.board[b]===g.id)g.made.push(b)
     }
   }
   if(t&&ready36(r))t.ready=true;
   return v
 }
 function moveBoard36(r,a,b,cols=4,rng=Math.random){
   const x=r.board[a],y=r.board[b];
   if(r.status!=='play'||r.interruption||a===b||x==null||b<0||b>=20)return;
   if(isMini(r))return;
   if(r.special?.trio&&(x===G||y===G))return {kind:'no',at:a,msg:'直接点一下，抓住方块！'};
   if(wet(r,b))return {kind:'no',at:b,msg:'在积水上下左右合成就能擦干'};
   if((iced(r,a)||iced(r,b))&&x!==y)return {kind:'no',at:b,msg:'用一份相同的食材来解冻'};
   r.started=true;
   if(r.special?.kind==='ghost'&&x===G&&y===G){
     r.board[a]=r.board[b]=null;r.pranked=!r.board.includes(G);
     return {kind:'boo',at:b,fx:[a,b],msg:'啪！两只方块击掌飘走了'}
   }
   if((x===G||y===G)&&y!==null){
     const p=x===G?a:b,f=x===G?b:a;
     r.board[f]=null;++r.bites;
     if(r.special?.kind==='ghost'){
       r.board[p]=null;r.pranked=!r.board.includes(G);
       return {kind:'bite',at:p,fx:[p],msg:'方块叼走了'+menuAt(r.n).food[x===G?y:x]+'，可以补货'}
     }
     if(r.bites===3){r.board[p]=null;r.pranked=true}
     return {kind:'bite',at:p,msg:r.bites===3?'第三口，方块撑得飘走了！':'方块偷吃了'+menuAt(r.n).food[x===G?y:x]+'，取食材能补回'};
   }
   if(x!==y){
     [r.board[a],r.board[b]]=[y,x];
     return {kind:'move',at:b};
   }
   if(x%4===3)return {kind:'no',at:a,msg:'已经是最高级啦'};
   r.board[a]=null;r.board[b]++;++r.merges;
   if(r.special)return {kind:'merge',at:b,...shiftMerge(r,a,b,x,cols===5?5:4,rng)};
   let msg='';
   const g=r.board.indexOf(G);
   if(g>=0&&!r.pranked){
     if(r.mode==='gift'&&r.merges===1)msg='方块带了礼物，点它收下！';
     if(r.mode==='sneeze'&&r.merges===2){
       let spots=shuffle(flatten(r.board,(v,i)=>i!==b&&i!==g&&guestFor(r,v)<0?[i]:[])).slice(0,8);
       if(spots.length>1){
         touched36(r,spots);(r.k46||(r.k46={})).sneeze=spots;
         let last=r.board[spots[spots.length-1]];
         for(let k=spots.length-1;k>0;k--)r.board[spots[k]]=r.board[spots[k-1]];
         r.board[spots[0]]=last;
       }
       r.pranked=true;msg='阿嚏！食材换位置了';
     }
     if(r.mode==='judge'){
       r.beats=r.beats.filter(m=>r.spent-m<=8000);r.beats.push(r.spent);
       if(r.beats.length>=3){r.board[g]=null;r.pranked=true;msg='监工溜了，空出一格！'}
     }
   }
   return {kind:'merge',at:b,msg};
 }
 // Reserve the exact serving, even when another diner wants the same food.
 const guardCoins=10;
 function serving(r,n,src){
   if(isMini(r))return;
   const i=order(r,n);
   if(i<0||r.status!=='play'||r.left<=0||r.interruption)return;
   const id=r.orders[i],p=r.board[src]===id&&!iced(r,src)?src:plateIndex(r,id);
   if(p<0)return;
   return {i,id,p,n}
 }
 function validInterruption(r){
   const q=r.interruption;
   return q && r.status==='play' && r.left>0 && !r.guardOutcome &&
     Number.isInteger(q.p)&&q.p>=0&&q.p<20&&Number.isInteger(q.n)&&q.n>=0&&q.n<3&&
     q.i>=0&&order(r,q.n)===q.i&&r.orders[q.i]===q.id&&r.board[q.p]===q.id&&
     Number.isFinite(q.lo)&&Number.isFinite(q.hi)&&0<q.lo&&q.lo<q.hi&&q.hi<1
 }
 function tryServe(s,n,src,air=false,rng=Math.random){
   const r=s.round,plate=serving(r,n,src);
   if(!plate)return;
   // Skip the first two lessons and the last five seconds. At most once per run.
   if(!r.special?.trio&&r.special?.served==null&&!replayAt(s,r.n)&&!r.replay&&r.n>=2&&!r.guardOutcome&&r.left>5000&&rng()<.05){
     const width=r.n<10?40:r.n<30?36:32;
     const left=13+Math.floor(rng()*(75-width));
     r.started=true;
     r.interruption={...plate,air,lo:left/100,hi:(left+width)/100};
     return {pending:true}
   }
   return deliver(s,plate)
 }
 function resolveGuard(s,pos){
   const r=s.round,q=r.interruption;
   if(replayAt(s,r.n)||r.replay||!validInterruption(r)||!Number.isFinite(pos)||pos<0||pos>1)return;
   delete r.interruption;
   if(pos<q.lo||pos>q.hi){
     r.guardOutcome='miss';r.board[q.p]=null;
     const proof=r.proof36||(r.proof36={path:''});
     proof.miss={at:r.spent,id:q.id,n:q.n,made:[]};
     return {miss:true,id:q.id,p:q.p,n:q.n}
   }
   r.guardOutcome='hit';
   r.tipDue18=true;
   return {...deliver(s,q),air:q.air,tip:guardCoins}
 }
 function serve(s,n,src){
   const plate=serving(s.round,n,src);
   if(plate)return deliver(s,plate)
 }
 function deliver(s,{i,id,p,n}){
   const r=s.round;
   if(r.status!=='play'||r.result||r.orders[i]!==id||r.board[p]!==id)return;
   noteDish36(r,n,id,p);
   r.board[p]=null;r.orders[i]=-1;r.started=true;
   const f=r.special;
   if(f?.served!=null){
     const j=++f.served;
     f.score=feastPay28(j);
     if(f.score===300)cash24(s,false);else replenish(r,i)
   }else if(count(r)===r.orders.length){
     const perfect=canPerfect(r);
     finish24(s,perfect,perfect?100:75,Math.min(20,Math.round(20*r.left/(1000*menu[r.n][2]))))
   }
   return {id,p,n};
 }
 function finish24(s,perfect,basePay,bonus,eventPay=0,label=''){
     const r=s.round,prev=s.best[r.n]||0;
     if(r.status!=='play'||r.result)return;
     const keepsake=[4,9,14].includes(r.n);
     const repeat=!!r.replay||replayAt(s,r.n);
     const firstFeast=!repeat&&!r.special?.v24&&r.special?.kind==='feast'&&shiftAt(s,r.n)==='feast'&&r.n===s.best.length;
     if(isShift(r.n))s.closed21=Math.max(closedShift(s),r.n+1);
     if(!repeat&&isGem(r.n))awardChallenge(s,r.n);
     // New guard tips are held until victory. V17 had already credited its successful guards.
     const paid=!repeat&&r.guardOutcome==='hit'?guardCoins:0;
     const regular=basePay+bonus+(repeat?0:r.extra+eventPay);
     const double=firstFeast?regular+paid:0;
     const earned=Math.min(r.special?300:Infinity,regular+double+paid);
     const payout=earned-paid;
     r.result={diamonds:!repeat&&isGem(r.n)?gemPrize:0,invite:!repeat&&isFair(r.n),perfect,basePay,bonus,paid,double,repeat,earned,eventPay:Math.min(300,eventPay),label};
     if(!repeat&&(r.n+1===medalsAfter||r.n+1===homeAfter))r.result.guide=r.n+1;
     r.status='won';s.clears++;if(perfect)s.perfects++;
     s.coins+=payout+(r.tipDue18?paid:0);delete r.tipDue18;s.best[r.n]=Math.max(prev,perfect?2:1);
     if(keepsake&&!s.album.includes(r.n))s.album.push(r.n);
     if(isParty(r.n))ensure(r.n+30);
 }
 const owns=(s,n,x)=>x===0||s.owned.includes(id(n,x));
 function wear(s,n,x){
  if(!Number.isInteger(n)||n<0||n>3||!Number.isInteger(x)||x<0||x>=looks[n].length||!owns(s,n,x))return false;
  s.wear[n]=x;return true;
 }
 function equipBest(s){
   const selected=s.wear.slice();
   const value=(n,x)=>rarity(n,x)*10+frame(s,id(n,x));
   for(const c of s.owned){
    const n=owner(c),x=slot(c);
    if(n<4&&looks[n][x]&&value(n,x)>value(n,selected[n]))selected[n]=x
   }
   const changed=selected.filter((v,n)=>v!==s.wear[n]).length;
   selected.forEach((x,n)=>wear(s,n,x));return changed
 }
 const frames=['初见','铜框','银框','金框','彩框'],marks=Object.freeze([1,3,10,20,50]);
 const grade=n=>n>=marks[4]?4:n>=marks[3]?3:n>=marks[2]?2:n>=marks[1]?1:0;
 const refundCoins=20;
 const copiesEver=(s,id)=>(s.pieces[id]||0)+(s.refunds27?.[id]||0);
 const clothingLabel=(count,g=grade(count),refund=0)=>refund===refundCoins?'返 '+refundCoins+' 金币':count===1?'新衣':g>grade(count-1)?'升'+frames[g]:g===4?'已满级':count+'/'+marks[g+1]+' 件';
 const frame=(s,k)=>grade(s.pieces[k]||0);
 // Furniture shares the clothing distribution, but each pool owns a separate counter.
 const catalog=["樱桃小木凳","格子布沙发","藤编摇椅","牛奶矮柜","松木小床","睡莲坐垫","蘑菇圆桌","南瓜扶手椅","吐司靠枕","奶糖书架","木马摇摇","云朵吊椅","草莓被窝","海盐浴缸","小熊写字台","向日葵沙发","蓝莓茶几","奶油梳妆台","竹叶吊床","金鱼矮柜","贝壳公主床","月弯弯秋千","兔兔面包车","极光钢琴","坐扁了的蛋包饭","雏菊炖锅","小麦花瓶","红壶茶具","果酱罐头","烤面包机","陶土水壶","橘子木箱","碎花抱枕","旧书一摞","圆圆鱼缸","蜗牛闹钟","幸运风车","石头标本盒","多肉小花园","奶香打蛋机","金灿灿蜂巢","泡泡留声机","铃兰铃鼓","软糖扭蛋机","瓶中小帆船","萤火虫温室","玻璃旋转木马","水晶许愿树","星星小剧场","咸鱼大王","牛奶提灯","蘑菇夜灯","粉色床头灯","树枝落地灯","企鹅风扇","古董收音机","旧电视机","电饭锅","橡果暖炉","蓝莓台灯","纸船夜灯","猫爪唱片机","橡果路灯","荷叶喷泉","棉花糖云灯","小鸭泡泡机","布谷鸟钟","金桂花树","蝙蝠小壁炉","琉璃水母灯","水晶月球仪","奶油城堡钟","星海望远镜","彩虹瀑布","不明飞行煎蛋","海盐条纹毯","桃子地垫","三叶草地垫","饼干地毯","太阳花地垫","青竹屏风","藤编收纳筐","幸运雨伞架","小熊衣架","蘑菇信箱","荷包蛋垫","西瓜游泳池","松鼠帐篷","草莓猫窝","海星贝壳毯","野餐篮","秋千花架","珊瑚盆景","胡萝卜菜圃","彩虹滑梯","月光珊瑚屏","玫瑰花拱门","兔耳摇摇船","樱花泡汤池","大魔法蘑菇屋"].map((name,id)=>{
   const slot=id%25;
   const t=slot<12?0:slot<19?1:slot<23?2:slot===23||id===99?3:4;
   return {id,name,t,type:Math.floor(id/25),rug:[75,76,77,78,79,85,89].includes(id)};
 });
 const decorPools=weights.map((_,i)=>catalog.filter(it=>it.t===i).map(it=>it.id));
 function pickTier(pity,rng=Math.random){
   let draw=Math.floor(rng()*10000),t=0;
   while(t<4&&draw>=weights[t])draw-=weights[t++];
   const safe=t===0&&pity>=29;
   return {t:safe?1:t,safe};
 }
 function furnishings(s){
   const h=forestSave(s);
   if(!h.decor)h.decor={counts:{},layouts:[[],[],[],[]],eggs:[0,0,0,0],pity:0,total:0,recent:[]};
   return h.decor;
 }
 function drawDecor(s,n,rolls){
   if(!canVisit(s)||![1,10].includes(n)||!(s.coins>=n*DEAL)||s.pending)return null;
   const d=furnishings(s),cards=[];
   s.coins-=n*DEAL;
   for(let j=0;j<n;j++){
     const {t,safe}=pickTier(d.pity,rolls?()=>((rolls[j]+.5)/10000):Math.random),id=pick(decorPools[t]);
     d.pity=t===0?d.pity+1:0;
     const card={id,count:d.counts[id]=(d.counts[id]||0)+1,t,safe,seq:++d.total};
     cards.push(card);d.recent.unshift(card)
   }
   d.recent=d.recent.slice(0,30);return cards;
 }
 function available(d,id,room=-1,draft=[]){
   return (d.counts[id]||0)-d.layouts.reduce((n,layout,i)=>n+(i===room?draft:layout).filter(x=>x.id===id).length,0);
 }
 const furnitureWidth=id=>catalog[id].rug?37:[0,3].includes(catalog[id].type)?27:21;
 // Use the opaque image bounds for layout, selection, overlap and rendering.
 const ratios18=[0.9064,1.3931,0.92,1.0881,1.0734,1.3491,1.1641,1.0541,1.1535,0.969,1.0365,0.825,0.9139,1.1872,1.0043,1.1127,1.0372,0.8954,1.2367,0.8739,1.0086,0.954,0.9574,0.9915,1.2289,1.2176,0.7645,1.1214,1.0141,0.9134,1.1127,1.0825,1.1268,1.0762,1.0429,1.1262,0.7308,1.0175,1.0478,0.9394,0.9635,0.8583,1.0935,0.6638,1.5089,0.9745,0.875,1.0083,1.0212,0.975,0.594,0.9761,0.8728,0.8255,1.0631,1.0603,0.9171,1.0209,0.8717,0.9585,1.0148,0.9318,0.6826,1.1048,0.8533,1.2678,0.7773,0.9576,1.1429,0.7094,0.8066,0.8927,0.9058,1.0533,1.0972,1.6319,1.1606,1.2881,1.2881,1.2473,1.014,1.1475,0.6509,0.7627,0.9398,1.481,1.3333,1.0622,0.9954,1.1724,1.0431,1.0271,1.033,1.2567,1.2079,1.0783,1.0619,0.9524,1.0256,1.0128];
 const decorScale=value=>Number.isFinite(value)?Math.max(50,Math.min(200,Math.round(value))):100;
 function furnitureSize(o){
   const w=furnitureWidth(o.id)*decorScale(o.scale)/100,ratio=ratios18[o.id];
   return {width:w*Math.min(1,ratio),height:w/Math.max(1,ratio)}
 }
 function boundFurniture(o){
   const scale=decorScale(o.scale);
   if(scale===100)delete o.scale;else o.scale=scale;
   const {width,height}=furnitureSize(o),min=Math.ceil((width/2+1)*10)/10;
   const top=Math.max(catalog[o.id].rug?65:56,Math.ceil((height+2)*10)/10);
   o.x=Math.round(Math.max(min,Math.min(100-min,o.x))*10)/10;
   o.y=Math.round(Math.max(top,Math.min(98,o.y))*10)/10;
   return o;
 }
 // Manual slots sit on either side of the resident (z-index 760). Without
 // them keep the original floor positions and the DOM tie-break for old saves.
 function validLayer31(n){return Number.isInteger(n)&&n!==0&&Math.abs(n)<=16}
 function manual31(items){
   return items.length>0&&items.every(o=>validLayer31(o?.layer31))&&new Set(items.map(o=>o.layer31)).size===items.length
 }
 function depth31(o){
   return validLayer31(o.layer31)?760+o.layer31:Math.round(o.y*10)-(catalog[o.id].rug?630:0)
 }
 function stack31(items){
   return items.map((_,i)=>i).sort((a,b)=>depth31(items[b])-depth31(items[a])||b-a)
 }
 function pinStack31(items,order,ahead){
   const result=items.map(o=>({...o}));
   order.forEach((index,i)=>{result[index].layer31=i<ahead?ahead-i:ahead-i-1});
   return result
 }
 function reorder31(items,selected,delta){
   if(delta===0){
     if(!manual31(items))return null;
     return items.map(({layer31,...o})=>o)
   }
   if(!items[selected]||![-16,-1,1,16].includes(delta))return null;
   const order=stack31(items),from=order.indexOf(selected),to=Math.max(0,Math.min(items.length-1,from+delta));
   if(from===to)return null;
   order.splice(from,1);order.splice(to,0,selected);
   return pinStack31(items,order,items.filter(o=>depth31(o)>760).length)
 }
 function insert31(items,p){
   const next=items.concat(p);
   if(!manual31(items))return next;
   const order=stack31(items),ahead=items.filter(o=>depth31(o)>760).length;
   if(catalog[p.id].rug){
     order.push(items.length);return pinStack31(next,order,ahead)
   }
   order.unshift(items.length);
   return pinStack31(next,order,ahead+Number(ahead>0||depth31(p)>760))
 }
 function applyDecor(s,i,draft){
   if(!canVisit(s)||!Number.isInteger(i)||!forestSave(s).lots[i]||!Array.isArray(draft)||draft.length>16)return false;
   const d=furnishings(s);
   if(!draft.every(o=>o&&Number.isInteger(o.id)&&catalog[o.id]&&Number.isFinite(o.x)&&Number.isFinite(o.y)&&available(d,o.id,i,draft)>=0))return false;
   const custom=manual31(draft);
   d.layouts[i]=draft.map(o=>boundFurniture({id:o.id,x:o.x,y:o.y,flip:!!o.flip,scale:o.scale,...(custom?{layer31:o.layer31}:{})}));return true;
 }

 function roll(s,n,rolls){
   if((n!==1&&n!==10)||s.pending||s.coins<n*DEAL)return null;
   const cards=[];
   s.coins-=n*DEAL;
   for(let j=0;j<n;j++){
     const {t,safe}=pickTier(s.pity,rolls?()=>((rolls[j]+.5)/10000):Math.random);
     s.pity=t===0?s.pity+1:0;
     const code=pick(pools[t]),kept=s.pieces[code]||0,count=copiesEver(s,code)+1;
     const refund=kept>=marks[4]?refundCoins:0;
     if(refund){
       const returned=s.refunds27||(s.refunds27={});
       returned[code]=(returned[code]||0)+1;
       s.coins+=refund
     }else{
       s.pieces[code]=kept+1;
       if(!s.owned.includes(code))s.owned.push(code)
     }
     const g=grade(s.pieces[code]),label=clothingLabel(count,g,refund);
     const card={code,count,t,g,safe,label,seq:++s.total,...(refund?{refund}:{})};
     s.recent.unshift(card);cards.push(card);
   }
   s.recent.length=Math.min(s.recent.length,30);
   s.pending=cards;
   return cards;
 }
 // Hashes are public campaign lookup keys. Receipts belong to one local save.
 // Each entry has digest (SHA-256 of normalized UTF-8), optional start/end (ms),
 // and prizes { coins, diamonds, outfits: [[code,count]], furniture: [[id,count]] }.
 const giftList17=[{"digest":"32217416da9da4bb94e2462d141c8d0eb1d633afbae06538869f9803937be0d4","prizes":{"coins":3000}}];
 const normalizeGift=value=>String(value).normalize('NFKC').trim().toUpperCase();
 async function giftDigest(value){
   const bytes=new TextEncoder().encode(normalizeGift(value));
   const sum=await crypto.subtle.digest('SHA-256',bytes);
   return Array.from(new Uint8Array(sum),x=>x.toString(16).padStart(2,'0')).join('')
 }
 function redeem(s,digest,persist,now=Date.now()){
   const entry=giftList17.find(e=>e.digest===digest);
   if(!entry)return {error:'没有找到这个兑换码，请核对后再试。'};
   const claimed=Array.isArray(s.redeemed17)?s.redeemed17:[];
   if(claimed.includes(digest))return {error:'这份礼物已经领过啦。'};
   if(entry.start!=null&&now<entry.start)return {error:'还没到领取时间哦。'};
   if(entry.end!=null&&now>=entry.end)return {error:'这个兑换码已经过期了。'};
   const prizes=entry.prizes||{},decor=furnishings(s),rewards=[];
   const next={coins:s.coins,diamonds:s.diamonds,owned:s.owned.slice(),pieces:{...s.pieces},redeemed17:claimed.concat(digest)};
   const counts={...decor.counts};
   const bad={error:'礼物配置有误，暂时无法领取。'};
   const valid=n=>Number.isSafeInteger(n)&&n>0;
   for(const key of ['coins','diamonds']){
     if(prizes[key]==null||prizes[key]===0)continue;
     if(!valid(prizes[key])||!valid(next[key]+prizes[key]))return bad;
     next[key]+=prizes[key];rewards.push((key==='coins'?'金币':'钻石')+' +'+prizes[key])
   }
   for(const key of ['outfits','furniture']){
     if(prizes[key]==null)continue;
     if(!Array.isArray(prizes[key]))return bad;
     for(const item of prizes[key]){
       if(!Array.isArray(item)||item.length!==2||!valid(item[1]))return bad;
       const [id,amount]=item;
       if(key==='outfits'){
         if(!all.includes(id))return bad;
         if(!next.owned.includes(id))next.owned.push(id);
         next.pieces[id]=(next.pieces[id]||0)+amount;
         if(!valid(next.pieces[id]))return bad;
         rewards.push(names[owner(id)]+' · '+looks[owner(id)][slot(id)]+' ×'+amount)
       }else{
         if(!Number.isInteger(id)||!catalog[id])return bad;
         counts[id]=(counts[id]||0)+amount;if(!valid(counts[id]))return bad;
         rewards.push(catalog[id].name+' ×'+amount)
       }
     }
   }
   if(!rewards.length)return bad;
   const previous={revision:s.revision},lastCounts=decor.counts;
   for(const key of Object.keys(next))previous[key]=s[key];
   Object.assign(s,next);decor.counts=counts;
   let written=false;
   try{written=persist()===true}catch{}
   if(!written){
     Object.assign(s,previous);decor.counts=lastCounts;
     return {error:'存档未写入，本次没有领取。请稍后重试。'}
   }
   return {rewards};
 }
 function daily(s,now,elapsed=0){
   const day=new Date(now+8*3600000).toISOString().slice(0,10);
   let added=0;
   if(!s.daily||day>s.daily.day){s.daily={day,ms:0,paid:false};added+=300}
   if(s.daily.day===day){
     const delta=Math.min(Math.max(0,elapsed),(now+28800000)%86400000);
     s.daily.online24=Math.min(1800000,(s.daily.online24??s.daily.ms??0)+delta)
   }
   if(s.daily.day===day&&!s.daily.paid){
     s.daily.ms=Math.min(600000,s.daily.ms+Math.max(0,elapsed));
     if(s.daily.ms===600000){s.daily.paid=true;added+=500}
   }
   s.coins+=added;return added;
 }
 function gesture(r,i,j,dx,dy,dt,onGuest,pastEdge){
   if(Math.hypot(dx,dy)<10)return {kind:'tap'};
   if(r.board[i]==null)return {kind:'cancel'};
   const n=iced(r,i)?-1:guestFor(r,r.board[i]);
   if(n>=0&&(onGuest||pastEdge||(-dy>38&&-dy>Math.abs(dx)*1.2&&dt<360)))return {kind:'serve',guest:n};
   if(j>=0&&j!==i)return {kind:'move',to:j};
   return {kind:onGuest?'wrong':'cancel'};
 }
 return {unpack37,bakes37,drawAll37,ready36,treasurePay28,refundCoins,copiesEver,eventStep,isMini,miniAct,eventSeconds,canCash24,cash24,catch24,cakeFrame,cakeGoal,closedShift,mergeClosed,replayAt,shiftTypes,isShift,shiftAt,iced,wet,room,plateIndex,menuAt,foodKey,menuSpan,pranksAt,homeAfter,medalsAfter,normalizeGift,giftDigest,redeem,pickTier,catalog,decorPools,furnishings,drawDecor,applyDecor,available,depth31,manual31,stack31,insert31,reorder31,furnitureWidth,furnitureSize,decorScale,boundFurniture,bgmList,isGuofeng,judges,tryServe,resolveGuard,guardCoins,gemPrize,roundSeconds,perfectBy,canVisit,canSeeMedals,buildCosts,buildMinutes,isGem,isFair,forestSave,settleLots,construct,fairWidth,fairHeight,fairTime,cluster,bestCluster,openFair,tapFair,advanceFair,fairValue,equipBest,theme,rarity,id,owner,slot,feature,banquet,isParty,target,ensure,unlocked,migrate,entryAllowed,defaultPlan,evaluate,choose,matchAll,enter,G,gesture,names,looks,bios,menu,food,themes,pranks,all,DEAL,fresh,begin,step,count,order,guestFor,wants,base,deficit,canPerfect,stock,trick,move,serve,owns,wear,ranks,weights,pools,tier,frames,marks,grade,frame,roll,daily};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Kitchen;

'use strict';
const ForestMedals=(()=>{
const tiers=['铜','银','金','彩色'],prizes=[50,100,200,500],all=[];
function tier(t,lines,n=[60,60,65,20][t]){
 const base=all.length;
 for(const l of lines.trim().split('\n')){
   let [key,total,name,...desc]=l.trim().split(' '),goal=+total;
   if(!name||!desc.length||!goal||all.some(m=>m.name===name))throw Error('invalid medal '+l);
   all.push({id:all.length+1,key,name,goal,desc:desc.join(' ').replace(/#/g,total),t,prize:prizes[t]});
 }
 if(all.length-base!==n)throw Error('count '+t+' = '+(all.length-base))
}
tier(0,`
level 1 今天我掌勺 通过第 # 关
level 5 烟囱冒泡泡 通过第 # 关
level 10 香到隔壁树 通过第 # 关
level 15 多摆一副碗筷 通过第 # 关
wins 12 谁又点了一份 累计通关 # 次，重玩也算
wins 20 灶台有点烫 累计通关 # 次
perfect 1 零差评 完美通过 # 个不同关卡
perfect 3 三星小厨 完美通过 # 个不同关卡
fast 1 锅还没热呢 剩余一半时间以上通关
streak 2 手感来了 连续完美通关 # 局
merges 1 两份变一份 合成 # 次食物
merges 20 面团按摩师 合成 # 次食物
merges 80 两个凑一桌 合成 # 次食物
baskets 8 竹篮装得下 取食材 # 次
served 3 开饭喽 累计上菜 # 份
served 12 跑堂练习生 累计上菜 # 份
served 30 三十只空盘子 累计上菜 # 份
throws 3 盘子会飞 上滑或拖给客人 # 份菜
served0 6 蝙蝠的夜宵 给小兰上菜 # 份
served1 6 贝壳盛不下 给美琪上菜 # 份
served2 6 长耳朵先吃 给丝丝上菜 # 份
fair 10 一人一个大饭碗 三位客人每位都上过 # 份菜
first0 1 翅膀先举手 先给小兰上菜并通关
first1 1 水上点单 先给美琪上菜并通关
first2 1 耳朵比手快 先给丝丝上菜并通关
sweet 5 草莓沾嘴角 上桌 # 份草莓料理
bread 5 面包出炉 上桌 # 份面包料理
fish 5 小鱼排成队 上桌 # 份鱼料理
tea 5 吹吹再喝 上桌 # 份茶饮
dish2 3 亚梦的小蛋糕 上桌 # 份草莓蛋糕
dish9 3 今天捏饭团 上桌 # 份饭团
dish6 3 夹心研究员 上桌 # 份三明治
dish14 3 甜度刚刚好 上桌 # 份抹茶奶茶
variety 6 半本食谱 上桌 # 种不同料理
families 4 四口小锅 四个食材系列的菜都上过
topDish 1 压轴大菜 上桌 # 份最高级料理
study 3 偷看小抄 点客人查看 # 种不同做法
orders 4 又加菜啦 一局上齐至少 # 份菜
airCount 2 划上去就行 一局上滑出餐 # 份并通关
guard 1 休想偷吃 方块没吃到一口就通关
fed 1 少了一颗 喂方块吃 # 份食物
peekWin 1 方块坐小桌 通过一关「馋嘴方块」
supplied 1 临时抱竹篮 从客人的做法页面取一次食材
pulls 1 礼盒里有什么 抽衣装卡 # 次
pulls 5 五张请柬 抽衣装卡 # 次
pulls 10 小手停不住 抽衣装卡 # 次
clothes 2 两件轮着穿 收集 # 套不同服装，不含初始造型
clothes 6 衣架不够了 收集 # 套不同服装
clothes 10 拉开小衣橱 收集 # 套不同服装
changed 1 镜子里是谁 换上一套抽到的新衣
dressed 2 好朋友也换装 为 # 位伙伴穿过新衣
each 1 谁也没落下 四位伙伴各有 # 套新衣
sr 1 蓝色惊喜 收集 # 套 SR 或更高稀有度的服装
bronze 1 撞衫也开心 获得 # 套铜框或以上服装
theme1 2 甜品穿身上 收集 # 套甜点主题服装
theme2 2 行走的花园 收集 # 套花园主题服装
themes 3 今日穿搭 收集 # 个不同主题的衣服
visits 2 明天还来 在 # 个不同日子开灶
sprintBest 3 今日份努力 一天内首次通过 # 个新关卡
feasts 1 收到请柬 参加 # 场不同的主题宴会
`);
tier(1,`
level 20 桃花路口 通过第 # 关
level 30 甜点开席 通过第 # 关
level 45 炊烟拐个弯 通过第 # 关
level 60 甜心花匠 通过第 # 关
level 75 七十五份想念 通过第 # 关
wins 50 铁锅常客 累计通关 # 次
wins 100 一百次开饭 累计通关 # 次
perfect 10 十全十美 完美通过 # 个不同关卡
perfect 25 星星一大捧 完美通过 # 个不同关卡
streak 3 三连好评 连续完美通关 # 局
fast 10 一阵香风 剩余一半时间以上通关 # 次
guard 20 保住这顿饭 方块一口没吃到就通关 # 次
merges 300 案板冒烟 合成 # 次食物
merges 600 揉到手软 合成 # 次食物
baskets 60 食堂采购员 取食材 # 次
served 100 百碟小宴 累计上菜 # 份
served 250 盘子摞成山 累计上菜 # 份
throws 30 空中走菜 上滑或拖给客人 # 份菜
throws 75 小心着陆 上滑或拖给客人 # 份菜
air 1 谁还用手端 一局全靠上滑出餐并通关
airCount 5 飞盘训练营 一局上滑出餐 # 份并通关
sweet 30 草莓有点忙 上桌 # 份草莓料理
bread 30 不许掉面包屑 上桌 # 份面包料理
fish 30 河边一条街 上桌 # 份鱼料理
tea 30 自带保温杯 上桌 # 份茶饮
mix0 3 莓果三兄弟 上齐三种草莓料理
mix1 3 面包叠叠乐 上齐三种面包料理
mix2 3 我开动啦 上齐三种鱼料理
mix3 3 茶香飘到树梢 上齐三种茶饮
variety 10 菜名张口就来 上桌 # 种不同料理
study 8 客人就是老师 点客人查看 # 种不同做法
topDish 20 大菜请让让 上桌 # 份最高级料理
signatures 4 一桌招牌 上齐四种最高级料理
fair 30 一桌都是熟客 三位客人每位都上过 # 份菜
orders 6 桌子挤一挤 一局上齐至少 # 份菜
fed 15 常备第四份 喂方块吃 # 份食物
packs 1 拆个大的 完成 # 次十连抽
pulls 30 卡片装满兜 抽衣装卡 # 次
pulls 60 礼盒堆成塔 抽衣装卡 # 次
clothes 18 换季啦 收集 # 套不同服装
clothes 30 三十天不重样 收集 # 套不同服装
each 4 都有得挑 四位伙伴各有 # 套新衣
dressed 4 今天拍全家福 四位伙伴都穿过新衣
sr 5 蓝色衣帽间 收集 # 套 SR 或以上服装
ssr 1 闪过一道紫光 收集 # 套 SSR 或以上服装
silver 1 月光小裁缝 获得 # 套银框或以上服装
bronze 5 铜色衣架 获得 # 套铜框或以上服装
theme3 3 出海带三套 收集 # 套海风主题服装
theme4 3 星星别在袖口 收集 # 套星夜主题服装
theme5 2 童话书翻开 收集 # 套童话主题服装
theme6 1 这也能穿吗 收集 # 套奇趣主题服装
themes 6 场场有衣穿 收集全部六个主题的衣服
sets 1 约好了一起穿 让一个主题下的四位伙伴都有衣服
feasts 2 第二封邀请 参加 # 场不同的主题宴会
score 400 好像约过 单场宴会获得至少 # 金币
score 500 三缺一 单场宴会获得至少 # 金币
visits 5 食堂开满五天 在 # 个不同日子开灶
sprintBest 10 今日小跑 一天内首次通过 # 个新关卡
bestStreakDays 3 准时来吃饭 连续 # 天开灶
dailyGift 1 还没舍得走 领到一次满十分钟的每日奖励
`);
tier(2,`
level 90 海风里的厨房 通过第 # 关
level 120 星星不打烊 通过第 # 关
level 150 童话大厨 通过第 # 关
level 180 大巡游压轴 通过第 # 关
level 240 第八张请柬 通过第 # 关
level 300 甜心总掌勺 通过第 # 关
wins 300 铁打的灶台 累计通关 # 次
perfect 50 五十颗星星 完美通过 # 个不同关卡
perfect 100 百里挑一 完美通过 # 个不同关卡
streak 8 这锅有手感 连续完美通关 # 局
streak 15 厨神附体 连续完美通关 # 局
fast 40 快到只剩香味 剩余一半时间以上通关 # 次
guard 100 大门关紧了 方块一口没吃到就通关 # 次
merges 1000 千锤百揉 合成 # 次食物
merges 3000 案板包浆 合成 # 次食物
baskets 300 菜市荣誉摊主 取食材 # 次
served 500 五百份快乐 累计上菜 # 份
served 1000 千杯不倒 累计上菜 # 份
throws 150 飞盘总教练 上滑或拖给客人 # 份菜
air 10 超低空食堂 全靠上滑出餐并通关 # 次
variety 12 菜单倒背如流 上齐全部十二种成品
study 12 小抄倒背如流 点客人查过十二种不同做法
topDish 100 全是压轴 上桌 # 份最高级料理
fair 80 长期饭票 三位客人每位都上过 # 份菜
sweet 120 甜得长出草莓 上桌 # 份草莓料理
bread 120 面包房房东 上桌 # 份面包料理
fish 120 这条河我包了 上桌 # 份鱼料理
tea 120 茶园都认识我 上桌 # 份茶饮
dish3 20 天天过生日 上桌 # 份生日蛋糕
dish7 20 汉堡摩天楼 上桌 # 份汉堡
dish11 20 带海回家 上桌 # 份海鲜饭
dish15 20 圣代不许化 上桌 # 份抹茶圣代
pulls 100 一百个小惊喜 抽衣装卡 # 次
pulls 300 纸箱回收站 抽衣装卡 # 次
packs 10 十连也是日常 完成 # 次十连抽
packs 30 仓库收货中 完成 # 次十连抽
clothes 42 蘑菇屋衣帽间 收集 # 套不同服装
clothes 65 衣柜开分店 收集 # 套不同服装
clothes 90 每天都像过节 收集 # 套不同服装
each 12 四间更衣室 四位伙伴各有 # 套新衣
sets 4 团体定制 集齐 # 个四人都有衣服的主题
sr 15 星光收集袋 收集 # 套 SR 或以上服装
ssr 6 六道紫光 收集 # 套 SSR 或以上服装
hr 1 金光照进甜心 收集 # 套 HR 或超级隐藏服装
hr 5 橱窗里的主角 收集 # 套 HR 或超级隐藏服装
silver 15 银线绕梁 获得 # 套银框或以上服装
gold 1 金线穿针 获得 # 套金框或以上服装
gold 10 金灿灿一整排 获得 # 套金框或以上服装
rainbow 1 衣架上的彩虹 获得 # 套彩框服装
rainbow 5 彩虹衣帽间 获得 # 套彩框服装
feasts 4 合影挂上墙 参加 # 场不同的主题宴会
feasts 8 第八支舞 参加 # 场不同的主题宴会
themeWins 1 全员点题 四位伙伴都穿对主题赴宴
themeWins 3 聚光灯跟着走 在 # 场不同宴会中全员穿对主题
partyKinds 6 全年通票 参加过六种不同主题的宴会
visits 14 两周老友 在 # 个不同日子开灶
sprintBest 30 一日一宴 一天内首次通过 # 个新关卡
dailyGift 7 多坐一会儿 累计 # 天领到十分钟游玩奖励
bestStreakDays 7 一周不打烊 连续 # 天开灶
fed 100 方块的自助餐 喂方块吃 # 份食物
bun 1 面包不许眨眼 点破方块的假面包
wind 1 阿嚏也拦不住 方块打乱案板后仍然通关
full 1 吃撑了飞不动 一局喂方块三口，让它飘走
gift 1 良心限量版 收到方块送的料理
judge 1 监工溜了 在小小监工关卡八秒内合成三次
`);
tier(3,`
premium 1 你还挺会点 喂方块 1 份最高级料理。
buffet 1 慈善晚宴 同一局喂方块 3 口，再完成所有订单。
buzzer 1 锅盖读秒 在倒计时只剩 1 秒以内时，送出最后一道菜。
late 1 可以打包吗 时间用完时只差一道菜，而且那道菜已经在案板上。
first2 10 耳朵插队了 第一份菜先给丝丝，并成功通关，累计 # 次。
frog 1 晴天带伞 让美琪穿「青蛙雨衣」参加莓果甜点会。
triplet 3 是不是只有这件 一次服装十连里，至少 3 次抽到同一套衣服。
revenge 1 评委擦擦眼 同一场宴会，先让四位甜心都穿错主题，再让大家全穿对。
secrets 1 衣柜里有动静 获得至少 1 套超级隐藏服装。
feedKinds 3 谁把菜单吃了 一局内，给方块喂 3 个不同系列的食物。
richFeed 2 方块有两个胃 一局内，给方块喂 2 份最高级料理。
halfBeat 1 这也能赶上 在倒计时只剩 0.5 秒以内时，送出最后一道菜。
sixAir 1 全场只听见咻 一局至少上 6 道菜，每道都用上滑出餐，并完美通关。
tenUnique 1 裁缝会分身 一次服装十连抽到 10 套不同的衣服。
exactFair 1 一碗水端平 给小兰、美琪、丝丝各上过至少 30 份菜，且三人的累计份数完全相同。
oops 1 手滑了但没完全滑 把客人正在等的菜喂给方块，这一局仍然通关。
nobody 1 紧急睡衣派对 四位甜心一起穿初始造型参加宴会。
ghostOnly 1 全场就我看了请柬 一场宴会中，只有方块的衣服符合主题。
wrong 1 大家都走错场了 四位甜心都换下初始造型参加宴会，却没有一人穿对主题。
lastGhost 1 打包留给我 同一局里，先收下方块送的菜，再喂它一份食物。
`);

tier(0,`nestHomes 1 门牌钉歪了 给一位伙伴建好第一栋小屋
nestUp 1 今天不漏雨 首次完成一次小屋升级
nestDraw 1 包裹放门口 获得第一件抽卡家具
nestCount 5 小爪拿满了 收集 # 种不同家具
nestPlaced 1 往左一点点 在小屋里摆放家具并保存
nestEgg 1 咦，能点？ 发现首个小屋彩蛋
nestMail 1 信箱会咬人吗 打开任意一家的专属信箱
nestDup 2 一只手拿不下 拥有 # 件同款家具`,8);
tier(1,`nestHomes 4 四把钥匙 给四位甜心都建好家
nestEach 4 邻居也开工 每座小屋至少完成一次升级
nestCount 20 美琪点头了 收集 # 种不同家具
nestBoxes 4 这下可齐了 集齐 # 类家具，每类至少一种
nestFurnished 4 入户检查 四座小屋都摆好家具并保存
nestMail 4 今天我送信 打开四家的专属信箱
nestFull 1 悄悄告诉你 找齐同一位伙伴的三个小屋彩蛋
nestEgg 6 隔墙有只耳朵 发现 # 个不同的小屋彩蛋`,8);
tier(2,`nestCount 50 仓库要长腿了 收集 # 种不同家具
nestFav 4 送到心坎上 触发四位伙伴各自的偏好家具彩蛋
nestKinds 4 房间样样全 在同一间小屋同时摆放四类家具
nestUp 8 修修补补又一年 四座小屋累计完成 # 次升级
nestRare 3 闪闪发光的角落 获得 # 种 SSR 或更高稀有度家具`,5);
tier(3,`nestEgg 12 四扇窗的秘密 找齐四位甜心家里的全部 # 个彩蛋。
nestSame 4 我家也有一个 在四位甜心各自的家里同时摆上同款家具。
nestHide 1 我家有点不对劲 获得 1 件超级隐藏家具。`,3);
// Append only. Medal IDs are stored on player cards and existing saves.
tier(0,'replays 1 咦，刚见过呀 再次通关任意已完成的关卡',1);
tier(1,'replays 10 还坐老位置 重玩旧关并通关，累计 # 次',1);
tier(2,'replays 50 菜单我会背了 重玩旧关并通关，累计 # 次',1);
tier(3,'replays 100 这桌算我家的 重新挑战已通关的关卡，累计再通关 # 次。',1);
tier(3,'late24 1 别肝了我害怕 北京时间凌晨 2 点到 3 点前仍在玩，当天累计在线已满 30 分钟。',1);
tier(3,'clean24 3 这被谁舔过？ 连续 # 局完成所有订单后，案板上都没有剩余食材。方块不算食材。',1);
// IDs 236–252. Append only, so legacy pins, claims and local backups keep their meaning.
tier(3,`
pantry36 1 齐了再叫我 普通关里，送出第一道菜前，就在案板上备齐三位客人各自点的第一道菜。
lastBat36 1 我不饿，你先吃 普通关里，先让美琪和丝丝都吃到菜，再把最后两份都送给小兰并通关。
berry36 1 这颗不卖 普通关里，留一颗开局就有的草莓在原位，始终不动它，并完美通关。
mirror36 1 餐盘回旋镖 在有 6 份订单的普通关里，依次给丝丝、美琪、小兰、小兰、美琪、丝丝上菜通关。
remake36 1 这盘你赔 方块捣乱让菜报废后，5 秒内重新合成同一道菜，送给原来的客人，最后通关。
manualIce36 1 翅膀今天放假 在「冰箱坏了」中，不触发小兰的吹风机，自己解冻全部食材并通关。
rainPair36 1 就擦了一下 在「下雨天」中，用一次合成同时擦干两格积水并通关。
shells36 1 金的不要 在「美琪的藏宝时间」里，只收集 10 枚贝壳，不点到方块，正好 100 分时主动收工。
crooked36 1 歪得很稳 在「丝丝的蛋糕塔」中叠满 8 层，一层都没掉，也一次都没正中。
quiz36 1 我在考你 在「小兰的深夜食堂」里，第一道菜先点错 2 次，接着连答对 5 道，全程不偷看。
equal36 1 我们没约好 在「美食狂欢」中，给小兰、美琪、丝丝各上 5 份菜，满 15 份时主动收工。
plain36 1 便宜怎么了 宴会上，四位甜心全穿 R 级服装，而且每一套都符合主题。
call36 1 他们在叫我吗 在同一场宴会上，三位评委都打出 99 分。
again36 1 你刚不是走了吗 一次服装十连里，第 1 张和第 10 张是同一套衣服。
nestSizes36 1 大小不一样 在美琪家摆三件同款家具，一件缩小，一件保持原样，一件放大，再保存布置。
nestLight36 1 我怕灯怕黑 在丝丝家摆一张床或草莓被窝，再摆 3 款不同的灯，保存布置。
nestSeat36 1 第四把椅子 在方块家，用 4 把「樱桃小木凳」从不同方向围住一张「蘑菇圆桌」，保存布置。
`,17);
const reactions36={
 pantry36:"小兰「说的是菜齐。我没让你把我也摆上去。」",
 lastBat36:"小兰「怎么还有一份？……放这儿吧。」",
 berry36:"美琪「它有一颗籽是心形的。你凑近看。」",
 mirror36:"丝丝「我排第一个，怎么还是我最后吃完？」",
 remake36:"方块「要不……我洗个盘子抵一下？」",
 manualIce36:"小兰「我就伸了个懒腰。没人说要帮你。」",
 rainPair36:"丝丝「地干了。耳朵还没干。」",
 shells36:"美琪「金橡果当然好。可是贝壳能听海呀。」",
 crooked36:"丝丝「你别扶。你一扶，它就知道自己歪了。」",
 quiz36:"小兰「嗯，你考得挺好。我差点就信了。」",
 equal36:"美琪「他俩一直看我。那我也只好再点一份。」",
 plain36:"小兰「谢谢。你刚才夸的那件，我还有十二件。」",
 call36:"丝丝「到！……哦，你们在打分啊。」",
 again36:"方块「我从后门绕回来的。」",
 nestSizes36:"美琪「你看。明明就是三种。」",
 nestLight36:"丝丝「这盏陪那盏。第三盏负责看着它俩。」",
 nestSeat36:"方块「等一下。这把……是留给我的？」"
};
// Keep the public catalogue spoiler-free. A save's earned flags, including
// previously claimed medals, are the only source of disclosure.
const goals46=[[0,"两套手法","同一局先点选两份相同食材合成，再拖动食材合成一次。",""],[0,"借过一下","拖动两种食材交换位置，下一步就用其中一份合成。",""],[0,"买一送一","一次补货拿到两份相同食材，把它们合在一起。",""],[1,"盘子还烫呢","一道菜合成后，下一步就端上桌。一局做到 3 次。",""],[1,"菜篮子调休","不补货、不收方块的赠菜，只用开局食材上齐至少 4 道菜并通关。重玩也算。",""],[1,"您现在有座了","普通关案板摆满后，不撤下食材也不喂方块，腾出 5 个空格。",""],[2,"本店只有一个灶","一局内，用同一格做出 3 种不同的菜，每道都从这格送出。",""],[2,"我从小看它长大","从两份基础食材开始，在同一格里把食物逐级合成到最高级再上桌。",""],[3,"这边风水好","在案板一角做好一道菜，移到对角的空格，再从那里上滑送出。","小兰「你跟我说说，这盘菜绕这么远是去干嘛了？」"],[3,"四角都有人了","普通关把 4 种不同的基础食材同时摆在案板四角，再通关。","美琪「别动，我想从正上面拍一张。」"],[0,"谁都别客气","一局里先给三位客人各上一道菜，再给任意一位上第二道。",""],[0,"还是老样子","点客人看做法，回到案板后第一道菜就送给这位客人。",""],[1,"我跟他一样","一局里连续给两位不同的客人送上同一道菜。",""],[1,"左右开工","点客人和上滑两种上菜方式交替用，连续送出 4 道菜。",""],[1,"苹果开会","在「林间野餐」同一关里，先上苹果挞，再上苹果派。",""],[2,"再来最后一口","普通关里，连续给同一位客人上 3 道菜，最后完美通关。",""],[2,"去海边就吃这个","在「海边小摊」同一局，连续上炸薯条、炸虾饭和海盐汽水，顺序不限。",""],[2,"全是硬菜","普通关里，连续送出 4 道不同的最高级料理并通关。",""],[3,"丝丝掐的表","普通关结算时，通关用时正好显示为 9.9 秒。","丝丝「我随口说的暗号，你还真对上了。」"],[3,"谁说要给我过了","在「甜心招牌」同一局，给小兰上生日蛋糕，最后一道再上抹茶圣代。","小兰「蜡烛就别点了。……算了，打火机在第二格。」"],[0,"我就闻一下","在「方块捣乱」里点中绿区，保住一道菜并通关。",""],[0,"请去小孩那桌","把方块挪到案板空着的一角，下一步就给丝丝上菜。",""],[1,"这算回礼吗","在「神秘赠菜」里，先喂方块一口，再收下它送的菜并通关。",""],[1,"换个马甲我也认得","分别在两套不同的菜单里，点破方块假扮的食材。",""],[1,"我又没说不点","「方块捣乱」时，等指针滑到最右边，折返时再点中绿区。",""],[2,"这桌我罩的","遇到「方块捣乱」时，分别帮三位客人各护住一道菜，且当局都通关。",""],[2,"有我在，趁热吃","连续 3 次遇到「方块捣乱」都点中绿区，且这 3 局都完美通关。",""],[3,"监工也有工作餐","在「小小监工」里，先喂方块两口，再用连续合成把它送走并通关。","方块「他们说包两顿饭，也没说只上八秒班啊。」"],[3,"我送的我也想吃","方块来抢它亲手送的那份菜时，点中绿区，成功上菜。","方块「我刚才送得太快了，没尝咸淡。」"],[3,"喷嚏打得好","「大喷嚏」过后，合成两份刚被吹动的相同食材，下一步就送出这道菜。","小兰「明天你站这儿。这个位置缺个拌菜的。」"],[0,"小兰开几档","在「冰箱坏了」里触发小兰的吹风机，解冻全部食材并通关。",""],[0,"先把伞收了","在「下雨天」里，分两次擦干积水，再送出第一道菜并通关。",""],[0,"口袋分三格","在「美琪的藏宝时间」一局里，集齐瓶盖、贝壳和金橡果并通关。",""],[1,"这步省得好","在「幸运厨房」里，幸运连升直接做出客人要的菜，下一步就送出这份菜。",""],[1,"洗盘子的都到齐了","在「方块三重奏」里，送出第一道菜前就抓住三只方块，最后通关。",""],[2,"怎么还是你","「美食狂欢」前 4 道菜都送给同一位客人，本局累计上菜至少 12 道。",""],[2,"其实就差这一个","「小兰的深夜食堂」前 4 道独立答对，第 5 道才偷看，最后全答对。",""],[2,"后三层我闭眼都行","「丝丝的蛋糕塔」叠满 8 层，最后 3 层连续正中，全程不掉蛋糕。",""],[3,"我等你演完","「方块三重奏」里，等黄方块扮成菜，先上同款真菜，再抓住它并通关。","方块「我刚才都闻到自己了。」"],[3,"按套收的","在「美琪的藏宝时间」里，按瓶盖、贝壳、金橡果的顺序连捡两轮，再通关。","美琪「一套留着。另一套嘛……也留着。」"],[0,"好吃的带回家","收到亚梦的邀请后选「稍后再玩」，之后从家园进入并完成这次消消乐。",""],[0,"今天倒挺正常","重玩曾经是特殊营业的关卡，按普通玩法通关。",""],[1,"这口有点大","在点心消消乐里，一次消掉至少 6 块相连的点心。",""],[1,"怎么越玩越小","连续重玩 3 个关号相邻的旧关，按关号从大到小的顺序通关。",""],[2,"这趟没白跑","依次重玩「甜心招牌」「林间野餐」「海边小摊」「灯会夜市」各一关，都拿完美。",""],[2,"不许挑食","一局点心消消乐里，前 5 次消除刚好把 5 种点心各消过一次。",""],[2,"请用大勺","一局点心消消乐里，连续 6 次每次都消掉至少 4 块点心。",""],[3,"刚好够丝丝","一局点心消消乐里，某次消除后累计数正好是 99 块。之后继续消也算。","丝丝「刚才那个数字挺好的。再让我看一眼。」"],[3,"一口吃掉两条街","在点心消消乐里，一次消掉的一组点心同时碰到棋盘左右两边。","美琪「从这头咬下去，那头怎么也少了一口？」"],[3,"那天还剩一条鱼","重玩第 1 关，依次上饭团、三明治、草莓蛋糕。上蛋糕前，喂方块一条小鱼。","方块「第一天你就知道我在等这条鱼啦？」"],[0,"刚才谁给的分","在宴会相册里选一张合影，点「回看举牌」。",""],[0,"咱俩看的同一张吗","赴宴时两位穿对主题，另两位穿错且错成了同一主题。全员都穿非初始服装。",""],[1,"抱抱有点偏心","同一场宴会，仙人掌抱抱的分数比变色龙高至少 15 分。",""],[1,"就改一处","同场再次参选，只换掉最佳合影里一位的服装，刷新本场最高分。",""],[1,"小兰没带行李","两张不同主题的最佳合影里，小兰穿同一套非初始服装，其他三位都换了衣服。",""],[2,"站位按吊牌来","按小兰、美琪、丝丝、方块的顺序，分别穿 R、SR、SSR、HR 赴宴。",""],[2,"主角轮流当","参加 4 种不同主题的宴会，每场只有一位穿 SSR 或以上，四位各当一次主角。",""],[3,"谁教你们报数的","同场三位评委打出的分数，从小到大排好后正好是三个连续整数。","小兰「下一位。别告诉我你还要往下数。」"],[3,"收件人睡着了","星夜睡衣趴，让四位甜心依次穿「云端快递」「云朵好梦」「晚安小熊」「紫薯被子」。","小兰「签收栏里按了个爪印，眼睛都没睁。」"],[3,"真没走后门","贝壳海风节，美琪穿「螃蟹泳圈」，全员穿对主题，小螃蟹刚好打出 70 分。","美琪「它一直盯着我的泳圈。我都没敢转身。」"],[0,"还是刚才那件","在衣橱里让同一位伙伴换上另一套衣服，又换回原来那套。",""],[0,"造型师下班了","点「全员穿最稀有」，一次给至少两位伙伴换装。",""],[0,"先看大图","在衣橱回看一套已拥有的 SSR 或以上服装立绘，返回后穿上它。",""],[1,"群里没通知吗","让四位甜心同时穿着四种不同主题的服装，不含初始造型。",""],[1,"早餐齐了","让四位甜心同时穿上「开门第一炉」的四套新衣。",""],[2,"分六格就够了吧","为美琪集齐甜点、花园、海风、星夜、童话、奇趣六种主题的服装。",""],[2,"借过，戏班赶路","让四位甜心同时穿国风服装，四套衣服合起来至少有三种宴会主题。",""],[2,"合影自带色卡","四位甜心穿四种不同边框的服装。「初见」也算一种，初始造型不算。",""],[3,"原来是你在下雨","四位甜心依次穿上「叶子伞」「青蛙雨衣」「小鸭雨衣」「会下雨的云」。","方块「你们三个怎么都带了？谁告的密？」"],[3,"咔，谁在吃道具","四位甜心同时穿上「片场开饭了」的四套新衣。","方块「刚才那条能用吗？爆米花没了。」"],[0,"别碰，我自己拆","一次服装十连，从头到尾亲手逐张翻完 10 张牌。",""],[0,"等我截个图","服装十连选「慢慢翻开」，中途暂停一次，再点「继续慢翻」翻完。",""],[0,"快递分四袋","同一次服装十连，四位伙伴的衣服都有。",""],[1,"今天就能搬","同一次家具十连，桌椅卧具、日用摆件、灯具电器、庭院软装各有至少 2 件。",""],[1,"裁缝两头跑","同一次服装十连，至少两套不同的衣服升框。",""],[2,"一包跑遍六场","同一次服装十连，六种宴会主题的衣服都抽到了。",""],[2,"这边退那边补","同一次服装十连，有彩框重复返币，也有其他衣服升框。",""],[3,"美琪说对半分","一次服装十连，恰好 5 张是美琪的衣服，另 5 张归其他三位，每位都有。","美琪「我一半，你们一半。哪里算错了？」"],[3,"从中间撕开","服装十连手动翻牌，先翻第 5、6 张，最后两张依次翻第 1、10 张。","丝丝「两头最后开。不然中间那张会紧张。」"],[3,"这两样买重了","一次家具十连，恰好两款各出现 2 件，其余 6 件互不相同。","美琪「一件用，一件留着。买重的是哪件？」"],[0,"刚才谁没应声","在草坪点「集合」，接着给四位甜心挨个打招呼。",""],[0,"他明明挺健谈","在草坪上听到小兰的 3 句不同回应。",""],[0,"地址写在背面","从家具图鉴里打开已拥有的家具详情，直接去喜欢它的伙伴家。",""],[1,"灯关了怎么看信","在小兰家先熄灯，再打开月牙信箱，最后把灯点亮。",""],[1,"这颗也要编号","在美琪家潜水寻宝，接着点屋里摆好的「石头标本盒」。",""],[1,"质检员来串门","同一次串门，点两款不属于屋主偏好类别的家具，听到两句不同的回应。",""],[2,"四家同时开饭","四位都穿甜点主题服装，不离开家园，去每家和屋主各玩一次。",""],[2,"全村都有我的货","四座小屋各摆至少 1 件屋主偏好类别的 SSR 或更高稀有度家具。",""],[3,"我替你说一声","不离开家园，先读丝丝的萝卜信箱，再去小兰家熄灯，最后回丝丝家敲敲窗。","丝丝「嗯，敲两下就是他已经睡着了。」"],[3,"把花还给你","在方块家变个戏法，打开南瓜信箱，接着点屋里摆好的「小麦花瓶」。","方块「上次把花变没，忘了变回来。」"],[0,"它想看另一边","把一件家具镜像后保存布置。",""],[0,"搬了个寂寞","挪动一件家具，马上点「撤销」，再保存布置。",""],[1,"地毯别盖脸","在同一间屋里用图层把地毯置底、沙发置顶，保存布置。",""],[1,"大的归我","在同一间屋里把一件家具调到 200%，另一件调到 50%，保存布置。",""],[2,"请勿触摸展品","给美琪家摆上 10 款不同的日用摆件，保存布置。",""],[2,"连空位都收走了","一间屋摆满 16 款不同的家具，四类各 4 款，保存布置。",""],[2,"别拿错拖鞋","在四座小屋里各铺一款地毯，四款互不相同，保存布置。",""],[3,"听见了，没起","在小兰家的「松木小床」左右各放一个「蜗牛闹钟」，保存布置。","小兰「左边响的时候我在右边睡。」"],[3,"听说你家长蘑菇了","丝丝穿「蘑菇姑娘」，在她家摆上「蘑菇圆桌」「蘑菇夜灯」「蘑菇信箱」并保存。","丝丝「小声点，信箱昨天又长高了一点。」"],[3,"本台播报饭好了","在方块家，把「电饭锅」放大到 200%，让它挡住「旧电视机」的一部分并保存。","方块「各位观众，今天的晚饭请看大米直播。」"]];
if(all.length!==252)throw Error('Unexpected medal offset');
goals46.forEach(([t,name,desc,line],i)=>{
 const key='next46_'+(i+1);
 all.push({id:all.length+1,key,name,goal:1,desc,t,prize:prizes[t]});
 if(line)reactions36[key]=line
});
const hiddenGoals38=new Map();
for(const m of all)if(m.t===3){
 hiddenGoals38.set(m.id,{goal:m.desc,quote:reactions36[m.key]||''});
 m.desc=''
}
const dayKey=now=>new Date(now+28800000).toISOString().slice(0,10);
function attach(s,K,now=Date.now()){
 const old=!s.honors;
 const h=s.honors||(s.honors={got:{},stat:{},dishes:{},studied:{},dressed:{},day:'',today:0,chain:0,used:{},streak:0,pin:0});
 const {got,stat:x}=h;
 const inc=(k,v=1)=>x[k]=(x[k]||0)+v;
 const best=(k,v=1)=>x[k]=Math.max(x[k]||0,v);
 const award46=n=>best('next46_'+n);
 function day(time){
   const d=dayKey(time);
   if(!h.day||h.day<d){
    h.streak=h.day===dayKey(time-86400000)?h.streak+1:1;
    best('bestStreakDays',h.streak);inc('visits');h.day=d;h.today=0;
   }
   if(s.daily?.day===d&&s.daily.online24>=1800000&&new Date(time+28800000).getUTCHours()===2)best('late24');
   if(s.daily?.paid&&s.daily.day===d&&h.giftDay!==d){inc('dailyGift');h.giftDay=d}
 }
 function pantry(){
   const d=Object.keys(h.dishes).map(Number);x.variety=d.length;
   x.families=0;x.signatures=0;
   for(let j=0;j<4;j++){
     x['mix'+j]=d.filter(v=>Math.floor(v/4)===j).length;
     if(x['mix'+j])x.families++;
     if(h.dishes[4*j+3])x.signatures++
   }
   let a=[0,1,2].map(n=>x['served'+n]||0);x.fair=Math.min(...a);
   if(x.fair>=30&&a.every(v=>v===a[0]))best('exactFair');
 }
 function dishes(id,n){
   inc('served');inc('served'+n);inc('dish'+id);inc(['sweet','bread','fish','tea'][Math.floor(id/4)]);
   h.dishes[id]=1;if(id%4===3)inc('topDish');
 }
 function kitchen(){
   x.wins=s.clears||0;x.perfect=s.best.filter(k=>k===2).length;x.level=s.best.filter(Boolean).length;
   // Every completed round is either a unique first clear or a replay. This also credits V17 saves.
   x.replays=Math.max(0,x.wins-x.level);
 }
 function wardrobe(){
   const counts=[0,0,0,0],sets=Array.from({length:7},()=>new Set());
   for(const k of ['sr','ssr','hr','secrets','bronze','silver','gold','rainbow','sets','themes'])x[k]=0;
   for(let i=1;i<=6;i++)x['theme'+i]=0;
   x.pulls=s.total;x.clothes=s.owned.length;
   for(const k of s.owned){
     const n=K.owner(k),j=K.slot(k),t=K.theme(n,j),z=K.tier(k),g=K.frame(s,k);
     counts[n]++;sets[t].add(n);inc('theme'+t);
     for(let l=1;l<=4;l++){
       if(z>=l)inc(['','sr','ssr','hr','secrets'][l]);
       if(g>=l)inc(['','bronze','silver','gold','rainbow'][l])
     }
   }
   x.themes=sets.filter(t=>t.size>0).length;x.sets=sets.filter(t=>t.size===4).length;x.each=Math.min(...counts);
   for(let n=0;n<4;n++)if(s.wear[n])h.dressed[n]=1;
   x.dressed=Object.keys(h.dressed).length;if(x.dressed)best('changed')
 }
 function party(i,v,previous,live=false){
   let p=Object.keys(s.parties);
   x.feasts=p.length;x.themeWins=p.filter(k=>s.parties[k].count===4||s.parties[k].full).length;
   x.partyKinds=new Set(p.map(k=>K.banquet(+k)[1])).size;
   if(!v)return;
   const score=K.evaluate(s,+i,v);if(!score)return;
   best('score',s.parties[i]?.score||score.total);
   if(v[1]===2&&K.banquet(+i)[1]===1)best('frog');
   if(score.count===4&&previous===0)best('revenge');
   if(score.count===4&&v.every((slot,n)=>K.rarity(n,slot)===0))best('plain36');
   if(live&&score.votes.every(v=>v===99))best('call36');
   if(v.every(k=>k===0))best('nobody');
   if(score.count===1&&score.hits[3])best('ghostOnly');
   if(!score.count&&v.every(Boolean))best('wrong');
 }
 function results36(r){
   const t=r.proof36||{},f=r.special;
   if(t.ready)best('pantry36');
   if(r.status!=='won')return;
   if(t.remade)best('remake36');
   if(!f&&!K.isGem(r.n)){
     const path=t.path||'';
     if(path.length===r.orders.length&&path.includes('1')&&path.includes('2')&&path.endsWith('00'))best('lastBat36');
     if(path==='210012'&&r.orders.length===6)best('mirror36');
     if(r.result.perfect&&t.berries?.some(i=>r.board[i]===0))best('berry36');
   }
   if(!f||r.result.repeat)return;
   switch(f.kind){
    case 'ice':if(f.melted&&!f.ice.length&&f.noBlow36===true)best('manualIce36');break;
    case 'rain':if(f.wiped36)best('rainPair36');break;
    case 'treasure':if(f.manual36&&f.score===100&&f.shells36===10&&!f.errors28)best('shells36');break;
    case 'cake':if(f.layers.length===8&&f.lives===3&&f.perfect===0)best('crooked36');break;
    case 'night':if(f.step===5&&f.peek===1&&f.errors===2&&f.first36===2)best('quiz36');break;
    case 'feast':if(f.manual36&&f.served===15&&[0,1,2].every(n=>[...(t.path||'')].filter(c=>c===String(n)).length===5))best('equal36');break;
   }
 }

 // Pick one distinct item per row: four banquet themes or four different rugs.
 function distinct46(matrix,n=0,used=new Set()){
   if(n===matrix.length)return true;
   for(const id of matrix[n])if(!used.has(id)){
     used.add(id);if(distinct46(matrix,n+1,used))return true;used.delete(id)
   }
   return false
 }
 function outfit46(){
   const w=s.wear;
   if(!x.next46_66&&new Set(s.owned.filter(k=>K.owner(k)===1).map(k=>K.theme(1,K.slot(k)))).size===6)award46(66);
   if(!w.every(Boolean))return;
   const nThemes=new Set(w.map((j,n)=>K.theme(n,j))).size;
   if(nThemes===4)award46(64);
   if(w.every((j,n)=>j===[41,43,42,41][n]))award46(65);
   if(nThemes>=3&&w.every((j,n)=>K.isGuofeng(n,j)))award46(67);
   if(new Set(w.map((j,n)=>K.frame(s,K.id(n,j)))).size===4)award46(68);
   if(w.every((j,n)=>j===[12,2,3,13][n]))award46(69);
   if(w.every((j,n)=>j===[46,48,47,46][n]))award46(70)
 }
 function banquet46(i,w,votes,old){
   if(!Number.isInteger(i)||i<0||!Array.isArray(w)||w.length!==4||!w.every((j,n)=>Number.isInteger(j)&&K.looks[n][j]))return;
   const t=K.banquet(i)[1],tiers=w.map((j,n)=>K.rarity(n,j));
   const misses=w.map((j,n)=>K.theme(n,j)).filter(theme=>theme!==t);
   if(w.every(Boolean)&&misses.length===2&&misses[0]===misses[1])award46(52);
   if(tiers.every((t,n)=>t===n))award46(56);
   if(!x.next46_57&&tiers.filter(z=>z>=2).length===1){
     const key='soloTheme46_'+tiers.findIndex(z=>z>=2);
     x[key]=(x[key]||0)|(1<<t);
     const options=[0,1,2,3].map(n=>[1,2,3,4,5,6].filter(t=>x['soloTheme46_'+n]&(1<<t)));
     if(distinct46(options))award46(57)
   }
   if(t===4&&w.every((j,n)=>j===[14,4,9,9][n]))award46(59);
   // Never infer a historical judge's vote from the current style table.
   if(!Array.isArray(votes)||votes.length!==3||!votes.every(Number.isInteger))return;
   if(votes[1]-votes[0]>=15)award46(53);
   if(old?.wear?.length===4&&w.filter((j,n)=>old.wear[n]!==j).length===1&&
     10*Math.round((votes[0]+votes[1]+votes[2])/3)>old.score)award46(54);
   const [a,b,c]=votes.slice().sort((m,n)=>m-n);
   if(a+1===b&&b+1===c)award46(58);
   if(t===3&&w[1]===13&&!misses.length&&votes[2]===70)award46(60)
 }
 function album46(only){
   if(x.next46_55&&only!==undefined)return;
   const pairs=new Map(),rows=Object.entries(s.parties||{});
   for(const [key,p] of rows){
     const i=+key,w=p?.wear;
     if(!Number.isInteger(i)||i<0||!Array.isArray(w)||w.length!==4)continue;
     if(only===undefined)banquet46(i,w,p.votes);
     if(!w[0]||x.next46_55)continue;
     const t=K.banquet(i)[1];
     if(only!==undefined){
       const v=s.parties[only]?.wear;
       if(v?.[0]===w[0]&&t!==K.banquet(only)[1]&&w.slice(1).every((j,n)=>v[n+1]!==j))award46(55)
     }else{
       const list=pairs.get(w[0])||[];
       if(list.some(o=>o.t!==t&&w[1]!==o.w[1]&&w[2]!==o.w[2]&&w[3]!==o.w[3]))award46(55);
       list.push({t,w});pairs.set(w[0],list)
     }
   }
 }
 function pack46(cards,decor=false){
   if(!Array.isArray(cards)||cards.length!==10)return;
   if(decor){
     const categories=[0,0,0,0],kinds=new Map();
     for(const {id} of cards){
       categories[K.catalog[id].type]++;kinds.set(id,(kinds.get(id)||0)+1)
     }
     if(categories.every(n=>n>=2))award46(74);
     if(kinds.size===8&&[...kinds.values()].filter(n=>n===2).length===2)award46(80);
     return
   }
   const owners=[0,0,0,0],themes=new Set(),promoted=new Set();
   for(const c of cards){
     const n=K.owner(c.code);owners[n]++;themes.add(K.theme(n,K.slot(c.code)));
     if(c.count>1&&!c.refund&&K.grade(c.count)>K.grade(c.count-1))promoted.add(c.code)
   }
   if(owners.every(Boolean)){award46(73);if(owners[1]===5)award46(78)}
   if(promoted.size>=2)award46(75);
   if(themes.size===6)award46(76);
   if(cards.some(c=>c.refund===K.refundCoins&&[...promoted].some(k=>k!==c.code)))award46(77)
 }
 function furniture46(i,undone=false){
   const h=K.forestSave(s),rooms=K.furnishings(s).layouts,tab=K.catalog;
   if(h.lots.every(Boolean)){
     if(rooms.every((l,n)=>l.some(o=>tab[o.id].type===[2,1,0,3][n]&&tab[o.id].t>=2)))award46(88);
     const rugs=rooms.map(l=>new Set(l.filter(o=>tab[o.id].rug).map(o=>o.id)));
     if(!x.next46_97&&distinct46(rugs))award46(97)
   }
   if(undone)award46(92);
   for(let n=0;n<4;n++){
     if(!h.lots[n]||i!==undefined&&n!==i)continue;
     const l=rooms[n],ids=new Set(l.map(o=>o.id)),stack=K.stack31(l).map(k=>l[k]);
     if(l.some(o=>o.flip))award46(91);
     if(l.length>=2&&K.manual31(l)&&tab[stack[l.length-1].id].rug&&[1,15].includes(stack[0].id))award46(93);
     if(l.some(o=>o.scale===200)&&l.some(o=>o.scale===50))award46(94);
     if(n===1&&[...ids].filter(id=>tab[id].type===1).length>=10)award46(95);
     if(ids.size===16&&[0,1,2,3].every(t=>l.filter(o=>tab[o.id].type===t).length===4))award46(96);
     if(n===0&&l.some(b=>b.id===4&&l.some(o=>o.id===35&&o.x<b.x)&&l.some(o=>o.id===35&&o.x>b.x)))award46(98);
     if(n===2&&i===2&&s.wear[2]===2&&[6,51,84].every(k=>ids.has(k)))award46(99);
     if(n===3&&ids.has(57)&&ids.has(56)){
       // Furniture coordinates are percentages. y is the baseline, not the centre.
       const boxes=stack.map(o=>{
         const {width:w,height:h}=K.furnitureSize(o);
         return {...o,l:o.x-w/2,r:o.x+w/2,t:o.y-h,area:w*h}
       });
       if(boxes.some((pot,k)=>pot.id===57&&pot.scale===200&&boxes.some((tv,j)=>{
         if(tv.id!==56||j<=k)return false;
         const width=Math.min(tv.r,pot.r)-Math.max(tv.l,pot.l),height=Math.min(tv.y,pot.y)-Math.max(tv.t,pot.t);
         return width>0&&height>0&&width*height<tv.area-.0001
       })))award46(100)
     }
   }
 }
 let garden46={},room46={};
 function visit46(a){
   const {op,n}=a,g=garden46;
   if(op==='open'){garden46={};room46={};return}
   if(op==='gather'){g.hi=0;return}
   if(op==='hi'){
     if(g.hi!==undefined&&(g.hi|=1<<n)===15)award46(81);
     if(n===0&&(g.bat=(g.bat||0)|(1<<a.line))===7)award46(82);
     return
   }
   if(op==='enter'){
     room46={n};
     if(a.fromBook)award46(83);
     return
   }
   const r=room46;
   if(n!==r.n)return;
   if(op==='play'){
     if(n===0){
       r.dark=!r.dark;
       if(r.dark){r.mail=false;if(g.note===1)g.note=2}
       else if(r.mail)award46(84)
     }
     if(n===1)r.dove=true;
     if(n===2&&g.note===2)award46(89);
     if(n===3)r.flower=1;
     if(s.wear.every((j,n)=>K.theme(n,j)===1)){
       if((g.treat=(g.treat||0)|(1<<n))===15)award46(87)
     }else g.treat=0;
     return
   }
   if(op==='mail'){
     if(n===0&&r.dark)r.mail=true;
     if(n===2)g.note=1;
     if(n===3&&r.flower===1)r.flower=2;
     return
   }
   if(op==='item'){
     if(n===1&&r.dove&&a.id===37)award46(85);
     if(n===3&&r.flower===2&&a.id===26)award46(90);
     if(Number.isInteger(a.reply)){
       if(r['reply'+(1-a.reply)]?.some(id=>id!==a.id))award46(86);
       const set=r['reply'+a.reply]||(r['reply'+a.reply]=[]);
       if(!set.includes(a.id))set.push(a.id)
     }
   }
 }
 function home46(kind,a={}){
   switch(kind){
    case 'attach':
     outfit46();
     if(!h.initial46){album46();furniture46();if(s.pending)pack46(s.pending);h.initial46=1}
     break;
    case 'replay46':award46(51);break;
    case 'party':
     banquet46(a.i,a.v,a.votes||K.evaluate(s,a.i,a.v)?.votes,a.old);
     album46(a.i);outfit46();break;
    case 'change':
     if(a.back46)award46(61);
     if(a.auto46>=2)award46(62);
     if(a.art46)award46(63);
     outfit46();break;
    case 'draw':pack46(a.cards);outfit46();break;
    case 'finishFlip46':{
      const order=a.opened;
      if(order?.length!==10||new Set(order).size!==10)break;
      if(!a.auto46){
        award46(71);
        if(order[0]===4&&order[1]===5&&order[8]===0&&order[9]===9)award46(79)
      }else if(a.resumed46&&a.slow)award46(72);
      break;
    }
    case 'garden46':visit46(a);break;
    case 'home':
     if(a.pack46)pack46(a.pack46,true);
     if(Number.isInteger(a.saved46))furniture46(a.saved46,a.undone46);
     break
   }
 }
 function table36(layout){
   const stools=layout.filter(o=>o.id===0);
   if(stools.length<4)return false;
   return layout.some(table=>{
     if(table.id!==6)return false;
     // Compare item centres in stage coordinates. Four seats must be distinct,
     // within reach of the table and surround it rather than sit in a pile.
     const sz=K.furnitureSize(table),cy=table.y-sz.height/2;
     const angles=[];
     for(const seat of stools){
       const w=K.furnitureSize(seat),x=seat.x-table.x,y=seat.y-w.height/2-cy;
       const d=Math.hypot(x,y),radius=(sz.width+w.width)/2;
       if(d<Math.max(3,radius*.26)||d>Math.max(24,radius*1.85))continue;
       const a=Math.atan2(y,x);
       if(!angles.some(b=>Math.cos(a-b)>.94))angles.push(a)
     }
     angles.sort((a,b)=>a-b);
     return angles.length>=4&&angles.every((v,i)=>(angles[i+1]??angles[0]+2*Math.PI)-v<Math.PI+.01)
   })
 }
 function layout36(h,d){
   if(h.lots[1]){
     const sizes=new Map();
     for(const item of d.layouts[1]){
       const scale=K.decorScale(item.scale);
       const mask=(sizes.get(item.id)||0)|(scale<100?1:scale===100?2:4);
       sizes.set(item.id,mask);
       if(mask===7)best('nestSizes36')
     }
   }
   if(h.lots[2]){
     const ids=new Set(d.layouts[2].map(o=>o.id));
     if([4,12,18,20].some(id=>ids.has(id))&&[...ids].filter(id=>K.catalog[id]?.name.endsWith('灯')).length>=3)best('nestLight36')
   }
   if(h.lots[3]&&table36(d.layouts[3]))best('nestSeat36')
 }
 function homes(){
   const h=K.forestSave(s),d=K.furnishings(s);
   layout36(h,d);
   const items=K.catalog.filter(it=>d.counts[it.id]>0);
   best('nestHomes',h.lots.filter(Boolean).length);best('nestEach',h.lots.filter(n=>n>1).length);
   best('nestUp',h.lots.reduce((a,v)=>a+Math.max(0,v-1),0));
   best('nestDraw',d.total);best('nestCount',items.length);
   best('nestDup',Math.max(0,...Object.values(d.counts)));
   best('nestBoxes',new Set(items.map(x=>x.type)).size);
   best('nestRare',items.filter(it=>it.t>=2).length);best('nestHide',items.filter(it=>it.t===4).length);
   best('nestPlaced',d.layouts.reduce((a,v)=>a+v.length,0));
   best('nestFurnished',d.layouts.filter(arr=>arr.length).length);
   best('nestKinds',Math.max(...d.layouts.map(l=>new Set(l.map(o=>K.catalog[o.id].type)).size)));
   best('nestSame',Math.max(0,...items.map(it=>d.layouts.filter(l=>l.some(o=>o.id===it.id)).length)));
   best('nestMail',d.eggs.filter(n=>n&2).length);best('nestFav',d.eggs.filter(n=>n&4).length);
   best('nestFull',d.eggs.filter(n=>n===7).length);
   best('nestEgg',d.eggs.reduce((n,b)=>n+[1,2,4].filter(m=>m&b).length,0));
 }

 function tally(){
   if(!K.canSeeMedals(s))return [];
   const granted=[];
   for(const m of all)if(!got[m.id]&&(x[m.key]||0)>=m.goal){got[m.id]=1;granted.push(m)}
   return granted;
 }

 // C001–050. Keep just the current attempt's evidence with that attempt.
 // No pointer trails, wall-clock timers, or per-frame checks. A reload keeps the
 // relevant action order; changing levels or restarting discards the board evidence.
 function kitchen46(kind,a={}){
   if(kind==='fair46'){
     const f=a.f;
     if(f?.later46)award46(41);
     if(f?.big46)award46(43);
     if(f?.flavours46===31)award46(46);
     if(f?.ladle46)award46(47);
     if(f?.bunny46)award46(48);
     if(f?.across46)award46(49);
     return
   }
   const r=s.round;if(!r)return;
   if(kind==='lost'||(kind==='new'&&a.abandon)){
     if(r.guardOutcome||r.interruption)x.saves46=0;
     x.desc46=0;x.prior46=0;return
   }
   if(kind!=='serve'&&kind!=='event24'&&kind!=='merge'&&kind!=='move46'&&kind!=='bite'&&
      kind!=='supply'&&kind!=='study'&&kind!=='trick'&&kind!=='caught46'&&kind!=='bin46'&&kind!=='miss46')return;
   const t=r.k46||(r.k46={});
   if(kind==='study'){t.study=a.n;return}
   const f=r.special,ordinary=!f&&!K.isGem(r.n),menu=Math.floor(r.n/100)%4;
   const slots=t.slots||(t.slots=[]),prev=t.next||{};
   // Bits below 64 mark made here / unbroken upgrade / corner / diagonal /
   // a gift / blown by the sneeze. Higher bits identify the supply batch.
   const cols=a.cols===5?5:4,corners=[0,cols-1,20-cols,19];
   const atCorner=i=>corners.includes(i);
   const priorMove=prev.swap;
   const p=a.p,b=a.b,j=a.j;
   if(kind!=='event24')delete t.next;
   if(kind==='supply'){
     t.batches=(t.batches||0)+1;
     for(const i of a.slots||[])slots[i]=64*t.batches
   }else if(kind==='move46'){
     const m=slots[j]||0,other=slots[b]||0,empty=r.board[j]===null;
     slots[j]=other&~15;slots[b]=m&~15;
     if(empty&&r.board[b]===K.G&&atCorner(b))t.next={kid:true};
     else if(!empty)t.next={swap:[j,b]};
     if(empty&&(m&4)&&j+b===19&&atCorner(j))slots[b]|=8
   }else if(kind==='merge'){
     if(a.drag&&t.tapped)award46(1);
     if(!a.drag)t.tapped=true;
     if(priorMove&&(priorMove.includes(j)||priorMove.includes(b)))award46(2);
     if((slots[j]>>6)>0&&(slots[j]>>6)===(slots[b]>>6))award46(3);
     t.next={fresh:b,wind:!!(slots[j]&slots[b]&32),lucky:!!a.lucky};
     const chain=!a.lucky&&(r.board[b]%4===1||!!(slots[b]&2));
     slots[j]=0;slots[b]=1|(chain?2:0)|(atCorner(b)?4:0);
     if(t.sneeze){
       const spots=t.sneeze;delete t.sneeze;
       let last=slots[spots[spots.length-1]]||0;
       for(const i of spots){const mark=slots[i]||0;slots[i]=r.board[i]===null?0:(last&~15)|32;last=mark}
     }
     if(r.mode==='judge'&&a.trigger&&r.bites===2)t.meals=true;
     if(f?.kind==='rain'&&!K.count(r)&&f.wet.length===0&&!f.wiped36)t.dry=true
   }else if(kind==='bite'||kind==='bin46'||kind==='miss46'){
     if(kind==='bite'){
       if(r.n===0&&r.replay&&a.food===8)t.fish=true;
       slots[j]=0;slots[b]=0
     }else slots[p]=0;
     if(kind!=='miss46')t.full=false;
     if(kind==='miss46')x.saves46=0
   }else if(kind==='trick'){
     if(r.mode==='gift'){
       t.gift=true;t.thanks=r.bites>0;slots[p]=16
     }else if(r.mode==='bun'){
       x.bread46=(x.bread46||0)|(1<<menu);
       if(x.bread46&(x.bread46-1))award46(24)
     }
   }else if(kind==='caught46'){
     if(f?.caught===3&&!K.count(r))t.allCaught=true;
     if(t.real&&f?.trio?.some(o=>o.c===2&&o.i===p&&o.hidden&&o.done))t.yellow=true
   }else if(kind==='serve'){
     const {id,n,air}=a,m=slots[p]||0;
     if(p!=null&&prev.fresh===p){
       if((t.hot=(t.hot||0)+1)>=3)award46(4);
       if(prev.wind)award46(30);
       if(prev.lucky)award46(34)
     }
     if(m&1){
       const stations=t.stations||(t.stations={});
       const mask=stations[p]=(stations[p]||0)|(1<<id),rest=mask&(mask-1);
       if(rest&(rest-1))award46(7)
     }
     if((m&2)&&id%4===3)award46(8);
     if((m&8)&&air&&atCorner(p))award46(9);
     if(t.study===n)award46(12);
     delete t.study;
     if(t.last===id&&t.guest!==n)award46(13);
     const via=air?1:a.button46?2:0;
     t.alt=via?(t.via&&t.via!==via?t.alt+1:1):0;t.via=via;
     if(t.alt>=4)award46(14);
     if(menu===1){
       if(id===2)t.tart=true;
       if(t.tart&&id===3)award46(15)
     }
     t.same=t.guest===n?(t.same||0)+1:1;
     if(t.same>=3)t.third=true;
     t.guest=n;t.last=id;
     t.seq=((t.seq||'')+String.fromCharCode(65+id)).slice(-4);
     if(menu===2&&t.seq.length>=3&&[6,11,14].every(v=>t.seq.slice(-3).includes(String.fromCharCode(65+v))))award46(17);
     if(ordinary&&[3,7,11,15].every(v=>t.seq.includes(String.fromCharCode(65+v))))t.hard=true;
     if(menu===0&&!n&&id===3)t.birthday=true;
     if(n===2&&prev.kid)award46(22);
     if(a.guarded){
       t.guard=n;if(a.back46)award46(25);
       if(m&16)award46(29)
     }
     const path=r.proof36?.path||'';
     if(path.length===4&&new Set(path.slice(0,3)).size===3)award46(11);
     if(f?.served>=12&&/^([012])\1{3}/.test(path))award46(36);
     if(f?.trio?.some(o=>o.c===2&&o.hidden&&!o.done&&o.disguise===id))t.real=true;
     slots[p]=0
   }
   if(ordinary&&kind!=='event24'){
     if(!t.corners){
       const four=corners.map(i=>r.board[i]);
       if(four.every(v=>v!==null&&v<K.G&&v%4===0)&&new Set(four).size===4)t.corners=true
     }
     if(!t.full&&!r.board.includes(null))t.full=true;
     if(t.full&&r.board.filter(v=>v===null).length>=5)award46(6)
   }
   if((kind!=='serve'&&kind!=='event24')||r.status!=='won'||t.settled)return;
   t.settled=true;
   const result=r.result;
   if(kind==='serve'&&f?.served==null&&!t.batches&&!t.gift&&r.orders.length>=4)award46(5);
   if(ordinary){
     if(t.corners)award46(10);
     if(result.perfect&&t.third)award46(16);
     if(t.hard)award46(18);
     if(Math.ceil(r.spent/100)===99)award46(19)
   }
   if(t.birthday&&t.last===15)award46(20);
   if(r.guardOutcome==='hit'){
     award46(21);
     if(t.guard!=null){
       x.guests46=(x.guests46||0)|(1<<t.guard);
       if(x.guests46===7)award46(26)
     }
     x.saves46=result.perfect?(x.saves46||0)+1:0;
     if(x.saves46>=3)award46(27)
   }else if(r.guardOutcome==='miss')x.saves46=0;
   if(t.thanks)award46(23);
   if(t.meals)award46(28);
   if(f&&!result.repeat){
     if(f.kind==='ice'&&f.melted&&f.noBlow36===false)award46(31);
     if(f.kind==='rain'&&t.dry)award46(32);
     if(f.kind==='treasure'){
       if(f.types46===7)award46(33);
       if(f.twice46)award46(40)
     }
     if(f.kind==='ghost'){
       if(t.allCaught)award46(35);
       if(t.yellow)award46(39)
     }
     if(f.kind==='night'&&f.peekAt46===4&&!f.errors&&f.step===5)award46(37);
     if(f.kind==='cake'&&f.layers.length===8&&f.lives===3&&f.combo>=3)award46(38)
   }
   if(result.repeat){
     if(!f&&K.isShift(r.n))award46(42);
     x.desc46=x.prior46===r.n+2?(x.desc46||0)+1:1;x.prior46=r.n+1;
     if(x.desc46>=3)award46(44);
     if(result.perfect&&menu===(x.route46||0)){
       x.route46=menu+1;
       if(x.route46===4)award46(45)
     }
     if(r.n===0&&t.fish&&r.proof36?.path==='120')award46(50)
   }else{x.desc46=0;x.prior46=0}
 }
 function pack(cards){
  if(cards.length!==10)return;
  const list=cards.map(c=>c.code);inc('packs');
  if(list[0]===list[9])best('again36');
  if(new Set(list).size===10)best('tenUnique');
  for(const k of list)best('triplet',list.filter(n=>n===k).length)
 }
 function emit(kind,a={},time=Date.now()){
  day(time);
  const r=s.round,run=r.honorRun||(r.honorRun={fly:0,fedKinds:[],rich:0});
  if(kind==='serve'||kind==='event24')results36(r);
  if((kind==='merge'||kind==='trick'||kind==='supply')&&K.ready36(r))best('pantry36');
  switch(kind){
  case 'home':homes();break;
  case 'study':h.studied[a.id]=1;x.study=Object.keys(h.studied).length;break;
  case 'supply':inc('baskets');if(a.fromRecipe)best('supplied');break;
  case 'new':if(a.abandon){h.chain=0;h.clean24=0}break;
  case 'trick':best(r.mode);if(r.mode==='gift')run.gift=true;break;
  case 'merge':
    inc('merges');if(r.pranked&&a.trigger){if(r.mode==='sneeze')run.wind=true;if(r.mode==='judge')best('judge')}break;
  case 'bite':{
    inc('fed');
    if(a.food%4===3){best('premium');best('richFeed',++run.rich)}
    if(r.bites===3)best('full');if(run.gift)best('lastGhost');
    if(a.ready)run.oops=true;
    run.fedKinds.push(Math.floor(a.food/4));best('feedKinds',new Set(run.fedKinds).size);break;
  }
  case 'event24':
    if(r.status!=='won')break;
    kitchen();if(!r.result.repeat){h.today++;best('sprintBest',h.today)}
    if(r.result.perfect){h.chain++;best('streak',h.chain)}else h.chain=0;
    if(r.special?.served!=null)h.clean24=0;
    break;
  case 'serve':{
    dishes(a.id,a.n);pantry();
    if(a.air){run.fly++;inc('throws')}
    if(K.count(r)===1)run.first=a.n;
    if(r.status!=='won')break;
    if(r.special?.served!=null){
      h.clean24=0;kitchen();if(a.first){h.today++;best('sprintBest',h.today)}
      if(r.result.perfect){h.chain++;best('streak',h.chain)}else h.chain=0;
      break
    }
    h.clean24=r.board.every(v=>v===null||v===K.G)?(h.clean24||0)+1:0;
    best('clean24',h.clean24);
    kitchen();if(a.first){h.today++;best('sprintBest',h.today)}
    const max=K.menu[r.n][2]*1000;
    if(r.result.perfect){h.chain++;best('streak',h.chain)}else h.chain=0;
    if(r.left>=max*.5)inc('fast');
    if(r.left<=1000)best('buzzer');if(r.left<=500)best('halfBeat');
    if(!r.bites)inc('guard');if(r.bites===3)best('buffet');
    if(run.oops)best('oops');
    if(run.wind)best('wind');
    if(r.mode==='peek')best('peekWin');
    if(run.first!==undefined)inc('first'+run.first);
    best('orders',r.orders.length);best('airCount',run.fly);
    if(run.fly===r.orders.length){
     inc('air');if(r.result.perfect&&run.fly>=6)best('sixAir')
    }
    break;
  }
  case 'lost':h.chain=0;h.clean24=0;
   if(K.count(r)===r.orders.length-1&&K.wants(r).some(id=>r.board.includes(id)))best('late');
   break;
  case 'draw':pack(a.cards);wardrobe();break;
  case 'change':wardrobe();break;
  case 'party':party(a.i,a.v,a.previous,true);wardrobe();break;
  }
  kitchen46(kind,a);home46(kind,a);
  return tally()
 }
 function claim(id=0){
   if(!K.canSeeMedals(s))return 0;
   let amount=0;
   for(const m of all)if((!id||m.id===id)&&got[m.id]===1){amount+=m.prize;got[m.id]=2}
   s.coins+=amount;return amount
 }
 if(old){
   s.best.forEach((v,i)=>{
     if(!v)return;
     const orders=K.menu[i][1];orders.forEach((f,k)=>dishes(f,k%3));
     best('orders',orders.length);if(K.menu[i][3]==='peek')best('peekWin');
   });
   if(s.perfects){best('guard',s.perfects);best('streak',1)}
   if(s.round){
     const r=s.round;
     if(r.status!=='won')r.orders.forEach((v,i)=>{if(v<0)dishes(K.menu[r.n][1][i],i%3)});
     best('merges',r.merges||0);best('fed',r.bites||0);if(r.bites===3)best('full');
     if(r.status==='won'&&r.bites===3)best('buffet');
     if(s.pending?.length===10)pack(s.pending)
   }
   for(const [i,v] of Object.entries(s.parties))party(+i,v.wear);
   pantry()
 }
 if(!h.album36){
   for(const [i,p] of Object.entries(s.parties)){
     if(p.votes?.length===3&&p.votes.every(score=>score===99))best('call36');
     if(p.count===4&&p.wear?.length===4&&p.wear.every((v,n)=>K.rarity(n,v)===0&&K.theme(n,v)===K.banquet(+i)[1]))best('plain36')
   }
   if(s.pending?.length===10&&s.pending[0].code===s.pending[9].code)best('again36');
   h.album36=1
 }
 home46('attach');
 day(now);kitchen();wardrobe();homes();tally();
 return {h,x,got,emit,claim,unlocked:id=>!!got[id],
  detail38:id=>got[id]===1||got[id]===2?hiddenGoals38.get(id):undefined,summary:()=>({level:x.level,stars:x.perfect,secrets:x.secrets,day:h.day,daily:h.today}),
  pending:()=>K.canSeeMedals(s)?all.filter(m=>got[m.id]===1):[],total:()=>all.filter(m=>got[m.id]).length}
}
return {attach,tiers,all,prizes,dayKey};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=ForestMedals;

;
'use strict';
// Defer the whole game, including save loading, timers and modal restoration.
const enterKitchen=document.getElementById('enterKitchen');
const visitBtn=document.getElementById('previewGarden');
if(visitBtn){visitBtn.disabled=false;visitBtn.onclick=()=>startKitchen(true)}
enterKitchen.onclick=()=>startKitchen(false);
async function startKitchen(tryGarden){
if(ageGuide23.open||enterKitchen.disabled||document.getElementById('opening17'))return;
enterKitchen.disabled=true;
if(visitBtn)visitBtn.disabled=true;
const K=Kitchen,{G,names,looks,menu}=K;
const $=id=>document.getElementById(id), el=(p,s)=>p.querySelector(s), dial=$('dialog'), grid=$('board'), parties=$('diners'), sheet=$('sheet');
const asset=k=>artMap[k];
function text43(node,value){if(node.textContent!==String(value))node.textContent=value}
function label43(node,value){if(node.getAttribute('aria-label')!==value)node.setAttribute('aria-label',value)}
function grade43(node,value){if(node.dataset.grade!==String(value))node.dataset.grade=value}
let rackObserver32=null;
const image=(k,alt='',cl='')=>'<img alt="'+alt+'" class="'+cl+'" src="'+asset(k)+'" draggable="false">';
const ic=(i,c='')=>image('i'+i,'',c), dish=(i,c='',n=r.n)=>image(K.foodKey(n,i),K.menuAt(n).food[i],c);
const guest=(n,x=s.wear[n],c='')=>image('p'+n+'-'+x,names[n]+' · '+looks[n][x],c);
const coins=amount=>'<span class="coin">'+ic(5)+amount+'</span>';
const tickIcon='<svg class="check" viewBox="0 0 20 20" aria-hidden="true"><path fill="none" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.6" d="m3 10 5 5 9-10"/></svg>';
const blossom='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 9C12-5 1 8 10 20c-16 4-8 20 6 15 2 17 19 13 16-1 16 7 21-12 6-14C48 7 33-4 24 9Z"/><circle fill="#f9d593" cx="24" cy="23" r="5"/></svg>';
// Some phone web views predate native dialogs and dynamic viewport units.
function showDialog(node){
 if(typeof node.showModal==='function'){node.showModal();return}
 node.classList.add('dialogCompat');node.open=true;node.setAttribute('open','');
 node.close=function(){node.open=false;node.removeAttribute('open')};
}
function updateHeight(){
 const screenHeight=window.visualViewport?window.visualViewport.height:window.innerHeight;
 document.documentElement.style.setProperty('--viewH',(screenHeight*.01)+'px')
}
if(!window.CSS||!CSS.supports('height','100dvh')){
 updateHeight();window.addEventListener('resize',updateHeight);
 if(window.visualViewport)window.visualViewport.addEventListener('resize',updateHeight);
}
const key=tryGarden?'woodland.homes.trial.v15':'woodland.canteen.v3';
const cap35=n=>typeof n==='number'&&Number.isFinite(n)?Math.min(600000,Math.max(0,n)):0;
function rankRecord35(a){
 const old=a.rank35;
 const prior=a.daily?.paid||a.honors?.giftDay||a.honors?.stat?.dailyGift>0?600000:Math.max(cap35(a.daily?.ms),cap35(a.daily?.online24));
 const ms=Math.max(prior,cap35(old?.ms));
 return {ms,online:old?cap35(old.online):ms,verified:old?.verified===true,legacy:old?old.legacy===true:ms>0}
}
// Local recovery is deliberately independent of the account/score service.
function createVault19(key,K){
 const object=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
 const number=(x,max=1e12)=>Number.isSafeInteger(x)&&x>=0&&x<=max;
 const alphabet=b=>Array.from(b,n=>n.toString(16).padStart(2,'0')).join('');
 const id=()=>alphabet(crypto.getRandomValues(new Uint8Array(8))).toUpperCase();
 const stamp=()=>Date.now()+'-'+id();
 const check=test=>{if(!test)throw Error('invalid')};
 function validateTree(x,depth=0){
  check(depth<22);
  if(x===null||typeof x==='boolean')return;
  if(typeof x==='number'){check(Number.isFinite(x));return}
  if(typeof x==='string'){check(x.length<=1000&&!/[<>]/.test(x));return}
  check(typeof x==='object');
  // Arrays here come directly from JSON.parse: no property names other
  // than their indices. Keep validating every value and the depth limit.
  if(Array.isArray(x)){
   for(let i=0;i<x.length;i++)validateTree(x[i],depth+1);
   return
  }
  for(const k of Object.keys(x)){
   check(!['__proto__','prototype','constructor'].includes(k)&&!/[<>"']/.test(k)&&k.length<=160);
   validateTree(x[k],depth+1)
  }
 }
 function read(raw,validateOnly=false){
  if(typeof raw!=='string'||!raw||raw.length>3000000)return null;
  try{
   const from=JSON.parse(raw);
   check(object(from)&&[2,3].includes(from.v)&&Array.isArray(from.best)&&from.best.length<=100001&&Array.isArray(from.owned));
   validateTree(from);
   check(number(from.coins)&&from.best.every(i=>i==null||number(i,2))&&from.owned.length<=K.all.length);
   if(from.home)check(Array.isArray(from.home.lots)&&Array.isArray(from.home.ends));
   if(from.round?.special)check(K.shiftTypes.includes(from.round.special.kind));
   if(from.round?.n>from.best.length+1&&from.best.length===0&&from.round.n>10000)return null;
   const a=K.migrate(from,true);check(a);
   const r=a.round,h=a.home,d=K.furnishings(a);
   check([a.coins,a.diamonds,a.clears,a.perfects,a.total].every(n=>number(n)));
   check(number(r.n,99999)&&['won','play','lost'].includes(r.status)&&Array.isArray(r.orders)&&r.orders.length>=1&&r.orders.length<=30&&r.orders.every(x=>x===-1||number(x,15)));
   check(r.board.every(v=>v===null||number(v,K.G))&&Number.isFinite(r.left)&&Number.isFinite(r.spent));
   check((r.status!=='won'||object(r.result))&&(!r.special||K.shiftTypes.includes(r.special.kind)));
   check(Array.isArray(a.album)&&Array.isArray(a.recent)&&object(a.pieces)&&object(a.parties)&&object(a.plans));
   check(Object.values(a.pieces).every(v=>number(v))&&a.owned.every(k=>K.all.includes(k)));
   check([a.recent,...(a.pending?[a.pending]:[])].every(row=>Array.isArray(row)&&row.length<=200&&row.every(x=>object(x)&&K.all.includes(x.code)&&number(x.t,4))));
   if(a.refunds27!=null){
     check(object(a.refunds27)&&Object.entries(a.refunds27).every(([k,n])=>String(+k)===k&&K.all.includes(+k)&&a.pieces[k]>=K.marks[4]&&number(n,a.total)&&n>0));
     check(Object.values(a.refunds27).reduce((sum,n)=>sum+n,0)<=a.total)
   }
   if(a.pending)check([1,10].includes(a.pending.length));
   const costume=v=>Array.isArray(v)&&v.length===4&&v.every((x,i)=>number(x)&&K.looks[i][x]);
   check(Object.entries(a.parties).every(([k,p])=>number(+k,3400)&&costume(p.wear)&&number(p.score))&&Object.values(a.plans).every(costume));
   check(h.lots.length===4&&h.lots.every(l=>number(l,5))&&h.ends.length===4&&h.ends.every(v=>number(v,1e14))&&Array.isArray(h.invites)&&Array.isArray(h.noticed));
   check(object(d.counts)&&Object.entries(d.counts).every(([i,v])=>number(+i,99)&&number(v))&&Array.isArray(d.eggs)&&Array.isArray(d.recent)&&number(d.total));
   check(Array.isArray(d.layouts)&&d.layouts.length===4&&d.layouts.every(l=>Array.isArray(l)&&l.length<=16&&l.every(o=>object(o)&&number(o.id,99)&&Number.isFinite(o.x)&&Number.isFinite(o.y))));
   if(h.run)check(Array.isArray(h.run.board)&&h.run.board.length===42&&h.run.board.every(n=>number(n,20))&&Number.isFinite(h.run.left));
   if(a.honors){const x=a.honors;check([x.stat,x.got,x.dishes,x.studied,x.dressed].every(object)&&number(x.pin||0,ForestMedals.all.length))}
   if(a.boardCard){const c=a.boardCard;check(object(c)&&(!c.key||/^[0-9a-f]{48}$/.test(c.key))&&(!c.joined||!!c.key)&&number(c.nick,255)&&number(c.face,4))}
   if(a.gift42!=null)check(object(a.gift42)&&/^\d{4}-\d\d-\d\d$/.test(a.gift42.day)&&/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(a.gift42.receipt));
   if(a.pending42!=null)check(object(a.pending42)&&/^\d{4}-\d\d-\d\d$/.test(a.pending42.day)&&/^[a-f0-9]{48}$/.test(a.pending42.token));
   if(a.ginger37)check(typeof a.ginger37==='string'&&/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(a.ginger37));
   if(a.receipts26){
    check(Array.isArray(a.receipts26)&&a.receipts26.every(g=>object(g)&&/^[a-f0-9-]{36}$/.test(g.id)&&typeof g.rank==='boolean'&&[g.outfits,g.furniture].every((group,p)=>Array.isArray(group)&&group.every(pair=>Array.isArray(pair)&&number(pair[0])&&(p?K.catalog[pair[0]]:K.all.includes(pair[0]))&&number(pair[1],999)))));
   }
   for(const m of [a.pendingMail26,a.mailAck26])if(m)check(/^[a-f0-9-]{36}$/.test(m.id)&&/^[a-f0-9]{48}$/.test(m.token));
   if(a.kitchenID)check(/^[A-F0-9]{16}$/.test(a.kitchenID));
   // Check the same derived fields used at startup without changing the restored record.
   ForestMedals.attach(validateOnly?a:JSON.parse(JSON.stringify(a)),K);
   return a
  }catch{return null}
 }
 // A second, local-only journal. One current backup, two spaced checkpoints.
 // Never upload it. The normal synchronous save must not depend on IndexedDB.
 function journal43(){
  let disabled=tryGarden;try{if(!globalThis.indexedDB)disabled=true}catch{disabled=true}
  const scope=key+'.journal43',interval=600000;
  let db=null,opened=false,busy=false,pending=null,unavailable=false,lastAt=0;
  let records=[],start=0;
  function entries(){
    return records.map(raw=>{const data=read(raw);return data?.kitchenID&&number(data.saved19,1e14)?{raw,data,when:data.saved19}:null}).filter(Boolean)
  }
  function prepare(){
    if(opened)return Promise.resolve();
    if(disabled){unavailable=true;return Promise.resolve()}
    return new Promise(resolve=>{
     const timeout=setTimeout(()=>finish(false),1500);
     function finish(ok){
      if(opened)return;
      clearTimeout(timeout);opened=true;unavailable=!ok;
      if(!ok){pending=null;if(db){db.close();db=null}}
      resolve();if(ok)drain()
     }
     try{
      const req=indexedDB.open(scope,1);
      req.onerror=req.onblocked=()=>finish(false);
      req.onupgradeneeded=()=>{req.result.createObjectStore('local')};
      req.onsuccess=()=>{
       if(opened){req.result.close();return}
       try{
        db=req.result;
        db.onversionchange=db.onclose=()=>{if(db)db.close();db=null;unavailable=true};
        const tx=db.transaction('local','readonly'),q=tx.objectStore('local').get('timeline');
        tx.onabort=()=>finish(false);
        tx.oncomplete=()=>{
         if(opened)return;
         const t=q.result;
         if(Array.isArray(t?.rows)){
           records=t.rows.slice(0,3).filter(r=>typeof r==='string'&&r.length<=3000000);
           start=number(t.start,1e14)?t.start:0;
           lastAt=number(t.when,1e14)?t.when:0
         }
         finish(true)
        }
       }catch{finish(false)}
      }
     }catch{finish(false)}
    })
  }
  function drain(){
    if(!db||busy||!pending)return;
    const item=pending;pending=null;
    try{
     // The caller passes a complete, immutable string that already passed read().
     // Check the main revision again before starting a delayed transaction.
     if(paused||damaged||limited||last!==get(key))return;
     const {when,raw}=item;
     if(records[0]===raw)return;
     const rotate=!start||when-start>=interval||when<start;
     const rows=[raw,...records.slice(rotate?0:1)].slice(0,3);
     const next={rows,start:rotate?when:start,when};
     const tx=db.transaction('local','readwrite');busy=true;
     tx.oncomplete=()=>{
      busy=false;records=rows;lastAt=when;start=next.start;unavailable=false;
      drain()
     };
     tx.onabort=()=>{busy=false;unavailable=true;drain()};
     tx.objectStore('local').put(next,'timeline')
    }catch{busy=false;unavailable=true}
  }
  function put(raw,when){
    if(disabled||opened&&!db)return;
    pending={raw,when};drain()
  }
  function status(){return unavailable?'limited':(!opened||pending||busy?'pending':lastAt?'ok':'idle')}
  return {prepare,entries,put,status,get when(){return lastAt},get exists(){return !!records.length}}
 }
 // The three quick rollback copies remain compatible with V19–V42.
 // Cache only metadata and the exact raw string we verified. Any external
 // change invalidates the corresponding entry; restoring always revalidates.
 const slots=[0,1,2].map(j=>key+'.history19.'+j),meta=new Map();
 const get=k=>localStorage.getItem(k);
 const ownerKey=key+'.owner43';
 const owner=a=>a?.kitchenID?a.kitchenID+'|'+(a.boardCard?.key||''):'';
 let last=null,paused=false,recovered=false,damaged=false,low=false,limited=false;
 let confirmed=null,knownWhen=0,firstRecord=null,activeOwner='';
 function history(){
  return slots.map(k=>{
   const raw=get(k),data=read(raw),when=number(data?.saved19,1e14)?data.saved19:0;
   meta.set(k,{k,raw,when,valid:!!data});
   return data?{k,data,raw,when}:null
  }).filter(Boolean).sort((a,b)=>b.when-a.when)
 }
 function retain(raw,when){
  const entries=slots.map(k=>{
    const r=get(k),hit=meta.get(k);
    if(hit&&hit.raw===r)return hit;
    const v=read(r),m={k,raw:r,when:v?.saved19||0,valid:!!v};
    meta.set(k,m);return m
  });
  if(entries.some(e=>e.raw===raw))return;
  const dest=(entries.find(e=>!e.valid)||entries.sort((a,b)=>a.when-b.when)[0]).k;
  localStorage.setItem(dest,raw);
  check(get(dest)===raw);
  meta.set(dest,{k:dest,raw,when,valid:true})
 }
 function hold(raw){
  if(raw===null)return;
  const k=key+'.broken19.'+stamp();localStorage.setItem(k,raw);check(get(k)===raw)
 }
 // A high-water mark prevents replaying previously rewarded events.
 const shiftKey=a=>key+'.shifts21.'+a.kitchenID;
 function storedFloor(a){
   if(!a?.kitchenID)return 0;
   try{const n=Number(get(shiftKey(a)));return Number.isInteger(n)&&n>0&&n<=100000&&n%8===0?n:0}catch{return 0}
 }
 function persistFloor(a){
   if(!a?.kitchenID)return;
   const value=K.closedShift(a);
   if(value>storedFloor(a))try{localStorage.setItem(shiftKey(a),String(value))}catch{low=true}
 }
 function reconcile(a,prior,copies=history()){
   if(!a?.kitchenID)return a;
   const more=[prior,...copies.map(x=>x.data)];
   let n=storedFloor(a);
   for(const b of more)if(b?.kitchenID===a.kitchenID)n=Math.max(n,K.closedShift(b));
   K.mergeClosed(a,n);
   const grant=[a,...more].find(b=>b?.kitchenID===a.kitchenID&&b.ginger37&&b.boardCard?.key&&b.boardCard.key===a.boardCard?.key);
   if(grant)K.unpack37(a,grant.ginger37);
   return a
 }
 const journal=journal43();
 async function load(){
  try{
   const raw=get(key);last=raw;
   const preparing=journal.prepare(),primary=read(raw);
   activeOwner=get(ownerKey)||'';
   if(primary){
    // A valid main record wins, even after an intentional restore to an older save.
    confirmed=raw;knownWhen=primary.saved19||0;
    firstRecord={hasID:!!primary.kitchenID,tag:fingerprint(primary),previous:primary.kitchenID?null:JSON.stringify(primary)};
    return reconcile(primary)
   }
   await preparing;
   if(get(key)!==raw){damaged=true;return null}
   const quick=history(),deep=journal.entries(),legacy=!tryGarden&&get('woodland.canteen.v2');
   const copies=[...deep,...quick].sort((a,b)=>b.when-a.when);
   // Old releases have no owner marker. If all localStorage has disappeared
   // and only detached copies survive, ask before switching to any identity.
   const match=activeOwner?copies.find(c=>owner(c.data)===activeOwner):quick[0];
   const previous=match?.data||(!activeOwner&&!raw&&!deep.length&&legacy&&read(legacy));
   if(!previous){
    damaged=raw!==null||slots.some(k=>get(k)!==null)||!!legacy||journal.exists||!!activeOwner;
    return null
   }
   if(raw!==null)try{hold(raw)}catch{damaged=true;return null}
   recovered=!!match;return reconcile(previous,null,copies)
  }catch{limited=true;return null}
 }
 const fingerprint=x=>[x.clears,x.coins,x.diamonds,x.total,x.home?.decor?.total,x.boardCard?.joined,x.boardCard?.key,x.home?.finished,x.honors?.pin,x.home?.lots?.join(),x.home?.ends?.join(),JSON.stringify(x.home?.decor?.layouts),x.wear?.join(),x.redeemed17?.length,x.receipts26?.length,x.pendingMail26?.id,x.mailAck26?.id,x.ginger37,x.waitBake37,x.gift42?.receipt,x.pending42?.token].join('|');
 let initial=true,priorTag='',lastCopy=0,lastDeep=0;
 function write(a,force=false){
  if(paused||damaged||limited)return false;
  const raw=get(key);
  if(raw!==last)throw Error('stale');
  if(!a.kitchenID)a.kitchenID=id();
  const now=Date.now(),tag=fingerprint(a);
  const rotate=initial||tag!==priorTag||now-lastCopy>=180000;
  const archive=rotate||force||now-lastDeep>=60000;
  const rev=stamp(),body=JSON.stringify({...a,saved19:now,revision:rev});
  if(archive)check(read(body,true));
  if(rotate&&raw!==null&&(!initial||firstRecord&&(!firstRecord.hasID||!knownWhen||now-knownWhen>180000||firstRecord.tag!==tag))){
    const checked=confirmed===raw,prior=checked?null:read(raw,true);
    if(checked||prior)try{
     if(initial&&!firstRecord.hasID){
      const fixed=JSON.stringify({...JSON.parse(firstRecord.previous),kitchenID:a.kitchenID,saved19:now-1});
      retain(fixed,now-1)
     }else retain(raw,checked?knownWhen:prior.saved19||0);
     low=false;lastCopy=now
    }catch{low=true}
  }
  if(get(key)!==raw)throw Error('stale');
  localStorage.setItem(key,body);last=body;
  if(get(key)!==body)throw Error('stale');
  confirmed=archive?body:null;knownWhen=now;
  persistFloor(a);a.saved19=now;a.revision=rev;
  if(initial&&!raw&&!recovered){try{retain(body,now);low=false}catch{low=true}}
  if(initial)lastCopy=now;
  if(archive){
   const idNow=owner(a);
   if(activeOwner!==idNow)try{localStorage.setItem(ownerKey,idNow);activeOwner=idNow}catch{low=true}
   journal.put(body,now);lastDeep=now
  }
  firstRecord=null;initial=false;priorTag=tag;return true
 }
 function replace(candidate,cloudRestore=false){
  const previous=get(key);if(previous!==last)throw Error('stale');
  const next=read(JSON.stringify(candidate));check(next);
  if(!next.kitchenID)next.kitchenID=read(previous)?.kitchenID||id();
  const old=read(previous);
  reconcile(next,old,[...history(),...journal.entries()]);
  if(old){
   persistFloor(old);
   if(old.kitchenID===next.kitchenID){
    const a=rankRecord35(old),b=rankRecord35(next);
    next.rank35={ms:Math.max(a.ms,b.ms),online:Math.max(a.online,b.online),verified:a.verified||b.verified,legacy:a.legacy||b.legacy};
    // A daily receipt belongs to the private key of the save that earned it.
    // Same-number legacy saves can have independent identities.
    if(!cloudRestore&&old.boardCard&&(!next.boardCard?.key||!next.gift42&&!next.pending42||old.boardCard.key===next.boardCard.key))next.boardCard=old.boardCard;
    if(old.ginger37&&old.boardCard?.key===next.boardCard?.key)K.unpack37(next,old.ginger37)
   }
   retain(previous,old.saved19||0);
  }else if(previous!==null)hold(previous);
  const body=JSON.stringify({...next,saved19:Date.now(),revision:stamp()});
  check(read(body));if(get(key)!==last)throw Error('stale');
  localStorage.setItem(key,body);paused=true;last=body;check(get(key)===body);persistFloor(next);
  try{localStorage.setItem(ownerKey,owner(next))}catch{low=true}
 }
 const bytes=b=>Uint8Array.from(atob(b),v=>v.charCodeAt(0));
 const encode=b=>{let x='';for(let i=0;i<b.length;i+=16384)x+=String.fromCharCode(...b.subarray(i,i+16384));return btoa(x)};
 async function derive(pass,salt){
  const passData=await crypto.subtle.importKey('raw',new TextEncoder().encode(pass),'PBKDF2',false,['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},passData,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
 }
 async function pack(data,pass){
  const payload=JSON.stringify(data);check(read(payload));
  const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
  const secret=await derive(pass,salt);
  const buffer=await crypto.subtle.encrypt({name:'AES-GCM',iv},secret,new TextEncoder().encode(payload));
  return JSON.stringify({format:'forest-kitchen-19',salt:encode(salt),iv:encode(iv),data:encode(new Uint8Array(buffer))})
 }
 async function unpack(text,pass){
  const p=JSON.parse(text);check(p?.format==='forest-kitchen-19'&&typeof p.data==='string'&&p.data.length<6000000);
  const salt=bytes(p.salt),iv=bytes(p.iv);check(salt.length===16&&iv.length===12);
  const secret=await derive(pass,salt);
  const decoded=await crypto.subtle.decrypt({name:'AES-GCM',iv},secret,bytes(p.data));
  const a=read(new TextDecoder().decode(decoded));check(a&&a.kitchenID);return a
 }
 return {journal,load,write,history,pack,unpack,replace,read,id,same:()=>get(key)===last,get recovered(){return recovered},get blocked(){return damaged},get limited(){return limited},get low(){return low},get paused(){return paused}}
}
// V51 is an opt-in companion to createVault19. It reads only committed primary
// snapshots. Automatic tasks never write, import, or merge a game save.
function createCloud51(vault){
 const online=!tryGarden&&!standalone&&location.protocol==='https:';
 const prefix=key+'.cloud51.',pinKey=prefix+'before',max=3000000,interval=300000;
 const supported=()=>online&&!!(globalThis.crypto?.subtle&&window.TextEncoder&&window.TextDecoder&&window.fetch);
 const msg={
  network:'没连上云端。本机进度已保留，联网后再试。',busy:'云端忙，请稍后再试。本机进度不受影响。',
  invalid:'这份云存档未通过完整性检查，请试试其他备份。本机进度未更改。',
  code:'请输入完整的 32 位恢复码。',missing:'未找到备份，请检查恢复码或重新查看云端记录。',
  conflict:'其他设备已更新云存档。已停止上传，请先查看最新备份，本机进度未改。',
  linked:'这份进度已开启过云存档。请使用原恢复码查看，不能重复创建。',
  storage:'本机空间不足或无法写入。请先导出存档，勿清理网站数据。',
  large:'这份存档较大，暂不能云备份。请先用「导出存档」保存到文件。',
  slow:'操作太频繁，请稍等一分钟。',stale:'存档或设置已变化，请重新打开游戏核对进度。',
  blocked34:'此名片暂无联网权限。',other:'食堂编号相同，但名片凭据不同。已停止恢复，请联系管理员。',
  wait:'正在处理上一份备份，请稍候。',unavailable:'请使用支持加密的浏览器打开游戏原网址。',
  changed:'其他设备已保存新版本，请重新查看备份后再选择。',
  old:'临时无法解压，请联网再试，或用新版浏览器输入恢复码。'
 };
 const err=k=>{throw Error(k)},check=(v,k='invalid')=>{if(!v)err(k)};
 const read=k=>localStorage.getItem(k);
 function store(k,v){try{localStorage.setItem(k,v);check(read(k)===v,'storage')}catch{err('storage')}}
 const hex=b=>Array.from(new Uint8Array(b),n=>n.toString(16).padStart(2,'0')).join('');
 const random=n=>crypto.getRandomValues(new Uint8Array(n));
 const code=()=>hex(random(16)).toUpperCase();
 function clean(value){
  const c=String(value).replace(/[\s-]/g,'').toUpperCase();
  check(/^[A-F0-9]{32}$/.test(c),'code');return c
 }
 const utf=t=>new TextEncoder().encode(t);
 const digest=async(v)=>hex(await crypto.subtle.digest('SHA-256',utf(v)));
 const b64=buf=>{let str='';for(let i=0;i<buf.length;i+=16384)str+=String.fromCharCode(...buf.subarray(i,i+16384));return btoa(str)};
 // Random 128-bit recovery material. Only a domain-separated verifier leaves the device.
 async function material(c){
  const seed=await crypto.subtle.importKey('raw',utf(clean(c)),'HKDF',false,['deriveKey']);
  return crypto.subtle.deriveKey({name:'HKDF',salt:utf('forest-kitchen-v51'),hash:'SHA-256',info:utf('cloud-snapshot')},seed,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
 }
 const params=(iv,v,flag)=>({name:'AES-GCM',iv,additionalData:utf('kitchen-v51|'+v+'|'+flag)});
 async function seal(raw,c,v){
  let data=utf(raw),flag=0;
  check(data.length<=max,'large');
  if(window.CompressionStream)try{
   const stream=new Blob([data]).stream().pipeThrough(new CompressionStream('gzip'));
   const packed=new Uint8Array(await new Response(stream).arrayBuffer());
   if(packed.length<data.length){data=packed;flag=1}
  }catch{}
  check(data.length<=196579,'large');
  const iv=random(12),cipher=await crypto.subtle.encrypt(params(iv,v,flag),await material(c),data);
  const buf=new Uint8Array(cipher.byteLength+13);
  buf[0]=flag;buf.set(iv,1);buf.set(new Uint8Array(cipher),13);return b64(buf)
 }
 async function inflate(bytes){
  if(window.DecompressionStream)try{
   const r=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')).getReader();
   const chunks=[];let length=0;
   while(true){
    const {done,value}=await r.read();if(done)break;
    length+=value.length;
    if(length>max){r.cancel().catch(()=>{});err('invalid')}
    chunks.push(value)
   }
   return new Uint8Array(await new Response(new Blob(chunks)).arrayBuffer())
  }catch(e){if(e.message==='invalid')throw e}
  if(!globalThis.inflateBackup51)await new Promise((resolve,reject)=>{
   const el=document.createElement('script');
   el.src='unzip51.js';el.integrity='sha256-nZL/2li3lybmhsP9pe3xqY3k+WqZt60U+SnVsqR/A4o=';
   const fail=()=>reject(Error('old')),timer=setTimeout(fail,12000);
   el.onload=()=>{clearTimeout(timer);resolve()};el.onerror=()=>{clearTimeout(timer);fail()};document.head.appendChild(el)
  });
  return globalThis.inflateBackup51(bytes,max)
 }
 async function unseal(body,c,v){
  try{
   check(typeof body==='string'&&body.length<=262144);
   const buf=Uint8Array.from(atob(body),ch=>ch.charCodeAt(0));
   check(buf.length>=30&&buf[0]<=1&&b64(buf)===body);
   const plain=new Uint8Array(await crypto.subtle.decrypt(params(buf.subarray(1,13),v,buf[0]),await material(c),buf.subarray(13)));
   const raw=new TextDecoder('utf-8',{fatal:true}).decode(buf[0]?await inflate(plain):plain);
   const a=vault.read(raw);check(a?.kitchenID&&valid34(a.boardCard?.key));return a
  }catch(e){err(e.message==='old'?'old':'invalid')}
 }
 const validVersion=v=>Number.isSafeInteger(v)&&v>=1;
 async function request(action,c,props={}){
  check(supported(),'unavailable');
  if(navigator.onLine===false)err('network');
  const proof=await digest('forest-backup-v51/proof/'+clean(c));
  const ctl=window.AbortController?new AbortController():null;
  let timer,d;
  try{
   d=await Promise.race([
    fetch(endpoint,{method:'POST',credentials:'omit',redirect:'error',cache:'no-store',
      headers:{'Content-Type':'text/plain;charset=UTF-8'},referrerPolicy:'no-referrer',signal:ctl?.signal,
      body:JSON.stringify({op:'cloud51',action,proof,...props})}).then(res=>res.json()),
    new Promise((_,reject)=>{timer=setTimeout(()=>{ctl?.abort();reject(Error('network'))},16000)})
   ]);
   if(typeof d==='string')d=JSON.parse(d);
   if(d?.body&&!d.ok&&d.statusCode)d=typeof d.body==='string'?JSON.parse(d.body):d.body
  }catch{err('network')}finally{clearTimeout(timer)}
  if(!d?.ok)err(Object.prototype.hasOwnProperty.call(msg,d?.error)?d.error:'busy');
  if(action!=='delete')check(validVersion(d.version));
  if(action==='list')check(Array.isArray(d.items)&&d.items.length<=3&&d.items[0]?.version===d.version&&d.items.every(x=>validVersion(x.version)&&validVersion(x.at)));
  return d
 }
 const path=id=>prefix+id;
 function config(id){
  try{
   if(!id)return null;
   const a=JSON.parse(read(path(id)));
   return a&&a.id===id&&clean(a.c)===a.c&&Number.isSafeInteger(a.v)&&a.v>=0?a:null
  }catch{return null}
 }
 function set(a){store(path(a.id),JSON.stringify(a))}
 function verify(a){check(JSON.stringify(a)===read(path(a.id)),'stale')}
 function pause(id){const a=config(id);if(a&&a.enabled)set({...a,enabled:false})}
 function pinned(){try{return vault.read(read(pinKey))}catch{return null}}
 const state={timer:0,job:null,failed:'',next:0,dirty:false,guard:false,queued:null,watch:false};
 const available=()=>supported()&&!vault.paused&&!vault.blocked&&!vault.limited&&!conflict&&!restricted34&&storageOK&&valid34(s?.boardCard?.key);
 const priority=a=>[a.gift42?.receipt,a.ginger37,a.receipts26?.length,a.home?.lots?.join(),a.home?.ends?.join()].join('|');
 const cancel=()=>{clearTimeout(state.timer);state.next=0};
 let instantTag='',retries=0;
 function schedule(delay){
  if(!state.watch||state.guard)return;
  if(state.next>Date.now()&&state.next<=Date.now()+delay)return;
  cancel();state.next=Date.now()+delay;
  state.timer=setTimeout(()=>run().catch(()=>{}),delay)
 }
 function change(high=false){
  if(!state.watch)return;
  state.dirty=true;
  const tag=priority(s);
  const urgent=high||instantTag&&instantTag!==tag;
  instantTag=tag;
  if(urgent){
   const last=config(s.kitchenID)?.time||0;
   schedule(Math.max(1500,Math.min(10000,last+10000-Date.now())))
  }else schedule(interval)
 }
 async function upload(a,manual=false){
  if(state.job)err('wait');
  check(available()&&a?.id===s.kitchenID&&a.enabled,'stale');
  verify(a);check(vault.same(),'stale');
  const raw=read(key),copy=vault.read(raw);
  check(copy&&copy.kitchenID===a.id&&copy.boardCard?.key===s.boardCard.key,'invalid');
  // Skip identical primary data. Save bookkeeping is always different, even while idle.
  const parsed=JSON.parse(raw);delete parsed.revision;delete parsed.saved19;
  const task=(async()=>{
   const tag=await digest(JSON.stringify(parsed));
   if(!manual&&!state.queued&&a.tag===tag){state.dirty=raw!==read(key);return a}
   let packet=state.queued;
   if(!packet||packet.c!==a.c||packet.expected!==a.v){
    packet={c:a.c,tag,expected:a.v,request:hex(random(16)),body:await seal(raw,a.c,a.v+1)};
    state.queued=packet
   }
   verify(a);check(available()&&vault.same()&&s.kitchenID===a.id,'stale');
   const d=await request('put',a.c,{key:copy.boardCard.key,kitchen:a.id,body:packet.body,expected:a.v,request:packet.request});
   check(d.version===a.v+1&&validVersion(d.at));
   verify(a);check(available()&&vault.same(),'stale');
   const next={...a,v:d.version,time:d.at,tag:packet.tag};
   set(next);state.queued=null;state.failed='';retries=0;
   state.dirty=packet.tag!==tag||raw!==read(key);
   return next
  })();
  state.job=task;
  try{
   const r=await task;
   if(state.dirty&&r.tag!==await digest(JSON.stringify(parsed))){
    // A lost acknowledgement was just recovered. Send the newer snapshot next.
    state.job=null;return await upload(r,true)
   }
   return r
  }catch(e){
   state.failed=e.message;
   if(['conflict','linked','missing','blocked34','stale','storage','large'].includes(e.message)){
    cancel();state.watch=false;state.queued=null;
    if(e.message!=='stale'&&read(path(a.id))===JSON.stringify(a))set({...a,enabled:false,reason:e.message})
   }
   throw e
  }finally{state.job=null}
 }
 async function run(){
  cancel();
  if(!state.dirty||!state.watch||state.guard||state.job||!available())return;
  const a=config(s.kitchenID);
  if(!a?.enabled||!a.v){state.watch=false;return}
  try{await upload(a)}catch{retries++}
  if(state.dirty&&state.watch)schedule(retries?Math.min(600000,30000*Math.pow(2,Math.min(5,retries-1))):interval)
 }
 function watch(){
  cancel();state.watch=false;
  if(!online||!s?.kitchenID)return;
  const a=config(s.kitchenID);
  if(!a?.enabled||!a.v)return;
  if(vault.recovered&&state.initial!==true){pause(s.kitchenID);return}
  state.initial=true;state.watch=true;instantTag=priority(s);change();
  if(!a.time||Date.now()-a.time>interval)schedule(12000)
 }
 function init(){
  if(!online)return;
  try{watch()}catch{state.watch=false}
  window.addEventListener('online',()=>{if(state.watch&&state.dirty)schedule(1200)});
  document.addEventListener('visibilitychange',()=>{
   if(!state.watch||!state.dirty)return;
   if(!document.hidden)schedule(15000);
   else if(Date.now()-(config(s?.kitchenID)?.time||0)>60000)run().catch(()=>{})
  });
  window.addEventListener('storage',e=>{
   if(e.key===path(s?.kitchenID)||e.key===null){state.watch=false;cancel();state.failed='stale'}
  })
 }
 return {online,supported,msg,err,check,state,code,clean,request,unseal,path,config,set,verify,pause,pinned,pinKey,store,read,
    upload,change,init,watch,cancel,available,reset:()=>{state.initial=true;watch()}}
}

// Keep the file controls off the kitchen screen. This dialog also works before game startup.
function safeBox19(vault,current,locked=false){
 if(document.getElementById('safe19'))return;
 const dialog=document.createElement('dialog');dialog.id='safe19';dialog.setAttribute('aria-labelledby','safeTitle19');
 document.body.append(dialog);
 const date19=t=>!t?'旧版进度':new Date(t).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});
 const esc=t=>String(t).replace(/[&<>"']/g,ch=>'&#'+ch.charCodeAt(0)+';');
 const shown=a=>String(a.kitchenID||'').match(/.{1,4}/g)?.join('-')||'旧版进度';
 const stats=a=>'已通关 '+a.best.filter(Boolean).length+' 关 · 衣服 '+a.owned.length+' 件';
 const box=a=>'<div class="sum19"><strong>'+stats(a)+'</strong><div>金币 '+a.coins+'　钻石 '+a.diamonds+'　家具 '+Object.keys(a.home?.decor?.counts||{}).length+' 种</div><small>食堂编号　'+esc(shown(a))+'</small></div>';
 const control=(act,title,cls='')=>'<button type="button" data-safe="'+act+'" class="'+cls+'">'+title+'</button>';
 let actions={},stage='',fileURL=null,working=false;
 const at=k=>dialog.querySelector('#'+k);
 function render(mode,title,txt,foot,handlers){
  if(fileURL){URL.revokeObjectURL(fileURL);fileURL=null}
  actions=handlers;working=false;stage=mode;
  dialog.innerHTML='<header><h2 id="safeTitle19">'+title+'</h2>'+(!locked||stage!=='main'?control('back','×','leave19'):'')+'</header><section>'+txt+'<div role="alert" id="alert19"></div></section><footer>'+foot+'</footer>';
  if(!dialog.open)showDialog(dialog);
  dialog.scrollTop=0
 }
 function back(){
  if(working)return;
  if(stage!=='main')return home();
  if(!locked){dialog.close();dialog.remove()}
 }
 dialog.oncancel=e=>{e.preventDefault();back()};
 dialog.onkeydown=e=>{e.stopPropagation()};
 dialog.onclick=e=>{
  let b=e.target.closest('[data-safe]');if(!b||working)return;
  e.stopPropagation();let act=b.dataset.safe;
  if(act==='back')back();else if(actions[act])actions[act]()
 };
 // Buttons in this dialog only. Opening this menu does not contact the server.
 const cx=cloud51,st=cx.state;
 const cloudConfig=()=>cx.config(current?.kitchenID);
 const recoveryText=c=>c.match(/.{4}/g).join('-');
 const btn51=(id,title,cls='soft19',attr='')=>'<button type="button" id="'+id+'51" data-safe="'+id+'51" class="'+cls+'" '+attr+'>'+title+'</button>';
 const cancel51=()=>btn51('back','返回');
 const row51=v=>'<div class="row51">'+v+'</div>';
 const date51=ms=>new Date(ms).toLocaleString('zh-CN',{year:'numeric',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false});
 const error51=k=>Object.prototype.hasOwnProperty.call(cx.msg,k)?cx.msg[k]:cx.msg.network;
 const badge51=(title,copy)=>'<div class="badge51"><svg width="40" height="39" viewBox="0 0 48 44" aria-hidden="true"><path d="M14 35C2 35 0 19 11 17C12 3 32 0 36 16C50 17 49 35 36 35Z" fill="#fffef2" stroke="#447668" stroke-width="2.6"/><path d="m17 24 5 5 9-10" stroke="#3e9865" fill="none" stroke-width="3.7" stroke-linecap="round" stroke-linejoin="round"/></svg><span><b>'+title+'</b><small>'+copy+'</small></span></div>';
 function cloudLine(){
  if(!cx.online)return '';
  const a=cloudConfig();
  const sub=!a?'可选开启 · 用恢复码找回进度':a.reason==='conflict'?'有其他设备更新 · 请核对':a.enabled&&a.v?st.failed?'备份待重试':'自动备份已开启':'自动备份已暂停';
  return btn51('cloud',badge51('云存档',sub)+'<em>›</em>','link51')
 }
 function cloudPage(title,body,foot,handlers={},backTo=cloudMenu){
  clearTimeout(poll43);
  render('cloud',title,body,foot,{...handlers,back51:backTo})
 }
 function action51(fn,note='正在连接云端…'){
  return async()=>{
   if(working)return;
   working=true;const tip=at('alert19');tip.textContent=note;
   try{await fn();if(tip.isConnected&&tip.textContent===note)tip.textContent=''}
   catch(e){if(tip.isConnected){tip.textContent=error51(e.message);tip.scrollIntoView({block:'nearest'})}}
   finally{working=false}
  }
 }
 function cloudMenu(note=''){
  const a=cloudConfig(),create=!a&&!locked&&!vault.limited&&current;
  if(!cx.supported())return cloudPage('云存档','<p>'+cx.msg.unavailable+'</p>',cancel51(),{},home);
  const warning=a?.reason||st.failed;
  const sub=!a?'未开启 · 本机存档照常保留':a.v?'上次成功备份　'+date51(a.time):'首次备份尚未完成';
  const flag=!a?'仅在本机保存':a.enabled&&a.v?'自动备份已开启':'自动备份已暂停';
  let content=badge51(flag,sub);
  if(note)content+='<div class="ok51" role="status">'+esc(note)+'</div>';
  if(warning&&a)content+='<div class="warn19">'+esc(error51(warning))+'</div>';
  if(a){
   content+='<p>游戏有进展时约每 5 分钟备份一次，抽到超级隐藏、房屋升级和领取礼物后会提前备份。离线仍能玩。</p>';
   if(a.enabled&&a.v)content+=row51(btn51('sync','立即备份','green19'));
   if(a.v)content+=row51(btn51('versions','查看云端备份')+btn51('show','查看恢复码'));
   if(!a.v)content+=row51(btn51('show','查看恢复码'));
   if(a.v&&!['conflict','missing','linked'].includes(a.reason))content+=row51(btn51('toggle',a.enabled?'暂停自动备份':'开启自动备份'));
   if(!a.v)content+=row51(btn51('continue','继续首次备份'));
  }else if(create){
   content+='<p>把进度、衣橱、成就、家园和名片一起备份。换设备后，凭恢复码找回。</p>'+row51(btn51('create','开启云存档','green19'));
  }
  content+=row51(btn51('recover','用恢复码找回存档'));
  if(a)content+=row51(btn51('remove',a.v?'删除云端备份':'取消首次备份','minor51'));
  content+='<p class="help43">恢复前可查看内容，不会自动替换本机存档。请保管好恢复码，勿发给他人。</p>';
  cloudPage('云存档',content,cancel51(),{
   create51:()=>displayCode(cx.code(),true),continue51:()=>displayCode(a.c,true),
   show51:()=>displayCode(a.c,false),recover51:recoverForm,
   versions51:action51(()=>listCloud(a.c)),remove51:()=>removeCloud(a),
   toggle51:action51(async()=>{
    cx.check(!st.job,'wait');cx.verify(a);
    if(!a.enabled)cx.check(cx.available()&&vault.same(),'stale');
    cx.set({...a,enabled:!a.enabled,reason:''});st.failed='';cx.reset();
    cloudMenu(a.enabled?'已暂停，云端备份仍保留。':'已开启，本机有新进度时会自动备份。')
   }),
   sync51:action51(async()=>{
    try{await cx.upload(a,true);cloudMenu('备份成功，已保存到云端。')}
    catch(e){if(!cloudConfig()?.enabled)cloudMenu();else throw e}
   },'正在加密并备份…')
  },home)
 }
 function displayCode(c,create){
  const display=recoveryText(c);
  cloudPage(create?'保存恢复码':'我的恢复码',
   '<p>请复制到手机备忘录等游戏以外的位置。换手机、清理网站数据后，找回存档需要这串码。</p>'+
   '<div id="code51" dir="ltr">'+display+'</div>'+row51(btn51('copy','复制恢复码'))+
   '<div class="warn19">有此码的人可以读取或删除你的云存档。请勿分享，丢失后不能凭昵称或食堂编号找回。</div>'+
   (create?'<p>同意后将本机存档加密备份到腾讯云，用名片凭据核对归属。最多保留 3 份，可在这里暂停或删除。</p><label class="check51"><input type="checkbox" id="kept51">我已另存恢复码，同意开启云备份</label>':''),
   cancel51()+(create?btn51('enable','确认开启','green19','disabled'):''),
   {copy51:async()=>{
    try{await navigator.clipboard.writeText(display);at('alert19').textContent='已复制，请粘贴到备忘录保存。'}
    catch{if(at('code51')){const selection=window.getSelection();selection.removeAllRanges();selection.selectAllChildren(at('code51'));at('alert19').textContent='请长按选中的恢复码复制。'}}
   },enable51:action51(async()=>{
    if(!at('kept51').checked)return;
    cx.check(cx.available()&&vault.same(),'stale');
    const old=cloudConfig();cx.check(!old||old.c===c&&!old.v,'stale');
    const pending={id:current.kitchenID,c,v:0,enabled:true,time:0};
    cx.set(pending);
    try{await cx.upload(pending,true);cx.reset();cloudMenu('已开启并完成首次备份。')}
    catch(e){
     const a=cloudConfig();
     if(a?.c===c&&!a.v){
      if(e.message==='linked'){localStorage.removeItem(cx.path(a.id));cloudMenu(error51('linked'));return}
      cx.set({...a,enabled:false,reason:e.message})
     }
     throw e
    }
   },'正在加密并保存第一份备份…')});
  if(create)at('kept51').onchange=()=>{at('enable51').disabled=!at('kept51').checked}
 }
 function recoverForm(){
  cloudPage('找回云存档','<label>输入之前保存的恢复码<textarea rows="2" id="input51" spellcheck="false" autocomplete="off" maxlength="84" placeholder="可直接粘贴 32 位恢复码"></textarea></label>'+
   '<p>先查看备份日期，再核对食堂编号和进度。查找不会改变这台设备上的存档。</p>',
   cancel51()+btn51('list','查找备份','green19'),{list51:action51(()=>listCloud(cx.clean(at('input51').value)))})
 }
 async function listCloud(c){
  const data=await cx.request('list',c),actions={};
  const html=data.items.map((row,i)=>{
   const id='item'+i;
   actions[id+'51']=action51(async()=>{
    const found=await cx.request('get',c,{version:row.version});
    cx.check(found.version===row.version&&found.latest===data.version,'changed');
    const candidate=await cx.unseal(found.body,c,found.version);
    previewCloud(c,candidate,found)
   },'正在解密并核对存档…');
   return btn51(id,'<span><b>'+(i?'较早备份':'最新备份')+'</b><small>'+date51(row.at)+'</small></span><em>查看 ›</em>','snap19','data-ver51="'+row.version+'"')
  }).join('');
  cloudPage('云端备份','<p>最多保留 3 份。请优先查看最新的一份。</p>'+html,cancel51(),actions)
 }
 function previewCloud(c,candidate,found){
  const latest=found.latest===found.version;
  const info='<h3>云端进度 · '+date51(found.at)+'</h3>'+box(candidate)+(current?'<h3>本机进度</h3>'+box(current):'');
  const note=(current&&current.kitchenID!==candidate.kitchenID?'食堂编号不同，恢复后会切换食堂。':'')+(!latest?'选中的是旧备份，之后的进度不会合并。':'');
  cloudPage('核对两份进度',info+'<div class="warn19">'+note+'</div><p>这里只是预览，本机进度还没有变化。</p>',
   cancel51()+btn51('apply','恢复这份','green19'),{apply51:()=>{
    cloudPage('确认恢复？',box(candidate)+'<div class="warn19">'+note+'将整份替换本机进度，不叠加金币或重复发奖。</div>'+
     '<p>先保留本机原档，可在「存档保护」中找回。上一次恢复前的副本将被更新。恢复后自动上传暂停。</p>',
     cancel51()+btn51('yes','确认恢复','green19'),{yes51:action51(async()=>{
      cx.check(!st.job,'wait');st.guard=true;cx.cancel();
      try{
       const fresh=await cx.request('list',c);
       cx.check(fresh.version===found.latest&&fresh.items.some(v=>v.version===found.version&&v.at===found.at),'changed');
       cx.check(!conflict&&!vault.paused&&vault.same(),'stale');
       const raw=cx.read(key),prior=vault.read(raw);
       const id=candidate.kitchenID;
       if(current&&(!storageOK||vault.limited||!prior))cx.err('storage');
       if(prior?.kitchenID===id&&prior.boardCard?.key&&prior.boardCard.key!==candidate.boardCard.key)cx.err('other');
       const oldPin=cx.read(cx.pinKey);
       const target=cx.path(id),previous=cx.read(target);
       // Pause the destination before swapping, so a reload can never upload a restored old save.
       const next={id,c,v:found.latest,time:fresh.items[0].at,enabled:false};
       try{
        if(prior)cx.store(cx.pinKey,raw);
        cx.set(next);vault.replace(candidate,true)
       }catch(e){
        if(!vault.paused&&prior&&cx.read(cx.pinKey)===raw){
         if(oldPin===null)localStorage.removeItem(cx.pinKey);else cx.store(cx.pinKey,oldPin)
        }
        if(!vault.paused&&cx.read(target)===JSON.stringify(next)){
         if(previous===null)localStorage.removeItem(target);else cx.store(target,previous)
        }
        cx.err(e.message==='stale'?'stale':'storage')
       }
       if(prior?.kitchenID!==id)try{cx.pause(prior?.kitchenID)}catch{}
       location.reload()
      }finally{st.guard=false;if(!vault.paused&&st.watch)cx.change()}
     },'正在核对版本并保护本机原档…')})
   }})
 }
 function removeCloud(a){
  cloudPage(a.v?'删除云端备份？':'取消首次备份？',
   '<div class="warn19">'+(a.v?'云端所有版本将永久删除，旧恢复码会失效。':'若网络中断时云端已收到第一份备份，请保留恢复码，仍可用它核对。')+'</div><p>本机游戏进度和本地备份都会保留。只想停止上传可以返回选择暂停。</p>',
   cancel51()+btn51('delete',a.v?'确认删除':'确认取消','danger51'),
   {delete51:action51(async()=>{
    cx.check(!st.job,'wait');cx.verify(a);
    st.guard=true;cx.cancel();
    try{
     if(a.v)try{await cx.request('delete',a.c,{expected:a.v})}catch(e){if(e.message!=='missing')throw e}
     cx.verify(a);localStorage.removeItem(cx.path(a.id));
     st.watch=false;st.queued=null;st.failed='';cloudMenu('已关闭云存档，本机进度保留。')
    }finally{st.guard=false;if(st.watch)cx.change()}
   })})
 }

 let tab43='auto',poll43=0;
 function home(){
  clearTimeout(poll43);
  let quick=[],auto=[];try{quick=vault.history();auto=vault.journal.entries()}catch{}
  const state=vault.journal.status(),pending=state==='pending',limited=state==='limited';
  if(!auto.length&&quick.length&&(!pending||locked))tab43='quick';
  const snapshots=tab43==='quick'?quick:auto;
  const status=limited?'独立备份暂不可用，仍可使用近期记录。':pending?'正在保存到本机…':auto.length?'上次自动备份　'+date19(auto[0].when):'还没有自动备份';
  const info=locked?'<div class="warn19">主存档未能读取，已暂停写入。请核对食堂编号，选择下面的备份恢复，或导入自己的存档文件。</div>':
   box(current)+'<div class="status43"><span aria-live="polite">'+status+'</span>'+(!limited&&!pending&&!vault.limited?control('now43','立即备份','now43'):'')+'</div>';
  const list=snapshots.map((e,i)=>control('copy'+i,'<span><b>'+stats(e.data)+'</b><small>'+date19(e.when)+' · '+e.data.coins+' 金币</small></span><em>查看 ›</em>','snap19')).join('');
  const choices=Object.fromEntries(snapshots.map((e,i)=>['copy'+i,()=>confirm(e.data,date19(e.when))]));
  const nav='<div class="tabs43">'+control('auto43','自动备份 '+auto.length+'/3',tab43==='auto'?'green19':'soft19')+control('quick43','近期记录 '+quick.length+'/3',tab43==='quick'?'green19':'soft19')+'</div>';
  const help=tab43==='auto'?'通关、抽卡、领奖后自动备份。营业中每分钟更新，另保留两个较早的时间点。':'最近几次重要操作前的进度，可分别查看后再恢复。';
  render('main','存档保护',info+
   (vault.low||vault.limited?'<div class="warn19">本机存储空间不足或不可用，请先导出备份。</div>':'')+
   cloudLine()+nav+'<p class="help43">'+(limited&&tab43==='auto'?'浏览器限制了独立备份。':help)+'</p>'+
   (list||'<p>暂无可用记录</p>')+
   (cx.pinned()?btn51('pinned','查看云恢复前的本机原档','restore51 soft19'):'')+
   '<p class="local43">上方记录仅保存在本机。换设备或清理网站数据前，请先导出存档或确认云端已备份并另存恢复码。</p>'+
   '<div class="file19">'+(locked?'':control('export','导出存档','green19'))+control('import','导入存档')+'</div>',
   locked?control('fresh','我没有备份，重新开始','soft19'):control('back','返回设置','soft19'),
   {...choices,cloud51:()=>cloudMenu(),pinned51:()=>{const p=cx.pinned();if(p)confirm(p,'恢复前的本机原档')},export:()=>promptFile(true),import:()=>promptFile(false),fresh:()=>confirm(null,'重新开始'),
    quick43:()=>{tab43='quick';home()},auto43:()=>{tab43='auto';home()},
    now43:()=>{
     if(locked||!current)return;
     try{
      if(!vault.write(current,true))throw Error('unavailable');
      tab43='auto';home()
     }catch(err){at('alert19').textContent=err.message==='stale'?'另一页面已更新进度，请刷新后再试。':'无法备份，请先导出存档。'}
    }});
  if(pending)poll43=setTimeout(()=>{if(dialog.isConnected&&stage==='main'&&dialog.open)home()},260)
 }
 function confirm(data,source){
  const title=data?'确认恢复进度？':'确认重新开始？';
  render('confirm',title,(current?'<h3>当前进度</h3>'+box(current):'')+
   '<h3>'+source+'</h3>'+(data?box(data):'<p>无法读取的原始记录将单独保留，新食堂从第 1 关开始。</p>')+
   '<div class="warn19">'+(data?(current&&current.kitchenID!==data.kitchenID?'食堂编号不同，恢复后会切换食堂。':'')+'整份替换，不合并奖励。已领取的金币和邮件不会补发，请优先选最新备份。'+(current?'当前进度会先备份。':''):'此操作无法找回已损坏的进度。')+'</div>',
   control('back','取消','soft19')+control('replace',data?'确认恢复':'开始新游戏','green19'),
   {replace:()=>{
    try{
     if(!data){data=K.fresh();K.begin(data,0)}
     if(st.job)throw Error('busy');
     cx.pause(data.kitchenID);vault.replace(data);working=true;location.reload()
    }catch(err){at('alert19').textContent=err.message==='stale'?'另一页面已保存新进度，请刷新后再试。':'未能安全保存，请检查浏览器空间后再试。'}
   }})
 }
 function promptFile(output){
  if(!globalThis.crypto?.subtle){at('alert19').textContent='此浏览器不支持加密备份，请使用系统浏览器。';return}
  const field=(id,label,auto)=>'<label>'+label+'<input id="'+id+'" type="password" autocomplete="'+auto+'" maxlength="100" placeholder="至少 8 个字符"></label>';
  render('file',output?'导出存档':'导入存档',
   (output?box(current):'<label>选择自己的备份文件<input type="file" id="picked19"></label>')+
   field('pass19',output?'设置备份密码':'输入备份密码',output?'new-password':'current-password')+
   (output?field('twice19','再次输入密码','new-password'):'')+
   '<p>'+(output?'文件含进度和排行榜名片。请保管好文件和密码，忘记密码无法解密。':'先预览，再确认恢复。请选择《甜心魔法厨房》导出的加密文件。')+'</p>',
   control('back','取消','soft19')+control('go',output?'生成备份':'读取备份','green19'),
   {go:async()=>{
     const p=at('pass19').value,err=at('alert19'),file=at('picked19')?.files?.[0];
     if(!output&&!file){err.textContent='先选一份备份文件。';return}
     if(file&&(!file.size||file.size>6200000)){err.textContent='文件大小不符合要求。';return}
     if(p.trim().length<8){err.textContent='密码至少需要 8 个字符。';return}
     if(output&&p!==at('twice19').value){err.textContent='两次输入的密码不一致。';return}
     working=true;err.textContent=output?'正在加密…':'正在读取…';
     try{
      if(output){
       const contents=await vault.pack(current,p);
       const name='甜心魔法厨房-'+current.kitchenID+'-'+Date.now()+'.json';
       const f=new File([contents],name,{type:'application/json'}),share=!!navigator.canShare?.({files:[f]});
       render('ready','备份已生成',box(current)+'<p>点下方按钮将加密文件保存到设备。保存好再关闭此页面。</p><a id="file19" class="green19">下载存档文件</a>'+
        (share?control('share','存到「文件」或分享','soft19'):'')+'<p>请勿把存档和密码一起发给别人。</p>',
        control('back','完成','soft19'),{share:async()=>{try{await navigator.share({title:'甜心魔法厨房 · 存档备份',files:[f]})}catch{}}});
       fileURL=URL.createObjectURL(f);at('file19').href=fileURL;at('file19').download=name
      }else confirm(await vault.unpack(await file.text(),p),'文件中的进度')
     }catch{err.textContent=output?'生成备份失败，当前进度已保留。':'密码不对或文件不完整，当前进度未更改。'}
     finally{working=false}
   }})
 }
 home()
}

const endpoint='https://hitspot-d9gljqqbh73e58935-1570584610.ap-shanghai.app.tcloudbase.com/forest-kitchen/leaderboard';
// A restriction belongs to one card. A network error or a generic gateway 403 is not a ban.
let conflict=false,restricted34=false,stop34=()=>{};
const key34=()=>s?.boardCard?.key;
const valid34=k=>typeof k==='string'&&/^[a-f0-9]{48}$/.test(k);
const flag34='woodland.access.v34';
const vault19=createVault19(key,K);
let s=await vault19.load(),storageOK=!vault19.limited;
const cloud51=createCloud51(vault19);
if(vault19.blocked){safeBox19(vault19,null,true);return}
async function tag34(k){
 if(!valid34(k))return '';
 try{
  const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('local-status-v34:'+k));
  return Array.from(new Uint8Array(buf),n=>n.toString(16).padStart(2,'0')).join('')
 }catch{return s?.kitchenID||''}
}
async function closed34(k){
 if(restricted34||!valid34(k)||key34()!==k)return;
 restricted34=conflict=true;
 try{stop34()}catch{}
 enterKitchen.disabled=true;
 if(visitBtn)visitBtn.disabled=true;
 const screen=document.createElement('dialog');screen.id='hold34';screen.className='resume';
 screen.setAttribute('aria-labelledby','title34');
 screen.innerHTML='<h3 id="title34">联网版访问已暂停</h3><p>这张名片因违规提交成绩，已被禁止进入联网版。本机存档已保留。</p><p>如需复核，请提供食堂编号。</p><b></b><button class="btn">重新核验</button>';
 screen.querySelector('b').textContent=(s?.kitchenID||'').match(/.{1,4}/g)?.join('-')||'';
 for(const el of document.body.children)if(el.tagName!=='SCRIPT')el.setAttribute('inert','');
 document.body.append(screen);screen.oncancel=e=>e.preventDefault();
 screen.querySelector('button').onclick=()=>location.reload();
 showDialog(screen);screen.querySelector('button').focus();
 try{const mark=await tag34(k);if(mark)localStorage.setItem(flag34,mark)}catch{}
}
async function inspect34(r,k){
 if(!valid34(k)||r.status!==403)return r;
 let reply;
 try{reply=await r.clone().json();if(typeof reply==='string')reply=JSON.parse(reply)}catch{return r}
 if(reply?.ok===false&&reply.error==='blocked34'){await closed34(k);throw Error('blocked34')}
 return r
}
async function network34(url,options){
 if(restricted34)throw Error('blocked34');
 const k=key34();
 if(valid34(k)){
  const data=JSON.parse(options.body);
  if(data.key!==k&&data.owner26!==k)options={...options,body:JSON.stringify({...data,owner34:k})}
 }
 return inspect34(await fetch(url,options),k)
}
async function access34(){
 const k=key34();
 if(standalone||tryGarden||location.protocol!=='https:'||!valid34(k))return;
 const tag=await tag34(k);
 let limited=false;
 try{limited=!!tag&&localStorage.getItem(flag34)===tag}catch{}
 if(navigator.onLine!==false){
  let timer;
  const ctl=window.AbortController?new AbortController():null;
  const timeout=new Promise(resolve=>{timer=setTimeout(()=>{ctl?.abort();resolve(null)},3200)});
  const check=async()=>{
   const res=await network34(endpoint,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:ctl?.signal,body:JSON.stringify({op:'access34',key:k})});
   if(!res.ok)return null;
   let data=await res.json();if(typeof data==='string')data=JSON.parse(data);
   if(data?.body&&!data.ok)data=typeof data.body==='string'?JSON.parse(data.body):data.body;
   if(data?.error==='blocked34'){await closed34(k);return null}
   return data?.ok===true
  };
  try{
   if(await Promise.race([check(),timeout])){
    if(limited)try{localStorage.removeItem(flag34)}catch{}
    return
   }
  }catch{}finally{clearTimeout(timer)}
 }
 if(limited&&!restricted34)await closed34(k)
}
if(!tryGarden&&!standalone&&location.protocol==='https:'&&valid34(key34())){
 const original=enterKitchen.textContent;
 enterKitchen.textContent='正在核验名片…';
 await access34();
 if(restricted34)return;
 enterKitchen.textContent=original
}
if(tryGarden&&!s){
 s=K.fresh();s.introSeen=true;s.best=Array(K.homeAfter).fill(2);s.clears=s.perfects=K.homeAfter;K.begin(s,K.homeAfter);
 s.home.lots=[1,1,1,1];s.home.credit=0;s.diamonds=12000;s.coins=30000;
 K.daily(s,Date.now());s.coins=30000;
}
s=s||K.fresh();s.rank35=rankRecord35(s);if(!s.kitchenID)s.kitchenID=vault19.id();K.daily(s,Date.now());window.__shugoGetGame=()=>({state:s,save,wallet,render});
let r=s.round||K.begin(s,0),selected=-1,time=performance.now(),lastWrite=0,modal='',drag=null,notice,hideNotice,fxTime,finishLock=false,showcase=0,preview=s.wear[0],aud,lock=false;
let food,pranks,menuWarm50;
function syncMenu(){
 const current=K.menuAt(r.n);
 food=current.food;pranks=K.pranksAt(r.n);
 // Do not request sixteen images again at every level. Keep only this menu warm.
 const key50=K.foodKey(r.n,0);
 if(menuWarm50===key50)return;
 menuWarm50=key50;
 for(let i=0;i<food.length;i++){const img=new Image();img.src=asset(K.foodKey(r.n,i))}
}
syncMenu();
const lowMotion=typeof Element.prototype.animate!=='function'||!!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches);
let version=s.revision||'';
const M=ForestMedals.attach(s,K);
$('village').dataset.unlock=K.homeAfter+'关';$('medals').dataset.unlock=K.medalsAfter+'关';
function locked8(label){
 const msg='通过第 '+(label==='家园'?K.homeAfter:K.medalsAfter)+' 关后解锁'+label;
 if(dial.open)panelToast(msg);else banner(msg,2400)
}
function signal(){
 const allowed=K.canSeeMedals(s);
 $('medals').classList.toggle('locked8',!allowed);
 const total=M.pending().length;
 $('medals').classList.toggle('new',!!total);
 label43($('medals'),allowed?'成就'+(total?'，'+total+' 项奖励可领取':''):'通过第 '+K.medalsAfter+' 关解锁成就册');
}
function track(name,a){
 const unlocked=M.emit(name,a);
 if(unlocked.length){
    signal();
    if(K.canSeeMedals(s)&&!dial.open&&r.status==='play'&&name!=='study'&&name!=='day'&&!(name==='serve'&&r.n+1===K.medalsAfter)){
     const el=$('snack');toast('成就 · '+unlocked[unlocked.length-1].name,1400);el.classList.add('pinNotice');
    }
 }
}
function otherTab(){
 if(conflict)return;conflict=true;
 stopDrag();stopMusic();
 const notice=document.createElement('dialog');notice.className='resume';
 notice.innerHTML='<h3>另一个窗口已在营业</h3><p>重新读档，就能接着最新的进度玩。</p><button class="btn">读最新存档</button>';
 document.body.append(notice);notice.oncancel=e=>e.preventDefault();notice.querySelector('button').onclick=()=>location.reload();showDialog(notice)
}
const save=(leaving43=false)=>{
 if(conflict||vault19.paused||vault19.limited)return false;
 try{
  if(!vault19.write(s,leaving43===true))return false;
  version=s.revision;lastWrite=performance.now();storageOK=true;
  try{cloud51.change()}catch{}return true
 }catch(e){
  if(e.message==='stale'){otherTab();return false}
  if(storageOK)toast('保存失败，请去设置导出备份');storageOK=false;return false
 }
};
window.addEventListener('storage',e=>{
 if(e.key!==key&&e.key!==null||conflict||vault19.paused)return;
 try{if(!vault19.same())otherTab()}catch{}
});
// Both music and effects share this context. Never change saved preferences on interruption.
let audioAway=false,audioCheck=0,needsRebuild=false,failedGesture=0,rebuiltAt=-Infinity;
const foreground=()=>!audioAway&&!document.hidden&&!conflict;
function checkAudio(){
 if(!aud||audioCheck||!foreground())return;
 const ctx=aud,clock=ctx.currentTime;
 audioCheck=setTimeout(()=>{
   audioCheck=0;
   if(ctx!==aud||!foreground())return;
   // Some phone WebViews report "running" even when their audio clock has stopped.
   needsRebuild=ctx.state==='running'&&ctx.currentTime===clock;
   musicStatus()
 },800)
}
function dropAudio(){
 serveVoice.stop();
 const old=aud;
 clearTimeout(audioCheck);audioCheck=0;
 stopMusic();fanfare=null;old.onstatechange=null;aud=null;
 needsRebuild=false;failedGesture=0;
 if(old.state!=='closed')try{old.close().catch(()=>{})}catch{}
}
function audio(gesture=false){
 if(!foreground()||(!s.sfx&&!s.music))return;
 const now=performance.now();
 if(aud&&(aud.state==='closed'||(gesture&&now-rebuiltAt>3000&&
    (needsRebuild||(failedGesture&&now-failedGesture>800&&aud.state!=='running'))))){
   dropAudio();rebuiltAt=now
 }
 try{
  if(!aud){
   const ctx=aud=new (window.AudioContext||window.webkitAudioContext)();
   ctx.onstatechange=()=>{
    if(ctx!==aud||!foreground())return;
    if(ctx.state==='running'){failedGesture=0;needsRebuild=false;checkAudio();startMusicIfReady()}
    musicStatus()
   };
   checkAudio()
  }
  if(aud.state==='suspended'||aud.state==='interrupted'){
   const ctx=aud;
   if(gesture&&!failedGesture)failedGesture=now;
   // Resume synchronously inside the trusted input event, before any fetch or await.
   Promise.resolve(ctx.resume()).then(()=>{
     if(ctx!==aud||!foreground()||ctx.state!=='running')return;
     failedGesture=0;checkAudio();startMusicIfReady();musicStatus()
   }).catch(()=>{if(ctx===aud)musicStatus()})
  }
 }catch{musicStatus()}
}
function play(seq,delay=.081,power=.052){
 if(!aud||!s.sfx||!foreground()||aud.state!=='running')return;
 try{seq.forEach((note,i)=>{
   const st=aud.currentTime+.01+i*delay,v=aud.createGain(),a=aud.createOscillator(),len=.28;
   a.type='sine';a.frequency.value=note;
   v.gain.setValueAtTime(.00001,st);v.gain.exponentialRampToValueAtTime(power,st+.014);v.gain.exponentialRampToValueAtTime(.00001,st+len);
   a.connect(v).connect(aud.destination);a.start(st);a.stop(st+len+.02)
 })}catch{}
}
// The operation mixer is deliberately isolated from fanfares, reveals and music.
// Each clip is embedded as signed square-root PCM at 24 kHz. Decode once on first use.
const effects47=[],levels47=[.069,.093,.118,.142];
function operation47(merge,seq,delay=.081,power=.052){
 if(!s.sfx||!s.sfxLevel||!aud||aud.state!=='running'||!foreground())return;
 const style=merge?s.mergeStyle47:s.tapStyle47,amount=s.sfxLevel/100;
 const original=()=>play(seq,delay,power*amount);
 if(!style)return original();
 try{
   const n=(merge?2:0)+style-1;
   if(!effects47[n]){
     const raw=atob(samples47[n]),buffer=aud.createBuffer(1,raw.length,24000),channel=buffer.getChannelData(0);
     for(let j=0;j<raw.length;j++){
       const byte=raw.charCodeAt(j),v=(byte<128?byte:byte-256)/127;
       channel[j]=v*Math.abs(v)
     }
     effects47[n]=buffer
   }
   const node=aud.createBufferSource(),g=aud.createGain();
   node.buffer=effects47[n];g.gain.value=levels47[n]*amount*(power/.052);
   node.connect(g).connect(aud.destination);
   node.onended=()=>{node.disconnect();g.disconnect()};node.start(0)
 }catch{original()}
}
const tapTone47=(seq,delay,power)=>operation47(false,seq,delay,power);
const mergeTone47=(seq,delay)=>operation47(true,seq,delay);
// Only these two device preferences are stored, outside game progress and cloud snapshots.
const serveVoice=(()=>{
 const key='woodland.canteen.audio.serve',volumeKey=key+'.volume';
 const clips=[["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5wH9AQkCAwL5AfAB2QG2AZIBZwEwAe8ApABSAPr/nP9F//f+r/5s/i7+9f27/YD9Uv0q/QH94vzV/NH81/zs/Ar9Mf1c/Y39x/0I/lL+pv4E/27/5f9kAOwAdgH3AW8C4gJKA5kDzAPrA/UD5AO+A48DWAMcA9sCkgJCAuwBlAE9AekAlwBIAPP/mP9A/+3+nP5T/hX+3v2p/X39X/1H/TL9K/0u/TH9Mv08/VD9Yv13/ZX9vP3o/RX+Rf59/rz+Af9Q/6f/AQBbALgAEgFkAa4B9AEwAlsCeAKLAo4CgQJrAk8CLAICAtIBnAFfAR4B3ACfAGEAIADh/6b/bv8//xb/8v7Y/sX+uv63/rn+wP7M/tz+7/4F/x3/Of9R/2n/h/+r/83/7P8LACsARgBdAHcAkgCjAK0AtQC9AL8AvgC7ALYAsgCxAK8ArACoAKMAnQCVAIwAhAB2AGYAWgBNAD8AMwApABoACAD7//b/8v/r/+b/5P/i/9//3f/c/93/3//j/+n/8//9/wYAEQAdACcAMAA5AEMASwBSAFgAWgBaAFoAWgBXAFAASQBBADcAKwAgABYADAADAP3/9f/s/+P/3P/X/9T/0//T/9P/1P/U/9b/2v/e/+L/5//q/+r/6v/r/+z/7P/t//D/8P/w//D/8f/v/+7/7f/q/+j/5//k/+L/5P/m/+j/6f/r/+3/8P/0//b/9f/0//b/+f/5//j/9//2//X/9f/0//P/8f/w//H/8//0//P/8f/x//P/9//7//z/+//7//3/AAACAAIAAAAAAAMABgAGAAUAAwACAAEAAQACAAIAAwADAAEA///+//z/+//6//v/+//6//n/+v/7//n/9v/0//H/7//u/+//8P/y//b/+f/6//j/9//2//j/+////wAAAAABAAIABQAGAAYABQAEAAQAAwADAAMAAwABAAAAAAAAAP//AQACAAEAAAAAAAIAAwADAAEAAAAAAAAAAQADAAQAAwADAAIAAQAAAP///v/+//7//v/+//7//v/9//3//f/9//7//v/+/////////////////////////////////////////wAAAAAAAAAA//////////8AAAAAAAAAAAAAAAD////////////////+//7//v/+//7//f/9//3//f/9//3//f/+//7//v/+////////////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"],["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+P/3//b/+/8FAA0AEAATABkAJAAvADIAKQAhACAAJQAoACkAIwAWAAgA+//y/+7/6//k/93/2//c/9j/0P/I/8b/zv/X/93/4f/k/+j/9P8EAA4AEgATABYAGgAdACIAKAAsACsAJAAeABoAFgAPAAcAAQD+//v/9P/q/+D/2P/T/9T/2//g/+D/4P/f/97/3v/l//L/AgAOABEAEgAVABoAHAAeACAAHQAXABMAEwAUABEACQAAAP3//f/7//L/6P/j/+L/4//l/+f/5v/l/+f/7P/x//b/9//3//n/+v/7/wAABwAJAAgACQANABAAFAAXABQADwAMAAkABgAEAAEA/P/5//j/9f/y/+//6v/k/9//3f/g/+f/6v/m/+T/6P/t//P/9//6//7/AQADAAUACQAKAAsADAAOAA4ADAAKAAkACQAJAAcABAAAAP3/+//7//r/9v/0//X/9P/y//D/7v/t/+z/7P/w//b/+f/3//X/9v/6////BAAGAAUAAgD/////AwAFAAUABQAGAAQAAQD+//z//f8AAAIAAAD+//z/+v/4//n/+v/6//r/+//6//n/+v/8//7/AQABAP///v/+/wAAAwAFAAMAAAD//wMABwAHAAUAAgACAAQABAAEAAQAAQD///7//v///wAA///9//3///////7//v//////AAAAAP//AAACAAIAAwAEAAUABAADAAMAAwACAAMABAAEAAUABQADAAIAAgACAAMAAwACAAEAAAAAAAEAAQABAAAA/////wAAAQABAAEAAQACAAIAAgABAAEAAQACAAMAAwADAAIAAgACAAMAAwACAAIAAgACAAEAAQABAAEAAQABAAAAAAAAAAAAAAABAAAA/////wAAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQACAAIAAQABAAEAAQABAAEAAQAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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Wf9i/23/eP+I/57/s//G/9r/7v8CABgAMABHAFgAaAB2AIQAkQCbAKMApwCmAKMAngCXAJEAhwB8AG8AYABKADIAGwAGAPX/5v/V/8H/rP+b/5D/hP95/2//aP9j/2L/Zf9y/4L/kP+b/6b/sv+//87/4v/1/wcAFwAlADIAPwBMAFwAawB2AHwAfAB4AHMAcQBwAG0AZgBgAFYARgA0ACEAEAAFAP3/9f/r/+D/0//H/7//t/+y/67/q/+p/6f/pP+k/6f/rf+6/8j/1v/h/+f/6//x//r/BgATACAALAA0ADkAPgBDAEYASABOAFQAWABVAFEATgBKAEUAQgA9ADUAKAAYAAkA/P/0/+3/5v/f/9n/z//D/7r/tP+w/7D/s/+2/7T/sP+z/73/yP/U/9//5//s/+//+P8HABEAGQAhACcALQA0ADoAPwA/AD8APgA5ADMALgAsACoAJQAdABMABgD7//b/9v/z/+r/4P/Y/8//zP/O/9L/1P/U/9D/yv/G/8f/0P/b/+L/5v/m/+j/7//1//z/BgAOABAAEAARABUAGQAeACYALQAxADIAMgAyADAALgAtACwAKAAfABcAEwARABEADgAFAPv/8f/q/+j/6P/o/+P/3P/W/9H/zP/L/8//1v/b/93/3v/f/+D/5P/v//3/BAAEAAMABwAOABgAIQAoACkAJgAkACUAKQAuADMAMwAvACcAHAAVABQAGAAZABUADQACAPn/8//v/+3/7f/t/+n/4v/c/9f/0//U/9r/3//f/97/4v/q/+//8P/y//X/9v/5//7/AQADAAMABwANABQAGQAcACEAIgAdABYAEwAVABgAGQAaABYADQAFAAIAAgABAP7//P/7//b/7//o/+X/5f/l/+f/6f/m/+D/3f/f/+D/4v/m/+r/8P/3//3/AAABAAEABQAKABAAFAASABAAEQASABUAGwAfAB0AFQARABEAEAAQABAAEAAOAAkAAgD7//T/8f/1//r/9//x/+v/6//t//D/9f/5//j/8f/r/+n/6f/u//j/AQADAAAA//8DAAgACwAOABEAEQAPAA0ADwARABMAFAAWABkAGwAYABIAEAAQABEAEQAQABEAEQANAAcAAwABAP7//f8AAP7/+P/z//P/9P/z//L/9f/3//f/8//y//T/+P/9/wMABgAFAAEAAQAEAAcADAATABgAGAAUABAAEQASABUAGgAfAB8AGAAQAAsABgADAAUABgAFAAAA+//1//L/8v/z//X/9P/v/+f/4f/e/97/4v/n/+f/4//i/+P/5f/m/+n/7//w/+3/6//t//H/9v/8//7//P/7//7/AwAIAAoACwAKAAgABwAIAAwADgANAAoABwADAP///P/8/////v/4//L/8P/w/+//8P/y//P/8P/v//D/8P/t/+z/7//z//b/9//6////AAD//wEABAAEAAYACwAOAA8AEQAUABYAFAARABMAGQAcABkAFwAWABUAEwASAA4ADQAOABAADgAIAAIA/v///wIABwAJAAUAAQD9//v//f/+//7//P/8//z//P/9//z/+//7//v//P/+//7//////wIABQAHAAsAEAASABEAEAAQABAAEAAQABIAEwARAA0ACQAIAAkACwALAAkABQD9//n/+//8//z//P/8//r/9f/x//D/7v/s/+3/8P/0//P/8P/v//L/9v/6//v/+v/4//f/+P/6//v//v8BAAMABQAGAAUAAgACAAQACQAJAAUAAgAAAP///v8AAAIAAAD7//n/+f/5//j/+v/8//z/+v/4//X/8//0//T/9P/0//P/9P/1//T/8//z//b/+v/8//3///////z/+v/8////AAADAAYACQAJAAgACAAJAAkACQALAAsACQAFAAMAAwAEAAYACAAIAAYABAAEAAQABAAEAAQABAAEAAIAAAD//wAAAgADAAQABgAFAAQAAwAFAAcABwAGAAUABQAGAAcACQAKAAkACAAIAAkACgAKAAsACwAJAAcABwAHAAcACAAIAAgABgAEAAMABAAEAAMAAwADAAMAAgABAP///v/9//3//f/8//v/+//8//3//P/7//r/+f/4//j/+f/5//r/+//9//3//v/9//3//v/+//7///8AAP///v/+/////////wAAAAAAAP7//v/+/////////////v/9//z/+//7//v//P/9//3//P/8//v/+//7//z//f/9//3//f/9//3//f/9//7//////////v/+//7///8AAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgACAAEAAQABAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"],["AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////+/////v/+//7//f/9//7////8//n/+P/3//X/9//4//b/9f/2//L/8v/7//7/9v/w//L/9v/7/wEA/f/y//T/AwAGAPz//v8EAPr/7//4//3/7v/l/+f/5f/r//z/BAD7//b//f8FAAgAEAAUAAYA8v/0/wgABwDp/9f/5P/4/wIABQD0/9T/y//g//n/BwAMABIADQD1/+n/BAAnADEAIgAKAP7/DgAiACEAEgACAPP/+v8QAAYA7//0/wEACAATABUADQARABYAGQAmADQAMwAzADoAMAAcAB8AMwBAAEMAOwAmACcATQBlAEsALQA0AEYAQgA1AC4AGwAQAC0ASQA/AC4ANQA9ADEAJQAuADMAHwARABIADwAWAC0AJQD7/+//DQAnAC4AMAAtACsAKQAhACUAPABDACYADQARABUAEgAZABwADQD9//r/+//+//7/8//l/+f/8//7//b/4f/S/8//xf+1/7D/uv/J/8b/rf+m/7z/x//G/8n/uf+d/6X/yf/V/7r/mv+V/6z/wv/A/7n/tf+l/5f/pP+8/8X/wv/E/8n/yP+9/67/p/+s/7T/xP/S/8f/sP+t/6//qf+0/8L/qf+J/5j/uv+//6//qf+u/7D/s//J/+P/6v/i/87/u//G/+r/9f/c/8T/zf/z/w0A///t/+z/8f8IAB8AEwACABgANwA5ACYAFgAcADUARAA4AB4ADwASABoAGgAQAP//4v/G/8v/9/8TAPX/zf/a/wUAFQAWACkAOAAuACMAKAApACwAOgAzABMABgAWAB8AFgAKAAoAHgAyADAALwBBAEgAOQAzAEkAVAA3ABoALwBUAFIASABYAE0AFQD//x0AHADi/7//3P/+//f/5f/k/+z//P8ZACkAIAAcADQARABAAEsAZABmAE0ANQAqAC4AOAA6ACwACADq//j/BwDn/8X/0f/w//P/4f/q//3/6v/g/w8AKwAKAPf/FgAlAAEA5P/7/x0AIgAZAB0AGwAIAA4AOABBABYAAwAbACcAIgAzAEYALQAAAAQALgAeAMv/nP+u/6//jf94/2X/Q/82/2H/ov+v/4b/g/+9/wIAOQBoAJwA0ADfAMkAzgAGATQBIgHqAKMASQAGAPD/of/y/mj+UP5H/gz+0f3L/ej9HP6a/lv/2v/e/wcAzQCsAf4BAgJXAuoCNwMpA/ICqwJ8AnwCRQJ9AYYA5f9y/7P+tv0G/bb8R/y7+5n71fvo+wH8qvyT/Qf+Tf4r/0oA/QCoAaQCQgNQA6sDigQQBcQELwQABB0EzAO1AmkBmwBOANj/nP4W/V/8c/xN/Kv7Nfsv+2j74vt7/O38f/1d/jj/MwBzAWoC7QKFA1ME2QTaBM8EHwVBBakE0AMUA/oBmwCx/xT/AP6S/JH7Jfux+vn5nPn1+YP6/PqW+1v8SP1u/uH/ewGGAtgCnwNhBaoGdgYPBnkGpQbsBS4FngR/A+sBmACY/4H+Ev2T+4j6+fmF+QL5jviN+FP5e/p1+1X8VP1q/qX/GAGnAgsE7gRyBScG1gapBgMG+wVVBgAGuwRCAygCNAEIALf+Uf3w+/b6Y/rV+Un5BvkP+Wf5Ffra+qf7zfxA/nr/SgAsAYgC7wPvBM0FgQafBogGrAaaBvUF/gT5A/cC0wFlAAL/8f3s/M37sfq4+f34h/iU+FD54fnI+U/6J/zs/dL+w/8gAXsCxQPhBJoFHAaIBsQGugZfBv0F4AVxBQ8EQgLsAPv/tf70/Hb7qPoI+k753vjI+Mn4PPlf+lL7mftE/PH9sP+3AIMB1wJoBF8F0wVTBrEGvAaxBm0GtwX1BFwEdwMnAsIAdP9R/k/9UPxu+736Jfqp+Xv5wvlP+r76NvtC/Kj9nf4w/zkAywEuAxwEzgRcBdQFWQbJBtkGZQaFBagEDQQ5A/sBtABn/x3+G/0g/Af7Tfrr+XH5Jflx+f/5aPrL+nX7j/zw/Tz/aACfAQQDeASIBSwG0AY8Bx0H1wZ9BqEFhAS5A98CZAGm/1X+Z/1c/FD7vfo/+jj5Nfg++Cr56/k8+sT6yfsf/a/+KABeAaQC/wMIBbMFPwa0BikHkQdUB00GQgWgBAUE8QJyAfv/j/4g/ST8nvsD+zj6e/kE+QD5V/nu+cj6vvuP/Dv9C/5H/wUB1QL1A30ELwUdBukGlgcKCNkH9QbLBe4EiATwA20CQgBP/h39f/zQ+7j6gfmO+CH4QPiA+Kn4JflH+p37ofyK/cn+ZgApAqsDugR5BRQGxwazB14ILAgwBxMGWAXbBPoDTwI3AHL+V/1w/CT7mPmC+Dj4RfgP+OD3a/iC+Zf6nvu6/A3+rv9kAc0C2APIBNoFJgc3CFUIsgdMB38HwAcyB0YFqALvAIMAIADO/r38qfpe+Rr5Avkq+D73kPf2+Av6Ffr1+RD7pP1bALwB+wFmAq4DrwXHB+AIUwgjBxcHLAiBCEQHgwVCBD0DhAFC/5n9vvzc+3/6xfj59uf1OPZd90H4b/g7+Kj4gPpJ/Zv/uwB4AcsCiAQQBmcH3wgACg0KAQlTB1wGTgdGCFYGVQJb/4L+vP5K/ib8L/k798X22PYa98f3Ovj39+r3+Pjr+nX9JQDUAS4CkAJCBL4GXAjGCBAJQAmTCMMH3QccCEwHgAUlA4IAhf6+/Uz9MPwN+iz3RvXn9cj3WvgO96f1LvbK+L370f0E/z7/Xf+dAewF1wiDCEUHuwdsCZ8KvQraCVkIBgfUBd4DIgEo//f+uv4Z/CL4BvbW9lj4PPiA9pD0UvSR9pH5pfvl/Er9rP1lAOsEzAc5CEgIAAmqCcIJ9wnmCj0LIwmWBXsDFgNbAo0A3f0y+gr3tPbw91D3CfXr82n0HPXM9VT3D/rM/Lz9q/2J/5kD7QbSB7UHzQiyCgIL8gnuCbIKDArNBxMF5wI/AvwBCwDm/An6Lvj894f4W/ev9FbzPPRv9n34rvhU+L/6rP55AD4BrAPFBowIMAnMCbgKiQvEC20LtApSCS0HRAUXBGcC4f+K/Rn7X/j19u325PW98/Dy2PPJ9Fv1fPas+E77c/35/nQApQKyBWMIiwmUCWQJiQm5CmIMLAyRCaIGEgX+BKsEZgLq/tL7GfqB+Uj4Dfbc9Dn1OPWa9DL1DPe1+HP6IP17/0wADAFgA5cGJQktCtIJcwk9Cm8LlAtiCo8IzQYeBeUCRQBN/mn9e/wD+pX2jPTu9Ez2g/Yc9dnzwPS69+/6yvwy/db9ZgAjBOgG0wfVB30IMgqhC44LWQo1Cb0IdQj4BuIDHwEBAGT/2f3d+hT37PQk9hD4tvaI89vyPvWA+MD6RvtL+7785P+PA1QGGQfwBjEIjAruC9cLAAvrCeUIvAcSBmwE/gLfAP39uftk+rH4ofbC9eX1QfXV85XzbPVD+Hb6Lvsd+1r87v80BNIGWwcWB6gH9wmWDAQNKgsRCRUIIwjwB+0FggLF/0/+7fwP+/r4Hff29S/1XfRE9FL1tvbT99v4F/rV+zf+7QCEA4IFlgZdBwoJYguiDP4LhQq3CcwJNgkDB18ELQIRABT+YPxV+qD3HfXt8zb04vTs9Jr0NPVF97z5sfuZ/SgA/QL3BCEGxQdICnEM4QzBC58Kngr8CgsKagc5BI8B8//3/hT9nfkz9rH0tvST9NPzV/PD80D1c/df+QL7cv26AHsD1AS2BbcHyQryDLQMBgsPCqEKZgtSChEHigM+Abz/N/5W/IP5CPal80XzxvOp8xvzf/NS9ZP3bPmP+67+DgKXBOEF1QbjCLcLew0rDZcLkArPCsoKAQklBnADvgDv/ej7rfrG+Lr17fLn8fLyVPRX9Cr0yvWP+O36Xf1wADoDMgXQBrgI+gqoDO4MQQx7CwALrQrWCacHOQRRAeD/T/6s+9j4MvbS88fyOPOe81TzQfOS9H73gvpq/EP+PgF3BK8GTQhOClgMGw2+DOoMhg3cDKQK3gd9BdUD0gFM/mz6Bvh89ln0WPKs8bDxzfGs8oz0sPaH+LL6H/7TAfQDGAU1B1wKBg3nDfwMRgw2DZcNPwulB7cEsQI4AS//gfsI9/PzsvMO9c/0PfJo8Ojx4PU8+UL6lvrM/AgBBgX+Bs0HYQnuC7oNRw3xCzQMLw0YDJQIqARhAvQB6wDE/BH30/Pc83H0ofO/8R3whfCZ82z3tvma+mb8UwBMBBQGHgcNCrwN0A41DQMMDA2iDnsN3AgYBFkCFgJm/8r54vQv8wbzX/J38ZjwaPA98ob1V/hN+mj8g/9WAwwGEgfjCIUMAA84Dn0M3QxTDuUNsAoPBq4C8gEiASj9lfc19M3zA/QM80fxavCh8Tr0wPag+M76A/4pAVkDMAV8Bz0K4QxZDtANaww3DBcNzgwJCssFAwILACb/tfwc+An0q/Ja86bzOvL+8JXyQ/YX+TT6pPtb/2AEvwdMCGcIsAoKDnUPaA6lDDgLVwrfCV0IhgTB/5b8PPuM+Q/2fvJi8S7yPPIM8XLxxfRM+Df6Pfyk/5QD0gZsCAIJywqwDS4PVA4+DHcK+wnRCYEH1wKt/qr8hPtl+RL2K/Mv8u3y/PMP9N/zp/Vz+RX9VP+7AMICIgazCZgLdQsOC6wLlAx4DN0KlwgzBowDZwHP/0D9uPnV9gn1xvPh8nfy3PJ19DP2vvbY93D7rP9PAtcDmgVDCD0L8gxmDeoN+g2BDKIKpAleCI8FyQHw/cj61fhO9w71SvJP8B7wbvE48+v0fvZ4+Kb76f/5A30Gsgd0CXwM4w7oDoUNwQysDOMLbwnKBWcCrP9G/fn6//eO9Bvy5fBR8NrwavKP87z0pveT+7v+igHYBNUHJwoqDF0Nxg01DngOtQ3pC4AJwQaBBK8Cjf8X+2D3R/X2803yMvDu7pHvtvEb9DD2jPiW+x7//QKpBiEJjQpVDGYOTA/mDigOTw3bC5MJzAbHA1kA3/z4+TH3UvQl8obwHu8c7+rw7PKJ9Lf21vmd/ZcBLwX+BxkK6AutDSgPvA9dD40OJg3dCh4IRAU6AhD/x/s1+P/05PJc8bDvhO7X7pzwCPNv9d737frC/voCBgcJCr0LMw0GD0UQdxACEIUOwwskCV8H4ASkABr8zfhd9gf0k/EN743tHu787/fxH/Tq9lr6Wv6LAnMGowmxCy8NAA+LENgQQBAjDyQNpApcCLMFDQIs/qj6Y/eZ9GvySfB/7jfuZ+8p8UDzqPVc+PX7ggCmBIkHygn8C/4NUA+5D8sPcg+rDc8KWwhABicDJP+R+6D42vVK8+3wAu927lDvlPBZ8vH0u/fu+hb/NgNBBpoI8AoqDdoOug/tD3kP/Q3eC8YJXAd5BFsB0f00+oP3g/Uy8+rw5O9y8MDx5/I99NH2evoh/nMBiQQyB4oJ1QuqDZYO/g4FD+4Nwgt4CVUH4QSuAe79t/pI+Kj17PJE8dTwt/DF8MrxOfR39536n/2oALcD8wb7CSsMSA2jDQ4Olg4JDuwLVQkVB9sEZwJi/7n7xfgC9/X0kfJz8cfxUfK68jv0dvfs+pn9WABxAysGeAirCk0MpQw9DC0M/wu6CqAIYgY4BDIC/P/7/N75sPfq9eXzYvIm8rLyefMJ9bX3zPqh/VIAYAOWBh8JrwqQCykMrwzVDEIMvApbCDkGyAS1Am3/6fsk+Sv3dPXA83PyQfLC8kHztvSt9+76q/0MAE8C1gS5B0cKkwuYC4YLLQyPDDcLpQiHBrMERwJ9/4b8sfml90T2tPT/8nfyivMS9U32offj+fL8sf8qAv4EiwcsCaEKUgw9DfYMFQzrCm8JlweHBR8DKgAA/V76pfgF99r0F/O68mfzN/Ql9an24fjT+9j+DgEvA/0FXAjCCfEKtguRC/UKRQo+CW8HBwXlAgABc/6V+3z5BPiC9gP14fOq87D0EfYl96D4F/sa/ssA9gIoBVkHEQlRCgML1wo3CuUJUgmJB00FmwOhAeX+0vxu+z/5Ivcw9nf1D/Wn9br25fc9+QX7kv08ADgCIwRABq0HiAhhCaQJKwmyCAAIiwa6BO4CEgET/y/9lfvb+fT3wvaY9sP2/vaC9134vfnC+zb+gwBLAgYE0AUZB/cH3ghYCecIGghRByQGjATxAlkBcP9S/X77AvrZ+ED43vdT9zb3E/iJ+SD7vfxP/uT/wAG6A1MFXwb+BoQH+AfeB1QHuwa1BUkE5QJJAU//U/2v+4j6iPlt+JT3Y/fa99j4/fnn+ib8OP5dAAICfAP6BDEGAgeqB0EIagjaB+QGAAbyBG8DngG0/+b9Y/wS+875zfgh+Kj3uPdy+G/5ifrb+2L9Ev/VAI0CIwRrBUcGBwfFBw0IrQcABzkGQgUVBJUCzwAu/7f9Mvzz+gj6CflD+DP4gPjl+Kj5yfom/Mv9bv/TADkCngPXBPIFwAYgB0EHHAerBgQGIQUABKgCGAF+/yb+Bv3e+676ofn/+AP5c/ni+Tz69PpK/ND9Jf9jALEB+AIkBCwF2gUiBkcGYQYtBnwFnAS7A5gCVQEeAML+cf1i/H/75/qW+j76C/pf+iX7F/zt/Iv9X/6i//EAAAK/Ak8D/AOqBPME3gTGBKcEJwRAAz8CZwHBAPD/wv6m/f/8m/w0/OT7tfui+/n7nfwW/Zj9f/5v/x8A1QCpAWEC7wJUA34DmwO0A38DEQOOAt4BMAGlAO7/Hv+J/vb9Vv0N/QL96/zf/AD9Y/39/YH+xf4q/+7/mADwAEkBmQHUAS4CbQJMAg0C1wGlAW0BBgGDAA4AnP8l/8r+pP59/jH+Av4P/jv+ff7H/vD+Ev9n/9v/OQBsAIoAtwDtACwBbwF2AT0BEwELAeoAsABzAB4AvP+B/3D/Uf8X/+X+1P7s/g7/Hv84/17/g/+6////JgA9AG4AngCvALwA0gDMAJsAbQBkAGsAVAASAMr/ov+x/8n/nv9M/yz/XP+h/7X/mf9//5r/4/8XACAAJgA2AEwAUgA8ADUARgBAABoA9f/g/+T/9P/W/5H/c/+H/5r/m/+S/4b/nv/V/+3/4f/r/xUAOABPAGMAWQBAAEsAaABjADoAEAD7////+//T/6r/nv+j/6z/pv+Q/5L/rP+z/7D/w//o/wkAHAAfACwATgBqAGkAUwBBADMAJwAmAB4ABgDs/8z/t//C/8r/vv+5/7X/s//S//3/BgD4/wAAHwAtACkAMgBNAF4AUQA3AC4AMAAqABUA7//Q/8z/zP+y/4z/gv+T/53/j/+D/5P/rf/A/9v/9v8DABYANQBNAGAAdACAAIYAigCEAHsAdABeADsAHQANAAsA+v/S/7X/s/+3/7T/qv+i/6z/yv/s/wAADAAgAD4AWQBuAIgAnwCeAJMAjgCHAH4AawBFACgAGAD4/9L/uf+o/5j/g/91/3r/jP+f/6v/rv+9/+T/GgA9AEkAXQCBAKQAvgDNANMAzgC6AKMAjwB3AFUAKwABAN7/w/+q/5P/gP9s/2P/Zv9z/4n/pP/E/+P/CAA3AGEAigCpALcAzQDlAOEAzQC4AKAAjgB3AEgAGQACAOz/w/+b/4H/ev+C/3v/aP9o/3z/lf+z/9X/6/8AACMAQwBSAF4AcQB5AG4AYwBhAE8AMgAeAAgA4v+9/6r/m/+L/3f/Yv9h/2//d/9//5r/tP/E/+X/DwArAEcAZQB6AIgAiwCCAHsAeQBpAFMAPAAZAPP/1/+//6j/jP9s/1L/R/9S/2X/b/91/4b/of/D/+H/9/8OADEAUwBmAGsAbgB4AH0AcwBoAGYAYgBNADIAFwABAPf/6v/Q/7r/s/+v/6j/qf+1/8D/zf/f//H/BAAWACwARQBUAFoAZgB0AHsAfwCDAIMAfAB1AG0AXABHADYAKgAcAAwABAACAPj/7//x////DwAaAB0AJwA8AE8AXABkAGgAbQBzAHUAdwB2AGoAVgBDADQAKgAhABMACgAGAAIAAAD+//7/BwAZACoAMgA/AFQAaAB0AHUAdwCCAIoAggB1AGkAXwBWAEwAOwAtABsAAwD0/+r/2//M/8n/yv/L/8//1//n//v/DgAhAC0AMQA8AE8AWQBaAFkAVwBSAEYAMQAdAA8AAQDu/97/0P+9/6z/pf+l/6b/q/+z/7j/wv/T/9//5P/r//b///8BAP3/+v/2/+v/4v/Z/8r/uf+u/6z/pf+T/4D/c/9y/3f/ef97/4H/iP+N/5P/of+t/7L/uP/C/8b/zP/U/9n/1//S/9D/0P/K/77/sf+l/5v/lv+U/43/gv99/4H/if+Q/5L/k/+g/7X/w//I/8//3f/r//b//v8HAA4ADAAJAAkABwAAAPb/5v/Y/9D/yf/C/7f/rf+l/6D/pP+t/7H/tf/B/9L/3v/q//z/DQAZACQALwA2AD0ARwBJAEYARQA+ADkANAAiABQACgD4/+b/3//a/9T/0f/V/+D/5f/n//P/AwAQACMANwBEAFEAXgBkAGUAagBrAGQAXQBRAD4AKgAcABIABAD4//D/6P/f/9b/z//S/9r/3f/e/+X/8v8EABEAFAAUAB0AJAAhABsAEwANAAoAAQDx/+L/2f/O/7v/rv+n/5//m/+f/6D/of+m/67/uf/G/9L/2f/i/+r/9P/8/////f/7//f/6v/Y/9H/0P/I/7b/pv+g/5r/kv+Q/4//i/+K/5L/ov+q/63/tv/F/9j/6v/x//P/9v/4//r/AQAGAAIA/f/5/+z/1//K/8P/uv+u/6P/n/+l/6f/qf+u/7P/u//F/8n/yP/R/+H/7v/1//b/+v8DAAoAFQAhACMAHAAWABIADgANAA0ABAD9/////f/3//P/8f/w//P/+v8DAAsAEgAfAC8ANwA9AEcAUQBaAGQAbwByAHIAdQB2AHMAcABsAGMAWABRAE4ASgBGADwANAA0ADMALgAxADsAQwBIAE0AWABgAGQAaQBqAGgAbAB0AHcAcwBpAGMAYwBcAE8ARgA8ACwAHgAVAA8ADgAOAAwADQAUABwAJAArADEAOAA/AEIASQBOAE8AUABTAFcAVQBMAEUAPgAzACcAGwAMAP7/9v/x/+r/4f/Z/9r/3//g/+D/6v/3//7/AwAFAAUACgAVABgAFgAYABQACgACAPj/8P/s/+P/1P/J/8b/xf+//7n/tP+x/6//s/+9/8P/yP/N/9H/2v/m/+j/5//s/+3/7f/2//7/+f/v/+n/5f/k/9//1//Z/+D/4v/k/+P/3P/c/+f/8P/x//D/8f/x//b/AgAOABYAGQAaACIALQAxADIAMQAsAC0AMAAtACkAJAAbABYAFwAbABwAGwAbABkAHAAiACQAKQAyADcAMwAxADkAQgBFAEoAUgBVAFQAUgBPAE0ASQBGAEgASABDAD0AOQAxACkALwAzAC0ALQA1ADcANgA5AD4AQgBGAE0AVABWAFcAVQBSAFQAVQBPAEYAOwAyACsAJgAhACAAHQAVAA4ACgAKAAwADAAMABAAEgAUABUAEwANAAwAEQAOAAYABQAEAPz/8P/i/9v/2P/P/8X/vv+6/7v/wf/D/8T/yP/J/8n/zv/T/9X/2v/g/93/2f/W/9H/z//I/7z/s/+q/6L/of+f/5n/lP+R/5D/kf+Q/47/lf+g/6f/q/+2/7//wv/K/9b/3f/g/+X/4v/a/9n/2f/S/8f/wf/E/8b/vv+1/7P/rv+n/6T/o/+f/57/pf+v/6//rP+v/7f/wP/G/87/1//f/+L/4f/l/+3/8f/w//D/6//n/+n/6P/h/9v/1//e/+b/6f/q/+z/7P/x//v////+/wEAAwAKABcAHgAeACIAKQAvADUANQAzADgAPwBAADsANwA0AC4AKQAoACUAIAAZABYAGgAeACMALgA2AD0AQQBEAEsATwBQAFQAWQBYAFgAWQBWAFUAUwBIAEEAQgA9AC8AJgAkACAAHQAYAA8ADAANAAwADAALAA4AFgAZABsAHgAcABgAFgATABUAGQAYABYAEQANAAoABgACAP3//f8BAAIA///5//j//P/7//T/7//s/+T/3v/d/9z/3//f/9v/2f/T/8r/xv/J/8r/xv/B/7//vP+0/7H/sf+p/6H/n/+g/6D/pf+p/6T/pP+n/6j/rf+v/6n/qP+q/6r/qP+n/6f/p/+m/6b/p/+o/6P/nP+d/6H/oP+e/6L/p/+r/7D/sf+z/7v/vv++/77/vv/A/8D/v//E/8r/z//V/97/5P/o//D/9P/0//b/+f/7//z//P/7//r/+P/0//X/9//4//7/BwAMAA4AEQAWABsAHwAmAC0ALAArADEAOAA5ADkAPAA+ADwAOAA4ADgANwA5ADsAPAA9AD4APQA/AEQARgBIAEwAUQBTAFQAWQBfAGIAZABmAGUAYgBgAGEAXwBYAFYAVwBUAFQAVgBVAFcAWwBdAGAAYABcAF0AYABdAFsAXQBcAFYAVABWAFMAUQBVAFQAUABLAEcAQwA7ADMALQAlAB0AGAARAAwACgAHAAQAAwACAAAAAQADAAQABgAIAAkACgAFAAEA/v/6//P/7f/q/+j/4//e/9r/1//U/9L/z//M/8z/zv/Q/9H/z//O/8//0P/N/8v/zv/N/8r/yP/I/8z/0P/S/9b/1v/U/9T/0//N/8b/wv/A/73/vf/E/8r/yP/F/8b/xv/G/8r/zv/P/87/zv/U/9z/3v/f/+P/6f/s/+//9f/5//n/+v/5//n//P/8//v/AAAIAA8AEgAWABsAHgAlAC0AMAAxADYAOwA+AD8AOwA5AD4AQQA/AD0APgA+ADwAOAA9AEcARQA/AD8APwA/AEUASgBLAE8AVQBXAFwAYwBjAGIAZABlAGEAYABdAFYAVgBbAFoAWQBWAFAATgBQAE4ARgA9ADkANwAxAC4AMQA0ADQAMQAxADIALgAoACUAHwAYABMAFgAbABgAEAAIAAIABAAGAAcACwAMAAcABgADAP3/+v/8/wEAAgD9//f/8v/t/+3/7v/r/+b/5v/q/+z/7f/n/93/2P/X/9H/zP/M/8f/v/+5/7r/vv+//73/uP+1/7n/v//C/8L/wv/A/8D/w/+//7j/uv+8/7f/rf+e/5b/nf+l/6r/qv+k/6L/pf+p/67/tv+9/8T/yf/P/9P/1P/R/8//1P/c/9v/0//P/87/0P/T/9b/3P/g/+D/4v/l/+v/8f/y//X//f8EAAMAAQAFAAQAAQAHAAkABQAHAA8AFwAaABgAFgAXAB4ALAAyADEALwAtAC4ANQA3ADEAKwAoACcAJgAiABwAFwAcACIAHQAWABIAEwAUABEAEwAbAB0AHQAmACkAJwApACYAHQAZABsAGgAVABMAEQANAAoACQANABIADAACAAEABQAGAAYAAwD5//X/9//1//H/6//l/+P/4//i/+H/4P/e/93/2//Y/9n/2f/V/9D/zv/L/8P/wP+8/7H/r/+z/7T/s/+v/6j/qP+r/63/sf+0/7L/sf+y/7T/sf+t/63/sP+x/7H/r/+s/6//tP+0/7D/rP+t/7H/sf+t/6b/nv+c/6H/pf+m/6T/of+l/6j/qP+q/6v/qv+s/7P/vf/J/9L/0//V/97/5//q/+r/6v/t//X/+f/1//D/8P/z//T/9//3//T/9/8DAA4AEwAUABUAHAAnAC0ALgAwADMANQA3ADYAMwA1ADQAMwA1ADgAPABEAEcASgBRAFUAVgBXAFgAWABXAFsAXgBaAFMATgBKAE0AUABQAFAAUABOAEsASwBNAE8AUQBSAE0ARwBJAEoASgBLAEoASgBMAEgARABGAEoASQBGAD8AOQA6ADsAOwA8ADoANQAxACwAKwAwADEAKgAlACQAIwAhABwAEwANAAwACwAIAAAA9//1//j/+P/2//L/8P/z//r/+v/1//L/8v/y//P/8v/t/+X/3v/a/9r/2v/X/9H/y//M/8z/y//L/8z/zv/R/9P/1v/Z/93/4v/i/9//4P/j/+T/5P/g/9z/3f/g/+D/4P/g/9//3//i/+T/5v/n/+j/6v/w//b/+P/7//7//v/+/wAAAwAAAP3//v8BAAcACwALAA0ADQAPABcAHAAdACEAJwAvADYANQAxADUAOwA8AD0APwBCAEgASwBHAEUASABLAE4AUwBXAFUAVQBYAFgAWABdAF8AXQBgAGgAagBoAGcAZwBiAFsAWABXAFgAVgBPAEwATgBNAEYAQQBAAD0APwBFAEMAOgAzADIAMwAwACoAJgAsADEANAA2ADIAKwAtADMANAAwAC4ALAAnACYALQAuACgAIgAdABwAHQAcABUACwADAAMAAgD6//L/6f/c/9b/2P/a/9n/2f/a/9f/2f/Z/9X/2P/c/9b/zP/D/8D/vf+5/7T/sf+t/6n/pv+n/6f/pf+k/6b/qv+v/7b/v//C/8L/xv/E/7z/uP+6/7r/t/+0/7L/rv+r/67/tP+3/7j/uP+7/8L/yP/J/8j/xf/H/8z/zf/Q/9T/0f/N/8n/xf/F/8j/x//J/9D/0v/T/9T/0v/M/8z/0v/T/9T/3v/m/+n/5P/g/+T/6v/r/+z/7f/q/+r/7P/t/+//9//5//r//v////r//P8GAAsACwANABIAFgAXABoAIAAfAB4AIgAiACEAIQAgACIAIwAfAB0AHQAaABUAFgAdAB8AGgAYABoAGQAZABsAFgASABYAFwAPAAcAAgABAAIAAQADAAcACQAKAAsACQAFAAgADgAOAAgABAADAAQACAAIAAcADAATAA4ABQADAAQA/v/0/+7/6f/l/+b/5//k/9v/2P/e/+D/3f/f/+H/3P/X/9f/1f/N/8j/yP/F/8L/vf+2/6//rv+v/6v/pP+j/6b/rP+z/7v/v/+5/7H/sv+3/7n/uv+4/7j/v//G/8n/yP/G/8v/z//Q/9j/3f/b/+D/5//n/+b/6f/r/+//8f/x//D/7//v/+3/6v/u/+//7//3//n/9f/2//b/8//2//z////9//3/AgAFAAMABAAEAAcAEQAXABcAGQAhACYAJQApAC8ALgAvADYAOAAzADIANgA2ADMANgA8ADwAPQBDAEcASABGAEIAPgA7AEAASwBLAEUASABPAFAATABGAEcASwBFAEQASQBDAD4AQwBKAEYANwA5AEMAOAAvADUAMQAlACAAHwAcABsAIAAjACIAIQAgAB0AGgAXABEADgARABcAEwANAA0ADQAMAAwABgABAAAAAAAFAAoACwAIAAMAAQABAPr/+P/9//7//f/8//r/+f/1//H/8P/t/+v/7f/r/+T/3f/b/9z/2f/T/9D/0//U/9T/1//V/8//zf/P/9L/1P/Z/93/3v/g/+X/5v/k/+H/4P/g/+L/5//r/+v/6//v//P/9P/0//P/9f/7/////v/7//3/AgAHAAsADQAOAAsACgAOAA8AEAARABAAFQAZABUAFAAWABkAGgAZAB4AIwAgAB8AHwAbABkAHgAkACQAIwAqADMANgA3ADkAOwA5ADcAOQA8AD0APAA7ADoAOwA+AEEAQAA+AD8AQQBBAEIAQAA6ADgAOAA6AD0APQA/AEQARQBFAEMAPgA5ADUANgA5ADQALAAqACgAIAAXABUAGAAYABkAGgAaABoAHQAfABsAHAAdABkAFQATABQAFQAVABEACQAIAAoABAD///3/+f/y//H/8//w/+7/7f/p/+X/6f/p/+P/3//X/8z/yf/L/8f/wf/C/8f/zf/K/77/vP/E/8f/yv/L/8X/wv/E/8f/xf++/7b/rv+n/6b/p/+l/6L/n/+b/57/of+i/6b/rf+y/7X/sv+v/7D/rf+s/7X/wP/F/8P/w//F/8j/zP/M/8n/zf/T/9H/zP/N/9T/2v/c/97/4P/h/+L/5f/p/+j/5v/q/+//9P/5//3/AQACAAMAAQD7//f/+v/+//7//f8BAAQAAwAEAAYACgAPABAAEAAXACAAJAAkACEAHwAkACsALQAuAC0AKgAqACsAKwAvADAAMwA9AEEAPwA/AEAAOQA1ADsAPgA8AD0APwA/ADsANQAyADQAMgArACcAIgAdABwAHgAfACEAHQAYABgAFwAUABIAFAAXABcAEgANAAoAAwD5//L/6//l/+T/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NQAyADMANAAzADIALgApACcAIwAdABkAFwAXABgAFwAYABwAHgAcABoAGQAXABcAGwAfAB8AGQASAA8ACwACAPn/9v/z//H/8v/x/+//8P/s/+j/6v/t/+r/6P/o/+T/3//c/9z/3v/e/93/2v/S/8r/yv/N/87/z//O/8v/yv/E/7n/tf+1/7X/s/+y/7L/sf+z/7v/xP/L/8//0P/N/8//0v/Q/8//0v/X/9v/2v/X/9f/1v/Q/8v/yv/L/8z/z//T/9H/zP/M/9L/2v/e/+D/5f/s/+z/6P/p/+3/7v/r/+j/5v/l/+j/6v/s/+7/7//0//f/9P/0//P/7P/o/+r/6//r/+r/6f/q/+7/8v/z//T/+f8DAAoACwALAAwADwAVABkAHAAdABsAGgAdAB0AHAAdAB0AIQAmACgAKwAzADkAOQA7AEEARgBIAEwATgBRAFMAUgBRAFUAWABTAFAAUwBTAE0ATgBVAFYAVgBaAFwAXQBiAGIAXgBcAFwAXABZAFQAUQBOAEkARQBDAEYASQBJAEsATABKAEkASQBGAD8AOQA3ADgAMwAtACwALgAtACkAIwAhABwAGAAWABIAEAAPAAwABwADAP7/+v/5//r/+P/3//z/AAD//wEAAwD+//v/+//2//H/8//z/+v/6f/r/+j/6v/t/+z/6v/q/+v/6//n/+b/6P/n/+T/4P/d/9j/0f/O/8//zv/M/83/0f/S/9X/2v/Z/9v/4P/h/9//3v/e/93/2P/V/9T/0//S/9P/0//Q/9H/1f/V/9X/2P/a/9v/3P/b/9v/3P/d/+D/5f/o/+r/7f/v/+//7//w//L/8f/w//L/8v/w//P/9//4//j/+v/8//v/+////wMABwALAA4ADQAPABIAEQARABQAFwAXABQAFQAZABwAIAAlACYAJQAnACwALAAnACQAJQAmACgAKwAsAC0ALwAvAC8ALwAuAC8ALwAsAC0AMgAzADIANwA4ADQANAA5ADgANAA0ADUAMgAqACYAJgAjACAAHgAbABcAGAAYABcAGAAWABMAEwASAA4ACgALAAwACwAHAAMABAACAPz/9//v/+n/5v/l/+X/5P/g/93/2v/Y/9r/2P/S/8//z//P/83/yv/F/8P/x//H/8T/xf/D/73/uP+2/7n/u/+5/7r/uv+2/7P/sv+v/7D/sv+z/7T/t//B/8j/xf+//77/vf+5/7j/tv+w/6r/p/+t/7X/uf+5/7j/uv+9/77/xP/J/8v/zv/N/8v/0P/T/9H/1f/b/9z/3P/e/+L/5P/o/+3/7v/t/+z/7f/v/+7/6v/q//H/+P/7//n/+v///////P/+/wQABAACAAMABAAGAAoADAALAAwADwASABkAIAAiACIAJQAtADEAMAArACQAIwAoACwALAAvAC4ALwA1ADgAMwAvADMAOgA7ADcAOAA8AD4AOQA1ADsAQQBBAD4AOgAwACcAJwAtADIANQAxAC4AMQAxAC8AMQAzAC8AKwAqACkAJwAkACYAKQAnACMAHwAbABkAGwAaABUAFAAVABkAHQAeABoAGAAXABYAFgAcAB8AHAAaABgAFgATABEADwAIAAIAAQAAAP7//v///wAAAQD+//n/+f/6//z////8//f/+P/5//b/8f/q/+n/6P/l/+X/5v/k/+T/5P/k/+P/4//g/9v/2v/e/+D/2//Z/9z/3P/Z/9r/3//i/+H/4P/g/9//3v/c/93/4f/j/+P/4v/l/+P/4P/j/+T/4f/j/+n/6v/m/+T/5//p/+z/8v/1//T/8//y//X//P8AAP3/+f/3//n//f8CAAMAAwAIAA8AEQAQABMAFQAVABMAEwAXABYAFQAYABkAGQAbABsAFwAVABgAGwAcAB4AHwAdABoAGgAeACAAHAAXABoAHQAdAB0AHQAeACMAKwAwADAALAApACcAJwAsADAAMAAvADAALAAlACAAHgAbABUADgAJAAcACAAJAAQAAgAHAA4AFAAUABIAFgAbACAAJQAqACoAJgAjACIAHwAZABEACQADAAAA+//z/+3/6f/i/9n/1//b/9z/2//c/97/4v/o//D/+/8BAAMABgAKAAkABQAAAP3/+f/0/+7/6v/p/+L/1f/M/8j/xv/B/7n/s/+0/7j/uf+6/7//xP/K/9L/2f/e/+f/8P/2//3/BAAHAAYABQADAP3/9v/x//D/7v/t/+j/4//h/93/1v/R/8//zv/N/9H/0//W/9n/3P/h/+b/6P/p//D/+P/8/wAA///5//n//P/9//r/9f/x/+z/7P/x//P/8v/1//f/+v8AAAYACwAPABMAGwAjACYAKAArACkAJwAqACwAKQAnACgAKAAoACgAJAAjACMAIAAcABcAGAAbABoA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ZgBsAG8AbABrAG4AbQBoAGcAZgBfAFcATQBCADkAMQAqACAAFAAPABAAEAALAAQAAQADAAIA/P/1//X/9v/2//f/+f/4//X/+P/8//v//f/+//v/+f/5//T/7//v//D/8f/t/+j/6P/q/+T/3v/b/9n/1//X/9j/1//Q/8n/xP/C/7//u/+5/7n/tv+v/6n/q/+s/6n/pf+k/6H/n/+g/6H/ov+l/6v/sP+y/7X/uv++/8L/xv/N/9H/1f/a/9//5P/p/+n/5v/n/+7/8f/u/+j/5P/j/+L/4v/k/+T/3v/c/97/3v/f/9//3v/g/+T/6f/v//P/+P/9/wAABAANABIAEwAWABwAHwAiACcALgA0ADgAPAA/AEEARABEAEMAQwBBAEEAQAA6ADUAMQAsACgAJgAjAB8AGQAVABQAEgAPAA8ADwAQABMAFwAZABsAHQAdAB8AIwAkACUAJwAoACcAKAApACsALAAvADEAMwA0ADQAMwAxADAALwArACcAIwAgAB4AGgAVABEADQAKAAcABAABAP///v/7//f/9f/z//L/8f/w/+7/7f/t/+7/7v/u/+7/7//w//H/8v/z//P/9P/1//b/9v/1//X/9P/z//L/8v/y//H/8P/u/+3/6//p/+f/5P/i/+D/3//e/97/3f/d/97/3//h/+L/4//k/+X/5//p/+v/7v/w//H/8v/z//T/9f/2//f/+f/6//v//P/8//3//f/9//3//P/7//v/+v/6//n/9//2//X/9f/0//T/9P/0//T/9P/0//X/9v/3//j/+f/6//v//P/9//7///8AAAEAAgACAAMABAAFAAYABgAHAAcACAAIAAgACAAIAAgACAAIAAcABwAGAAYABgAGAAUABQAFAAQABAAEAAQABAAEAAQAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwACAAIAAgACAAIAAgACAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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1P/Y/9r/4P/m/+b/5f/q/+//8v/x/+//8v/y/+//7P/n/9//2f/Y/9j/1//U/9P/1v/g/+j/7P/x//X/9v/z//P/9P/1//n//f/6//b/+P/7//7/BgAQABgAGwAcAB0AGgARAAYAAQD///3/+P/x/+z/6v/r/+7/8v/2//r/AQAIABMAIAAoACwAMwA5ADsAOAA4ADoAPAA8ADcAMQAsACgAJQAhAB0AGwAaABUAEQATABEAEAAUABgAGAAZAB8AJQAmACQAJAAmACYAIwAjACUAKAAqACsALAAtAC8AMAAwADAALAAlAB8AHQAcABMABgD+//f/8P/t/+n/5v/r//L/+P/+/wQABgALABMAGgAeACIAKAApACMAIQAjACAAGQAUAA0ABwACAPz/+P/1/+7/5//l/+P/3//f/+H/4v/k/+j/7f/v//H/8//z//f//f/8//r//v8BAAAA/v/8//z//f/9//3//f/8//j/8P/o/+L/3v/Z/9T/0v/R/9H/0//V/9v/4f/j/+v/9P/5//7/BgAKAAkACgAMAA0ADgARABIAEQAOAAkABAD9//j/+f/6//j/9P/w/+//8//1//f/+v/7//3/AgAHAAoADgATABIAEAARABMAFgAbACMAJwAmACUAJQAjACAAHQAbABgAEAAGAAEAAwACAP///P/4//f/+P/4//j//P8BAAQABQAHAA4AEgAUABoAIwAmACgALAAqACMAHgAdABgADwAIAAQABAADAPv/8//x//H/8P/v//D/7v/s/+7/9f/5//r/+f/4//v/AgADAAIABAAKAAwACQAHAAYABgAEAP7//P/7//f/8//y/+7/5f/c/9j/2v/d/9z/3P/d/9z/3f/h/+r/8f/3////BwAQABgAGwAZABgAGQAZABYAEwAPAAwACgAMAA0ACAAFAAEA+//4//j/+P/3//b/9P/0//v/AgAIABEAGAAbAB0AHwAmACwALAAsAC0ALgAwADAALQAsAC4ALgAoACMAIwAiABsAEgATABQADAAJAA8ADgAPABsAIgAhACEAIAAiACgALQA1ADwAOgA2ADEAKwAsADAALAAoACkAJgAiAB4AGQATAAwABgACAAEA/v/6//z/AgAEAAYACgAQABQAEAAMAA0ADwARABEADwAKAAUAAAD7//j/9v/2//L/7P/s/+v/5f/j/+T/3v/T/87/y//H/8X/y//O/8j/x//O/8//z//S/9L/0P/P/83/yf/F/8P/wv/D/8D/vv/C/8T/v/+0/6r/qf+q/6X/nf+b/57/of+k/6f/qP+u/7r/wf/D/8T/xf/H/8n/x//I/83/zf/K/8j/x//H/8j/zv/V/9T/0//W/9P/zf/M/8z/zv/T/9j/3f/i/+X/5P/o//D/+P/8////AwAHAAsADQAPABAADAALABIAGAAYABkAHQAhACAAGAAVABQAEQAQABIAFAASABIAGAAYABsAJAAnACgAMQA4ADsAPgA+AD8ARwBMAEsATQBQAFAATwBOAE8ATQBIAEgATQBTAFkAXwBjAGEAYABiAGIAYABeAFsAWwBZAFcAWQBhAGYAaABpAG0AbABlAGUAaABmAGAAXwBeAFcATwBJAEcARgBCAD8APgA6ADUANQAyAC0AKAAjAB0AGQAYABUAEQAPAA4ADwAQAA4ACwAMAAkAAAD6//T/6v/g/9j/1P/S/9D/zP/L/8r/x//H/8n/w//A/8L/wf+//7//vv+6/7j/vv++/7n/u/++/7v/uv+4/7X/uv+8/7f/uf+9/7n/tv+2/7T/r/+p/6X/ov+e/5z/n/+k/6b/pv+o/63/rv+t/7H/tf+1/7T/tv+6/73/v//B/8P/xv/K/8n/yv/N/87/zf/N/8v/yP/I/8f/xP/F/8n/zP/O/9P/2P/d/+H/5v/s//H/8//1//f/+f/6//r//P///wQACAAMABIAGAAcAB4AHAAbAB4AHQAYABkAGgAXABQAFgAYABoAIAAlACUAJgAsAC8AMgA2ADsAPwBAAEIARgBGAEQARgBFAEQARQBIAEkASQBJAEYAQgBCAEIAPwA7ADkAPAA+ADsAOQA5ADcAOAA5ADkAPwBGAEYARQBFAEUAQgA9AD0APQA4ADQALQAmACgALAApACYAKQApACQAIAAgAB0AFgATABQAEwANAAcABgAFAAMAAwADAAUABQAEAAYACAAJAAkABgD///v/9//z//T/+v/6//b/9P/z//H/7f/o/+P/3f/X/9T/0v/N/8v/0P/V/9f/2f/a/9j/2f/d/9//3//e/9r/2P/a/9j/0v/M/8j/yP/J/8f/x//L/87/0f/U/9b/1v/X/9n/1//Q/83/0f/W/9L/zP/N/9H/0//V/9f/3v/l/+X/5v/o/+X/4v/i/9//3P/e/+L/4//k/+j/6f/j/+L/5f/m/+j/6//s/+7/7P/q/+7/8v/0//v/AQAEAAUABAADAAQACQALAAUAAAD+//3/AAAGAAoACQAIAAwAEQATABQAFQAaAB0AGQAZACIAKAAkACIAJQAlACEAIAAfABwAGgAeACQAJAAkACgAKgAoACYAJwAsADEALQAlACIAIwAkACMAJwAqACgAKwAzADcANwA1ADIAMwA1ADUANwA5ADkAOAA3ADMALwAxADIALwAsACoAJwAhABwAHgAcABQAFwAdAB8AIwAjAB4AHgAfABkAFwAbABgAEgARAA0ACgAGAP3/+P/1//D/7//u/+n/4//m/+r/6f/n/+n/7P/u/+7/7P/o/+D/2v/b/97/3//c/9f/2P/c/9v/2f/Z/9T/zf/H/8P/vv+8/8P/yP/F/7//v//J/8z/wv/D/8v/0f/X/9f/1P/S/9b/3P/b/9v/4f/i/+H/6P/u/+v/6v/q/+X/4v/l/+P/2v/W/9j/2f/Z/9r/1v/X/9//4P/c/9r/2P/a/+H/4//e/97/4//j/+D/4f/h/97/3f/e/+H/4f/i/+T/5v/r//P/9//1//b/+P/4//v/AAAEAAYABgAGAAoADAAMAA8AFQAZABwAHgAgACYALAAvADEAMwAzADYAOgA6ADcAOgA/AEEAQQA8ADkAPQA/ADwAPQA/ADwAOgA4ADQANAA4ADoAOgA3ADYANgA3ADgANgAwAC0AKwAsADAAMAArACkAKwAtADAALwAtAC4AMQAyAC8AKgAlACMAJAAiAB8AHAAXABIADAAJAAcABgAGAAIA+f/1//P/8P/v/+7/6f/n/+f/5P/k/+X/5P/j/+P/4//i/+L/4v/g/97/2//X/9f/1//V/9P/0f/Q/87/zf/O/9D/0v/S/83/yv/O/9P/1P/R/87/y//L/83/zv/N/8v/yP/F/8P/xP/H/8f/xP/E/8X/xv/J/8n/yP/J/8n/yf/K/8f/wf++/73/vv+//73/vP+9/8L/xP/C/8D/xf/M/9H/1P/V/9T/1P/Y/9z/3P/f/+L/4P/g/+T/5f/n/+z/7//w//D/8//5//n/+f/7//7//v/6//3/AgAGAAkACwAMAAwADQAMAAkACAAKAAsADQAUABoAGAAXABoAHgAiACYAJwAmACwAMgA1ADgAOgA5ADgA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7v/0//T/8v/y//b/8//q/+T/4v/e/93/4P/h/+P/5//u//j///8CAAoAEwAUABAAEgAcACQAHwAUAA0ADQAMAAcABgAGAAIABAALAA0ABgD+//7//P/0//D/7//q/+L/3P/Y/87/xP/D/8r/0f/Y/97/5//w//z/CwAOAAwAEwAZABoAGwAYABAAEAAXABkAGgAhACUAJAAlACQAIAAZABAABwD9//X/7f/j/9P/yP/G/8T/u/+3/7z/xv/P/9j/5f/y//j/AAAPABkAHQAjACUAJQArAC0AKwAtACwAJgAmACoAKQApADIAMgAnAB0AFwANAPv/6f/c/9T/1f/V/87/yf/M/9b/4f/n/+7/+f8EAA4AGwAmACwAMgA5ADsAPQBEAEoARAA+AEAAQgBEAEcARgBIAEsAQQA1AC8AJwAdABQABgD2//D/7P/k/93/2//f/+T/5f/r//r/BwAOABQAGgAjAC4ANQA2ADYANQAyADMAOAA6ADYAMQAyADMAKgAeABcAFQARAAkA/f/z/+7/5f/a/9T/z//J/8j/zf/N/8r/0v/h/+7/9////woAFgAbAB0AJwAxADEAKgAlACQAIQAgACEAGgAPAA8AEwARAAkA/f/q/9v/0f/G/77/tP+p/6b/q/+t/6v/rP+y/7v/xv/Q/9b/2//i/+v/9P/6/wAABQAIAAcAAgABAAAA+//4//D/5//k/+D/1P/H/8L/wf+//7n/tP+y/6//rP+q/6T/m/+X/57/p/+t/7D/tv/F/9X/4//z/wEADQAVABcAGgAeACIAJwAqACYAIQAhACEAGwASAAoAAQD3/+v/4//e/9P/yf/I/8j/x//J/8z/0v/Y/9r/3f/l/+z/7//0//3/CwAZACAAJAAsADUAOwA5ADkAPgBBAEIAQgA6AC8AJwAlACAAFAANAAYA9f/o/+f/5v/h/+D/3//f/+P/7v/5//r/+v8BAAkADgAPABQAHgApADMAOAA+AEkAVABWAFIAUABQAEsARwBHAEQANQAjABgADwAHAP7/9P/w//L/8P/s/+n/5//h/9//5P/o/+j/5//o/+j/5//q//L/+P/5//r/+//8/wEABgAHAAMAAQD//wAA/f/1/+7/5f/U/8X/vf+5/6//o/+d/5v/mv+g/6T/ov+k/63/sv+v/6r/rv+5/7//vv+//8L/xP/I/83/1f/e/+H/4//r//L/8P/t/+//8v/t/+X/5P/h/9T/y//M/83/x//B/8H/xP/F/8L/xP/L/9P/1//X/9j/2v/g/+X/5v/l/+H/3//h/+H/4v/n/+z/7v/x//f/+//9//n/8P/s/+z/6P/k/+b/5f/g/9v/3P/d/9v/2//h/+f/6//q/+j/6v/v//L/8v/2//v/AAAGAA4AEgAXAB4AIAAhACMAJQAmACgALQAyADMAMQAuAC4AMAAtACkAJgAiAB4AHgAgACAAIQAiACMAJQAmACUAIgAiACQAIwAfAB0AIAAiACAAHgAeACEAJQAoACcAIwAiACIAIAAdABoAFwAXABcAFAAPAAwACgAGAAMAAQD+//v/+//+/wEA///9//3///8DAAYABwAHAAoADgAOAA0ADwARABIAEQARABEADgANABAAEgARAA8ADgAPAA4ACgAHAAUAAwAAAP///v/8//j/9v/2//b/9//2//T/9P/3//n/+P/2//T/9P/1//b/9f/1//b/9//1//T/9f/2//b/9f/y//L/8v/x//H/8P/t/+v/6f/o/+n/6v/p/+n/6//t/+3/7v/w//L/9f/3//n/+v/7//z//v//////AQADAAUABwAIAAgACQAKAAoACgALAAsACwAJAAgACAAGAAUABAADAAIAAgACAAIAAQABAAIAAwADAAQABgAHAAcACAAJAAkACAAJAAkACQAJAAoACgAKAAkACQAIAAcABwAGAAQABAADAAMAAwACAAEAAAAAAAEAAQABAAEAAQACAAIAAgADAAMABAAEAAQABQAFAAUABgAHAAcABwAGAAYABgAGAAUABQAEAAQABAADAAMAAwACAAIAAgABAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"]];
 const cache=new Map(),plays=[0,0,0],previews=[0,0,0];
 let active=null,enabled=true,volume=80;
 try{
   enabled=localStorage.getItem(key)!=='off';
   const raw=localStorage.getItem(volumeKey);
   if(raw!==null&&/^(?:100|[1-9]?[0-9])$/.test(raw))volume=Number(raw)
 }catch{}
 // Full scale is the original audition level. At 80% the voice is 3.88 dB softer.
 const level=()=>enabled&&s.sfx?(s.sfxLevel/100)*(volume/100)**2:0;
 function stop(){
   const old=active;if(!old)return;
   active=null;
   old.button?.classList.remove('calling51');
   try{
     const at=old.source.context.currentTime;
     const param=old.gain.gain,from=param.value;
     param.cancelScheduledValues(at);
     param.setValueAtTime(from,at);
     param.linearRampToValueAtTime(0,at+.018);
     old.source.stop(at+.019)
   }catch{try{old.source.disconnect()}catch{}}
 }
 function sound(n,preview=false){
   if(!level()||!foreground()||!Number.isInteger(n)||n<0||n>=clips.length)return;
   try{
     if(preview)audio(true);
     if(!aud||aud.state!=='running')return;
     const next=preview?previews:plays,variant=next[n],id=n*2+variant;
     if(!cache.has(id)){
       const raw=atob(clips[n][variant]),buf=aud.createBuffer(1,raw.length/2,24000),ch=buf.getChannelData(0);
       for(let j=0;j<ch.length;j++){
         const word=raw.charCodeAt(2*j)|(raw.charCodeAt(2*j+1)<<8);
         ch[j]=(word>32767?word-65536:word)/32768
       }
       cache.set(id,buf)
     }
     stop();
     const source=aud.createBufferSource(),gain=aud.createGain();
     source.buffer=cache.get(id);
     gain.gain.value=level();
     source.connect(gain).connect(aud.destination);
     const button=preview?$('hearServe'+n):null;
     source.onended=()=>{
       if(active?.source===source){button?.classList.remove('calling51');active=null}
       source.disconnect();gain.disconnect()
     };
     source.start(aud.currentTime+(preview?0:.095));
     next[n]=1-variant;
     active={source,gain,button};
     button?.classList.add('calling51')
   }catch{/* An audio error must never interrupt serving. */}
 }
 function controls(){
   const wave='<svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 8v4m4-8v12m5-10v8m5-6v4"/></svg>';
   return '<div class="serving51"><button type="button" id="serveToggle" role="switch" data-act="serveToggle" aria-label="上菜回应" aria-checked="'+enabled+'"><b>上菜回应</b><small id="serveHint"></small><i aria-hidden="true"></i></button>'+
    '<div class="dial47 serveDial"><label for="serveVolume">音量</label><button type="button" id="serveLess" aria-label="上菜回应音量减少 5 个百分点">−</button>'+
    '<input id="serveVolume" aria-label="上菜回应音量" min="0" max="100" step="1" type="range" value="'+volume+'">'+
    '<button type="button" id="serveMore" aria-label="上菜回应音量增加 5 个百分点">+</button><b id="serveLevel" aria-live="polite"></b></div>'+
    '<div class="picks47 serveGuests" role="group" aria-label="试听上菜回应">'+
    names.slice(0,3).map((name,n)=>'<button type="button" id="hearServe'+n+'" data-act="hearServe.'+n+'" aria-label="试听'+name+'的上菜回应">'+image('p'+n+'-0','')+name+wave+'</button>').join('')+'</div></div>'
 }
 function store(k,v){
   try{localStorage.setItem(k,v)}catch{toast('上菜回应设置仅本次有效')}
 }
 function adjust(value,commit){
   if(modal!=='pause'||!Number.isFinite(value))return;
   volume=Math.max(0,Math.min(100,Math.round(value)));
   update();
   if(commit)store(volumeKey,String(volume))
 }
 function bind(slider){
   slider.oninput=()=>adjust(slider.valueAsNumber,false);
   slider.onchange=()=>adjust(slider.valueAsNumber,true);
   $('serveLess').onclick=()=>adjust(volume-5,true);
   $('serveMore').onclick=()=>adjust(volume+5,true)
 }
 function update(){
   const button=$('serveToggle'),amount=level();
   if(!amount)stop();
   else if(active){
     try{active.gain.gain.setTargetAtTime(amount,active.source.context.currentTime,.009)}catch{}
   }
   if(!button)return;
   button.setAttribute('aria-checked',String(enabled));
   button.querySelector('i').textContent=enabled?'开':'关';
   const slider=$('serveVolume');
   if(!slider.oninput)bind(slider);
   if(slider.valueAsNumber!==volume)slider.value=volume;
   slider.setAttribute('aria-valuetext',volume+'%');
   $('serveLevel').textContent=volume+'%';
   $('serveLess').disabled=volume===0;
   $('serveMore').disabled=volume===100;
   $('serveHint').textContent=!enabled?'已关闭':!s.sfx?'总音效已关闭':!s.sfxLevel?'操作音量为 0':!volume?'回应已静音':'点头像试听';
   for(let n=0;n<3;n++)$('hearServe'+n).disabled=!amount
 }
 function toggle(){
   if(modal!=='pause')return;
   enabled=!enabled;
   store(key,enabled?'on':'off');
   update()
 }
 return {sound,stop,controls,toggle,update}
})();

function soundPanel47(){
 const options=(kind,label,list,key)=>'<div class="picks47" role="group" aria-label="'+label+'音效"><span>'+label+'</span>'+
   list.map((name,i)=>'<button type="button" data-act="'+kind+'.'+i+'" aria-label="'+label+'音效，'+name+'" aria-pressed="'+(s[key]===i)+'">'+name+'</button>').join('')+'</div>';
 return '<section class="op47" aria-label="点击、合成与上菜回应"><div class="songTitle"><b><svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 7h3l5-4v14l-5-4H2z" fill="#ffcc70"/><path d="M13 7q3 3 0 6M16 4q5 6 0 12"/></svg>操作音效</b><span id="earHint47"></span></div>'+
 '<div class="dial47"><label for="sfxSlider">音量</label><button type="button" data-act="sfxLess" aria-label="操作音效音量减小百分之五">−</button>'+
 '<input id="sfxSlider" type="range" min="0" max="100" step="5" aria-label="操作音效音量" value="'+s.sfxLevel+'">'+
 '<button type="button" data-act="sfxMore" aria-label="操作音效音量增大百分之五">+</button><b id="sfxValue" aria-live="polite"></b></div>'+
 options('tapSound47','点击',['原版','泡泡啵','木勺嗒'],'tapStyle47')+
 options('mergeSound47','合成',['原版','脆皮捏捏','瓷碗叮'],'mergeStyle47')+serveVoice.controls()+'</section>'
}
function meter47(){
 if(modal!=='pause'||!$('sfxSlider'))return;
 serveVoice.update();
 const level=s.sfxLevel;
 const master=el(sheet,'[data-act="sfx"]');
 master.textContent='总音效　'+(s.sfx?'开':'关');
 master.classList.toggle('soft',!s.sfx);master.setAttribute('aria-pressed',String(s.sfx));
 $('sfxValue').textContent=level+'%';
 $('sfxSlider').value=level;$('sfxSlider').setAttribute('aria-valuetext',level+'%');
 $('earHint47').textContent=!s.sfx?'总音效已关闭':level?'点选试听 · 不影响抽卡':'操作音效已静音';
 el(sheet,'[data-act="sfxLess"]').disabled=level===0;
 el(sheet,'[data-act="sfxMore"]').disabled=level===100
}
let audition47=false;
function listen47(){
 if(!s.sfx||!s.sfxLevel)return;
 audio(true);
 if(audition47)mergeTone47([520,660],.063);else tapTone47([494])
}
function pick47(merge,id){
 if(modal!=='pause'||![0,1,2].includes(id))return;
 const key=merge?'mergeStyle47':'tapStyle47';
 audition47=merge;
 if(s[key]!==id){
   s[key]=id;
   const group=merge?'mergeSound47':'tapSound47';
   for(let i=0;i<3;i++)el(sheet,'[data-act="'+group+'.'+i+'"]').setAttribute('aria-pressed',String(i===id));
   save()
 }
 listen47()
}
function nudge47(delta){
 if(modal!=='pause')return;
 s.sfxLevel=Math.min(100,Math.max(0,s.sfxLevel+delta));meter47();save();listen47()
}
// One active track and one cancellable load. Decoded audio stays out of the save.
let songSource=null,songLoad=null,songBuffer=null,songResume=null,songFailed=false,songRetry=0;
const songs=K.bgmList;
const musicEnabled=()=>s.music&&s.bgmLevel>0&&foreground();
function musicStatus(){
 if(modal!=='pause')return;
 const meter=$('bgmValue'),text=$('songStatus');
 if(!text||!meter)return;
 meter.textContent=s.bgmLevel+'%';
 $('bgmSlider').value=s.bgmLevel;
 text.textContent=!s.music?'点曲名播放':songFailed?'点曲名重试':!aud||aud.state!=='running'||needsRebuild?'轻触恢复声音':songLoad||songRetry?'正在加载…':songSource?'循环播放':'点曲名播放';
 for(const b of sheet.querySelectorAll('.songPick')){
  const match=Number(b.dataset.index)===s.bgmIndex;
  b.setAttribute('aria-pressed',String(match&&s.music));b.classList.toggle('chosen',match);
 }
 const bg=el(sheet,'[data-act="bgm"]');
 if(bg){bg.textContent='音乐　'+(s.music?'开':'关');bg.classList.toggle('soft',!s.music)}
}
function musicVolume(){
 if(songSource){
  const g=songSource.g.gain;
  g.cancelScheduledValues(aud.currentTime);
  g.setTargetAtTime(.6*(s.bgmLevel/100)*(fanfare ? .26 : 1),aud.currentTime,.06)
 }
 musicStatus()
}
function stopMusic(hold=true){
 clearTimeout(songRetry);songRetry=0;
 if(songLoad){songLoad.ctl?.abort();songLoad=null}
 if(!hold)songResume=null;
 if(!songSource)return;
 const {node,g,start,index}=songSource;
 songSource=null;
 const now=aud.currentTime;
 if(hold)songResume={index,offset:Math.max(0,now-start)%node.buffer.duration};
 try{
  if(!foreground()||aud.state!=='running'){g.disconnect();node.stop();return}
  g.gain.cancelScheduledValues(now);g.gain.setTargetAtTime(0,now,.024);
  node.stop(now+.13)
 }catch{}
}
async function loadSong(index,ctl,retry){
 const src=songPaths[index];
 let bytes;
 if(standalone){
  const bin=atob(src),data=new Uint8Array(bin.length);
  for(let i=0;i<data.length;i++)data[i]=bin.charCodeAt(i);
  bytes=data.buffer
 }else{
  const response=await fetch(src,{signal:ctl?.signal,credentials:'omit',cache:retry?'reload':'force-cache'});
  if(!response.ok)throw Error('BGM');
  bytes=await response.arrayBuffer()
 }
 if(ctl?.signal.aborted)return null;
 return new Promise((resolve,reject)=>aud.decodeAudioData(bytes,resolve,reject))
}
async function music(retry=false){
 if(!musicEnabled()){stopMusic();musicStatus();return}
 const index=s.bgmIndex;
 if(!aud||aud.state!=='running'){musicStatus();return}
 if(songSource?.index===index||songLoad?.index===index){musicStatus();return}
 clearTimeout(songRetry);songRetry=0;
 if(songSource||songLoad)stopMusic(false);
 const task={index,ctl:window.AbortController?new AbortController():null};
 songFailed=false;songLoad=task;musicStatus();
 const limit=setTimeout(()=>task.ctl?.abort(),26000);
 try{
  const data=songBuffer?.index===index?songBuffer.data:await loadSong(index,task.ctl,retry);
  if(songLoad!==task||index!==s.bgmIndex||!musicEnabled()||!data)return;
  songBuffer={index,data};
  const node=aud.createBufferSource(),g=aud.createGain(),start=aud.currentTime;
  const offset=songResume?.index===index?songResume.offset:0;songResume=null;
  node.buffer=data;node.loop=true;node.loopStart=0;node.loopEnd=data.duration;
  g.gain.value=0;node.connect(g).connect(aud.destination);
  node.onended=()=>{node.disconnect();g.disconnect();if(songSource?.node===node){songSource=null;musicStatus()}};
  node.start(0,offset);songSource={node,g,start:start-offset,index};musicVolume()
 }catch(e){
  if(songLoad===task&&musicEnabled()){
   if(!retry&&!standalone)songRetry=setTimeout(()=>{songRetry=0;if(musicEnabled())music(true)},800);
   else{songFailed=true;if(modal==='pause')panelToast('音乐没加载好，点曲名重试')}
  }
 }finally{
  clearTimeout(limit);
  if(songLoad===task){songLoad=null;musicStatus()}
 }
}
function chooseSong(index){
 if(!Number.isInteger(index)||!songs[index])return;
 s.bgmIndex=index;s.music=true;if(!s.bgmLevel)s.bgmLevel=40;
 songFailed=false;audio();music();musicVolume();save()
}
function toggleMusic(){
 if(s.music){s.music=false;songFailed=false;stopMusic();musicStatus();save()}
 else chooseSong(s.bgmIndex)
}
function songPanel(){
 return '<div class="songBox"><div class="songTitle"><b>甜心点唱机</b><span id="songStatus" aria-live="polite"></span></div>'+
 '<div class="songRow">'+songs.map((t,i)=>'<button type="button" class="songPick" data-index="'+i+'" data-act="song.'+i+'" aria-label="播放'+t.title+'">'+image(['p0-1','p1-1','p2-4'][i])+'<b>'+t.title+'</b></button>').join('')+'</div>'+
 '<label class="songLevel">音乐音量<input id="bgmSlider" aria-label="音乐音量" type="range" min="0" max="100" step="5" value="'+s.bgmLevel+'"><b id="bgmValue"></b></label></div>'
}
sheet.addEventListener('input',e=>{
 if(e.target.id==='sfxSlider'){s.sfxLevel=e.target.valueAsNumber;meter47();return}
 if(e.target.id!=='bgmSlider')return;
 s.bgmLevel=Number(e.target.value);s.music=s.bgmLevel>0;
 if(s.music){audio();music()}else stopMusic()
 songFailed=false;musicVolume()
});
sheet.addEventListener('change',e=>{
 if(e.target.id==='sfxSlider'){s.sfxLevel=e.target.valueAsNumber;meter47();save();listen47()}
 else if(e.target.id==='bgmSlider')save()
});
function startMusicIfReady(){
 if(musicEnabled()&&aud?.state==='running'&&!songFailed&&!songRetry&&!songSource&&!songLoad)music()
}
function activate(event){
 if(!foreground())return;
 const gesture=event?.isTrusted&&(event.type!=='pointerdown'||event.pointerType==='mouse');
 audio(gesture);startMusicIfReady()
}
function wakeAudio(){
 if(!foreground())return;
 songFailed=false;activate();checkAudio()
}
function leaveAudio(){
 serveVoice.stop();
 audioAway=true;clearTimeout(audioCheck);audioCheck=0;
 failedGesture=0;needsRebuild=false;stopMusic();hush()
}
// A touch pointerdown alone is not a user activation on many mobile browsers.
for(const type of ['pointerdown','pointerup','touchend','click','keydown'])
 document.addEventListener(type,activate,{passive:true,capture:true});
window.addEventListener('focus',wakeAudio);
window.addEventListener('online',wakeAudio);
document.addEventListener('WeixinJSBridgeReady',wakeAudio);
function toast(t,ms=1950){
 clearTimeout(hideNotice);$('snack').textContent=t;$('snack').className='on';hideNotice=setTimeout(()=>$('snack').className='',ms)
}
function banner(t,ms=1950){notice=t;clearTimeout(fxTime);hint();fxTime=setTimeout(()=>{notice='';hint()},ms)}
function resetBanner(){notice='';clearTimeout(fxTime)}
// Paint the whole ring once and move one layer, not seven separate animated nodes.
function burst(node,heart=false){
 if(!node||lowMotion)return;
 const ring=document.createElement('span');
 ring.className=heart?'stars45 love45':'stars45';ring.setAttribute('aria-hidden','true');
 ring.textContent=heart?'♥':'✦';
 node.appendChild(ring);setTimeout(()=>ring.remove(),540)
}
function pop(node){
 if(lowMotion||!node)return;
 // A new plate can pop via CSS without making the browser resolve layout immediately.
 if(node.parentElement?.classList.contains('cell')&&node.tagName==='IMG'&&!node.classList.contains('ghost')){
  const tile=tiles45[+node.parentElement.dataset.index];clearTimeout(tile.popTimer);
  node.classList.add('pop43');tile.popTimer=setTimeout(()=>node.classList.remove('pop43'),265);return
 }
 node.animate([{transform:'scale(.65)'},{transform:'scale(1.12)'},{transform:'scale(1)'}],{duration:235,easing:'ease-out'})
}
function fly(id,i,n){
 const geo=boardGeometry45();if(!geo)return;
 const from=geo.rects[i],to=geo.avatars[n];
 let img=new Image();img.src=asset(K.foodKey(r.n,id));img.className='fly';img.style.width=Math.min(from.width,from.height)*.85+'px';
 const x=from.x+from.width*.5,y=from.y+from.height*.5,dx=to.x+to.width/2-x,dy=to.y+to.height*.54-y;
 img.style.left=x+'px';img.style.top=y+'px';$('fx').appendChild(img);
 img.animate([{transform:'translate(-50%,-50%)'},{transform:'translate(calc(-50% + '+dx*.35+'px),calc(-50% + '+(dy*.5-44)+'px)) scale(1.3) rotate(-12deg)'},{transform:'translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px)) scale(.26)'}],{duration:310,easing:'ease-in-out'}).onfinish=()=>img.remove()
}
$('light').innerHTML=Array.from({length:7},(_,i)=>'<i style="top:'+((i*43)%36+3)+'%;left:'+(i*53%99)+'%;animation-delay:-'+i*.52+'s"></i>').join('');
parties.innerHTML=names.slice(0,3).map((n,i)=>'<button class="customer" data-guest="'+i+'"><span class="wish"></span><img class="avatar" alt=""><span class="tag">'+n+'</span></button>').join('');
grid.innerHTML=Array.from({length:20},(_,i)=>'<button class="cell" data-index="'+i+'"></button>').join('');
// The illustrated card pauses the clock. The short label stays in the logo slot.
const shifts={
 treasure:{name:'美琪的藏宝时间',say:'美琪「这个我有了。可是它有点不一样！」',rule:'瓶盖 5 分，贝壳 10 分，金橡果 30 分，方块扣 10 分。30 秒内攒够 100 分可收工，220 分完美。积分换金币，最多 260 枚。每波 0.8 秒内点齐两件算双收，双收 23 波且没点过方块得 300 枚。',tip:'点宝物，别点方块！',color:'#226c54',tint:'#d7f4cb',tune:[523,659,988,1175]},
 cake:{name:'丝丝的蛋糕塔',say:'丝丝「才八层！我、我又不怕高。」',rule:'提前点，让蛋糕飞进绿条得 15 枚，正中金心得 32 枚。30 秒叠满 8 层过关，正中 5 次完美。掉落 3 次失败。8 层全正中、零掉落才得 300 枚。',tip:'提前放手，蛋糕会顺着移动方向飞出去',color:'#a44555',tint:'#ffe0e7',tune:[659,784,1046,988,1319]},
 night:{name:'小兰的深夜食堂',say:'小兰「你负责记，我负责假装没看见。」',rule:'记住 5 道菜，再依次点出。基础 220 枚，偷看一次扣 40，每错一次扣 30，错 3 次失败。不偷看且全对算完美，点得越快奖励越多。菜单亮起后 1.8 秒内完美点完得 300 枚。',tip:'先记住五道菜，之后按顺序点菜',color:'#664687',tint:'#e9e3ff',tune:[392,494,587,784,740]},
 ice:{name:'冰箱坏了',say:'美琪「这块冰……可以收藏吗？」',rule:'开局冻住 3 份食材。每 5 秒冰会向旁边蔓延。用相同食材或在冰旁合成解冻。4 秒内合成 3 次，小兰会帮忙吹走全部冰！全部解冻再通关加 35 枚。',tip:'冰旁合成解冻，4 秒连合 3 次清冰',color:'#246792',tint:'#daf5ff',tune:[880,1319,1175,1568]},
 rain:{name:'下雨天',say:'丝丝「我才没怕雷！伞借我一下。」',rule:'积水占了两格。在积水的上、下、左、右任一格合成，就能把水擦干。',tip:'在积水旁边合成，擦干案板',color:'#276581',tint:'#d5f3f3',tune:[659,523,784,659,988]},
 feast:{name:'美食狂欢',say:'小兰「谁说吃饱了？刚才那桌又来了。」',rule:'45 秒内上满 5 份可收工，9 份完美。每单自动补料，前 10 份每份 16 枚，之后每份 10 枚。上满 24 份得 300 枚。',tip:'客人自动续单，做满 5 份就能收工',color:'#ae421f',tint:'#ffe4ab',tune:[523,659,784,1046,1319]},
 ghost:{name:'方块三重奏',say:'方块「我、我、我，都是我！」',rule:'红方块偷吃、蓝方块调换食材、黄方块假扮成菜。动手后它们会依次捣乱！直接点方块，每抓到一只通关加 8 枚。',tip:'点方块抓住它，先红、再蓝、最后黄',color:'#764292',tint:'#f3e0fc',tune:[659,523,415,784,988]},
 luck:{name:'幸运厨房',say:'美琪「今天的四叶草，真的有用！」',rule:'第一次能帮上忙时必定多升一级，之后每次有 25% 的机会。客人点的菜不会被跳过。',tip:'幸运合成有机会多升一级',color:'#34703b',tint:'#def4bd',tune:[523,784,988,1175,1568]}
};
const host24=document.createElement('section'),game24=document.createElement('section');
host24.id='host24';game24.id='game24';parties.before(host24);grid.before(game24);
const props24={
 treasure:{hero:1,scene:'glade',item:'i5'},cake:{hero:2,scene:'room2v5',item:'f3'},night:{hero:0,scene:'room0v5',item:'f7'}
};
function cover24(k){
 const d=props24[k];
 if(!d)return image('event16'+k,shifts[k].name);
 return image(d.scene,'','stage24')+guest(d.hero,s.wear[d.hero],'star24')+image(d.item,'','prop24')
}
const prize24={
 5:'<circle cx="50" cy="52" r="39" fill="#80d9df"/><circle cx="50" cy="52" r="31" fill="#cff7fa"/><path d="m50 30 6 14 16 2-12 11 4 16-14-8-14 8 4-16-12-11 16-2z" fill="#ffc74a"/>',
 10:'<path fill="#ffabb3" d="M42 84Q6 61 8 46q0-11 10-13-1-13 15-13 9-15 23-5 15-4 21 12 15 4 12 17 12 14-30 40Z"/><path fill="none" stroke="#fff3d5" d="M49 74 24 39m26 32-8-46m12 46 9-44m-5 46 21-31"/><rect fill="#ffdcad" x="34" y="76" width="33" height="11" rx="6"/>',
 30:'<path fill="#ffcd3d" d="M20 41q-2 36 30 50 33-13 31-50Z"/><path fill="#fff581" stroke="none" d="M31 55q3 18 10 17l-3-17Z"/><path fill="#c98747" d="M45 27 42 8l11-1 4 17M16 45Q20 17 50 19q31 0 35 26-23 12-69 0Z"/><path fill="#9fd872" d="M52 21Q58 3 82 8 80 29 52 21Z"/><path stroke="#fffbe1" d="M83 54v18M74 63h18"/>'
};
function treasure24(n){
 if(!n)return '';
 return (n<0?guest(3,0):'<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="#743e32" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">'+prize24[n]+'</g></svg>')+'<b>'+(n>0?'+':'')+n+'</b>'
}
function meter24(){
 const f=r.special;
 if(!f)return '';
 if(f.served!=null)return f.served>=5?f.served+' / 24':f.served+' / 5';
 if(f.kind==='treasure')return f.score>=100?f.score+' 分':f.score+' / 100';
 if(f.kind==='cake')return f.layers.length+' / 8';
 if(f.kind==='night')return f.step+' / 5';
 return ''
}
function mission24(){
 const f=r.special;
 if(f.kind==='treasure')return !r.started?'攒够 100 分就过关':f.errors28?'点到方块了，继续攒分！':'双收 '+f.fast28+' / 23 波';
 if(f.kind==='cake')return '剩余 '+f.lives+' 颗心 · 正中 '+f.perfect+' 次';
 return !r.started?'记住五份餐点的顺序':f.show<5?'记住第 '+(f.show+1)+' 份菜':'第 '+(f.step+1)+' 份该上什么？'
}
function tips24(){
 const f=r.special;
 if(r.status!=='play')return '<button class="mini good" data-h="end">查看本关结果</button>';
 if(notice)return notice;
 if(!r.started)return shifts[f.kind].tip;
 if(f.kind==='treasure')return f.errors28?'瓶盖 +5　贝壳 +10　橡果 +30　方块 −10':(f.score>=100?'已过关 · ':'')+'0.8 秒内收齐两件算双收';
 if(f.kind==='cake'){
   if(f.drop)return '落在绿条内 +15　正中金心 +32';
   const mid=K.cakeGoal(f).mid,top=f.layers.at(-1)??50;
   return Math.abs(mid-top)>2?'塔有点偏！往'+(mid>top?'右':'左')+'补，瞄准金心':'提前点，蛋糕会往前飞 · 让中心落在绿条内'
 }
 return f.show<5?'记住顺序，稍后再点菜':f.peek&&!f.errors?'不偷看，1.8 秒全对拿满奖！':('失误 '+f.errors+' / 3　'+(f.peek?'下方可以偷看一次':'已经偷看过了'))
}
// The cake and its animation share the same simulation clock as the round.
function sponge25(j,crown=false){
 const [glaze,shade,fruit]=[['#ff9bad','#d64c64','#ff405c'],['#ffd378','#d58831','#ff8b49'],['#a3ddb8','#4d9a75','#42af93'],['#d1b0f0','#925ca5','#9561bf']][j%4];
 const berries=Array.from({length:5},(_,i)=>{
   const x=18+i*36,y=i===2?32:31-Math.abs(2-i)*1.8;
   return '<g transform="translate('+x+' '+y+')"><path d="M-8 0Q-8-7-3-6Q0-6 0-4Q7-9 8-2Q9 2 0 8Q-8 4-8 0" fill="'+fruit+'" stroke="'+shade+'" stroke-width="1.8"/><path d="M-5 -2l2 -1" stroke="#fff8ce" stroke-width="2.5" stroke-linecap="round"/></g>'
 }).join('');
 const cap=crown?'<g fill="#fff8ec" stroke="#a45a39" stroke-width="2.4"><path d="M52 11Q43 0 57-6Q56-15 70-15Q67-6 80 0Q94-6 110-12Q105-4 122-6Q138 3 128 11Z"/><path fill="#f95661" d="M76-7C63-26 94-32 105-20Q113-10 92 7Q87 10 76-7Z"/><path fill="#81bf73" d="M73-22l9-1 6-8 5 8 11-1-8 6-6-1-8 4Z"/><path d="M81-12l2 1m10-2 2-1m-7 9 1 1" stroke="#ffeca4" stroke-width="3"/></g>':'';
 return '<svg class="cakeArt25" aria-hidden="true" viewBox="0 0 180 62" preserveAspectRatio="none"><g stroke="#813e26" stroke-width="3.4" stroke-linejoin="round">'+
 '<path fill="#ed9959" d="M3 13Q0 44 6 47C22 64 157 66 174 47Q180 43 177 13Z"/>'+
 '<path fill="#ffce7d" stroke="none" d="M5 29Q90 47 175 29L174 41Q168 52 87 54Q17 52 6 41Z"/>'+
 '<path fill="'+glaze+'" stroke="'+shade+'" stroke-width="2" d="M4 17Q90 34 176 17V34Q172 45 90 46Q8 45 4 34Z"/>'+
 '<path fill="#fff6e2" stroke="none" d="M5 17Q90 34 175 17V32Q167 41 90 42Q16 41 5 32Z"/>'+berries+
 '<path fill="#fff3df" d="M3 12C5-2 175-2 177 12L177 21Q173 28 162 24Q152 34 142 27Q130 34 118 28Q106 37 92 30Q79 36 64 29Q46 34 40 27Q27 34 18 25Q5 29 3 21Z"/>'+
 '<ellipse fill="#fffdf6" stroke="#e9af89" stroke-width="2" cx="90" cy="12" rx="82" ry="9"/>'+
 '<path stroke="'+glaze+'" stroke-width="3.6" fill="none" d="M25 12Q45 2 144 10Q160 16 83 16Q37 15 68 11Q80 9 108 12"/>'+
 '<path stroke="#faf1a6" stroke-linecap="round" stroke-width="3" d="M21 45l4 1M37 48h3m31 3h4m50-2h6m18-3 4-1"/>'+cap+'</g></svg>'
}
function tower24(f){
 const g=K.cakeGoal(f),total=f.layers.length,d=f.drop;
 const slices=f.layers.map((x,j)=>'<span class="layer25" style="left:'+x+'%;bottom:'+(11+7.6*j)+'%">'+sponge25(j,j===7)+'</span>').join('');
 const airborne=total<8&&r.status==='play';
 const mark=airborne?'<span class="lane25" style="bottom:'+(11+7.6*total)+'%;left:'+g.lo+'%;width:'+(g.hi-g.lo)+'%"><i style="width:'+200*g.gold/(g.hi-g.lo)+'%"></i></span>':'';
 const mover=airborne?'<span class="carrier25" aria-hidden="true"><span class="ribbon25"><i></i></span>'+sponge25(total,total===7)+'<span class="trail25"></span></span><span class="impact25">'+(d?.perfect?'✦':'')+'</span>':'';
 return '<button type="button" data-mini="0" class="cakeZone24" aria-label="轻触放下蛋糕"><span class="cloth25"></span><span class="plinth25"><i></i></span><span class="stack25">'+slices+'</span>'+mark+mover+'</button>'
}
function paintCake25(){
 const node=el(game24,'.carrier25');
 if(!node)return;
 const f=r.special,d=f.drop,adv=document.hidden||dial.open||conflict?0:Math.max(0,performance.now()-time);
 const u=K.cakeFrame(r,adv);
 // The transform is relative to one piece (30% × 10.2% of the stage).
 const tilt=lowMotion&&u.mode!=='slip'?0:u.angle,sy=lowMotion?1:u.scale;
 node.style.transform='translate3d('+((u.x-15)/.30)+'%,'+(-u.y/.102)+'%,0) rotate('+tilt+'deg) scale('+(2-sy)+','+sy+')';
 if(node.dataset.state!==u.mode)node.dataset.state=u.mode;
 if(u.mode==='swing'){
   node._sample=u.elapsed;
   const dir=Math.sign(u.v);
   const trail=el(node,'.trail25');trail.style.opacity=Math.min(1,Math.abs(u.v)/48);
   trail.style.transform=dir<0?'scaleX(-1)':'none'
 }
 if(u.mode==='land'||u.mode==='slip'){
   const mark=el(game24,'.lane25');if(mark)mark.hidden=true;
   const stack=el(game24,'.stack25');
   if(!lowMotion)stack.style.transform='rotate('+(Math.sin(u.q*Math.PI*2)*(1-u.q)*d.sign*(d.miss?2.3:d.perfect?.35:1.2))+'deg)';
   const burst=el(game24,'.impact25');
   burst.style.left=d.end+'%';burst.style.bottom=(11+f.layers.length*7.6)+'%';
   burst.style.opacity=lowMotion?0:Math.max(0,1-u.q*1.08);
   burst.style.transform='translate(-50%,-'+(u.q*95)+'%) scale('+(.7+u.q*.9)+')'
 }
}
function plates24(f){
 let list=f.list.map((id,i)=>{
   const served=i<f.step,lit=f.show<5?i===f.show:i===f.step;
   return '<span class="'+(lit?'lit24':'')+'">'+(served||i===f.show||f.peekUntil?dish(id):'<b>'+(i+1)+'</b>')+(served?tickIcon:'')+'</span>'
 }).join('');
 return '<div class="tickets24">'+list+'</div><div class="dishes24">'+f.dishes.map((id,i)=>'<button data-mini="'+i+'" '+(f.show<5?'disabled':'')+'>'+dish(id)+'<b>'+food[id]+'</b></button>').join('')+'</div>'
}
let motion24=0;
function animateCake24(){
 motion24=0;
 if(r.special?.kind!=='cake'||r.status!=='play'||!r.started||conflict)return;
 if(!document.hidden&&!dial.open){
   const d=r.special.drop;
   if(d&&d.age+performance.now()-time>=d.stop)tick();
   else paintCake25()
 }
 if(!motion24&&r.status==='play')motion24=requestAnimationFrame(animateCake24)
}
// Keep the nine hit targets mounted for the whole hunt. In particular, one
// finger must not remove the button or restart the animation under another.
const itemNames513={5:'瓶盖',10:'贝壳',30:'金橡果','-10':'方块',0:'空草丛'};
let meadow513=null;
function paintMeadow513(f,d,style){
 if(!meadow513||meadow513.round!==r||meadow513.field.parentNode!==game24){
   game24.dataset.kind='treasure';
   game24.style.setProperty('--bg24','url("'+asset(d.scene)+'")');
   game24.innerHTML='<button type="button" class="start24" data-mini="-1">开始寻宝 ›</button><div class="holes24">'+
     f.holes.map((_,i)=>'<button type="button" data-mini="'+i+'"></button>').join('')+'</div>';
   const field=el(game24,'.holes24');
   meadow513={round:r,field,start:el(game24,'.start24'),cells:Array.from(field.children),wave:null};
 }
 const view=meadow513;
 if(view.wear!==s.wear[d.hero]||!view.mission){
   host24.innerHTML=guest(d.hero,s.wear[d.hero])+'<div style="--wash:'+style.tint+';--color:'+style.color+'"><b></b><span>美琪 · 橡果草地　'+coins(0)+'</span></div>';
   view.wear=s.wear[d.hero];view.mission=el(host24,'b');view.amount=el(host24,'.coin').lastChild
 }
 text43(view.mission,mission24());
 text43(view.amount,K.treasurePay28(f));
 view.start.hidden=!!r.started;
 const fresh=view.wave!==f.holes;
 view.wave=f.holes;
 view.cells.forEach((cell,i)=>{
   const n=f.holes[i];
   if(cell._points513===n&&(!n||!fresh))return;
   cell._points513=n;
   label43(cell,itemNames513[n]);
   cell.innerHTML=treasure24(n)
 })
}

// A native click can be omitted after a slight finger movement or a second
// contact. Resolve each new finger once, with no primary-only filter or lock.
function hunting513(){
 return r.special?.kind==='treasure'&&r.started&&r.status==='play'&&
   !document.hidden&&!dial.open&&!conflict&&!r.interruption&&!finishLock
}
function collect513(target){
 const cell=target?.closest?.('.holes24 button[data-mini]');
 if(!cell||cell.parentNode!==meadow513?.field||!game24.contains(cell)||!hunting513())return;
 const i=Number(cell.dataset.mini);
 if(meadow513.wave===r.special.holes&&r.special.holes[i])act24(i)
}
if(window.PointerEvent){
 game24.addEventListener('pointerdown',e=>{
   if(e.button!==0||!hunting513())return;
   if(e.cancelable)e.preventDefault();
   collect513(e.target)
 })
}else{
 game24.addEventListener('touchstart',e=>{
   if(!hunting513())return;
   if(e.cancelable)e.preventDefault();
   const turn=r,wave=r.special.holes;
   for(const contact of Array.from(e.changedTouches)){
     if(r!==turn||r.special?.holes!==wave||!hunting513())break;
     collect513(hit(contact))
   }
 },{passive:false})
}

function update24(){
 const f=r.special,k=f?.kind,mini=K.isMini(r),button=$('supply');
 $('studio').classList.toggle('mini24',mini);
 text43(el(button,'b'),!mini?'取食材':!r.started?'玩法':k==='cake'?(f.drop?'落下中':'放蛋糕'):k==='night'?(f.peek?'偷看':'看过啦'):K.canCash24(r)?'收工':'玩法');
 button.classList.toggle('mode24',mini);
 const disabled43=!!(mini&&r.started&&(k==='night'&&(!f.peek||f.show<5)||k==='cake'&&f.drop));
 if(button.disabled!==disabled43)button.disabled=disabled43;
 if(k!=='treasure')meadow513=null;
 if(!mini){if(game24.firstChild||host24.firstChild)game24.innerHTML=host24.innerHTML='';return}
 const d=props24[k],style=shifts[k];
 if(k==='treasure')return paintMeadow513(f,d,style);
 host24.innerHTML=guest(d.hero,s.wear[d.hero])+'<div style="--wash:'+style.tint+';--color:'+style.color+'"><b>'+mission24()+'</b><span>'+(k==='night'?'小兰 · 深夜菜单':k==='cake'?'丝丝 · 草莓千层':'美琪 · 橡果草地')+'　'+(k==='night'?'✦':coins(k==='treasure'?K.treasurePay28(f):f.score))+'</span></div>';
 game24.dataset.kind=k;
 game24.style.setProperty('--bg24','url("'+asset(d.scene)+'")');
 game24.innerHTML=(!r.started?'<button class="start24" data-mini="-1">'+(k==='cake'?'开始叠蛋糕':k==='night'?'开始记单':'开始寻宝')+' ›</button>':'')+(k==='cake'?tower24(f):plates24(f));
 if(k==='cake')paintCake25();
 if(k==='cake'&&r.started&&!motion24)motion24=requestAnimationFrame(animateCake24)
}
function settle24(){
 stopDrag();selected=-1;resetBanner();
 if(r.status==='won'){track('event24');queueBoard();play([523,659,784,1046],.1)}
 else {track('lost');play([392,330,262],.16)}
 save();render();result()
}
function act24(i,shown){
 const prior=r.special?.holes;
 if(r.special?.drop||!canAct()||(i>=0&&prior&&prior!==r.special?.holes))return;
 const f=r.special;
 if(i===-2&&K.cash24(s))return settle24();
 const ans=K.miniAct(s,i,shown);if(!ans)return;
 if(r.status!=='play')return settle24();
 if(ans.released){resetBanner();update24();hint();save();return}
 if(ans.points&&f.kind==='treasure'){
   const tile=game24.querySelector('[data-mini="'+i+'"]');
   if(tile&&!lowMotion){
     const rect=tile.getBoundingClientRect(),note=document.createElement('b');
     note.className='point24';note.style.cssText='left:'+(rect.x+rect.width*.5)+'px;top:'+(rect.y+rect.height*.35)+'px;color:'+(ans.bad?'#b43c4e':'#216446');
     note.textContent=(ans.bad?'':'+')+ans.points;$('fx').appendChild(note);setTimeout(()=>note.remove(),560)
   }
 }
 render();save();if(ans.msg)banner(ans.msg,950);
 play(ans.bad?[330,262]:ans.points>=30?[784,1046,1319]:[659,880],.065)
}
// Sample the painted swing time (both position and velocity) on touch-down.
function touchCake24(e){
 if(e.button!==0||!e.isPrimary||r.special?.kind!=='cake'||!r.started||r.status!=='play')return;
 const top=el(game24,'.carrier25');if(!top||r.special.drop)return;
 e.preventDefault();act24(0,top._sample)
}
game24.addEventListener('pointerdown',touchCake24);
$('supply').addEventListener('pointerdown',touchCake24);
function alreadyDropped24(e){
 return window.PointerEvent&&r.special?.kind==='cake'&&r.started&&(e.pointerType||e.detail>0)
}
game24.addEventListener('click',e=>{
 if(alreadyDropped24(e))return;
 const b=e.target.closest('button[data-mini]');
 if(!b||!K.isMini(r))return;
 if(r.special.kind==='treasure'&&b.closest('.holes24')){
   // Ignore the synthetic click even if the original button now holds a new prize.
   // Keyboard and assistive activation have no physical pointer or click count.
   if(e.pointerType||e.detail>0&&(window.PointerEvent||e.sourceCapabilities?.firesTouchEvents))return;
   return collect513(b)
 }
 act24(+b.dataset.mini)
});
function loss24(){
 const f=r.special;
 if(f?.kind==='cake')return '<div class="hero cream24">'+guest(2)+'</div>'+line((f.lives?'时间到':'掉落了三次')+' · 叠好 '+f.layers.length+' 层 · 正中 '+f.perfect+' 次','tip')+line('落差大时提早放，快到塔顶时晚一点。');
 if(f?.kind==='night')return '<div class="hero">'+guest(0)+'</div>'+line('记对了 '+f.step+' 份订单。','tip')+line('小兰「要不我帮你吃了，你就不用记了。」');
 if(f?.kind==='treasure')return '<div class="hero">'+guest(1)+'</div>'+line('收集了 '+f.score+' / 100 分。','tip')+line('美琪「再找找，肯定还有一颗！」');
 if(f?.served!=null)return '<div class="hero">'+guest(0)+'</div>'+line('已上菜 '+f.served+' / 5 份。','tip')+line('把相同食材合成，客人会自动补单。');
 return ''
}
const frost16='<svg class="frost16" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M15 9 72 4 95 19 96 79 83 94 20 96 5 83 4 30Z" fill="#86e3ff44" stroke="#49a4da" stroke-width="3"/><path fill="#c1f6ffb5" stroke="#f2ffff" stroke-width="2" d="m6 30 9-20 57-4 21 14-18 7-52 1Zm0 0 17-2-2 45-14 9Zm1 52 14-9 53 5 10 14-64 2Zm69-55 17-7 1 58-20 1Z"/><path d="m14 34 16-17m-5 24 20-21m18 61 23-25" stroke-linecap="round" stroke="#fff" stroke-width="4" opacity=".87"/><circle cx="79" cy="21" r="16" fill="#438fce" stroke="white" stroke-width="2"/><path d="M79 10v22M69 15l20 12M69 27l20-12m-14-3 4 4 4-4m-8 18 4-4 4 4" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>';
const puddle16='<svg class="pond16" viewBox="0 0 100 100" aria-hidden="true"><path fill="#64cafa" stroke="#438abd" stroke-width="3" d="M19 50C0 45 11 28 31 31 46 17 62 20 69 35 93 31 104 53 85 60 103 71 79 87 56 79 39 92 16 82 18 69 4 67 1 56 19 50Z"/><path d="M20 45Q17 35 34 36M63 75Q80 79 83 69M46 78l-9 2" fill="none" stroke="#e5ffff" stroke-width="4" stroke-linecap="round"/><g fill="none" stroke="#fff"><ellipse class="ripple16" cx="49" cy="55" rx="26" ry="11" stroke-width="3"/><ellipse cx="49" cy="54" rx="12" ry="5" stroke-width="2"/></g><path fill="#289fe9" d="M50 11C47 23 29 38 50 43 72 39 53 21 50 11Z" stroke="#efffff" stroke-width="3"/><path d="m45 34 1-4" stroke="white" stroke-width="4" stroke-linecap="round"/></svg>';
function shiftCard(){
 if(!r.special)return help();
 const f=r.special,k=f.kind,d=shifts[k];
 const info=K.isGem(r.n)&&!s.best[r.n]?' · 首通 +5 钻石':'';
 const body='<article class="card16" style="--ink16:'+d.color+';--wash16:'+d.tint+'">'+
 '<div class="pic16">'+cover24(k)+'<i>✦</i><i>✦</i><i>✦</i></div>'+
 '<h3>'+d.name+'</h3><p class="voice16">'+d.say+'</p><p class="rule16">'+d.rule+'</p>'+
 '<small>'+(r.started?'剩余 '+Math.ceil(r.left/1000)+' 秒 · 已暂停':'动手后开始计时 · '+K.eventSeconds(r)+' 秒')+info+'</small></article>';
 panel('shift16','第 '+(r.n+1)+' 关 · 特殊营业',body,row(button('玩法','help','soft'),button(r.started?'继续营业':'开门营业','exit')));
 if(modal==='shift16')play(d.tune,.095,.038)
}
function shiftBrand(){
 const link=$('brand'),k=r.special?.kind||'';
 if((link.dataset.shift||'')===k)return;
 link.dataset.shift=k;
 const d=shifts[k];link.classList.toggle('event16',!!k);
 const caption=el(link,'span');
 if(d)caption.replaceChildren(d.name.slice(0,d.name.length>5?3:2),document.createElement('wbr'),d.name.slice(d.name.length>5?3:2));
 else caption.replaceChildren('甜心',document.createElement('wbr'),'魔法厨房');
 link.setAttribute('aria-label',d?d.name+'，查看特殊营业规则':'甜心魔法厨房，查看玩法');
 link.style.setProperty('--ink16',d?d.color:'');
 link.style.setProperty('--wash16',d?d.tint:'');
 if(d)grid.dataset.shift=k;else delete grid.dataset.shift;
}
function shiftIntro(){
 if(!r.special||r.special.seen||r.started||r.status!=='play')return;
 shiftCard()
}
function shiftEffect(a){
 if(!a.fx||lowMotion)return;
 const k=r.special.kind,d=shifts[k];
 for(const i of a.fx){
   const box=boardGeometry45()?.rects[i];if(!box)continue;
   const star=document.createElement('span');star.className='shiftFx16';
   star.textContent=k==='ice'?'✧':k==='rain'?'◌':k==='ghost'?'噗':'+1';
   star.style.cssText='color:'+d.color+';left:'+(box.x+box.width/2)+'px;top:'+(box.y+box.height/2)+'px;font-size:'+Math.min(35,box.width*.45)+'px';
   $('fx').appendChild(star);
   star.animate([{opacity:0,transform:'translate(-50%,-30%) scale(.4)'},{opacity:1,transform:'translate(-50%,-75%) scale(1.1)',offset:.25},{opacity:0,transform:'translate(-50%,-165%) scale(.95)'}],{duration:760,easing:'ease-out'}).onfinish=()=>star.remove()
 }
}
function shiftCalendar(n,name){
 if(K.replayAt(s,n)&&(K.isShift(n)||K.isFair(n)))return '普通重玩';
 const day=K.isFair(n)?'精灵奖励关':n%100===0&&n>0?K.menuAt(n).title:name;
 if(!K.isShift(n))return day;
 const k=(s.best[n]||n===r.n)?K.shiftAt(s,n):'';
 return '<em class="tag16">'+(k?shifts[k].name:'特殊营业')+'</em>'+(K.isFair(n)?'<br>精灵奖励关':'')
}
const tiles45=Array.from(grid.children,node=>({node})),diners45=Array.from(parties.children,btn=>({btn,av:el(btn,'.avatar'),bubble:el(btn,'.wish')}));
const cell=i=>tiles45[i]?.node, ready=n=>K.plateIndex(r,r.orders[K.order(r,n)])>=0;
// The same image node can follow a dish through swaps, hints and ready states.
function setDish45(img,v){
 const url=asset(K.foodKey(r.n,v));
 if(img.getAttribute('src')!==url){img.alt=food[v];img.src=url}
}
function paintGuests(){
 for(let n=0;n<3;n++){
  const patron=diners45[n],{btn,av,bubble}=patron,j=K.order(r,n),id=r.orders[j];
  const done=j<0,ok=!done&&K.plateIndex(r,id)>=0,slot=s.wear[n],grade=K.frame(s,K.id(n,slot));
  if(patron.slot!==slot||patron.grade!==grade){
    grade43(btn,grade);
    av.classList.toggle('secret30',K.rarity(n,slot)===4);
    if(patron.slot!==slot)av.src=asset('p'+n+'-'+slot);
    patron.slot=slot;patron.grade=grade
  }
  if(patron.food===food&&patron.id===id&&patron.ok===ok)continue;
  patron.food=food;patron.id=id;patron.ok=ok;
  const label=names[n]+(done?' 吃饱了':(ok?' 上菜 ':' 查看做法 ')+food[id]);
  btn.className='customer'+(done?' done':ok?' ready':'');
  label43(btn,label);
  if(done)bubble.innerHTML='<strong>♥</strong><b>好吃</b>';
  else{
    if(!bubble.firstChild||bubble.firstChild.tagName!=='IMG')bubble.innerHTML='<img alt="" draggable="false"><b></b>';
    setDish45(bubble.firstChild,id);text43(bubble.lastChild,ok?'上菜':food[id])
  }
 }
}
function boardIcon45(svg){
 const box=document.createElement('div');box.innerHTML=svg;return box.firstChild
}
const flower45=boardIcon45(blossom),check45=boardIcon45(tickIcon);
function only45(node,child){
 if(node.replaceChildren)node.replaceChildren(child);
 else{node.textContent='';node.appendChild(child)}
}
function plate45(tile,v,ok){
 const node=tile.node;
 if(v===null){
   if(!tile.flower)tile.flower=flower45.cloneNode(true);
   only45(node,tile.flower);return
 }
 if(!tile.img){
   tile.img=new Image();tile.img.draggable=false
 }
 const img=tile.img;
 if(img.getAttribute('src')!==asset(K.foodKey(r.n,v))){
   clearTimeout(tile.popTimer);img.classList.remove('pop43');
   setDish45(img,v)
 }
 if(node.firstChild!==img)only45(node,img);
 if(ok){
   if(!tile.check)tile.check=check45.cloneNode(true);
   if(tile.check.parentNode!==node)node.appendChild(tile.check)
 }else if(tile.check?.parentNode===node)tile.check.remove()
}
function paintBoard(){
 const wishes=K.wants(r),sel=r.board[selected],teaching=r.n===0&&!r.merges&&r.board[0]===0&&r.board[1]===0&&selected<0;
 r.board.forEach((v,i)=>{
   const tile=tiles45[i],node=tile.node,ghost=v===G,fake=ghost&&r.mode==='bun',treat=ghost&&r.mode==='gift'&&r.merges;
   const ice=K.iced(r,i),wet=K.wet(r,i);
   const ok=!ice&&wishes.includes(v);let cl='cell'+(wet?' wet16':ice?' ice16':v===null?' empty':fake?' bait':ok?' serve':'');
   let label=wet?'积水，在上下左右合成清除':ice?'冰封的'+food[v]+'，用相同食材解冻':v===null?'空位':ghost&&r.special?'方块，碰另一只就会一起飘走':ghost?(fake?'眨眼的'+food[4]:treat?'方块送的礼物':'方块 · '+pranks[r.mode][0]):food[v]+(ok?'，可上菜':'');
   const actor=ghost&&r.special?.trio?.find(t=>t.i===i&&!t.done);
   if(actor){label=['红方块 · 偷吃','蓝方块 · 换位','黄方块 · 伪装'][actor.c]+(actor.hidden?'藏好了':'');cl+=' actor24 a24'+actor.c}
   if(r.special?.warn===i)cl+=' warn24';
   if(i===selected)cl+=' chosen';
   else if(v!==null&&sel===v&&(v!==G&&v%4<3||v===G&&r.special))cl+=' match';
   else if(teaching&&i<2)cl+=' teach';
   const grade=ghost&&!fake?K.frame(s,K.id(3,s.wear[3])):0;
   if(grade!==tile.grade){grade43(node,grade);tile.grade=grade}
   if(ghost&&!fake&&!actor?.hidden){
    cl+=' ha45';if(K.rarity(3,s.wear[3])===4)cl+=' secret30'
   }
   const tag=label+(ghost?'|'+s.wear[3]+'|'+(actor?.disguise??''):'');
   if(tile.token!==tag||tile.food!==food||tile.value!==v){
    label43(node,label);tile.token=tag;tile.food=food;tile.value=v;
    if(!ghost&&!wet&&!ice)plate45(tile,v,ok);
    else node.innerHTML=actor?(actor.hidden?dish(actor.disguise):guest(3,s.wear[3],'ghost'))+'<b class="tag24">'+(actor.hidden?'？':['偷吃','换位','伪装'][actor.c])+'</b>':wet?puddle16:ice?dish(v)+frost16:fake?dish(4):guest(3,s.wear[3],'ghost')+(treat?ic(2,'treat'):'')
   }
   if(drag?.pic){if(drag.node===node)cl+=' dragging';else if(drag.over===node)cl+=' drop'}
   if(node.className!==cl)node.className=cl;
   const pressed=i===selected;
   if(tile.pressed!==pressed){node.setAttribute('aria-pressed',String(pressed));tile.pressed=pressed}
 });
}
const meter45=el($('bar'),'i'),secondary45=$('seconds'),timer45=$('timer');
let drawnAt45=-Infinity,lastRound45;
function clock(){
 const sec=Math.ceil(r.left/1000),low=K.isMini(r)||r.special?.served!=null?r.left<=5000:!K.canPerfect(r);
 // Physics keeps exact elapsed time. Let CSS interpolate the timer between ticks.
 if(r===lastRound45&&Math.abs(r.left-drawnAt45)<90&&r.left>0&&sec===Math.ceil(drawnAt45/1000)&&timer45.classList.contains('low')===low)return;
 drawnAt45=r.left;lastRound45=r;
 text43(secondary45,sec+'s');
 timer45.classList.toggle('low',low);meter45.style.transform='scaleX('+Math.min(1,r.left/(K.eventSeconds(r)*1000))+')';
}
let lastHint43;
function hint43(html){if(lastHint43!==html){$('hint').innerHTML=html;lastHint43=html}}
function hint(){
 if(K.isMini(r)){hint43(tips24());return}
 let v=r.board[selected],txt='',d=K.wants(r).find(id=>K.plateIndex(r,id)>=0),q=K.wants(r).some(id=>K.deficit(r,id)>0);
 $('supply').classList.toggle('needed',q&&d===undefined);
 if(r.status!=='play')txt='<button class="mini good" data-h="end">查看本关结果</button>';
 else if(notice)txt=notice;
 else if(K.iced(r,selected))txt=dish(v)+'<strong>冰封中</strong>　用相同食材合成解冻';
 else if(v===G&&r.special)txt=r.board.filter(x=>x===G).length>1?'碰另一只方块，击掌飘走！':'只剩一只啦，避开它就好';
 else if(v===G)txt='方块会偷吃！拖到空位就安全了';
 else if(v!=null){
   const dest=K.guestFor(r,v);
   txt=dish(v)+'<b>'+food[v]+'</b>'+(dest>=0?'<button class="mini good" data-h="serve">上菜</button>':v%4===3?'已经满级':'<span>再合一份得</span>'+dish(v+1))+'<button class="mini sub" data-h="bin">撤下</button>';
 }else if(r.special?.served!=null)txt='<b>'+r.special.score+' 枚</b>　'+(K.canCash24(r)?'继续加单或 <button class="mini good" data-h="cash24">收工</button>':'还差 '+(5-r.special.served)+' 份过关');
 else if(r.special?.trio?.some(o=>!o.done))txt='点方块抓住它！已抓 '+r.special.caught+' 只';
 else if(d!==undefined)txt='<strong>做好啦！</strong>上滑出餐，或点'+names[K.guestFor(r,d)]+'上菜';
 else if(r.n===0&&!r.merges&&r.board.filter(v=>v===0).length>=2)txt='依次点两颗<strong>草莓</strong>，或把它们拖到一起';
 else if(!r.started&&r.replay)txt='普通重玩 · 仅得过关和速度金币';
 else if(r.board.includes(G)&&r.mode==='gift'&&r.merges)txt='点一下<strong>方块</strong>，收下它送的菜';
 else if(r.mode==='bun'&&r.board.includes(G))txt='有个'+food[4]+'在眨眼，点它抓住方块！';
 else if(!r.started&&r.special)txt='<strong>'+shifts[r.special.kind].tip+'</strong>';
 else if(!r.started&&K.isGem(r.n))txt=K.isFair(r.n)&&!s.best[r.n]?'挑战关 · 首通得 5 钻石＋精灵奖励关':s.best[r.n]?'钻石挑战 · 本关已领过钻石':'钻石挑战 · 55 秒，首通得 5 钻石';
 else if(!r.started&&['judge','sneeze','gift'].includes(r.mode))txt=r.mode==='judge'?'方块监工 · 8 秒内合成 3 次赶走它':r.mode==='gift'?'方块带了礼物，先合成一次吧':'方块要打喷嚏了，小心食材换位置！';
 else if(!K.room(r))txt='案板满啦！选中多余的食物可以撤下';
 else if(q)txt='食材不够啦，点下方<strong>取食材</strong>补货';
 else if(!r.started)txt='合成相同食材，点客人查看做法';
 else txt='两个一样的合在一起，点客人看做法';
 hint43(txt);
}
function wallet(){
 updateGems();
 text43($('gold'),s.coins);$('gacha').classList.toggle('new',s.coins>=K.DEAL);
}
let mapLevel43=-1;
function render(){
 shiftBrand();signal();wallet();update24();if(!K.isMini(r)){paintGuests();paintBoard()}clock();hint();
 if(mapLevel43!==r.n){
   mapLevel43=r.n;$('level').classList.toggle('diamondDay',K.isGem(r.n));
   $('map').innerHTML=(K.isGem(r.n)?crystal:'')+'第 '+(r.n+1)+' 关'
 }
 text43(el($('num'),'span'),meter24()||K.count(r)+' / '+r.orders.length);
}
function paintMove45(){
 // A normal board action can't change currency, unlocks or the round title.
 // The achievement tracker calls signal() when a medal actually changes.
 if(r.special||r.status!=='play')return render();
 paintGuests();paintBoard();hint()
}
function tick(input45=false){
 const now=performance.now(),ms=now-time;time=now;
 if(conflict||dial.open||r.interruption||document.hidden||r.status!=='play'||!r.started)return;
 const last=Math.ceil(r.left/1000),f=r.special;
 const cols=f?.kind==='ice'?(boardGeometry45()?.cols||4):4;
 const change=K.eventStep(s,ms,cols);clock();
 if(r.status==='won'||r.status==='lost'&&(K.isMini(r)||f?.served!=null))return settle24();
 if(change&&r.status==='play'){
   if(f?.trio){selected=-1;stopDrag()}
   render();if(change.msg)banner(change.msg,change.cake?925:1450);
   if(change.cake){save();play(change.bad?[330,262]:change.perfect?[784,1046,1319]:[659,880],.065)}
 }
 if(r.status==='lost'){track('lost');selected=-1;stopDrag();save();render();play([392,330,262],.16);result()}
 else{
   if(r.left<=5000&&last!==Math.ceil(r.left/1000))play([435]);
   if(!input45&&now-lastWrite>1000&&(!drag||now-lastWrite>1750))save()
 }
}
setInterval(tick,125);
let dailyStamp=Date.now();
function rewardTime(){
 const now=Date.now(),delta=Math.max(0,Math.min(2050,now-dailyStamp));dailyStamp=now;
 if(conflict||document.hidden)return;
 rank35.step();gardenTick(now);bakes37.step();daily42.step();
 const add=K.daily(s,now,delta);
 const eligible=!M.x.late24&&s.daily.online24>=1800000&&new Date(now+28800000).getUTCHours()===2;
 if(M.h.day!==s.daily.day||add||eligible){const dayFlip=M.h.day!==s.daily.day;track('day');if(eligible){save();queueBoard()}if(dayFlip&&modal==='ranks')boardOpen(boardMode)}
 if(add){
  save();wallet();if(modal==='draw')gacha();if(modal==='bank')bank();
  if(dial.open)panelToast('今日奖励 +'+add+' 金币');else banner('今日奖励 +'+add+' 金币')
 }else if(!drag&&now%5000<1000&&performance.now()-lastWrite>900)save();
 const msg=el(sheet,'.daily');if(msg)msg.textContent=dailyText();
}
setInterval(rewardTime,1000);
function start(n){
 if(!K.unlocked(s,n))return; K.ensure(n);
 track('new',{abandon:r.status==='play'&&r.started});selected=-1;resetBanner();stopDrag();finishLock=false;closePanel();r=K.begin(s,n);syncMenu();time=performance.now();render();save();play([392,523,659]);
 if(r.replay)toast('普通重玩 · 仅得过关和速度金币',1800);
 else if(r.special)shiftIntro();
 else if(n>0&&n%100===0)toast('换菜单啦 · '+K.menuAt(n).title,1600);
}
function canAct(){tick(true);return !conflict&&!dial.open&&!r.interruption&&r.status==='play'&&!finishLock}
function supply(id){
 if(K.isMini(r)){
   if(!r.started)return shiftCard();
   if(r.special.kind==='treasure')return K.canCash24(r)?act24(-2):shiftCard();
   return act24(r.special.kind==='cake'?0:-1)
 }
 if(!canAct())return;
 selected=-1;resetBanner();let slots=K.stock(r,id);if(slots.length)track('supply',{fromRecipe:id!==undefined,slots,cols:boardGeometry45()?.cols||4});
 paintMove45();save();slots.forEach(i=>pop(el(cell(i),'img')));
 if(!slots.length)banner('案板满啦！点多余的食物，再点撤下');else play([392,523]);
}
function serve(n,src,air=false,button46=false){
 if(!canAct())return;
 if(K.order(r,n)<0){banner(names[n]+'已经吃饱啦');return}
 if(!ready(n))return recipe(n);
 const first=!r.replay&&!K.replayAt(s,r.n),ans=K.tryServe(s,n,src,air);
 if(!ans)return;
 if(ans.pending){r.interruption.button46=button46;return openMischief()}
 recordServing(ans,air,first,button46);showServing(ans);
}
function recordServing({id,n,p,tip},air,first,button46=false,back46=false){
 track('serve',{id,n,p,air,first,button46,back46,guarded:!!tip,cols:boardGeometry45()?.cols||4});if(r.status==='won')queueBoard();
 selected=-1;resetBanner();save();serveVoice.sound(n)
}
function showServing({id,p,n,tip}){
 if(!lowMotion)fly(id,p,n);
 render();play([659,784,988]);
 if(tip&&r.status==='play')banner('护住啦！通关再加 '+tip+' 金币',1400);
 if(r.special?.served!=null&&r.status==='play'){
   const f=r.special;
   if(f.served===10)banner('接下来每份 +10，24 份拿满奖！',950)
 }
 const turn=r;
 setTimeout(()=>{if(turn!==r)return;burst(parties.children[n],true);pop(el(parties.children[n],'.avatar'))},280);
 if(r.status==='won'){
   finishLock=true;setTimeout(()=>{if(turn!==r)return;finishLock=false;play([523,659,784,1046],.1);if(!dial.open)result()},600)
 }
}
// The plate stays on its tile until the player commits a single choice.
function openMischief(){
 const turn=r,q=turn.interruption;
 if(!q||conflict)return;
 selected=-1;resetBanner();
 const lines=['我就闻一下嘛！','就一小口！','这盘给我吧！'];
 const stage='<div class="snatchStage">'+
   '<div class="snatchTable"></div>'+guest(3,s.wear[3],'snatchGhost')+
   '<span class="snatchLine">'+lines[q.n]+'</span>'+
   '<div class="snatchDish">'+dish(q.id)+'</div>'+
   '<span class="snatchStars" aria-hidden="true">✦</span></div>';
 const copy='<div class="snatchTalk" aria-live="polite"><b id="guardTitle">指针进入绿区时，点下方按钮</b>'+
   '<span id="guardExplain">护住'+food[q.id]+'，通关 '+coins('+'+K.guardCoins)+'，按错要重做</span></div>';
 const control='<div id="guardControls">'+
   '<span class="guardFrame" aria-hidden="true"><span id="guardRail">'+
   '<span id="guardZone" style="left:'+q.lo*100+'%;width:'+(q.hi-q.lo)*100+'%">'+tickIcon+'</span>'+
   '<span id="guardNeedle"><i></i></span></span></span>'+
   '<button type="button" id="guardPress" class="btn" aria-describedby="guardTitle guardExplain">点一下上菜</button></div>'+
   '<div class="guardTime">'+ic(7)+'关卡计时已暂停</div>';
 panel('mischief','方块捣乱',stage+copy+control,'',true);
 const controls=$('guardControls'),btn=$('guardPress'),needle=$('guardNeedle');
 if(!btn||conflict)return;
 play([440,622,784,587],.092,.045);
 let pos=0,last=0,elapsed=0,resolved=false,frame,back46=false;
 // Movement and scoring share the last painted coordinate, not a later click timestamp.
 function slide(now){
   if(resolved||conflict||turn!==r||modal!=='mischief'||!dial.open)return;
   if(last&&!document.hidden)elapsed+=Math.max(0,Math.min(55,now-last));
   last=now;
   const phase=(Math.max(0,elapsed-250)/(lowMotion?2100:1600))%2;
   back46=phase>1;pos=phase<=1?phase:2-phase;
   needle.style.transform='translate3d('+(100*pos)+'%,0,0)';
   const inside=pos>=q.lo&&pos<=q.hi;
   if(controls.classList.contains('inGreen')!==inside){
     controls.classList.toggle('inGreen',inside);
     btn.textContent=inside?'现在上菜！':'点一下上菜';
   }
   frame=requestAnimationFrame(slide)
 }
 function commit(e){
   if((e.type==='pointerdown'&&e.isPrimary===false)||e.button>0)return;
   // Ignore touches retargeted from the gap or a rounded corner. Keyboard
   // and assistive activation of the native button need no coordinates.
   if((e.type==='pointerdown'||e.detail>0)&&!btn.contains(hit(e)))return;
   e.preventDefault();e.stopPropagation();
   if(resolved||elapsed<245||conflict||document.hidden||turn!==r||modal!=='mischief'||q!==r.interruption)return;
   const first=!r.replay&&!K.replayAt(s,r.n),ans=K.resolveGuard(s,pos);
   if(!ans)return;
   resolved=true;cancelAnimationFrame(frame);
   btn.disabled=true;
   sheet.classList.add(ans.miss?'dishLost':'dishSafe');
   if(!ans.miss){
     recordServing(ans,ans.air,first,q.button46,back46);wallet();
     $('guardTitle').textContent='稳稳接住！';
     $('guardExplain').textContent=names[q.n]+'吃到了'+food[q.id];
     btn.innerHTML='通关加奖 '+coins('+'+ans.tip);
     el(sheet,'.snatchLine').textContent='诶？我的呢？';
     play([659,830,988,1319,1568],.07,.05)
   }else{
     track('miss46',{p:q.p,cols:boardGeometry45()?.cols||4});save();
     $('guardTitle').textContent='被方块抢走啦！';
     $('guardExplain').textContent=names[q.n]+'还在等，重做一份'+food[q.id]+'吧';
     btn.textContent='这道菜报废了';
     el(sheet,'.snatchLine').textContent='嗝……';
     play([523,415,311,220],.09,.047)
   }
   setTimeout(()=>{
     if(conflict||r!==turn||modal!=='mischief')return;
     closePanel();
     if(!ans.miss)showServing(ans);
     else{
       render();
       const item=food[q.id];
       if(K.deficit(r,q.id)>0){
         banner('重做'+item+' <button class="mini good" data-h="remake" data-dish="'+q.id+'">补食材</button>',3100);
       }else banner('再给'+names[q.n]+'做一份'+item+'吧！',2000);
       pop(parties.children[q.n])
     }
     if(document.hidden&&r.status==='play')pause()
   },ans.miss?1080:770)
 }
 if(window.PointerEvent)btn.addEventListener('pointerdown',commit);
 else{
   // Older webviews may redirect a tap just outside a button into a click.
   // Cancel that synthetic mouse event, and use the actual touch position.
   controls.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
   btn.addEventListener('touchstart',e=>{
     if(e.touches.length===1&&btn.contains(hit(e.touches[0])))commit(e)
   },{passive:false})
 }
 btn.addEventListener('click',e=>{if(!window.PointerEvent||e.detail===0)commit(e)});
 frame=requestAnimationFrame(slide)
}

function combine(a,b,drag46=false){
 if(!canAct())return;
 const food=r.board[a]===G?r.board[b]:r.board[a],ready=K.guestFor(r,food)>=0,prev=r.pranked;
 const cols=boardGeometry45()?.cols||4;
 const ans=K.move(r,a,b,cols);
 if(ans?.kind==='bite')track('bite',{food,ready,j:a,b,cols});
 else if(ans?.kind==='merge')track('merge',{trigger:!prev&&r.pranked,j:a,b,cols,drag:drag46,lucky:ans.lucky});
 else if(ans?.kind==='move')track('move46',{j:a,b,cols});
 selected=-1;resetBanner();paintMove45();save();if(!ans)return;
 if(ans.msg)banner(ans.msg,r.special?1450:2350);
 shiftEffect(ans);
 if(ans.kind==='boo'){play([784,440,659,330],.08);return}
 if(ans.kind==='merge'&&ans.fx){burst(cell(b));pop(el(cell(b),'img'));mergeTone47(shifts[r.special.kind].tune,.064);return}
 if(ans.kind==='merge'){burst(cell(b));pop(el(cell(b),'img'));mergeTone47(K.guestFor(r,r.board[b])>=0?[523,659,784,1046]:[520,660],.063)}
 else if(ans.kind==='bite'){pop(cell(ans.at));play([784,523,247])}
 else tapTone47([392])
}
function tap(i){
 if(!canAct())return;
 const v=r.board[i],a=selected;resetBanner();
 if(v===G&&r.special?.trio){
   const text=K.catch24(r,i);if(!text)return;track('caught46',{p:i});
   selected=-1;render();save();burst(cell(i));play([659,988,1319]);banner(text,1400);return
 }
 if(K.wet(r,i)){banner('在积水上下左右合成就能擦干');return}
 if(a===i){selected=-1}
 else if(a>=0&&(v===null||v===r.board[a]||v===G||r.board[a]===G))return combine(a,i);
 else if(v===G){
    let info=K.trick(r,i);
    if(info){track('trick',{p:i,cols:boardGeometry45()?.cols||4});selected=-1;burst(cell(i));play([659,830,988]);save();banner(info)}
    else{selected=i;tapTone47([292,247])}
 }else{selected=v===null?-1:i;if(selected>=0)tapTone47([494])}
 if(v===G)render();else{paintBoard();hint()}
}
function hit(e){return document.elementFromPoint(e.clientX,e.clientY)}
// Only the moving preview uses cached geometry. The release hit-test is always live.
// A settled layout is shared by shifts, flying plates and the next drag.
let geometry45=null;
const dragImage45=new Image();
dragImage45.className='dragpic';dragImage45.draggable=false;dragImage45.alt='';
function invalidate45(){geometry45=null}
function boardGeometry45(){
 if(geometry45)return geometry45;
 const board=grid.getBoundingClientRect();
 if(!board.width||!board.height)return null;
 const rects=tiles45.map(({node})=>node.getBoundingClientRect());
 const cols=rects[4].top>rects[0].bottom?4:5;
 const avatars=diners45.map(({av})=>av.getBoundingClientRect());
 return geometry45={rects,cols,top:board.top,avatars}
}
if(typeof ResizeObserver==='function'){
 const resize45=new ResizeObserver(()=>{invalidate45();if(!document.hidden)boardGeometry45()});
 resize45.observe(grid);resize45.observe(parties)
}
window.addEventListener('resize',invalidate45);
window.addEventListener('pageshow',invalidate45);
window.visualViewport?.addEventListener('resize',invalidate45);
function dragOver45(x,y){
 const rects=boardGeometry45()?.rects;
 if(rects)for(let i=0;i<rects.length;i++){
  const q=rects[i];
  if(y>=q.top&&y<q.bottom&&x>=q.left&&x<q.right)return cell(i)
 }
 return null
}
function stopDrag(){
 if(!drag)return;
 const d=drag;drag=null;
 if(d.pic){d.pic.remove();d.node.classList.remove('dragging')}
 if(d.over&&d.over!==d.node)d.over.classList.remove('drop');
 if(grid.hasPointerCapture&&grid.hasPointerCapture(d.id))grid.releasePointerCapture(d.id)
}
grid.addEventListener('pointerdown',e=>{
 const c=e.target.closest('.cell');
 if(!c||e.button!==0||e.isPrimary===false||drag||!canAct())return;
 e.preventDefault();
 const i=+c.dataset.index;drag={i,node:c,id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now()};
 try{if(grid.setPointerCapture)grid.setPointerCapture(e.pointerId)}catch{}
});
// Move the same composited picture immediately. No per-move layout reads or queued frames.
grid.addEventListener('pointermove',e=>{
 const d=drag;if(!d||d.id!==e.pointerId||r.board[d.i]===null)return;
 const x=e.clientX,y=e.clientY;
 if(!d.pic&&Math.hypot(x-d.x,y-d.y)<8)return;
 const over=dragOver45(x,y);
 if(!d.pic){
    const src=el(d.node,'img'),rect=geometry45?.rects[d.i];if(!src||!rect)return;
    d.pic=dragImage45;
    if(d.pic.src!==src.src)d.pic.src=src.src;
    d.pic.style.width=(Math.min(rect.width,rect.height)*1.02)+'px';
    $('fx').appendChild(d.pic);d.node.classList.add('dragging');
 }
 d.pic.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-58%)';
 if(d.over!==over){
   if(d.over&&d.over!==d.node)d.over.classList.remove('drop');
   d.over=over;if(over&&over!==d.node)over.classList.add('drop')
 }
});
grid.addEventListener('pointerup',e=>{
 const d=drag;if(!d||e.pointerId!==d.id)return;
 const dx=e.clientX-d.x,dy=e.clientY-d.y,dt=performance.now()-d.t;
 if(Math.hypot(dx,dy)<10){stopDrag();tap(d.i);return}
 const el=hit(e),over=el&&el.closest('.cell'),who=el&&el.closest('.customer');
 const above=!over&&!who&&dy<0&&e.clientY<(boardGeometry45()?.top??grid.getBoundingClientRect().top);
 stopDrag();if(!canAct())return;
 const action=K.gesture(r,d.i,over?+over.dataset.index:-1,dx,dy,dt,!!who,above);
 if(action.kind==='tap')tap(d.i);
 if(action.kind==='serve')serve(action.guest,d.i,true);
 if(action.kind==='move')combine(d.i,action.to,true);
 if(action.kind==='wrong')banner('这道还没做好，点客人看看食谱吧');
});
['pointercancel','lostpointercapture'].forEach(k=>grid.addEventListener(k,e=>{if(drag&&drag.id===e.pointerId)stopDrag()}));
grid.addEventListener('click',e=>{let c=e.target.closest('.cell');if(c&&(!window.PointerEvent||(e.detail===0&&!e.pointerType)))tap(+c.dataset.index)});
// Some WebViews omit the native click immediately following a swipe. Resolve
// a paired primary tap on release, with a real hit test, even in that case.
// Mouse, keyboard, accessibility and old WebViews retain their click path.
function respond45(button,action){
 let down=null,ignoreClickUntil=0;
 if(window.PointerEvent){
   button.addEventListener('pointerdown',e=>{
     if(!e.isPrimary||e.button!==0)return;
     down=null;
     if(e.pointerType==='mouse'){ignoreClickUntil=0;return}
     if(!e.pointerType||button.disabled||button.id==='supply'&&alreadyDropped24(e))return;
     down={id:e.pointerId,x:e.clientX,y:e.clientY,turn:r,moved:false};
     try{button.setPointerCapture(e.pointerId)}catch{}
   });
   button.addEventListener('pointermove',e=>{
     if(down&&down.id===e.pointerId&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>15)down.moved=true
   });
   button.addEventListener('pointerup',e=>{
     const p=down;if(!p||p.id!==e.pointerId)return;
     down=null;ignoreClickUntil=performance.now()+800;
     if(p.moved||p.turn!==r||drag||button.disabled||Math.hypot(e.clientX-p.x,e.clientY-p.y)>15||
       !button.contains(hit(e)))return;
     action(e)
   });
   const cancel=e=>{if(down&&down.id===e.pointerId){down=null;ignoreClickUntil=performance.now()+800}};
   button.addEventListener('pointercancel',cancel);
   button.addEventListener('lostpointercapture',cancel);
   button.addEventListener('touchend',e=>{
     if(e.cancelable&&performance.now()<ignoreClickUntil)e.preventDefault()
   },{passive:false})
 }
 button.onclick=e=>{
   if((e.detail>0||e.pointerType)&&performance.now()<ignoreClickUntil)return;
   action(e)
 }
}
diners45.forEach(({btn},n)=>respond45(btn,()=>serve(n,selected,false,true)));
$('hint').onclick=e=>{
 const target=e.target.closest('button'),k=target&&target.dataset.h;
 if(k==='end')return result();
 if(k==='cash24')return act24(-2);
 if(k==='remake')return supply(+target.dataset.dish);
 if(!canAct()||selected<0)return;
 if(k==='serve')serve(K.guestFor(r,r.board[selected]),selected);
 if(k==='bin'&&!K.iced(r,selected)){r.board[selected]=null;track('bin46',{p:selected,cols:boardGeometry45()?.cols||4});selected=-1;save();render();play([330,262])}
};

const button=(label,action,cl='',disabled=false)=>'<button class="btn '+cl+'" data-act="'+action+'"'+(disabled?' disabled':'')+'>'+label+'</button>';
const row=(...children)=>'<div class="row">'+children.join('')+'</div>';
const line=(message,cl='')=>'<p class="'+cl+'">'+message+'</p>';
const money=()=>'<div class="pocket">持有 '+coins(s.coins)+'<i></i>新衣 '+s.owned.length+' / '+K.all.length+'</div>';
function panel(kind,title,body,foot='',locked=false){
 stopRack32();
 if(modal==='parade'&&kind!=='parade')clearJury();
 if(!dial.open&&r.status==='play'&&kind!=='tale'){tick();if(r.status!=='play')return}
 stopDrag();save();modal=kind;
 dial.classList.toggle('nini42',kind==='daily42');
 dial.classList.toggle('wide6',kind==='grove'||kind==='spriteGame');
 dial.classList.remove('typing');
 dial.classList.toggle('cinema',kind==='tale'||kind==='unveil');sheet.className=kind;
 sheet.innerHTML='<div class="cap"><h2 id="heading">'+title+'</h2>'+(locked?'':'<button data-act="exit" aria-label="关闭" class="ex">×</button>')+'</div><div class="content">'+body+'</div>'+(foot?'<footer>'+foot+'</footer>':'');
 if(!dial.open)showDialog(dial);
 sheet.scrollTop=0;dial.scrollTop=0;luck20.move();
}
function closePanel(){stopRack32();if(modal==='parade'){clearJury();save()}if(dial.open)dial.close();dial.classList.remove('typing','wide6','nini42');modal='';time=performance.now();luck20.move()}
function leave(){
 if(modal==='daily42')return daily42.leave();
 if(modal==='bake37')return bakes37.leave();
 if(modal==='mail26'||modal==='gift17'||modal==='received17')return pause();
 if(modal==='shift16'&&r.special){r.special.seen=true;save()}
 if(modal==='mischief')return;
 if(modal==='bonusFilm')return album();
 if(modal==='parade'&&juryView?.film)return returnVotes();
 if(modal==='juryRules')return party(partyIndex,styling);
 if(modal==='parade'&&juryView&&!juryView.revealed)return showVotes();
 if(modal==='parade'&&juryView?.replay)return album();
 if(modal==='grove')return exitGrove();
 if(modal==='fairWelcome')return putInviteAway();
 if(modal==='spriteGame')return toggleFairPause();
 if(modal==='fairReceipt')return afterFair();
 if(busy&&['editBoard','quitCard'].includes(modal))return;
 if(modal==='rankPeek')return backRanks8();
 if(modal==='stylePicker'||modal==='badges'&&editingPin)return editBoard(false);
 if(modal==='tale')return endStory();
 if(modal==='unveil')return endSpotlight();
 if(modal==='opening'||modal==='flips')return showPack();
 if(modal==='result')return;
 if(returnToParty){returnToParty=false;return party(partyIndex,styling)}
 if(r.status!=='play'){result();return}
 closePanel();
}
const chain=(id,goal=-1)=>'<div class="chain">'+[0,1,2,3].map(t=>{
 const j=id+t;
 return '<div class="'+(j===goal?'goal':j>goal&&goal>=0?'later':'')+'">'+dish(j)+'<b>'+food[j]+'</b></div>'
}).join('')+'</div>';
function recipe(n){
 const j=K.order(r,n),id=r.orders[j],need=K.deficit(r,id);
 if(j<0)return;track('study',{id,n});
 panel('recipe',names[n]+'想吃'+food[id],
 '<div class="hero recipeHero">'+guest(n)+'<div class="plus">♥</div>'+dish(id)+'</div>'+
 line('每两份相同的食物，合成右边那一道。')+chain(K.base(id),id)+
 (need?line('还缺 '+need+' 份'+food[K.base(id)]+'，用篮子补一点吧。','tip'):line('食材已经够啦，回案板合成吧！','tip')),
 row(button('继续做饭','exit',need?'soft':''),need?button('取'+food[K.base(id)],'fill.'+id):''))
}
function book(){
 panel('recipes','甜心食谱 · '+K.menuAt(r.n).title,
 line(K.menuSpan(r.n)+' · 两份相同食材合成下一道。','note')+
 [0,4,8,12].map(b=>chain(b)).join('')+
 line('每 100 关换菜单，同一格的料理共用成就进度。','note'),
 row(button('返回设置','pause','soft'),button('回厨房','exit')))
}
function help(){
 panel('rules','甜心魔法厨房怎么玩',
 '<div class="demo">'+dish(0)+' + '+dish(0)+' = '+dish(1)+'</div>'+
 line('<b>合成</b>　依次点两份相同的食材，或把它们拖到一起。不同食材可以拖动换位。')+
 line('<b>菜单</b>　每 100 关更换整套食材，依次是甜心招牌、林间野餐、海边小摊、灯会夜市。第 401 关起重新循环。重玩旧关会用那一关的菜单。')+
 line('<b>上菜</b>　点客人看做法。做好后，往上甩出绿勾食物，或直接点亮起的客人。')+
 '<div class="specialNotice16">'+image('event16welcome','特殊营业')+line('<b>特殊营业</b>　每 8 关随机一次，八种事件随机轮换。部分事件另有满奖条件，单关最多 300 枚金币。失败可以再试，通关后重玩就恢复普通营业。')+'</div>'+
 Object.values(shifts).map(d=>line('<b>'+d.name+'</b>　'+d.rule,'note')).join('')+
 line('<b>方块捣乱</b>　从第 3 关起，首次挑战的上菜关中，美食狂欢和方块三重奏除外，每次上菜有 5% 的概率遇到方块抢菜。等指针滑进绿区再点下方的上菜按钮，成功后通关多得 10 金币。按早或按晚都得重做这道菜，点滑条或空白处不会上菜。捣乱时暂停计时。每局最多一次，最后 5 秒不会触发。')+
 line('<b>重玩</b>　再次通关只拿过关和速度金币，可以刷新完美记录。特殊营业、首通钻石和精灵邀请不会重复发放。')+
 line('<b>补货</b>　点「取食材」补充缺的材料。占满时，选中多余的食物点「撤下」。')+
 line('<b>完美</b>　普通关限时 30 秒，20 秒内完成算完美。钻石关限时 55 秒，40 秒内完成算完美。特殊营业以当关说明为准。')+
 line('<b>换装</b>　每 100 金币抽一张衣装卡，重复卡自动升框。')+
 line('<b>家园与成就</b>　'+'通关第 '+K.medalsAfter+' 关解锁成就册，通关第 '+K.homeAfter+' 关解锁家园。'+'每 5 关有一次钻石挑战，首通得 5 钻石，可以攒着建房。')+
 line('<b>精灵奖励关</b>　每过 100 关，亚梦都会邀请你点消美食，最多拿 1000 金币。没空玩就先收下邀请，去家园再打开。')+
 line('<b>宴会</b>　每 30 关参加一次穿搭评选。三位评委根据服装稀有度和主题契合度打分，10 到 100 分，每分换 10 金币。重赛只补发提高的部分。')+
 row(button('重看开场动画','replay','soft'))+
 '<div class="characterLine">'+guest(3)+line('<b>捣蛋高手 · 方块</b><br>'+pranks.peek[1])+'</div>'+
 Object.values(pranks).slice(1).map(([k,v])=>line('<b>'+k+'</b>　'+v,'note')).join(''),
 row(button('打开设置','pause','soft'),button('知道啦','exit')))
}
function stats(){
 if(K.isMini(r)||r.special?.served!=null)return shiftCard();
 const list=menu[r.n][1].slice(0,r.orders.length),goal=K.perfectBy(r.n);
 panel('progress','第 '+(r.n+1)+' 关 · '+menu[r.n][0],
 (r.replay?line('普通重玩 · 仅得过关和速度金币','tip'):K.isGem(r.n)?line(crystal+' 钻石挑战 · '+(s.best[r.n]?'已领首通钻石':'首通奖励 5 钻石')+(K.isFair(r.n)?' · 精灵奖励关':''),'tip'):'')+
 line(K.menuAt(r.n).title+' · 已上菜 '+K.count(r)+' / '+list.length+'　剩余 '+Math.ceil(r.left/1000)+' 秒','tip')+
 '<div class="checks">'+list.map((v,i)=>'<div class="'+(r.orders[i]<0?'sent':'')+'">'+dish(v)+(r.orders[i]<0?tickIcon:'')+'<b>'+names[i%3]+'</b></div>').join('')+'</div>'+
 line('限时 '+K.roundSeconds(r.n)+' 秒，'+goal+' 秒内完成即可完美通关。')+
 line(K.canPerfect(r)?'还能拿完美，加油！':'错过完美时限，快上菜吧！','tip')+
 (r.special?'<div class="specialNotice16">'+image('event16'+r.special.kind)+line('<b>'+shifts[r.special.kind].name+'</b>　'+shifts[r.special.kind].rule)+'</div>':
 '<div class="characterLine">'+guest(3)+line('<b>方块 · '+pranks[r.mode][0]+'</b><br>'+pranks[r.mode][1])+'</div>'),
 row(button('重新开始','retry','soft'),button('继续做饭','exit')))
}
let mapPage=0,partyIndex=0,styling=0,returnToParty=false;
function map(i=K.target(r.n)){
 const cleared=s.best.filter(Boolean).length,highest=Math.max(cleared, r.n);
 const cap=K.target(highest);
 i=Math.min(Math.max(0,i),cap);mapPage=i;K.ensure(i*30+29);
 const [title,theme]=K.banquet(i),end=30*(i+1);
 const done=K.entryAllowed(s,i),submitted=!!s.parties[i];
 const levels=menu.slice(i*30,end).map(([name],j)=>{
  const n=i*30+j,open=K.unlocked(s,n);
  return '<button data-act="day.'+n+'" class="day '+(r.n===n?'current ':'')+(K.isParty(n)?'ballDay ':'')+(K.isGem(n)?'hasGem ':'')+(K.isShift(n)&&!K.replayAt(s,n)?'event16 ':'')+(open?'':'shut')+'" '+(open?'':'disabled')+'><b>'+(K.isGem(n)?crystal:'')+(s.best[n]===2?'★ ':s.best[n]?'✓ ':'')+(n+1)+'</b><span>'+shiftCalendar(n,name)+'</span></button>'
 }).join('');
 const pageN='<div class="dates"><button data-act="prevMap" aria-label="上期" '+(i?'':'disabled')+'>‹</button><span>第 '+(end-29)+' – '+end+' 关</span><button data-act="nextMap" aria-label="下期" '+(i<cap?'':'disabled')+'>›</button></div>';
 panel('map','甜心营业日历',pageN+
 '<button class="inviteBar" data-act="party.'+i+'">'+image('letter')+'<span><b>'+title+'</b><small>第 '+end+' 关 · '+K.themes[theme]+'主题</small></span><strong>'+(submitted?'再参选':done?'去参选':'看请柬')+' ›</strong></button>'+
 line('已通关 '+cleared+' 关　　完美 '+s.best.filter(v=>v===2).length+' 关','tip')+
 '<div class="days">'+levels+'</div>'+
 line('每 5 关首通得 5 钻石，每 8 关特殊营业，每 30 关有宴会，每 100 关有精灵奖励关。特殊营业最多获得 300 枚金币，重玩只得普通过关和速度金币。','note'),
 row(button('宴会相册','album','soft'),button(r.status==='play'?'回厨房':'返回结算','exit')));
 if(K.target(r.n)===i&&r.n%30>=9){const sc=el(sheet,'.content'),cur=el(sheet,'.day.current');if(cur)sc.scrollTop=Math.max(0,cur.offsetTop-sc.clientHeight*.55)}
}
function invitation(i){
 const [name,t,tip]=K.banquet(i);
 const matches=s.owned.filter(k=>K.theme(K.owner(k),K.slot(k))===t);
 const n=(i+1)*30;
 panel('noticeCard','甜心宴会请柬','<div class="envelope">'+glitter(10)+image('letter')+'<h3>'+name+'</h3></div>'+
 line('第 '+n+' 关通关后，带四位伙伴参加服装评选。','tip')+
 line(tip)+line('在衣橱里找「'+K.themes[t]+'」标签。你收集了 '+matches.length+' 套这个主题的衣服。')+
 juryIntro()+line('评委看服装稀有度和主题搭配。平均分四舍五入，10 到 100 分，每分换 10 金币。','tip'),
 row(button('回日历','backMap','soft'),button('去抽卡','gacha')))
}
function party(i,n=0){
 if(!K.entryAllowed(s,i))return invitation(i);
 partyIndex=i;styling=n;
 const [name,t]=K.banquet(i),v=K.defaultPlan(s,i),value=K.evaluate(s,i,v);
 const group=names.map((nm,j)=>'<button data-act="pickPal.'+j+'" class="'+(j===n?'lead ':'')+(value.hits[j]?'fit':'')+'">'+guest(j,v[j])+'<b>'+nm+(value.hits[j]?' ✓':'')+'</b></button>').join('');
 let own=[0,...s.owned.filter(k=>K.owner(k)===n).map(K.slot)].sort((a,b)=>(K.theme(n,b)===t)-(K.theme(n,a)===t)||K.rarity(n,b)-K.rarity(n,a));
 const choices=own.map(x=>{
  let hit=K.theme(n,x)===t;
  return '<button data-act="fit.'+x+'" aria-pressed="'+(v[n]===x)+'" class="partyLook '+(v[n]===x?'picked ':'')+(hit?'match':'')+'">'+(v[n]===x?guest(n,x):miniGuest50(n,x))+'<b>'+looks[n][x]+'</b><small>'+(x?tag(K.rarity(n,x)):'')+(hit?' ✓ ':' ')+K.themes[K.theme(n,x)]+'</small>'+(v[n]===x?tickIcon:'')+'</button>'
 }).join('');
 panel('party',name,
 '<div class="stageRow">'+glitter(9)+group+'</div>'+
 '<div class="tally"><b>'+K.themes[t]+'主题　'+value.count+' / 4 人契合</b><button data-act="juryRules">评分规则 ›</button></div>'+
 '<div class="dresshead"><b>给'+names[n]+'选装</b><button class="quick" data-act="autoFit">一键搭配</button></div>'+
 '<div class="partyRack">'+choices+'</div>'+
 line(s.parties[i]?'本场已领 '+s.parties[i].score+' 金币，重赛只补发差额。':'稀有度和主题都计分，每分换 10 金币。','note'),
 row(button('去抽卡','gacha','pink'),button('穿好啦，入场','submitParty')));
 watchRack32(el(sheet,'.partyRack'))
}
function pickFit(x){
 const rack=el(sheet,'.partyRack'),y=rack.scrollTop,x0=rack.scrollLeft;
 if(K.choose(s,partyIndex,styling,x)){
  save();party(partyIndex,styling);
  const ref=el(sheet,'.partyRack');ref.scrollTop=y;ref.scrollLeft=x0;
 }
}
function autoFit(){
 K.matchAll(s,partyIndex);save();party(partyIndex,styling);
 panelToast(s.owned.length?'已按稀有度和主题搭配':'穿初始造型也能参加！')
}
function stagePortrait(v){
 return '<div class="stageRow portrait">'+glitter(12)+names.map((_,j)=>guest(j,v[j])).join('')+'</div>';
}
const jurors=K.judges;
let juryView=null;
function juryIntro(){
 return '<div class="hosts10">'+jurors.map((j,k)=>'<div>'+image('judge'+k,j.name)+'<b>'+j.name+'</b><small>'+j.taste+'</small></div>').join('')+'</div>'
}
function juryRules(){
 if(modal!=='party')return;
 panel('juryRules','评委怎么打分？',juryIntro()+
  line('每位评委从 10 分起评，最高 100 分。三人平均分四舍五入，每分换 10 金币。','tip')+
  line('每多一人穿对主题，变色龙加 8 分，抱抱加 14 分，小螃蟹加 11 分。服装越稀有，得分越高，边框不加分。')+
  line('想拿 90 分及以上，四位伙伴都要穿对主题。拿满分还要各自穿上本主题最稀有的款式，未解锁的款式也算在内。')+
  line('初始造型也能参赛。同场再次参选，只补发超过历史最高奖励的部分。','note'),
  row(button('继续选装','exit')))
}
function clearJury(){
 if(juryView)juryView.timers.forEach(clearTimeout);
 juryView=null;delete s.juryReceipt
}
function submitParty(){
 if(conflict||modal!=='party'||juryView)return;
 const i=partyIndex,old46=s.parties[i],previous=old46?.count,score=K.enter(s,i);
 if(!score)return;
 track('party',{i,previous,v:score.wear,votes:score.votes,old:old46});
 // Persist receipt and payout together. Reopening a receipt never calls enter().
 s.juryReceipt={i,wear:score.wear,pay:score.pay,paid:score.paid,votes:score.votes.slice()};
 save();render();openJury(i,score)
}
function restoreJury(){
 const receipt=s.juryReceipt;
 if(!receipt)return false;
 const {i,wear,paid,pay}=receipt,photo=s.parties[i];
 const value=K.entryAllowed(s,i)&&photo&&K.evaluate(s,i,wear);
 // A saved show was paid before its animation. Keep the original votes
 // across scoring updates. Older receipts used the winning photo for these.
 const votes=receipt.votes||(Array.isArray(photo?.wear)&&photo.wear.every((x,n)=>x===wear?.[n])&&photo.votes);
 if(value&&Array.isArray(votes)&&votes.length===3&&votes.every(x=>Number.isInteger(x)&&x>=10&&x<=100)){
   value.votes=votes.slice();
   value.rating=Math.round(votes.reduce((sum,x)=>sum+x,0)/3);
   value.total=value.rating*10
 }
 if(!value||!Number.isInteger(paid)||pay!==Math.max(0,value.total-paid)||paid+pay!==photo.score){delete s.juryReceipt;return false}
 openJury(i,{...value,wear,pay,paid},false,true);
 return true
}
function replayVotes(i){
 const p=s.parties[i];if(modal!=='album'||!p?.rating)return;
 const value=K.evaluate(s,i,p.wear);if(!value)return;
 if(!conflict&&M.emit("replay46").length){signal();save()}
 openJury(i,{...value,votes:p.votes,rating:p.rating,total:p.score,wear:p.wear,pay:0},true)
}
function juryLines(i,v){
 const focus=K.themes[K.banquet(i)[1]];
 const rank=v.wear.map((x,n)=>K.rarity(n,x));
 const rare=rank.indexOf(Math.max(...rank)),star=looks[rare][v.wear[rare]];
 const hit=v.hits.findIndex(Boolean),gap=v.hits.indexOf(false);
 const a=rank[rare]===4?'「'+star+'」！这回连我都变不出来！':
  rank[rare]>=2?'我想变成「'+star+'」的颜色！':
  rank[rare]>=0?names[rare]+'这身「'+star+'」，借我试一秒嘛！':'穿自己的颜色来，我也常这样！';
 const b=v.count===4?'四个人都穿出了'+focus+'的感觉，抱一个！':
  v.count?'我认出来啦！'+names[hit]+'穿的是'+focus+'主题！':'我把「'+focus+'」写在请柬背面了，忘了翻吗？';
 const c=v.rating===100?'两只钳子都举起来！满分！':v.style===0?'我也没换衣服。嘘，咱们扯平了！':
   v.count===4?'都穿对啦！下次试试更稀有的款式？':
   v.count===3?'就差'+names[gap]+'啦！下次给它留件'+focus+'装。':
   v.style>=28?'衣服够闪啦，再搭点'+focus+'元素就更好！':
   '我数了两遍，'+(v.count?v.count+' 个小家伙穿对了！':'这场是'+focus+'主题呀！');
 return [a,b,c]
}
function openJury(i,score,replay=false,restored=false){
 const [title,t]=K.banquet(i);
 const view=juryView={i,score,replay,timers:[],revealed:false,lines:juryLines(i,score)};
 view.clips=Array.from(new Set([...(score.discoveries||[]),...score.clips]));
 const table=jurors.map((j,k)=>'<button class="critic10 critic'+k+'" data-act="judgeTalk.'+k+'" disabled aria-label="'+j.name+'，'+j.taste+'">'+
  '<span class="paddle10" aria-hidden="true"><b>'+score.votes[k]+'</b></span>'+image('judge'+k,j.name)+
  '<span class="sign10">'+j.name+'</span></button>').join('');
 const stage='<div class="catwalk10"><b>第 '+((i+1)*30)+' 关　·　'+K.themes[t]+'主题</b>'+stagePortrait(score.wear)+'</div>';
 panel('parade',replay?'合影回放 · '+title:title,'<div id="jurySet10">'+stage+
   '<div class="judging10">'+table+'</div></div>'+
   '<div id="comment10" aria-live="polite">评委们正在悄悄商量分数…</div>'+
   '<div id="prize10" role="status"><span class="waiting10">等待举牌</span></div>',
   row(button('直接看分数','showVotes','soft')));
 if(lowMotion||restored){showVotes(!restored);return}
 play([392,494,587],.095);
 [430,1610,2790,4100].forEach((ms,k)=>view.timers.push(setTimeout(()=>{
   if(juryView!==view||modal!=='parade'||view.revealed||conflict)return;
   if(k===3)return showVotes(true);
   liftPaddle(k);judgeTalk(k);play([[494,622],[587,740],[698,880]][k],.073)
 },ms)))
}
function liftPaddle(k){
 const btn=el(sheet,'.critic'+k),j=jurors[k];
 if(!btn.classList.contains('up')){
   btn.classList.add('up');btn.setAttribute('aria-label',j.name+'，'+juryView.score.votes[k]+' 分，'+j.taste)
 }
}
function judgeTalk(k){
 const v=juryView;if(!v||modal!=='parade'||!jurors[k]||v.film)return;
 const guest=el(sheet,'.critic'+k);
 if(!guest.classList.contains('up'))return;
 if(v.revealed)pop(el(guest,'img'));
 sheet.querySelectorAll('.critic10').forEach((e,j)=>e.classList.toggle('speaking',k===j));
 $('comment10').innerHTML='<span><b>'+jurors[k].name+'</b>　'+v.lines[k]+'</span>'+clipLink(v)
}
function showVotes(automatic=false){
 const v=juryView;if(!v||modal!=='parade'||v.revealed)return;
 v.revealed=true;v.timers.forEach(clearTimeout);
 const {score:q,i,replay}=v,next=r.n===i*30+29&&r.status==='won';
 jurors.forEach((_,k)=>liftPaddle(k));
 sheet.querySelectorAll('.critic10').forEach(e=>{e.disabled=false;e.classList.remove('speaking')});
 sheet.classList.add('complete10');
 voteNotice(v);
 let detail=replay?'最佳合影回放，已领过奖励':!q.paid?'奖励已入账':q.pay?'上次已领 '+q.paid+' 金币，本次补发 '+q.pay+' 金币':'本场已领 '+q.paid+' 金币，未超过最高奖励';
 $('prize10').innerHTML='<div class="total10"><b>'+q.rating+' <em>分</em></b><span>× 10 =</span>'+coins(q.total)+'</div><small>'+detail+'</small>';
 el(sheet,'footer').innerHTML=replay?row(button('返回相册','album','soft'),button('再次参选','party.'+i)):
  row(button('看合影','album','soft'),button(next?'下一关':'回食堂',next?'start.'+((i+1)*30):'exit'));
 play(q.rating===100?[523,659,784,1046,1318,1568,2093]:[523,659,784,1046],.08);
 if(q.rating>=65||q.pay)celebrate(q.rating===100?4:3);
 if(automatic&&q.discoveries?.length){
   v.timers.push(setTimeout(()=>{if(juryView===v&&!v.filmSeen&&modal==='parade'&&!conflict)rollClip(0)},lowMotion?0:880))
 }
}

// The only public entry point to each outtake is its earned costume.
const legacyReels36={
 32:[2,'会飞的粽子','我就帮忙解了个结。欸，你的腰带怎么也松了？','riceWrap','✧',[659,523,440,330,523,784]],
 133:[0,'找零请慢走','我刚付完茶钱，怎么找回来的零钱自己跑了！','cashOtter','✦',[659,988,1319,988,1319,1976]],
 232:[1,'第六只包子','我数了五个包子。刚才打嗝的那个，自己出来！','bunBasket','≈',[440,494,554,659,740,392]],
 333:[2,'响的是谁','还没开始呢，谁先喊了声“砰”？啊，是我！','popAha','✷',[392,392,392,196,1175,784]],
 26:[0,'变色失败','我只想变成蒜白色，怎么连味道也……阿嚏！','garlic','✧',[440,587,783,330]],
 27:[1,'上下颠倒','分牌没拿反！是我得倒过来，小兰才看得清。','lantern','✦',[784,659,523,392,784]],
 126:[2,'评委请离锅','我说的是给你加分，没说给你加菜呀！','stew','≈',[392,466,523,659,880]],
 127:[1,'最佳床位','嘘……我把分数写在海苔上了。别吵醒美琪。','sleep','Z',[587,494,440,392]],
 128:[0,'投币请慎重','我投了一枚金币，怎么掉出来三个我？','gumball','●',[523,784,659,988,1319]],
 226:[1,'再拔一次','一、二、三，拔！……丝丝，你先把脚松开。','turnip','✧',[392,523,392,523,1047]],
 227:[2,'煎蛋计时员','我刚喊了声翻面，丝丝就带着锅翻过去了！','egg','✦',[659,784,988,659,1047]],
 326:[2,'亲戚见面会','表哥？你不是说去学剑，怎么裹上面包糠了！','sword','✦',[330,494,740,988]],
 327:[1,'泡泡抱抱','方块说能洗掉烦恼。我的刺倒是先冒泡了！','bath','○',[494,659,880,988,1319]],
 328:[2,'来自地球的分数','分牌给你看一眼就好！别把我也吸上去呀！','saucer','✦',[349,523,784,1047,1568,1175]]
};
const reels={...legacyReels36,
 63:[2,'签收中','签收人和快递是同一位。那我这钳子往哪儿按？','riceWrap','✧',legacyReels36[32][5]],
 165:[1,'不许拆','我只是掉了一颗扣子，美琪追着我问还有没有。','cashOtter','●',legacyReels36[133][5]],
 264:[0,'手下留纸','谁拿走了我的评分纸？别卷，刚写好啊！','turnip','≈',legacyReels36[226][5]],
 363:[2,'数不清了','本来是三位评委，复印完怎么有八只钳子？','popAha','✷',legacyReels36[333][5]],
 64:[1,'少放点生菜','他说夹得挺好，就是想把脸露在外面。','bunBasket','✦',legacyReels36[232][5]],
 166:[0,'点单备注','我说加一颗珍珠，没说加一位会游泳的！','gumball','●',legacyReels36[128][5]],
 265:[2,'绕了三圈','丝丝，你先别跑，我的筷子跟着你走了！','riceWrap','≈',legacyReels36[32][5]],
 364:[0,'这回真红了','我没变色！是方块打了个喷嚏。','popAha','✷',legacyReels36[333][5]],
 65:[1,'请小声打分','刚才那一票，是他从被窝里伸出手投的。','sleep','Z',legacyReels36[127][5]],
 167:[2,'门一开就亮','我来取冰块，怎么还要填借条？','lantern','✧',legacyReels36[27][5]],
 266:[1,'原地等我','丝丝说拐过这个弯就到了。她已第三次路过我。','saucer','↻',legacyReels36[328][5]],
 365:[2,'配对失败','方块，八条腿，你只还我七只袜子？','bath','○',legacyReels36[327][5]],
 66:[0,'趁热拌呀','小兰嫌我拌得慢，自己在碗里转了三圈！','riceWrap','≈',legacyReels36[32][5]],
 168:[1,'捞一只看看','我说给我留一颗，美琪把整碗端回了收藏室。','stew','✦',legacyReels36[126][5]],
 337:[1,"借张纸巾","擦完嘴才发现，它正拿我的刺梳头呢。","bath","◇",legacyReels36[327][5]],
 37:[2,"收衣服啦","下雨啦！小兰说先收披风，披风说先收小兰。","lantern","☀",legacyReels36[27][5]],
 138:[0,"还差一个","我才喝了一口，美琪已经等着帮我拧瓶盖了。","cashOtter","✧",legacyReels36[133][5]],
 237:[2,"螃蟹过街","丝丝说靠右走。可我横着走，哪边才是右？","turnip","←",legacyReels36[226][5]],
 139:[1,"空盘行动","我还在吃最后一口，盘子已经打好蝴蝶结了。","riceWrap","◉",legacyReels36[32][5]],
 238:[0,"微辣有多辣","我就尝了一点。等会儿，我原来是什么颜色来着？","popAha","✷",legacyReels36[333][5]],
 38:[2,"苦瓜测甜","小兰说甜。我信了。谁还有糖？","bath","✦",legacyReels36[327][5]],
 338:[1,"谁按了保温","我揭了三次锅盖，它打了三次招呼。","bunBasket","≈",legacyReels36[232][5]],
 239:[2,"先放下筷子","我一说加面，丝丝就把两只耳朵捂住了。","sword","！",legacyReels36[326][5]],
 39:[0,"再拍一张","我变成了背景。它还嫌我那块天空不够蓝。","saucer","✦",legacyReels36[328][5]],
 140:[2,"买一送一","我把贝壳还你。你先松爪，我也被夹起来啦！","turnip","✧",legacyReels36[226][5]],
 240:[1,"还想再坐","音乐早停了。丝丝小声问我，还有硬币吗？","egg","☆",legacyReels36[227][5]],
 339:[0,"饼干失踪案","我把录像倒着放了一遍。果然，饼干从它嘴里回来了。","saucer","●",legacyReels36[328][5]],
 141:[1,"最小的那只","拆到最后一层，里面有一粒大米。美琪说那是它的午饭。","bunBasket","✿",legacyReels36[232][5]]
};
function clipLink(v){
 if(!v.revealed||!v.clips.length)return '';
 return '<button data-act="rollClip.0" class="watch10">'+(!v.filmSeen&&v.score.discoveries?.length?'新彩蛋':'评委彩蛋')+' ×'+v.clips.length+' ›</button>'
}
function voteNotice(v){
 $('comment10').innerHTML='<span>主题契合 <b>'+v.score.count+' / 4</b>　·　点评委听评语</span>'+clipLink(v)
}
function clipShelf(){
 if(!s.juryClips?.length)return '';
 return '<section class="reelShelf"><h3>评委彩蛋 <small>已收录 '+s.juryClips.length+' 段</small></h3><div>'+
  s.juryClips.map(({code},i)=>'<button data-act="albumClip.'+i+'">'+guest(K.owner(code),K.slot(code))+'<b>'+reels[code][1]+'</b></button>').join('')+'</div></section>'
}
function filmScene(code,votes,fresh=false){
 const [k,title,words,kind,mark,notes]=reels[code],n=K.owner(code),slot=K.slot(code);
 play(notes,kind==='sleep'?.19:.105,.038);
 const bits=Array.from({length:6},(_,i)=>'<i style="--j:'+i+';--left:'+(11+((i*37)%78))+'%">'+mark+'</i>').join('');
 const copies=kind==='gumball'?'<div class="minis10">'+[0,1,2].map(()=>image('judge0')).join('')+'</div>':'';
 return '<div class="film10 '+kind+'">'+
  '<div class="act10">'+glitter(14)+'<div class="props10" aria-hidden="true">'+bits+'</div>'+
  '<h3><small>'+(fresh?'新彩蛋':'评委彩蛋')+'</small>'+title+'</h3>'+
  '<span class="beam10"></span><div class="hero10">'+guest(n,slot)+'</div>'+
  '<div class="fan10">'+image('judge'+k,jurors[k].name)+'<span class="signPost10">'+votes[k]+'</span></div>'+copies+'</div>'+
  '<div class="talk10"><b>'+jurors[k].name+'<small>'+names[n]+' · '+looks[n][slot]+'</small></b><p>'+words+'</p></div></div>'
}
function rollClip(index=0){
 const v=juryView;if(!v?.revealed||modal!=='parade'||!v.clips[index]||conflict)return;
 const code=v.clips[index],len=v.clips.length;
 if(!s.juryClips?.some(m=>m.code===code))return;
 v.filmSeen=v.film=true;
 const set=$('jurySet10');
 set.classList.add('playing10');
 el(set,'.judging10').setAttribute('aria-hidden','true');
 el(set,'.film10')?.remove();
 set.insertAdjacentHTML('beforeend',filmScene(code,v.score.votes,v.score.discoveries?.includes(code)));
 const next=(index+1)%len;
 $('comment10').innerHTML='<button class="backVotes10" data-act="returnVotes">‹ 看分牌</button><span>'+(index+1)+' / '+len+'</span><button class="watch10" data-act="rollClip.'+next+'">'+(len>1?'下一段 ›':'再看一次')+'</button>';
}
function returnVotes(){
 const v=juryView;if(!v||modal!=='parade')return;
 v.film=false;$('jurySet10').classList.remove('playing10');
 el(sheet,'.judging10').removeAttribute('aria-hidden');
 el(sheet,'.film10')?.remove();voteNotice(v)
}
function albumClip(index){
 if(!['album','bonusFilm'].includes(modal)||!s.juryClips?.[index])return;
 const {code,votes}=s.juryClips[index],n=s.juryClips.length;
 panel('bonusFilm','宴会花絮　'+(index+1)+' / '+n,filmScene(code,votes),
  row(button('返回相册','album','soft'),button('再看一次','albumClip.'+index),n>1?button('下一段','albumClip.'+((index+1)%n),'soft'):''))
}

function askStart(n){
 if(n===r.n&&r.status==='play'){closePanel();return}
 if(!r.started||r.status!=='play')return start(n);
 panel('confirm','去第 '+(n+1)+' 关？',line('这局还没上齐，换关会放弃本局的进度。'),row(button('先不换','map','soft'),button('换一关','start.'+n)))
}
// The attempt token survives an interrupted reply, but is deliberately kept
// outside the save. Restoring an older backup cannot recreate a spent attempt.
const gift514='32217416da9da4bb94e2462d141c8d0eb1d633afbae06538869f9803937be0d4';
function giftCredit514(named=true){
 return s.redeemed17?.includes(gift514)?{gift514:true,kitchen:s.kitchenID,...(!named?{owner26:player.key}:{})}:{}
}
async function claim514(code,digest,field){
 const claimed='这份礼物已经领过啦。',retry='暂时没连上，请在这台设备重新兑换。';
 if(s.redeemed17?.includes(digest))return {error:claimed};
 if(!webRank||!valid34(player.key)||navigator.onLine===false)return {error:retry};
 const owner=player.key,kitchen=s.kitchenID;
 const same=()=>!conflict&&!vault19.paused&&vault19.same()&&owner===player.key&&kitchen===s.kitchenID;
 const pending='woodland.gift514.'+kitchen+'.'+await tag34(owner);
 if(!field.isConnected||modal!=='gift17'||!same())return {error:retry};
 let token;
 try{
   token=localStorage.getItem(pending);
   if(!valid34(token)){
     token=secureID();localStorage.setItem(pending,token);
     if(localStorage.getItem(pending)!==token)throw Error('storage')
   }
 }catch{return {error:'暂时无法保存，请检查设备的可用空间后重试。'}}
 const clear=()=>{try{if(localStorage.getItem(pending)===token)localStorage.removeItem(pending)}catch{}};
 const ctrl=window.AbortController?new AbortController():null;
 let timer;
 try{
   const call=network34(endpoint,{method:'POST',body:JSON.stringify({op:'gift514',code,token,key:owner,kitchen}),
     headers:{'Content-Type':'text/plain;charset=UTF-8'},credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:ctrl?.signal})
     .then(async res=>{
       if(!res.ok)throw Error('network');
       let d=await res.json();
       if(typeof d==='string')d=JSON.parse(d);
       if(d?.body&&!d.ok)d=typeof d.body==='string'?JSON.parse(d.body):d.body;
       return d
     });
   const d=await Promise.race([call,new Promise((_,reject)=>{timer=setTimeout(()=>{ctrl?.abort();reject(Error('timeout'))},12500)})]);
   if(!same()||!field.isConnected||modal!=='gift17')return {error:retry};
   if(d?.ok===false&&d.error==='claimed'){clear();return {error:claimed}}
   if(d?.ok!==true||d.coins!==3000||localStorage.getItem(pending)!==token)return {error:retry};
   const result=K.redeem(s,digest,save);
   if(!result.error)clear();
   return result
 }catch{return {error:retry}}
 finally{clearTimeout(timer)}
}

function giftPanel17(){
 panel('gift17','兑换码',
  '<div class="mail17">'+image('letter','甜心来信')+'</div>'+
  '<label for="input17">输入兑换码，领取食堂礼物</label>'+
  '<input id="input17" type="text" placeholder="请输入兑换码" maxlength="80" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="go" aria-describedby="help17 message17">'+
  '<p id="message17" role="status" aria-live="polite"></p>'+
  '<p class="note" id="help17">联网领取，每个兑换码每位玩家限领一次。</p>',
  row(button('返回设置','pause','soft'),button('领取礼物','redeem17')));
 const field=$('input17');
 field.oninput=()=>{$('message17').textContent='';field.removeAttribute('aria-invalid')};
 field.onfocus=fitCard;
 field.onkeydown=e=>{
   if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229){e.preventDefault();redeem17()}
 };
 fitCard()
}
async function redeem17(){
 const field=$('input17');
 if(modal!=='gift17'||!field||field.readOnly||conflict)return;
 const msg=$('message17'),submit=el(sheet,'[data-act="redeem17"]');
 const code=K.normalizeGift(field.value);
 if(!code){msg.textContent='先填上兑换码吧。';field.focus();return}
 if(!storageOK){msg.textContent='请先开启本地存档，再来领取。';return}
 field.readOnly=true;submit.disabled=true;msg.textContent='正在核对…';
 try{
   const digest=await K.giftDigest(code);
   if(!field.isConnected||modal!=='gift17'||conflict)return;
   const result=digest===gift514?await claim514(code,digest,field):K.redeem(s,digest,save);
   if(!field.isConnected||modal!=='gift17'||conflict)return;
   if(result.error){msg.textContent=result.error;field.setAttribute('aria-invalid','true');return}
   M.emit('change');M.emit('home');signal();wallet();queueBoard();
   panel('received17','收到礼物啦！','<div class="mail17">'+image('nini','亚梦')+'</div><div id="prizes17"></div>'+line('奖励已放进当前存档。','note'),
     row(button('继续兑换','gift17','soft'),button('返回设置','pause')));
   for(const reward of result.rewards){const p=document.createElement('p');p.textContent=reward;$('prizes17').appendChild(p)}
   play([523,659,784,1047,1319],.095)
 }catch{msg.textContent='暂时无法核对，请用浏览器打开游戏重试。'}
 finally{submit.disabled=false;field.readOnly=false}
}
function pause(){
 panel('pause','设置',
 '<div class="hostIntro">'+image('nini','亚梦')+'<div><b>亚梦的休息站</b><span>慢慢看，炉火我来照顾。</span></div><button class="coupon17" data-act="gift17"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 8h20v4H2zM4 12v9h16v-9M12 8v13M12 8C1 8 5-2 10 5l2 3c11 0 7-10 2-3z"/></svg>兑换码</button></div>'+daily42.link()+bakes37.link()+mail26.link()+row(button(ic(0)+'甜心食谱','book','soft'),button(ic(4)+'选择关卡','map','soft'))+
 '<div class="settings">'+button('总音效　'+(s.sfx?'开':'关'),'sfx',s.sfx?'':'soft')+button('音乐　'+(s.music?'开':'关'),'bgm',s.music?'':'soft')+'</div>'+soundPanel47()+songPanel()+luck20.setting()+
 row(button('玩法说明','help','soft'),button('重玩本关','retry','soft'))+
 row(button('重看开场','replay','soft'),button('宴会请柬','invites','pink'))+
 '<button class="storage19" data-act="vault19"><span>存档保护</span><small>'+(!storageOK?'无法保存，请导出':vault19.low?'空间不足，请导出':vault19.recovered?'已从备份恢复':(cloud51.online?'云存档 · 本机备份':'本机自动备份 · 查看与恢复'))+'</small><i>›</i></button>',
 row(button('继续营业','exit')));audition47=false;meter47();musicStatus()
}
const group=()=>'<div class="group">'+names.map((_,n)=>guest(n)).join('')+'</div>';
const tag=t=>'<span class="rank r'+t+'">'+K.ranks[t]+'</span>';
const fclass=g=>g?' framed rankframe'+g:'';
const pieceLabel=(code,n=s.pieces[code]||0)=>{
 if(K.bakes37.includes(code))return '<small>姜饼人系列 · 限定赠礼</small>';
 const g=K.grade(n),next=Math.min(4,g+1),goal=K.marks[next],base=g===0?0:K.marks[Math.min(g,3)];
 const pct=g===4?100:Math.min(100,100*(n-base)/(goal-base));
 const hint=g===4?'再抽返 '+K.refundCoins+' 金币':'再抽 '+(goal-n)+' 件升'+K.frames[next];
 return '<div class="stitches"><div><span>累计 '+n+' 件</span><b>'+hint+'</b></div><div class="thread step151 t'+next+'" role="progressbar" aria-label="'+hint+'" aria-valuemin="'+base+'" aria-valuenow="'+Math.min(n,goal)+'" aria-valuemax="'+goal+'"><i style="width:'+pct+'%"></i></div></div>';
};
function dailyText(){
 const m=Math.floor(s.daily.ms/60000);
 return s.daily.paid?'今日开灶和游玩奖励已领齐 · +800':'今日开灶 +300　游玩 '+m+' / 10 分再得 500';
}
function gacha(){
 if(modal==='party')returnToParty=true;
 const pity=30-s.pity;
 panel('draw','甜心衣装卡池',
 money()+
 '<div class="showcase">'+glitter(18)+'<div class="heroCopy"><span>✦　超级隐藏　✦</span><strong>'+looks[3][28]+'</strong><small>方块的飞碟<br>盯上了你的蛋糕！</small></div>'+
 '<div class="spaceAct"><i class="beam"></i>'+dish(2,'beamCake',0)+guest(3,28,'ufo')+'</div></div>'+
 '<button class="daily" data-act="bank">'+dailyText()+'</button>'+
 line('同款自动合框 · 满框后每件返 '+K.refundCoins+' 金币','tip refundTip27')+
 '<div class="milestones">'+[1,2,3,4].map(j=>'<span class="framed rankframe'+j+'">'+K.marks[j]+'件'+K.frames[j]+'</span>').join('')+'</div>'+
 '<div class="probability">最多再抽 <b>'+pity+'</b> 次必得 SR 或以上</div>'+
 (s.coins<100?line('还差 '+(100-s.coins)+' 金币，回厨房做菜吧。','note'):'')+
 '<div class="links"><button data-act="odds">抽卡规则</button><button data-act="history">记录 · '+s.total+'</button><button data-act="closet">衣橱 '+s.owned.length+'/'+K.all.length+'</button></div>',
 row(button('抽一次 '+coins(100),'roll.1','',s.coins<100),button('十连抽 '+coins(1000),'roll.10','pink',s.coins<1000))+
 '<button class="plainReturn" data-act="exit">'+(returnToParty?'回宴会选装':r.status==='play'?'回厨房':'返回结算')+'</button>')
}
function celebrate(t){
 if(t<2||lowMotion)return;
 const fx=document.createElement('div');fx.className='sparkRain';fx.setAttribute('aria-hidden','true');
 const colors=[['#f3c623'],['#3285ff'],['#7645cb','#ffa6ef','#9f7af3'],['#ffbb14','#fd8f26','#fff4a2'],['#fc63c9','#3ceaed','#ffd944','#b69dff']];
 for(let j=0;j<6+t*4;j++){
   const piece=document.createElement('i'),d=Math.PI*2*j/(6+t*4),len=80+Math.random()*190;
   piece.textContent=j%4?'✦':'★';fx.appendChild(piece);piece.style.color=colors[t][j%colors[t].length];
   piece.animate([{transform:'rotate(0) scale(.25)',opacity:0},{opacity:1,offset:.19},{opacity:.9,offset:.63},{transform:'translate('+Math.cos(d)*len+'px,'+(Math.sin(d)*len+45)+'px) rotate(210deg) scale(1.4)',opacity:0}],{duration:820+t*145,delay:j*8,easing:'cubic-bezier(.16,.74,.39,1)',fill:'both'});
 }
 sheet.appendChild(fx);setTimeout(()=>fx.remove(),1850);
}
function odds(){
 panel('rules','抽卡规则',
 line('单抽 100 金币，十连 1000 金币。以下为基础概率。同一稀有度内各款机会相等。')+
 '<div class="odds">'+K.weights.map((w,i)=>'<div>'+tag(i)+'<b>'+w/100+'%</b><span>'+K.pools[i].length+' 款</span></div>').join('')+'</div>'+
 line('<b>服装池保底</b>　单抽和十连累计，家具池另计。连续 29 抽均为 R 时，第 30 抽若仍是 R，提升为 SR。抽到 SR 或以上就重新计数。')+
 line('<b>同款合框</b>　同一角色的同一套衣服累计 '+K.marks.slice(1).map((n,i)=>n+' 件'+K.frames[i+1]).join('、')+'。自动升级，不会消耗衣服。超级隐藏从第 1 件起就会左右摇摆，其他服装从金框起摇摆。')+
 line('<b>彩框返还</b>　同款第 50 件升至彩框。从下一件起，每次抽中这款衣服都会自动换成 '+K.refundCoins+' 金币。十连逐件结算，抽数和保底照常计算。邮件赠品和家具不参与。')+
 luck20.rule()+line('初始造型不计入衣服数量。'+(K.drawAll37.length-K.pools[4].length)+' 套常规衣服和 '+K.pools[4].length+' 套超级隐藏可通过抽卡获得。姜饼人系列为限定赠礼，不在卡池内。衣橱中的超级隐藏获得后才揭晓，榜单可查看别人展示的款式。','note'),
 row(button('回卡池','gacha')))
}
function history(){
 panel('history','最近 30 抽',s.recent.length?s.recent.map(c=>'<button class="log" data-act="inspect.'+c.code+'"><span>#'+c.seq+'</span>'+tag(c.t)+miniGuest50(K.owner(c.code),K.slot(c.code))+'<b>'+looks[K.owner(c.code)][K.slot(c.code)]+'</b><span>'+refundText27(c,true)+'</span></button>').join(''):line('还没有抽过衣装卡。'),row(button('回卡池','gacha')));
 watchRack32(el(sheet,'.content'))
}
function bank(){
 panel('bank','食堂小金库',money()+'<div class="hero">'+ic(5)+'</div>'+
 line(dailyText(),'tip')+daily42.link()+
 line('第一次开张送 700 金币。每天开灶自动领 300，当天累计玩满 10 分钟再领 500。'+(webRank?'亚梦每天另送 2000 金币，联网点击领取，每天限一次。':'')+'北京时间零点刷新。')+
 line('累计游玩 10 分钟开放排行榜，跨天保留。切到后台不计时，首次解锁需要联网核验。','note')+
 line('抽到已满彩框的同款衣服，每件自动返还 '+K.refundCoins+' 金币。','note'),
 row(button(returnToParty?'回宴会选装':'回厨房','exit','soft'),button('去抽卡','gacha')))
}
let pack=[],openCards=new Set(),revealTimer;
function roll(n){
 if(modal!=='draw')return;
 return luck20.draw(0,n,rolls=>{
 if(modal!=='draw')return;
 const secrets=M.x.secrets,cards=K.roll(s,n,rolls);if(!cards)return;
 track('draw',{cards});if(M.x.secrets!==secrets||cards.some(c=>c.code===player.outfit))queueBoard();
 const stored=save();if(stored&&cards.some(o=>o.t===4))try{cloud51.change(true)}catch{}
 render();opening();return stored?cards:null;
 })
}
function refundText27(c,short=false){
 if(c.refund!==K.refundCoins)return (c.safe?'保底 ':'')+c.label;
 return '<span class="cash27">'+(c.safe?'保底 ':'')+(short?'返 '+K.refundCoins:'返还 '+K.refundCoins+' 金币')+'</span>'
}
function smallCard50(c){
 // First-time rare cards go straight to the full illustration, as do single draws.
 return !standalone&&pack.length>1&&!(c.t>=2&&c.count===1)&&s.wear[K.owner(c.code)]!==K.slot(c.code)
}
function cardPic(c,mini=false){
 const n=K.owner(c.code),j=K.slot(c.code);
 const art=mini&&smallCard50(c)?miniGuest50(n,j,'',false):guest(n,j);
 return '<div class="cardview rarity'+c.t+' '+(mini?'small':'big')+fclass(c.g)+'">'+tag(c.t)+art+'<b>'+looks[K.owner(c.code)][K.slot(c.code)]+'</b>'+
 (mini?'<small>'+refundText27(c,true)+'</small>':'')+'</div>'
}
// Card opening and full-body illustrations. A draw stays pending until its recap.
const flavor={
 41:"咖啡给你。可颂掉的渣也给你。",
 143:"法棍第二天更硬，正好当个书挡。",
 242:"别戳，我这条裙子刚烤得鼓起来。",
 341:"你们猜猜，我把瓶盖藏哪儿啦？",
 42:"铅笔在找我？让它再找一会儿。",
 144:"做太小啦，刚好装得下第一颗纽扣。",
 243:"线团自己滚的！我没追着它跑。",
 342:"天空少的那一块，在我这儿。",
 43:"球呢？算了，我去树上捡。",
 145:"从篮筐里掉下来的，都归我吧？",
 244:"再喊一遍也行。你别突然进球。",
 343:"刚才那声哨，是我打的喷嚏。",
 44:"跟紧点。我才不想回头找你。",
 146:"我只带了必需品。那箱也是。",
 245:"焦的那面朝下，就没人看得见啦。",
 344:"我看着呢。刚才那两秒也看着呢。",
 45:"烫。……我给你剥好了。",
 147:"这个最圆，晚点再吃它。",
 246:"我手没抖，是杯子里的棉花糖在游泳。",
 345:"谁点的萝卜？它游到锅底去了！",
 46:"再拍一条。刚才丝丝没笑够。",
 148:"胶卷头上的小孔，也能剪下来吗？",
 247:"我没眨眼！我刚才是睡着了。",
 346:"电影还没开始，桶怎么空了？",
 47:"试音而已。你怎么还点上歌了？",
 149:"你听，这个音跟我那颗铃铛一样。",
 248:"台下的灯关了，我就敢唱大声点。",
 347:"等一下，我那一拍还在路上！",
 48:"我头上这几片叶子，借你挡会儿太阳。",
 150:"籽儿别吐海里，我带了小信封。",
 249:"我走快点，是怕冰棒先到地上。",
 348:"下雨啦！我刚拧了一下帽子。",
 49:"请系好安全带。尤其是后排会飞的。",
 151:"这两根指挥棒，晚上也能用吗？",
 250:"有点颠。要不你也握住我的手？",
 349:"看见那朵像我的云了吗？我捏的。",
 50:"水温刚好。谁再加热水谁出去。",
 152:"这么小一瓶，得留着给瓶子洗澡。",
 251:"我是来泡澡的，不是来冲牛奶的。",
 350:"你后背那朵泡泡有尾巴啦！",
 51:"别凑这么近。扇出来的风够分。",
 153:"这枚小印我想盖在第一本收藏册上。",
 252:"这张写坏了。那朵花留给你。",
 351:"我只画了一条鱼，另一条自己游来的。",
 52:"下潜三米，捞回方块的饭勺一把。",
 154:"嘘，珊瑚丛里的小乐队要开场啦。",
 253:"我练了好久，贝壳一合上就没声了。",
 352:"找不到我吧？我把条纹换了个顺序。",
 53:"格子排得挺齐。谁咬的这个缺口？",
 155:"绿色那层我留到最后，凉丝丝的。",
 254:"两块饼干夹得挺紧的。你不用扶我。",
 353:"吹蜡烛而已，怎么又多点着一根？",
 54:"集合。最矮的那个，鼓后面出来。",
 156:"这串脚印能带走吗？我拿了铲子。",
 255:"我会滑的！你先教我怎么停。",
 354:"雪人的鼻子借我用用，锅里缺根胡萝卜。",
 55:"我倒挂怎么了？这花也这么开。",
 157:"一片，两片，三片……第四片躲在袖子里！",
 256:"门我开着呢，万一有小蜜蜂想进来。",
 355:"都关灯！我给大家画个发光的圈。",
 56:"太阳都起了，你再睡五分钟吧。",
 158:"山里这块小石头，花纹像整座山。",
 257:"那朵云有点歪。我再缝两针。",
 356:"这声雷小点打，丝丝还在睡。",
 57:"选一张。你刚才看的那张我留着呢。",
 159:"这把钥匙能把昨天再转回来吗？",
 258:"我喜欢靠里这匹，转得没那么快。",
 357:"最后一个节目，给刚才没笑的那位看！",
 58:"星星没迟到。是你把表拨快了。",
 160:"极光收不进瓶子，我画给小熊看了。",
 259:"你离近一点。月亮只借了我一根弦。",
 358:"许愿快点！我快刹不住啦。",
 59:"手伸过来。它只站肯分零食的人。",
 161:"这一小瓶沙子，是从鞋里倒出来的。",
 260:"我刚才没吓一跳，那是铃鼓的声音。",
 359:"愿望说小点声，壶里有回音！",
 60:"窗户留条缝。去年那只燕子还认路。",
 162:"鼓槌借我一下，我想量量船有多长。",
 261:"我走慢点，裙子上这朵茉莉快开了。",
 360:"灯谜的谜底在背面。别转，我会晕！",
 61:"别催，最后一个还在跟站台道别。",
 163:"今天收到了三张票根，还是连号的！",
 262:"过隧道啦。蛋糕我替你按着。",
 361:"开车！等等，我还没上去！",
 62:"这一串不卖。少一颗你就知道了。",
 164:"这只梨长得像葫芦，得单独摆。",
 263:"别盯着我看呀，脸都跟果子一个色了。",
 362:"你闻闻就行，牙印我数得清。",
 63:"还有谁没签收？我在门口都站麻了。",
 165:"少一颗纽扣的都来看看，先说颜色。",
 264:"我、我就抽了一张，剩下的自己跟过来的。",
 363:"好了，以后挨说的时候就派它去。",
 64:"点了双层的那位，把上面那个我扶一下。",
 166:"这颗太大了，吸管过不去。归我啦。",
 265:"我真没动，是面条先缠上来的！",
 364:"先别挤！我还没想好往哪边喷。",
 65:"我在值班。值的是被窝里的夜班。",
 167:"上层放吃的，下层放舍不得吃的。",
 266:"我认路！是这条路又偷偷拐了个弯。",
 365:"少了一只？你再洗一遍，我一定还你。",
 66:"叫你拌匀，没叫你把我也拌进去。",
 168:"这碗里有只小燕子，我想先把它捞起来。",
 40:"烤多了。……你挑个好看的。",
 142:"最后一颗是贝壳形的！这颗我不吃。",
 241:"我来守夜。那个……能开着灯守吗？",
 340:"嘘，先别告诉丝丝她也有胡子。",
 33:"开往被窝的末班车。打哈欠的那位，上车。",
 134:"我问过啦。信送到，邮票就归我。",
 233:"我一紧张，大家就都听见了。",
 334:"你摇呀。怎么，刚才不是挺想喝的吗？",
 34:"我拉最后一遍。……你怎么又睡着了？",
 135:"不卖。这个也不卖。你来看看就好。",
 234:"这把伞能撑两个人。你再靠近点嘛。",
 335:"这座山本来不在这儿。我打了个喷嚏。",
 35:"线给我。我倒要看看谁放谁。",
 136:"茶可以续，杯底那朵花给我留着。",
 235:"刚才那圈不算，我在找观众席上的你。",
 336:"你脸上那道彩虹，先借你戴一会儿。",
 36:"再给你五分钟。别看我，我没把它倒过来。",
 137:"我在这颗星球上，发现了一颗籽！",
 236:"你等一下，我得侧着进门。",
 337:"你刚刚擦嘴，用的是我袖子！",
 37:"我自己会飞干的。先把袜子拿走。",
 138:"这个瓶盖跟昨天那个，背面不一样。",
 237:"我在这儿指挥交通。那片叶子先过。",
 139:"菜吃完了。你问问，盘子能打包吗？",
 238:"牛奶是给你点的。先、先让我喝一口！",
 38:"挺甜的。眼泪是我自己要流的。",
 338:"我喊三遍了。你们就没一个人来盛我？",
 239:"等一下！你夹的这根连着我呢！",
 39:"谁自拍了？我看看镜头脏没脏。",
 140:"抓到贝壳了！诶，怎么我也在动？",
 240:"我是在抖腿。跟它开没开没关系。",
 339:"丢饼干那段，我帮你删干净了！",
 141:"嘘，最小的那个说，它里面还有。",
 30:'跑调的是风。你睡吧，我再吹一遍。',31:'别鼓掌，还没开……咳，再响一点。',32:'谁说我飞不动？我在等你跟上。',
 131:'这只瓶子里，装的是上次赶海的声音。',132:'狮子嘴里还能藏三颗小贝壳！',133:'还缺最后一枚。咦，我算不算？',
 230:'才没脸红，是扇子上的桃花映的。',231:'我敢飞！你先把梯子扶稳。',232:'我才没躲。是这笼包子缺一个。',
 331:'我把鱼放进水里了。哎，谁关的灯？',332:'今日有雨。只下在小兰头顶！',333:'三、二……噗。骗你的，嘿嘿！',
 4:'别关月亮，我还有一页没看完。',5:'今天的第一道命令，蛋糕切四份！',
 20:'我唱高音的时候，玫瑰就开了。',21:'看见了吗？那四颗星是我们。',22:'蜂王准许大家再蘸一点。',23:'耳朵里藏了半片海。',25:'这回轮到我，给太阳点灯。',26:'我不是蒜。你再闻一下？',27:'别拉绳子！那是我的脚！',
 104:'这朵云刚晒过，给你躺一半。',105:'嘘，花心里有蜂蜜在打呼。',120:'借一朵百合，当你的骑士。',121:'全军听令，抹茶少冰！',122:'贝壳一响，潮水就听我的。',123:'我的鹿角，刚好能挂住银河。',124:'嗷——我练了一整晚。像吗？',125:'第一片雪，先落在你手里。',126:'谁开了火？我还在里面呢！',127:'帮我把被子上的酱油擦一下。',128:'再摇一下，我就掉出来了！',
 204:'睡不着的话，就数我的耳朵吧。',205:'给你一朵，藏在耳朵后面。',220:'先说好，裙摆上的糖花归我。',221:'嘘，蝴蝶在给我梳头。',222:'今晚的海底，由我来开灯。',223:'把钟拨慢一点，就能再玩一会儿。',225:'月亮上空着一把椅子，给你。',226:'别拽耳朵！你得抓住叶子。',227:'丝丝分熟，再等一小会儿。',
 304:'许个愿吧，这次我不捣蛋。',305:'头上这颗桃子，等大家来了再分！',320:'一、二、三……等一下再捂耳朵！',321:'这团小火苗，闻起来是草莓味。',322:'藤蔓长到哪儿，春天就到哪儿。',323:'我给每一株珊瑚，都起了名字。',324:'太阳没丢，我就挡一下下。',325:'数到第九条尾巴，我就出现。',326:'怎么炸着炸着，把我也裹上了？',327:'鸭子是船长，我只是泡泡。',328:'报告母星，蛋糕已经成功捕获！'
};
const stages=new Map(),soundCache=new Map();
let fanfare=null,unveilId=0,deckTick=0,focusCard=null,wasGallery=false,lockedFlip=false,oldScroll=0;
function warmStage(t){
 if(!stages.has(t)){
  const img=new Image();img.src=asset('theatre'+t);stages.set(t,img)
 }
 return stages.get(t)
}
function scoreBuffer(t){
 if(!aud||!s.sfx||!aud.decodeAudioData)return Promise.resolve(null);
 if(soundCache.has(t))return soundCache.get(t);
 const promise=(async()=>{
  const ctx=aud;
  let bytes;
  if(standalone)bytes=Uint8Array.from(atob(motif[t]),v=>v.charCodeAt(0)).buffer;
  else{
   const response=await fetch(motif[t],{cache:'force-cache',credentials:'omit'});
   if(!response.ok)throw Error('reveal');
   bytes=await response.arrayBuffer()
  }
  return new Promise((resolve,reject)=>ctx.decodeAudioData(bytes,resolve,reject))
 })().catch(()=>{soundCache.delete(t);return null});
 soundCache.set(t,promise);return promise
}
function hush(){
 if(!fanfare)return;
 const {node,g}=fanfare;fanfare=null;musicVolume();
 try{let t=aud.currentTime;g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,.035);node.stop(t+.18)}catch{}
}
function flourish(t,buffer){
 if(!s.sfx||!aud||document.hidden)return;
 hush();
 if(buffer)try{
   const node=aud.createBufferSource(),g=aud.createGain();node.buffer=buffer;
   g.gain.value=t===3?.47:.53;node.connect(g).connect(aud.destination);node.start(0);
   fanfare={node,g};musicVolume();node.onended=()=>{if(fanfare?.node===node){fanfare=null;musicVolume()}};return
 }catch{}
 play(t===2?[587,740,880,1109,1319,1760]:t===3?[196,392,494,588,784,988,1175,1568]:[261,784,523,988,1319,1568,1976,2093],.094,.065)
}
function ping(t){
 if(t<2)return play(t?[659,784,1046]:[523,659],.075,.04);
 const lists={2:[587,740,880,1109,1175],3:[392,494,587,784,988,1175,1568],4:[523,659,784,988,1175,1319,1568,2093]};
 play(lists[t],.065,.061);
 play(t===2?[294,440,587]:t===3?[196,294,392,588]:[262,392,494,659],.122,.052)
}
function warmPack(){
 for(const c of pack){
   if(c.t>=2&&c.count===1){warmStage(c.t);scoreBuffer(c.t)}
   const k='p'+K.owner(c.code)+'-'+K.slot(c.code);
   const img=new Image();img.src=smallCard50(c)&&thumbMap32[k]||asset(k)
 }
}
function sessionFor(cards){
 const prior=s.revealLog;
 return prior&&prior.first===cards[0].seq&&prior.len===cards.length?prior:{first:cards[0].seq,len:cards.length,view:'intro',shown:[],opened:[],slow:false}
}
function opening(){
 clearTimeout(revealTimer);clearTimeout(deckTick);lockedFlip=false;
 pack=s.pending;s.revealLog=sessionFor(pack);openCards=new Set(s.revealLog.opened);
 const ten=pack.length>1;warmPack();
 if(s.revealLog.view==='all')return showPack();
 if(s.revealLog.view==='table'){
   const unviewed=pack.find(c=>openCards.has(pack.indexOf(c))&&isDebut(c));
   if(unviewed)return spotlight(unviewed);
   return lay()
 }
 panel('opening',ten?'十连抽 · 甜心礼盒':'甜心衣装卡',
 '<button class="openGift" data-act="'+(ten?'lay':'showPack')+'">'+ic(2)+'<b>'+(ten?'点礼盒，自己翻牌':'轻触礼盒揭晓')+'</b></button>'+
 (ten?line('也可以让卡片一张张自动翻开。','note'):''),
 row(ten?button('慢慢翻开','slow','pink'):'',button('直接揭晓','showPack','soft')),true);
 play([392,523,659,784],.11);
 if(!ten)revealTimer=setTimeout(showPack,950)
}
function isDebut(c){return c.t>=2&&c.count===1&&!s.revealLog.shown.includes(c.code)}
function pendingArt(){return pack.filter(isDebut)}
function slowFlip(){
 if(!s.pending||!['flips','opening'].includes(modal)||lockedFlip)return;
 if(s.revealLog.paused46){s.revealLog.resumed46=true;delete s.revealLog.paused46}
 s.revealLog.slow=true;lay()
}
function pauseDeck(){
 if(!s.pending||modal!=='flips')return;
 if(s.revealLog.slow&&openCards.size>0&&openCards.size<10)s.revealLog.paused46=true;
 clearTimeout(deckTick);s.revealLog.slow=false;save();updateDeckText();
}
function scheduleFlip(wait=770){
 clearTimeout(deckTick);
 if(!s.revealLog?.slow||document.hidden||modal!=='flips'||lockedFlip)return;
 deckTick=setTimeout(()=>{
   if(!s.revealLog?.slow||document.hidden||modal!=='flips'||lockedFlip)return;
   const idx=pack.findIndex((_,i)=>!openCards.has(i));
   if(idx<0)showPack();else lay(idx,true)
 },wait)
}
function updateDeckText(){
 if(modal!=='flips'||!s.pending)return;
 const auto=s.revealLog.slow,done=openCards.size===10;
 $('heading').textContent='翻开衣装卡 · '+openCards.size+' / 10';
 sheet.querySelector('footer').innerHTML=row(done?'':button(auto?'暂停翻牌':openCards.size?'继续慢翻':'慢慢翻开',auto?'pauseDeck':'slow','soft'),button(done?'查看结果':'全部翻开','showPack'))
}
function lay(index,auto=false){
 const resumed=modal===''&&index===undefined&&s.pending===pack&&s.revealLog?.view==='table';
 if(!s.pending||lockedFlip||(!resumed&&!['opening','flips','unveil'].includes(modal)))return;
 clearTimeout(deckTick);
 const log=s.revealLog;log.view='table';
 const front=c=>'<button class="flip" disabled>'+cardPic(c,true)+'</button>';
 if(modal!=='flips'){
   const shown=pack.map((c,i)=>openCards.has(i)?front(c):'<button class="back" data-act="flip.'+i+'" aria-label="翻第 '+(i+1)+' 张">'+ic(2)+'</button>').join('');
   panel('flips','翻开衣装卡',line(log.slow?'一张一张，看看谁来啦。':'点一张还没翻开的卡。','tip turnName')+'<div class="pack">'+shown+'</div>',row(button('全部翻开','showPack')),true);
   updateDeckText()
 }
 if(index===undefined){updateDeckText();save();return scheduleFlip(openCards.size?780:440)}
 if(openCards.has(index)||!pack[index])return scheduleFlip();
 const c=pack[index],slot=el(sheet,'.pack').children[index];
 if(!auto)log.slow=false;
 if(auto)log.auto46=true;
 else{delete log.resumed46;delete log.paused46}
 openCards.add(index);log.opened=[...openCards];
 if(log.opened.length===10)track('finishFlip46',log);
 save();
 slot.outerHTML=front(c);
 const card=el(sheet,'.pack').children[index];
 card.classList.add('turnNew','glow'+c.t);
 el(sheet,'.turnName').textContent=names[K.owner(c.code)]+' · '+looks[K.owner(c.code)][K.slot(c.code)]+'　'+c.label;
 updateDeckText();
 if(isDebut(c)){
   lockedFlip=true;play([440,659,880],.067);
   deckTick=setTimeout(()=>{lockedFlip=false;if(modal==='flips'&&s.pending)spotlight(c)},lowMotion?50:510);
   return
 }
 ping(c.t);celebrate(c.t);
 scheduleFlip(openCards.size===10?1300:c.t>=2?1160:820)
}
function showPack(){
 clearTimeout(revealTimer);clearTimeout(deckTick);lockedFlip=false;
 if(!s.pending)return;
 s.revealLog.view='all';s.revealLog.slow=false;
 const c=pendingArt()[0];if(c)return spotlight(c);
 completePack()
}
function replaySpotlight(){
 if(modal!=='wardrobe'||!K.owns(s,showcase,preview))return;
 const code=K.id(showcase,preview),t=K.tier(code);
 if(t<2)return;
 oldScroll=el(sheet,'.rack').scrollTop;
 spotlight({code,t,count:s.pieces[code]},true)
}
function spotlight(c,repeat=false){
 clearTimeout(deckTick);clearTimeout(revealTimer);lockedFlip=false;
 const token=++unveilId;focusCard=c;wasGallery=repeat;
 const who=K.owner(c.code),x=K.slot(c.code),tier=c.t;
 const ten=!repeat&&pack.length===10,nextCount=ten?pendingArt().length-1:0;
 const keepPlaying=ten&&s.revealLog.view==='table'&&openCards.size<10;
 const label=repeat?'回到衣橱':!ten?'收下新衣':keepPlaying?'继续翻牌':nextCount>0?'下一套新衣':'查看结果';
 const headline=repeat?'衣橱珍藏':'首次获得';
 const stars=Array.from({length:tier+1},(_,i)=>'<i style="--ix:'+i+'">✦</i>').join('');
 const bg=warmStage(tier);
 const portrait='<div class="premiere debut'+tier+' waiting">'+
  '<img class="artBackdrop" alt="" src="'+asset('theatre'+tier)+'"><div class="rays5"></div><div class="orbit5"></div><div class="orbit5 second"></div><div class="artShade"></div>'+
  '<div class="posterBody"><div class="shoeShadow"></div>'+guest(who,x,'newCostume')+'</div>'+
  '<canvas class="artFx" aria-hidden="true"></canvas><div class="veil"></div><div class="starPop"></div>'+
  '<div class="presentTop"><span>✦ '+headline+' ✦</span>'+(ten?'<button data-act="directResult">跳到结果 ›</button>':'')+'</div>'+
  '<div class="artTitle"><strong>'+K.ranks[tier]+'</strong><div>'+stars+'</div></div>'+
  '<div class="artWords"><small>'+names[who]+'　·　'+K.themes[K.theme(who,x)]+'主题</small><h3>'+looks[who][x]+'</h3><p>「'+flavor[c.code]+'」</p></div>'+
  '<div class="artCTA"><button class="btn" data-act="endArt">'+label+' <span>›</span></button></div></div>';
 panel('unveil',headline+' · '+K.ranks[tier]+' · '+looks[who][x],portrait,'',true);
 const scene=el(sheet,'.premiere'),hero=el(scene,'.newCostume');
 const ready=img=>img.complete?Promise.resolve():new Promise(resolve=>{img.addEventListener('load',resolve,{once:true});img.addEventListener('error',resolve,{once:true})});
 const go=async()=>{
  const buffer=await Promise.race([Promise.all([scoreBuffer(tier),ready(hero),ready(bg)]).then(a=>a[0]),new Promise(r=>setTimeout(()=>r(null),3500))]);
  if(token!==unveilId||!scene.isConnected||modal!=='unveil')return;
  scene.classList.remove('waiting');flourish(tier,buffer);
  if(!lowMotion)starField(el(scene,'.artFx'),tier,token)
 };
 go()
}
function endSpotlight(skip=false){
 if(modal!=='unveil'||!focusCard)return;
 ++unveilId;hush();
 const code=focusCard.code;focusCard=null;
 if(wasGallery){
  wasGallery=false;portrait46=code;closet(showcase,preview);el(sheet,'.rack').scrollTop=oldScroll;return
 }
 if(!s.pending)return;
 const log=s.revealLog;
 if(!log.shown.includes(code))log.shown.push(code);
 save();
 if(skip)return completePack();
 if(log.view==='table'&&openCards.size<10)return lay();
 showPack()
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)hush();
 else if(modal==='flips'&&s.revealLog?.slow&&!lockedFlip)scheduleFlip()
});

// One lightweight canvas for the gathering stardust, impact ring and falling petals.
function starField(cv,t,token){
 const ctx=cv.getContext('2d'),w=cv.clientWidth,h=cv.clientHeight;if(!ctx||!w||!h)return;
 const density=Math.min(window.devicePixelRatio||1,1.65);
 cv.width=w*density;cv.height=h*density;ctx.scale(density,density);
 const zero=performance.now(),pi=Math.PI,ox=w*.5,oy=h*.446;
 const palette=t===2?['#fffad0','#f7bfff','#b7edff','#eef2ff']:t===3?['#fff696','#ffcd48','#ff8a39','#fff5b5']:['#ff88e0','#62ffff','#f8f4ab','#fff8fe','#a9f9a6'];
 const points=Array.from({length:50+17*t},(_,j)=>({a:Math.random()*pi*2,r:.24+Math.random()*.66,delay:Math.random()*.18,dur:.78+Math.random()*.91,s:1.35+Math.random()*4.1,v:Math.random()*5+.7,color:palette[j%palette.length],j}));
 const sparkle=(x,y,r,angle,color,opacity,kind)=>{
  if(opacity<.015||r<.1)return;
  ctx.globalAlpha=Math.min(1,opacity);ctx.fillStyle=color;ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.beginPath();
  if(kind===0){
    ctx.moveTo(0,-r*1.55);ctx.quadraticCurveTo(.12*r,-.13*r,r,0);ctx.quadraticCurveTo(r*.12,.12*r,0,r*1.55);ctx.quadraticCurveTo(-.12*r,.12*r,-r,0);ctx.quadraticCurveTo(-.12*r,-.12*r,0,-r*1.55)
  }else if(kind===1){ctx.ellipse(0,0,r*1.35,.55*r,0,0,pi*2)}
  else{ctx.arc(0,0,.65*r,0,pi*2)}
  ctx.fill();ctx.restore()
 };
 const draw=now=>{
  if(token!==unveilId||!cv.isConnected||modal!=='unveil')return;
  let a=(now-zero)*.001,u=a-.76;if(a>5.4){ctx.clearRect(0,0,w,h);return}
  ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation='source-over';
  if(u>=0&&u<.79)for(let i=0;i<3;i++){
    const z=(u-i*.094)*1.85;
    if(z<0||z>1)continue;
    ctx.lineWidth=1+4*(1-z);ctx.globalAlpha=(1-z)*.88;ctx.strokeStyle=palette[i];ctx.beginPath();ctx.arc(ox,oy,w*(.11+.70*(1-(1-z)**2)),0,2*pi);ctx.stroke()
  }
  points.forEach(p=>{
   let b=u-p.delay;
   if(u<0){
    const l=p.a+a*1.75,r=w*p.r*(.08+Math.pow(1-a/.77,1.35));
    sparkle(ox+Math.cos(l)*r,oy+Math.sin(l)*r,p.s*(a+.38),l,p.color,a*1.65,p.j%3)
   }else if(b>0&&b<p.dur){
    const z=b/p.dur,l=p.a+.28*z,r=p.r*w*(1-(1-z)**3);
    const x=ox+r*Math.cos(l),y=oy+r*Math.sin(l)+z*z*h*.24;
    if(z<.4&&p.j%3===0){ctx.lineWidth=1.75;ctx.strokeStyle=p.color;ctx.globalAlpha=.86-2*z;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-r*.24*Math.cos(l),y-r*.24*Math.sin(l));ctx.stroke()}
    sparkle(x,y,p.s*(1.7-z),p.a+z*p.v,p.color,Math.min(1,3-3*z),p.j%3)
   }
   if(u>.42&&p.j<43){
    let f=(u-.42)*(.09+p.r*.17);
    let x=w*(p.j+.33)/43+Math.sin(f*13+p.v)*24;
    if(Math.abs(x-ox)<w*.29&&f>.25&&f<.63)return;
    sparkle(x,h*(f-p.delay),p.s*(1+Math.sin(u*p.v)*.36),u+p.a,p.color,Math.min(.85,4.5-u),p.j%2)
   }
  });
  requestAnimationFrame(draw)
 };
 requestAnimationFrame(draw)
}

function completePack(){
 clearTimeout(revealTimer);
 if(!s.pending)return;
 const cards=s.pending;s.pending=null;delete s.revealLog;save();pack=cards;
 const ten=cards.length===10,top=Math.max(...cards.map(c=>c.t)),c=cards[0];
 const returned=cards.filter(x=>x.refund===K.refundCoins).length;
 const title=!ten&&returned?'彩框返还':top===4?'超级隐藏现身！':top===3?'惊喜 · HR！':ten?'十连揭晓':c.count===1?'抽到新衣啦！':c.g>K.grade(c.count-1)?'合成'+K.frames[c.g]+'！':'同款又来啦！';
 if(top>=2)ping(top);else play([523,659,784,1046],.09);
 if(ten){
  const count=cards.filter(c=>c.count===1).length,up=cards.filter(c=>c.g>K.grade(c.count-1)).length;
  panel('multi',title,money()+
  '<div class="pack">'+cards.map(c=>'<button class="flip" data-act="inspect.'+c.code+'">'+cardPic(c,true)+'</button>').join('')+'</div>'+
  line(count+' 套新衣　'+(10-count)+' 张重复　'+up+' 次升框','tip')+(returned?line('<span class="cash27">'+returned+' 件彩框重复款，已返还 '+coins(returned*K.refundCoins)+' 金币</span>','note cashback27'):line('点卡片试穿，重复卡已自动合成。','note')),
  row(button('回卡池','gacha','soft'),button('去衣橱','closet')))
 }else{
   showcase=K.owner(c.code);preview=K.slot(c.code);
   panel('prize',title,money()+cardPic(c)+line(names[showcase]+' · '+K.frames[c.g]+'　'+refundText27(c),'tip')+
   pieceLabel(c.code)+line('“'+(flavor[c.code]||K.bios[showcase])+'”','note'),
   row(button('回卡池','gacha','soft'),button('穿上它','use')))
 }
 sheet.classList.add('shine'+top);celebrate(top);
}
let wardrobeSort=-2;
function tabWard(n){
 const slots=wardSlots(n);
 closet(n,slots.includes(s.wear[n])?s.wear[n]:slots[0])
}
function filterWard(t){
 if(!Number.isInteger(t)||t< -2||t>K.ranks.length)return;
 wardrobeSort=t;
 const item=wardSlots(showcase)[0];
 closet(showcase,item===undefined?s.wear[showcase]:item)
}
function wardSlots(n){
 return looks[n].map((_,j)=>j).filter(x=>wardrobeSort===-2|| (wardrobeSort===K.ranks.length?x>K.slot(K.bakes37[n]):wardrobeSort===-1?K.owns(s,n,x):K.rarity(n,x)===wardrobeSort)).sort((a,b)=>K.rarity(n,a)-K.rarity(n,b)||a-b);
}
// Small list images load near the scroll window. Keep detail views and offline files full size.
function mini50(k,alt,cl='',lazy=true){
 if(standalone)return image(k,alt,cl);
 const thumb=thumbMap32[k],full=asset(k);
 return '<img alt="'+alt+'" class="'+cl+'" draggable="false" decoding="async" '+(lazy?'data-mini32':'src')+'="'+(thumb||full)+'"'+(thumb?' data-full32="'+full+'"':'')+'>'
}
function miniGuest50(n,j,cl='',lazy=true){
 return mini50('p'+n+'-'+j,names[n]+' · '+looks[n][j],cl,lazy)
}
// A restored ranking is rebuilt from markup, so handle failed thumbnails on the sheet.
sheet.addEventListener('error',e=>{
 const img=e.target,full=img.dataset?.full32;
 if(full&&img.isConnected&&img.getAttribute('src')!==full)img.src=full
},true);
function rackImage32(n,j){
 return j===s.wear[n]||j===preview?guest(n,j):miniGuest50(n,j)
}
function stopRack32(){
 if(rackObserver32){rackObserver32.disconnect();rackObserver32=null}
}
function watchRack32(rack=el(sheet,'.rack')){
 if(!rack||standalone)return;
 stopRack32();
 // On short screens the ranking scrolls inside .content instead of #rankList.
 if(rack.id==='rankList'&&getComputedStyle(rack).overflowY==='visible')rack=rack.parentElement;
 const imgs=[...rack.querySelectorAll('img[data-mini32]:not([src])')];
 if(!imgs.length)return;
 const load=img=>{
   if(!img.isConnected||img.hasAttribute('src'))return;
   img.src=img.dataset.mini32
 };
 if(typeof window.IntersectionObserver==='function')try{
   rackObserver32=new IntersectionObserver((items,observer)=>{
     if(observer!==rackObserver32)return;
     for(const item of items)if(item.isIntersecting||item.intersectionRatio>0){observer.unobserve(item.target);load(item.target)}
   },{root:rack,rootMargin:'114px'});
   for(const img of imgs)rackObserver32.observe(img);
   return
 }catch(_){stopRack32()}
 // Embedded browsers without IntersectionObserver can also request just the visible rows.
 let frame=0;
 const refresh=()=>{
   frame=0;if(!rack.isConnected)return;
   const clip=rack.getBoundingClientRect();
   for(const img of imgs){
     if(img.hasAttribute('src'))continue;
     const b=img.parentElement.getBoundingClientRect();
     if(b.top<=clip.bottom+114&&b.bottom>=clip.top-114&&b.left<=clip.right+114&&b.right>=clip.left-114)load(img)
   }
 };
 const queue=()=>{if(!frame)frame=requestAnimationFrame(refresh)};
 rack.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);
 rackObserver32={disconnect(){
   if(frame)cancelAnimationFrame(frame);
   rack.removeEventListener('scroll',queue);window.removeEventListener('resize',queue)
 }};
 queue()
}
let tried46=[],portrait46=-1;
function closet(n=showcase,x=s.wear[n],keep=false){
 if(modal!=='wardrobe'&&modal!=='unveil'){tried46=[];portrait46=-1}
 const offset=keep&&el(sheet,'.rack')?el(sheet,'.rack').scrollTop:0;
 if(modal!=='wardrobe'&&modal!=='unveil')wardrobeSort=-2;
 showcase=n;preview=x;
 const worn=s.wear[n]===x,unlocked=K.owns(s,n,x),code=K.id(n,x),fg=K.frame(s,code),hidden=K.tier(code)===4&&!unlocked;
 const tabs='<div class="tabs">'+names.map((nm,i)=>'<button class="'+(i===n?'active':'')+'" data-act="tab.'+i+'">'+nm+'</button>').join('')+'</div>';
 const options=[['全部',-2],['已有',-1],['上新',K.ranks.length],...K.ranks.map((v,i)=>[v,i])];
 const filter='<div class="selectors" role="group" aria-label="服装筛选">'+options.map(([t,z])=>'<button class="'+(z===wardrobeSort?'sel':'')+'" aria-pressed="'+(z===wardrobeSort)+'" data-act="sort.'+(z)+'">'+t+'</button>').join('')+'</div>';
 const rack='<div class="rack">'+wardSlots(n).map(j=>{
   const have=K.owns(s,n,j),k=K.id(n,j),t=K.tier(k),g=K.frame(s,k),secret=!have&&t===4;
   return '<button data-act="try.'+j+'" class="look rarity'+t+' '+(x===j?'active ':'')+(have?'':'locked')+fclass(g)+'">'+(j?tag(t):'')+(secret?'<span class="secret">?</span>':rackImage32(n,j))+'<b>'+(secret?'未揭晓':looks[n][j])+'</b>'+
   (s.wear[n]===j?tickIcon:have?'':'<span class="lockmark" aria-label="未获得"><svg viewBox="0 0 20 24"><path d="M5 10V7a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="3"/><rect x="2" y="9" width="16" height="13" rx="3" fill="currentColor"/><circle cx="10" cy="15" r="2" fill="white"/></svg></span>')+'</button>'
 }).join('')+'</div>';
 const description=hidden?'抽到后揭晓':[
   K.isGuofeng(n,x)?'国风':'',
   x?K.themes[K.theme(n,x)]+'主题':'初始造型',
   worn?'已穿上':unlocked?'已拥有':'试穿中'
 ].filter(Boolean).join(' · ');
 const current='<div class="fitting fitTier'+K.tier(code)+(unlocked?'':' undrawn')+'">'+(hidden?'<span class="secret">?</span>':guest(n,x,fg>=3?'sway':''))+'<div><h3>'+(hidden?'超级隐藏':looks[n][x])+'</h3><p>'+description+'</p>'+(x&&unlocked?'<b class="gradeTag">'+K.frames[fg]+'</b>'+pieceLabel(code):'<small>'+(K.bakes37.includes(code)?'12 月 25 日限定赠礼':x?'只能抽卡获得':n===3?'捣蛋时也穿这套！':K.bios[n])+'</small>')+'</div></div>';
 const posterButton=unlocked&&K.tier(code)>=2?'<button data-act="gallery" class="artReplay">✦ 看立绘</button>':'';
 const fast='<div class="quickBar"><button class="dressBest" data-act="bestDress" '+(s.owned.length?'':'disabled')+'>'+image('pins')+'全员穿最稀有</button>'+(posterButton||'<span>同级优先高阶边框</span>')+'</div>';
 panel('wardrobe','伙伴衣橱',tabs+current+fast+filter+rack+
 '<small class="countLine">'+names[n]+' '+s.owned.filter(k=>K.owner(k)===n).length+' / '+(looks[n].length-1)+'　·　总收藏 '+s.owned.length+' / '+K.all.length+'</small>',
 row(button('去抽卡','gacha','pink'),!unlocked?button('返回','exit','soft'):worn?button('完成','exit'):button('穿上这套','use')));
 if(keep)el(sheet,'.rack').scrollTop=offset;
 watchRack32();
}
function bestDress(){
 if(modal!=='wardrobe'||!s.owned.length)return;
 const changed=K.equipBest(s);
 if(returnToParty)s.wear.forEach((v,n)=>K.choose(s,partyIndex,n,v));
 tried46=[];portrait46=-1;track('change',{auto46:changed});wardrobeSort=-2;save();render();closet(showcase,s.wear[showcase]);
 const item=el(sheet,'.look.active'),rack=el(sheet,'.rack');
 if(item&&rack)rack.scrollTop=Math.max(0,item.getBoundingClientRect().top-rack.getBoundingClientRect().top-6);
 play([523,659,784,1046],.08);panelToast(changed?'已为 '+changed+' 位伙伴换上最稀有的衣服':'已经穿着最稀有的衣服啦')
}
function inspect(k){closet(K.owner(k),K.slot(k))}
function dress(){
 const before46=s.wear[showcase];
 if(!K.wear(s,showcase,preview))return;
 if(returnToParty){K.choose(s,partyIndex,showcase,preview);styling=showcase}
 const wardrobe46=modal==='wardrobe'&&before46!==preview;
 track('change',{back46:wardrobe46&&tried46[showcase]===preview,art46:wardrobe46&&portrait46===K.id(showcase,preview)});
 if(wardrobe46)tried46[showcase]=before46;
 portrait46=-1;play([523,784,1046]);save();render();
 const msg=names[showcase]+'穿上了'+looks[showcase][preview];
 if(modal==='prize'){leave();if(!dial.open)banner(msg);else panelToast(msg)}
 else{closet(showcase,preview,true);panelToast(msg)}
}
function panelToast(msg){
 if(modal==='grove')dial.querySelectorAll('.panelToast').forEach(v=>v.remove());
 const label=document.createElement('div');label.className='panelToast';label.textContent=msg;dial.appendChild(label);setTimeout(()=>label.remove(),1750)
}
const pictures=[
 ['第五关 · 林中小宴','方块把桌布从头上扯下来。','“哼，这么香，我就勉强当一次评委！”'],
 ['第十关 · 满月晚餐','三把椅子旁，多了一只倒扣的小木桶。','“这是我给自己带的。没打算坐很久。”'],
 ['第十五关 · 第四把椅子','丝丝把第四把椅子推到桌边。小兰掏出一直藏着的那份蛋糕。','“才没给你留呢，刚好多一块。” 方块低头咬了一大口，连星星发夹都笑歪了。']
];
function photo(n){
 const story=pictures[(n+1)/5-1];
 return '<div class="photo">'+group()+line(story[1])+line(story[2],'quote')+'</div>'
}
function album(){
 let entries=Object.keys(s.parties).map(Number).sort((a,b)=>b-a).map(i=>{
   const p=s.parties[i],a=K.banquet(i);
   return '<div class="albumCard"><h3>'+a[0]+'</h3>'+stagePortrait(p.wear)+line('第 '+(i+1)*30+' 关 · '+(p.rating?'最高 '+p.rating+' 分':'旧版合影')+' · '+p.score+' 金币','tip')+line(a[3],'note')+row(p.rating?button('回看举牌','replayVotes.'+i,'soft'):'',button('再次参选','party.'+i))+'</div>'
 }).join('');
 const pages=s.album.filter(n=>[4,9,14].includes(n)).slice().sort((a,b)=>a-b).map(n=>'<h3>'+pictures[(n+1)/5-1][0]+'</h3>'+photo(n)).join('');
 panel('album','宴会相册',clipShelf()+(entries||line('第 30 关通关后，第一张宴会合影就会留在这里。','tip')),
 row(button('回日历','backMap','soft'),button('返回','exit')));
 if(pages)el(sheet,'.content').insertAdjacentHTML('beforeend','<div class="keepsakes"><h3>厨房里的回忆</h3>'+pages+'</div>');
}
// Anchor the prompt to the real dock button, even after a rotation or resize.
function unlockGuide18(stage){
 if($('guide18')||conflict||dial.open)return;
 const home=stage===K.homeAfter,el=$(home?'village':'medals'),turn=r;
 if(!el||!(home?K.canVisit(s):K.canSeeMedals(s)))return;
 const root=document.createElement('div');
 root.id='guide18';root.className=home?'guideHome18':'guideMedal18';
 root.innerHTML='<div class="halo18"></div><article role="status">'+
 '<div class="ribbon18">第 '+stage+' 关 · 新解锁</div>'+
 '<div class="say18">'+image('nini','亚梦')+'<div><strong>'+(home?'四位甜心的家开门啦！':'成就册解锁啦！')+'</strong>'+
 '<p>'+(home?'点「家园」，去草地上给四位甜心盖个家吧。':'点「成就」，看看你攒了多少枚勋章！')+'</p></div></div>'+
 '<button id="later18" type="button">稍后再看</button></article>'+
 '<svg class="arrow18" aria-hidden="true" viewBox="0 0 60 48"><path d="M19 4H41V20H54L30 44 6 20H19Z" fill="#ffb538" stroke="#84411d" stroke-width="7" stroke-linejoin="round"/><path d="M19 4H41V20H54L30 44 6 20H19Z" fill="#ffb538" stroke="#fff7cd" stroke-width="4" stroke-linejoin="round"/><path d="M25 10H35" stroke="white" stroke-width="3" stroke-linecap="round"/></svg>';
 document.body.appendChild(root);
 const card=root.querySelector('article'),later=$('later18');
 const observer=typeof ResizeObserver==='function'?new ResizeObserver(fit):null;
 observer?.observe(el);observer?.observe(card);
 function fit(){
   if(!root.isConnected)return;
   const b=el.getBoundingClientRect(),x=b.left+b.width/2,below=b.top<innerHeight/2;
   if(b.width<1){root.style.visibility='hidden';return}
   root.style.visibility='visible';
   const box={width:card.offsetWidth},h=card.offsetHeight;
   root.classList.toggle('below18',below);
   let pad=home?6:4;
   const left=Math.max(3,b.left-pad-(home?7:0)),right=Math.min(innerWidth-3,b.right+pad);
   Object.assign(root.querySelector('.halo18').style,{left:left+'px',width:right-left+'px',height:b.height+pad*2+'px',top:b.top-pad+'px'});
   Object.assign(card.style,{left:Math.max(10,Math.min(innerWidth-box.width-10,x-box.width/2))+'px',top:Math.max(9,Math.min(innerHeight-h-9,below?b.bottom+55:b.top-h-55))+'px'});
   Object.assign(root.querySelector('.arrow18').style,{left:x-22+'px',top:(below?b.bottom+10:b.top-45)+'px'});
 }
 function finish(open){
   if(!root.isConnected)return;
   window.removeEventListener('resize',fit);window.visualViewport?.removeEventListener('resize',fit);
   document.removeEventListener('click',click,true);document.removeEventListener('keydown',keys,true);
   observer?.disconnect();root.remove();el.removeAttribute('aria-describedby');
   if(r!==turn||conflict)return;
   delete turn.result.guide;save();
   if(!open)return result();
   play([659,784,988],.065);
   if(home)openGrove();else extraActions.medals()
 }
 function click(e){
   if(conflict){finish(false);return}
   e.preventDefault();e.stopImmediatePropagation();
   if(el.contains(e.target))finish(true);
   else if(later.contains(e.target))finish(false);
 }
 function keys(e){
   if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();finish(false)}
   else if(e.key==='Tab'){e.preventDefault();(document.activeElement===el?later:el).focus({preventScroll:true})}
   else if((e.key==='Enter'||e.key===' ')&&!e.repeat){e.preventDefault();e.stopImmediatePropagation();finish(document.activeElement!==later)}
 }
 card.id='guideCard18';el.setAttribute('aria-describedby',card.id);
 fit();requestAnimationFrame(fit);el.focus({preventScroll:true});
 document.addEventListener('click',click,true);document.addEventListener('keydown',keys,true);
 window.addEventListener('resize',fit);window.visualViewport?.addEventListener('resize',fit);
 play(home?[392,523,659,784,1046]:[659,784,988,1318],.105,.044)
}

function result(){
 if(r.status==='play'||finishLock)return;
 const n=r.n,i=K.target(n),party=K.isParty(n),entered=!!s.parties[i],last=party&&!entered;
 if(r.status==='lost'){
   panel('result','打烊啦',loss24()||'<div class="hero">'+guest(3)+'</div>'+line('已经上了 '+K.count(r)+' / '+r.orders.length+' 份菜。','tip')+line('点客人可以看合成路线，缺什么就补什么。'),
    row(button('换一关','map','soft'),button('再试一次','start.'+n)),true);return
 }
 if(r.result.guide&&!dial.open)return unlockGuide18(r.result.guide);
 if(r.result.invite&&!r.result.invited&&h6.invites.includes(n+1)){
   r.result.invited=true;save();return fairyWelcome(n+1,false)
 }
 const {perfect,basePay,bonus,earned}=r.result;
 const paidLabel=r.result.double?'首通双倍已到账，重玩不再翻倍':r.result.repeat&&K.isShift(n)?'本关已重玩，仅结算普通金币':'';
 const details=r.result.label?r.result.label+(earned===300?'　★ 满奖达成':''):['过关 +'+basePay,'速度 +'+bonus,!r.result.repeat&&r.extra?(r.special?.kind==='ice'?'解冻':r.special?.kind==='ghost'?'抓到方块':'识破')+' +'+r.extra:'',r.result.paid?'护菜 +'+r.result.paid:'',r.result.double?'<b>狂欢加倍 +'+r.result.double+'</b>':''].filter(Boolean).join('　');
 const note=party?K.banquet(i)[0]+' · 三位评委已就位，最高可得 1000 金币！':(29-n%30)+' 关后 · '+K.banquet(i)[0];
 panel('result',last?'收到宴会请柬！':perfect?'完美通关！':K.isMini(r)?'挑战成功！':'上齐啦！',
 line('第 '+(n+1)+' 关 · '+(r.result.repeat?'重温 · 普通结算':r.special?shifts[r.special.kind].name:menu[n][0])+'　用时 '+(Math.ceil(r.spent/100)/10).toFixed(1)+' 秒','tip')+
 (party?'<div class="partyLetter">'+image('letter')+'</div>':[4,9,14].includes(n)?photo(n):group())+
 '<h3 class="earn">'+(perfect?'★ ':'')+coins('+'+earned)+(r.result.diamonds?' '+gemValue('+'+r.result.diamonds):'')+'</h3>'+line(details,'note')+(paidLabel?line(paidLabel,'note'):'')+
 (!r.result.repeat&&h6.invites.includes(n+1)?'<button class="alsoFair" data-act="fairWin">'+image('nini')+'亚梦的奖励关 · 最高 1000 金币 ›</button>':'')+
 '<button class="toParty" data-act="party.'+i+'">'+note+' ›</button>'+
 (r.result.diamonds&&n+1===K.medalsAfter?line('成就册已解锁！之前达成的成就都能领取啦。','tip'):'')+
 (r.result.diamonds&&n+1===K.homeAfter?line('四位甜心的家已解锁！去草坪上建第一栋小屋吧。','tip'):'')+
 row(button('衣橱','closet','soft'),button('抽卡','gacha','pink'),K.canVisit(s)?button('家园','grove','soft'):'',button('关卡','map','soft'))+
 (M.pending().length?'<button class="medQuick" data-act="medals">'+image('pins')+'领取成就奖励 · '+M.pending().length+' 项 ›</button>':''),
 row(button(K.isShift(n)||K.isGem(n)?'普通重玩':'再玩一次','start.'+n,'soft'),last?button('去宴会选装','party.'+i):button('下一关','start.'+(n+1))),true)
}
function retry(){
 if(!r.started)return start(r.n);
 panel('confirm','重玩第 '+(r.n+1)+' 关？',line('本局从头开始，金币和衣服都会保留。'),row(button('继续本局','exit','soft'),button('重新开始','start.'+r.n)))
}
// The invitation is a small paper theatre. The kitchen clock stays stopped while it plays.
const chapters=[
 ['甜心来信','甜心宴会，今晚开席！','抱抱带上了花，小蜗牛提前走了三天。小浣熊还在犹豫，棉花糖算不算正装？',6700],
 ['方块','嘿，把礼服藏起来，让他们来找我！','等他们来找我，我就把礼服还……喂！风！把袋子还给我！',5800],
 ['丝丝','只找到了三块旧桌布。','我给大家缝了衣服，可是……小兰的翅膀，还露在外面呢。',5700],
 ['方块','对不起，我不是故意弄丢的。','我想听你们喊我一声。你们三个总是一起走，我怕又只剩我一个。',6100],
 ['亚梦','哎呀，你们这么可爱，别哭啦。','我是甜心精灵亚梦，会把好吃的变成新衣服。替我做一桌宴会菜，好不好？',5500],
 ['小兰','那就先做一块草莓蛋糕！','美琪做饭团，丝丝做三明治。方块，别躲了，第四个盘子是给你的。',6400],
 ['亚梦','给你们四张请柬。','做菜赚金币，抽卡拿新衣。每过 30 关就有一场宴会，第一场的主题是「甜点」！',0]
];
let storyPage=0,storyTimer=0,storySerial=0,storyPaused=false,storyBack=false;
function glitter(total=15){
 return '<div class="motes" aria-hidden="true">'+Array.from({length:total},(_,i)=>'<i style="left:'+(4+(i*37)%93)+'%;top:'+(6+i*23%84)+'%;--d:-'+(i%11)*.38+'s;--n:'+(i%4+2)+'s"></i>').join('')+'</div>';
}
function bookScene(i){
 const art=(k,c)=>image(k,'','paper '+c);
 const cast=(keys,cl='')=>'<div class="cast '+cl+'">'+keys.map((k,j)=>'<i class="actor a'+j+'">'+art(k,'miniActor')+'</i>').join('')+'</div>';
 switch(i){
  case 0:return art('letter','inviteFly')+cast(['snail','cactus','raccoon'],'arrivals');
  case 1:return '<b class="wind w1"></b><b class="wind w2"></b>'+cast(['p0-0','p1-0','p2-0'],'watchers')+art('bandit','bandit')+art('sack','lostPack');
  case 2:return '<div class="drizzle"></div>'+cast(['rag0','rag1','rag2'],'sadLine');
  case 3:return cast(['rag0','rag1','rag2'],'friendsSmall')+art('sorry','sorryGhost');
  case 4:return '<div class="sunring"></div>'+art('nini','spriteFairy')+cast(['rag0','rag1','rag2'],'gather');
  case 5:return art('p3-0','sneak')+cast(['chef0','chef1','chef2'],'arrivals');
  default:return art('nini','spriteFairy finalFairy')+cast(['p0-1','p1-1','p2-1','p3-1'],'lastDance');
 }
}
function beginStory(replay=false){
 storyBack=replay;storyPaused=lowMotion;
 story(0);
}
function story(i){
 clearTimeout(storyTimer);storyPage=i;const token=++storySerial;
 if(i>=chapters.length){endStory();return}
 const [who,title,copy]=chapters[i],last=i===chapters.length-1;
 const pips=chapters.map((_,j)=>'<i class="'+(i===j?'now':i>j?'past':'')+'"></i>').join('');
 panel('tale','甜心宴会','<div class="stage shot'+i+' loading">'+glitter(16)+
 '<div class="storyTop"><button data-act="storySkip">跳过</button><span class="pips">'+pips+'</span><button data-act="storyPause">'+(storyPaused?'自动':'暂停')+'</button></div>'+
 '<div class="tableau">'+bookScene(i)+'</div>'+
 '<div class="script"><div class="speaker">'+who+'</div><h3>'+title+'</h3>'+line(copy)+
 '<div class="turns"><button data-act="storyPrev" '+(i?'':'disabled')+'>上一幕</button>'+
 '<button class="btn" data-act="storyNext">'+(last?storyBack?'回到食堂':'开灶啦！':'下一幕　›')+'</button></div></div></div>','',true);
 const stage=el(sheet,'.stage');
 const images=Array.from(stage.querySelectorAll('img')).concat([curtain]);
 const loaded=images.map(pic=>pic.complete?Promise.resolve():new Promise(res=>{pic.addEventListener('load',res,{once:true});pic.addEventListener('error',res,{once:true})}));
 Promise.race([Promise.all(loaded),new Promise(res=>setTimeout(res,4500))]).then(()=>{
  if(token!==storySerial||modal!=='tale')return;
  stage.classList.remove('loading');
  if(i===4||i===6)play([523,659,784,1046,1319],.17,.025);
  else if(i===1)play([659,523,392,294],.09,.032);
  scheduleStory();
  const next=i+1;if(next<chapters.length){const wait=document.createElement('div');wait.innerHTML=bookScene(next)}
 });
}
function scheduleStory(){
 clearTimeout(storyTimer);
 if(modal!=='tale'||document.hidden||storyPaused||!chapters[storyPage][3]||el(sheet,'.loading'))return;
 storyTimer=setTimeout(()=>{if(modal==='tale')story(storyPage+1)},chapters[storyPage][3]);
}
function endStory(){
 clearTimeout(storyTimer);storySerial++;
 s.introSeen=true;save();closePanel();render();
 if(storyBack){pause();return}
 if(s.pending)opening();else if(r.status!=='play')result();else if(r.started)pause();else shiftIntro();
}
function toggleStory(){
 storyPaused=!storyPaused;
 el(sheet,'[data-act="storyPause"]').textContent=storyPaused?'自动':'暂停';
 scheduleStory();
}
const curtain=new Image();
function premiere(replay){
 curtain.src=asset('party');
 beginStory(replay);
}
document.addEventListener('visibilitychange',scheduleStory);
// Part of the UI closure. The recipe book and the board share the kitchen pause mechanism.
const medals=ForestMedals.all,groups=ForestMedals.tiers;
function claimed46(){return medals.slice(252).filter(m=>M.got[m.id]===2).map(m=>m.id)}
let medTier=-1,medFilter=0;
const seal=t=>image('med'+t,groups[t]+(t===3?'':'色')+'成就','seal');
// Keep badge IDs, titles and totals stable while explaining what earns them in this menu.
function menuGoal(m){
 const j=['sweet','bread','fish','tea'].indexOf(m.key);
 if(m.key==='bun')return '识破方块变成的假'+food[4];
 if(j!==-1)return '上桌 '+m.goal+' 份'+food[j*4]+'系列料理';
 if(/^dish\d+$/.test(m.key))return '上桌 '+m.goal+' 份'+food[+m.key.slice(4)];
 if(/^mix[0-3]$/.test(m.key))return '上齐'+food[+m.key.slice(3)*4]+'系列的三种料理';
 return m.desc
}
function rowMedal15(m){
  const done=M.got[m.id],value=Math.min(m.goal,M.x[m.key]||0),pin=M.h.pin===m.id;
  const detail=M.detail38(m.id);
  if(m.t===3&&!detail)return '<div class="medItem locked secretGoal"><div class="medIcon">'+seal(3)+'<i>?</i></div><div class="medText"><b>'+m.name+'</b><small>隐藏成就 · 未达成</small></div><span class="medPrize">'+coins(m.prize)+'</span></div>';
  const act=done===1?'<button class="claim" data-act="earn.'+m.id+'">领取<b>'+coins(m.prize)+'</b></button>':done?'<button class="equip '+(pin?'pinned':'')+'" data-act="pin.'+m.id+'">'+(pin?'已佩戴':'佩戴')+'</button>':'<span class="medPrize">'+coins(m.prize)+'</span>';
  return '<div class="medItem '+(done?'got':'locked')+(done===1?' readyPay':'')+'"><div class="medIcon">'+seal(m.t)+'</div><div class="medText"><b>'+m.name+'</b><small>'+(detail?detail.goal:menuGoal(m))+'</small>'+
  (detail?.quote?'<span class="quote38">'+detail.quote+'</span>':'')+
  (done?'<span class="achieved">✓ '+(done===1?'已达成':'已领取')+'</span>':'<div class="meter"><div class="miniProgress"><i style="width:'+value*100/m.goal+'%"></i></div><span>'+value+' / '+m.goal+'</span></div>')+'</div>'+act+'</div>'

}
const nestAwards15=medals.filter(m=>(m.key.startsWith('nest')||m.id===326||m.id>=332&&m.id<=352));
function badgeDot15(){
 const b=$('homeMed15');if(b)b.classList.toggle('new15dot',nestAwards15.some(m=>M.got[m.id]===1))
}
function gardenAction46(op,n,args){
 if(conflict)return;
 if(M.emit('garden46',{op,n,...args}).length){signal();badgeDot15();save()}
}
function award15(data46){
 const items=M.emit('home',data46);
 if(items.length){
   signal();badgeDot15();save();
   if(modal==='grove'){
    const last=items[items.length-1];panelToast('成就 · '+last.name+(items.length>1?' 等 '+items.length+' 项':''))
   }
 }
}
function homeBadge15(keep=false){
 if(modal!=='grove')return;
 const old=keep?el(sheet,'.honors15 .detailBody')?.scrollTop||0:0;
 detail6=-1;const sum=nestAwards15.reduce((n,m)=>n+(M.got[m.id]===1?m.prize:0),0);
 const rows=nestAwards15.slice().sort((a,b)=>(M.got[a.id]===1?-1:M.got[a.id]||0)-(M.got[b.id]===1?-1:M.got[b.id]||0)).map(rowMedal15).join('');
 pop15('家园成就 · '+nestAwards15.filter(m=>M.got[m.id]).length+' / '+nestAwards15.length,rows,
 row(button('返回家园','exit','soft'),button(sum?'全领 '+coins('+'+sum):'暂无待领','homePay15','',!sum)),'honors');
 el(sheet,'.honors15 .detailBody').scrollTop=old
}
function homePay15(id){
 if(show7!=='honors'||modal!=='grove'||conflict)return;
 let pay=0;
 for(const m of nestAwards15)if(!id||m.id===id)pay+=M.claim(m.id);
 if(!pay)return;save();wallet();signal();badgeDot15();homeBadge15(true);play([523,659,784,1046]);panelToast('成就奖励 +'+pay+' 金币')
}

function medalOpen(keep=false){
 if(!K.canSeeMedals(s))return locked8('成就册');
 const sc=el(sheet,'.medList'),offset=keep&&sc?sc.scrollTop:0;
 const avail=M.pending(),sum=avail.reduce((a,m)=>a+m.prize,0);
 const current=M.total();
 const summary='<div class="medInfo">'+image('nini','亚梦')+'<div><h3>已获得 '+current+' <small>/ '+medals.length+'</small></h3><div class="miniProgress"><i style="width:'+current*100/medals.length+'%"></i></div><span>持有 '+coins(s.coins)+'</span></div>'+
 (sum?'<button class="takeAll" data-act="takeAll">一键领取<b>'+coins('+'+sum)+'</b></button>':'<strong class="softText">'+(current?'奖励已领完':'等你来收集')+'</strong>')+'</div>';
 const tabs='<div class="metalTabs">'+['全部',...groups].map((name,i)=>{
   let t=i-1,pool=medals.filter(m=>!i||m.t===t),done=pool.filter(m=>M.got[m.id]).length;
   return '<button class="'+(pool.some(m=>M.got[m.id]===1)?'dot':'')+'" aria-pressed="'+(medTier===t)+'" data-act="mt.'+t+'">'+(i?seal(t):image('pins','全部','seal'))+'<span>'+name+'</span><small>'+done+'/'+pool.length+'</small></button>'
 }).join('')+'</div>';
 const filters='<div class="filters">'+['全部','已获得','未完成','待领 '+avail.length,'家园','上新'].map((label,i)=>'<button aria-pressed="'+(medFilter===i)+'" data-act="mf.'+i+'">'+label+'</button>').join('')+'</div>';
 let items=medals.filter(m=>(medTier===-1||m.t===medTier)&&[true,!!M.got[m.id],!M.got[m.id],M.got[m.id]===1,(m.key.startsWith('nest')||m.id===326||m.id>=332&&m.id<=352),m.id>252][medFilter]);
 function order(m){return M.got[m.id]===1?-4:M.got[m.id]===2?-2:0}
 items.sort((a,b)=>order(a)-order(b)||a.id-b.id);
 const rows=items.map(rowMedal15).join('');
 const empty=medFilter===1?'这栏还没点亮，看看未完成的目标吧。':medFilter===2?'这一栏已经全部集齐啦！':'这里的奖励都领完啦。';
 panel('badges','甜心成就册',summary+tabs+filters+'<div class="medList scrollBox" aria-live="polite">'+(rows||'<div class="softEmpty">'+image('nini')+empty+'</div>')+'</div>',
 '<div class="smallFoot"><span>'+(M.h.pin?'佩戴中 · '+medals[M.h.pin-1].name:'领取后可佩戴到排行榜名片')+'</span>'+(editingPin?'<button data-act="backCard">返回名片 ›</button>':'<button data-act="ranks">排行榜 ›</button>')+'</div>');
 const ms=el(sheet,'.medList');if(ms)ms.scrollTop=offset;
}
function takeMedal(id=0){
 if(modal==='grove'&&show7==='honors')return homePay15(id);
 if(!K.canSeeMedals(s)||modal!=='badges'||conflict)return;
 const value=M.claim(id);if(!value)return;
 save();wallet();signal();medalOpen(!!id);play([523,659,784,1046],.075);panelToast('成就奖励 +'+value+' 金币');
}
function pinMedal(id){
 if(modal==='grove'&&show7==='honors'&&M.got[id]===2&&!conflict){M.h.pin=M.h.pin===id?0:id;save();homeBadge15(true);queueBoard();panelToast(M.h.pin?'已佩戴到名片':'已摘下成就');return}
 if(!K.canSeeMedals(s)||M.got[id]!==2||modal!=='badges'||conflict)return;
 M.h.pin=M.h.pin===id?0:id;
 save();medalOpen(true);queueBoard();panelToast(M.h.pin?'已佩戴到名片':'已摘下成就')
}
// Wire IDs never change. Tab position is separate from the score index.
const boardOrder41=[1,0,2];
const boardNames=['进度榜','本日冲刺榜','隐藏收藏榜'];
const rules=['按最高通关数排名，同关比完美次数，两项相同并列。','按今天首次通关数排名，同分并列。北京时间零点重置。','按超级隐藏服饰款数排名，同分并列。同款只计一次，赠品是否计榜请查看来信。'];
const starts='早起的|打盹的|圆滚滚|草莓味|贪吃的|披星星的|慢吞吞|蜂蜜味|咕噜咕噜|奶油味|糯叽叽|脆皮|会飞的|不洗碗的|偷偷笑的|刚出炉的'.split('|');
const tails='糯米团|小勺子|布丁|小云朵|面包师|小橡果|松饼|胡萝卜|蛋包饭|小汤圆|芋泥球|奶黄包|小饼干|桃子|小蛋挞|大厨'.split('|');
const alias=id=>starts[id>>4]+tails[id%16];
function cardName(value){
 if(typeof value!=='string'||value.length>160)return '';
 const name=value.normalize('NFC').trim().replace(/\s+/gu,' ');
 if(!name||Array.from(name).length>12)return '';
 if(/[<>\u0000-\u001f\u007f-\u009f\u00ad\u061c\u115f\u1160\u17b4\u17b5\u180e\u200b\u200e\u200f\u202a-\u202e\u2060-\u206f\u2800\u3164\ud800-\udfff\ufeff\uffa0\ufff9-\ufffb]/u.test(name))return '';
 if(!/[^\s\u0300-\u036f\u200c\u200d\ufe00-\ufe0f]/u.test(name))return '';
 return name
}
// Match a separate representation. Never rewrite an accepted name or use it as an account key.
const allowed19=(()=>{
 const map=new Map();
 for(const pair of '\u5abd\u5988 \u99ac\u9a6c \u59b3\u4f60 \u8cec\u8d26 \u9cf3\u51e4 \u806f\u8054 \u97fb\u97f5 \u8cf4\u8d56 \u9a19\u9a97 \u9ad4\u4f53 \u6bba\u6740 \u5e2b\u5e08 \u7372\u83b7 \u570b\u56fd \u58de\u574f \u9813\u987f \u50de\u4f2a \u507d\u4f2a \u9818\u9886 \u5bf6\u5b9d \u984f\u989c \u767c\u53d1 \u9b27\u95f9 \u7121\u65e0 \u982d\u5934 \u723e\u5c14 \u9577\u957f \u66f8\u4e66 \u8f2a\u8f6e \u8b41\u54d7 \u55f6\u54d4 \u6583\u6bd9 \u50a2\u5bb6 \u9322\u94b1 \u7d72\u4e1d \u7db2\u7f51 \u5f8c\u540e \u5718\u56e2 \u8fad\u8f9e \u9032\u8fdb \u5c4d\u5c38 \u9a0e\u9a91 \u7522\u4ea7 \u9580\u95e8 \u95dc\u5173 \u958b\u5f00 \u61f6\u61d2 \u7d44\u7ec4 \u8ae7\u8c10 \u5b6b\u5b59 \u9f9c\u9f9f \u9a62\u9a74 \u8c6c\u732a \u6771\u4e1c \u96de\u9e21 \u4f96\u4ed1 \u842c\u4e07 \u7368\u72ec \u52d5\u52a8 \u7da0\u7eff \u5b24\u5b37 \u55ce\u5417 \u7f75\u9a82 \u99e1\u9a82 \u5e79\u5e72 \u9dc4\u9e21 \u9a37\u9a9a \u8ce4\u8d31 \u8ca8\u8d27 \u7a2e\u79cd \u8166\u8111 \u6b98\u6b8b \u5ee2\u5e9f \u8b8a\u53d8 \u614b\u6001 \u7cde\u7caa \u7562\u6bd5 \u7b46\u7b14 \u5e63\u5e01 \u5152\u513f \u4e82\u4e71 \u9ec3\u9ec4 \u8ce3\u5356 \u8a98\u8bf1 \u819a\u80a4 \u611b\u7231 \u617e\u6b32 \u9670\u9634 \u8396\u830e \u814e\u80be \u8996\u89c6 \u983b\u9891 \u5716\u56fe \u5f37\u5f3a \u59e6\u5978 \u8ab2\u8bfe \u7d04\u7ea6 \u7832\u70ae \u5167\u5185 \u85e5\u836f \u5beb\u5199 \u9ee8\u515a \u81fa\u53f0 \u7063\u6e7e \u83ef\u534e \u6ec5\u706d \u64ca\u51fb \u6b72\u5c81 \u88fd\u5236 \u7e54\u7ec7 \u6b0a\u6743 \u985b\u98a0 \u64a5\u62e8 \u502b\u4f26 \u8208\u5174 \u5fa9\u590d \u6642\u65f6 \u9023\u8fde \u8a0a\u8baf \u8ecd\u519b \u968a\u961f \u7df4\u7ec3 \u8ced\u8d4c \u865f\u53f7 \u639b\u6302 \u79ae\u793c \u8b93\u8ba9 \u50b3\u4f20 \u9ad2\u810f \u98a8\u98ce \u96d9\u53cc \u7d1a\u7ea7 \u53e2\u4e1b \u6230\u6218 \u9ede\u70b9 \u78bc\u7801 \u5b78\u5b66 \u990a\u517b \u7378\u517d \u5c08\u4e13 \u8cc7\u8d44 \u8a8c\u5fd7 \u5920\u591f \u52e2\u52bf \u61c9\u5e94'.split(' '))map.set(pair[0],pair[1]);
 const abuse=[
  /(?:[\u4ed6\u5979\u5b83\u6ce5\u5c3c\u4f60\u53bb\u771f\u64cd\u8349\u8279][\u5988\u739b\u9ebb\u99ac\u5417\u9a6c]\u7684|[\u4ed6\u5979\u5b83]\u5988(?!\u5988)|[\u4f60\u5c3c\u6ce5]\u5988[\u6b7b\u70b8\u903c\u5e01\u6bd4\u5c44\u81ed\u8d31]|[\u4f60\u5c3c\u6ce5]\u739b[\u903c\u6bd4\u6279])/u,
  /(?:[\u64cd\u808f\u8349\u8279\u69fd\u66f9\u7cd9\u712f\u9760\u65e5\u5e72\u6de6\u8278\u51f8][\u6b7b\u7206\u70c2\u7ffb\u7a7f]?[\u4f60\u59b3\u5c3c\u6ce5\u4ed6\u5979\u6041\u60a8\u5ae9\u7a9d\u6211\u7260][\u4e2a\u7684\u4e2b]?[\u5988\u9ebb\u5417\u561b\u739b\u9a6c\u5a18\u59b9\u5976\u7956\u5168\u7238\u7239\u903c\u6bd4\u5927\u7237]|[\u64cd\u808f\u8279\u6de6\u65e5]\u5c3c[\u739b\u9a6c])/u,
  /(?:[\u8349\u8279\u66f9\u64cd\u7cd9][\u5c3c\u6ce5\u59ae\u4f60][\u739b\u9a6c\u78bc\u9ebb\u5417\u5988\u561b]|[\u6211\u7a9d\u6c83\u5367\u63e1][\u64cd\u808f\u8279\u69fd\u8349\u7cd9\u712f\u9760\u6de6]|[\u64cd\u808f\u8279]\u4f60|[\u64cd\u808f\u8279]\u86cb)/u,
  /(?:[\u50bb\u715e\u6c99\u9ca8\u510d\u5565\u6492\u7eb1\u7802][\u4e2a\u5927\u8001\u5c0f]*[\u903c\u6bd4\u7b14\u5fc5\u6bd5\u58c1\u5e01\u6279\u54d4\u78a7\u6bd9\u5457\u5c44\u9f3b\u81c2\u53c9\u96d5\u5c4c\u72d7\u540a\u7f3a\u676f\u6ce2\u5375b\u03b2]|[\u725b\u72d7\u88c5\u4e8c\u81ed\u6b7b\u8d31\u8822\u7b28\u9017\u8111\u6495\u70c2\u61a8\u7a77\u6b20\u5c0f\u5927][\u903c\u5c44])/u,
  /(?:[\u81ed\u70c2\u8d31\u8001\u6b7b\u50bb\u5c0f\u72d7\u4e8c]b(?:$|[^a-z])|[\u6b7b\u8822\u50bb\u81ed\u70c2\u72d7]\u6bd4(?:$|[\u554a\u5440\u5462\u4e86])|\u8111[\u6b8b\u762b]|\u667a\u969c|\u5f31\u667a|\u8822[\u8d27\u732a\u9a74\u72d7]|\u5e9f\u7269|\u72d7[\u6742\u5a18\u5c4e\u5c41\u903c\u6bd4\u6279\u8d3c]|\u72d7\u4e1c\u897f|[\u6742\u91ce\u8d31\u5b7d]\u79cd)/u,
  /(?:\u6742\u788e|[\u5a4a\u88f1]\u5b50|[\u8d31\u9a9a\u5a4a]\u4eba|[\u8d31\u9a9a\u70c2]\u8d27|\u6b7b[\u5168\u4f60\u4ed6]\u5bb6|\u5168\u5bb6[\u90fd]?\u6b7b|[\u5988\u5a18]\u6b7b\u4e86|\u6b7b[\u5988\u7239\u5e9f]\u5bb6?|\u53f8\u9a6c\u73a9\u610f|\u53bb\u6b7b|\u6eda\u86cb(?!\u5305\u996d|\u7cd5|\u5377|\u631e|\u9ec4\u5305|\u4ed4|\u997c|\u6c64|\u7092\u996d)|\u6eda(?:\u5f00|\u7c97|\u8fdc|\u51fa\u53bb)|\u5403[\u5c4e\u7caa]|\u738b\u516b\u86cb|\u9f9f\u513f\u5b50|\u9f9f\u5b59\u5b50)/u,
  /(?:[\u5988\u9ebb]\u5356\u6279|[\u5988\u9ebb]\u4e86\u4e2a[\u903c\u6bd4b]|\u81ed\u4e0d\u8981\u8138|\u53bb\u4f60\u5927\u7237|[\u72d7\u9f9f]\u513f\u5b50|\u6df7[\u86cb\u8d26\u5e10]|\u767d\u75f4|[\u715e\u50bb\u6c99]\u7f3a|\u4f60\u5927\u7237$|\u72d7\u65e5\u7684|\u72d7\u5a18\u517b|\u6eda\u728a\u5b50|\u755c\u751f|\u755c\u7272|(?:^|[^\u5988])\u5988\u7684(?![\u996d\u83dc\u5b9d\u5c0f\u7231\u5bb6\u7cd6\u9762])|\u8822\u86cb)/u,
  /(?:\u4f60\u5927\u7237\u7684|\u53d1\u514b\u9c7f|\u81ed[\u50bb\u5a4a]|[\u4f60\u5c3c]\u9a6c\u6b7b|\u6c99[\u6bd5\u58c1\u5e01]|[\u4ed6\u5979\u5b83]\u5a18\u7684|\u8111\u5b50\u6709\u75c5|[\u81ed\u6b7b]\u4e09\u516b|\u5c0f\u762a\u4e09|[\u903c\u6bd4]\u5d3d\u5b50|[\u64cd\u8279\u8349\u808f]\u4ed6|\u64cd\u86cb|\u72d7\u6bd4|\u5988\u4e86\u4e2a\u5df4\u5b50|\u6eda\u728a|[\u9760\u8349\u8279]\u6ce5\u9a6c|[\u4f60\u5c3c]\u59b9\u7684|\u8d31\u79cd|[\u6b7b\u81ed]\u5a4a|\u6b7b\u5783\u573e|\u5783\u573e\u73a9\u610f|\u64cd\u5c3c|\u64cd\u4ed6|[\u808f\u5c44\u5c4c\u5a4a]|^[\u64cd\u8279]$)/u,
 ];
 const sexual=[
  /(?:\u8272\u60c5|[\u5356\u62db\u62c9]\u5ad6|\u5ad6[\u5a3c\u5993]|[\u4e70\u5356]\u6deb|\u6deb[\u79fd\u8361\u4e71\u6b32\u6c34\u5a03\u5987\u9b54\u8d3c\u53eb\u68cd\u517d\u9761\u6c41\u7a74\u8d31]|[\u610f\u517d\u5978\u5f3a\u8f6e]\u6deb|[\u7ea6\u6253]\u70ae|\u7ea6[\u556a\u6ce1\u5e8a\u9a9a]|\u63f4\u4ea4|[\u627e\u53eb\u7ea6]\u5c0f\u59d0|\u4e00\u591c\u60c5|\u5305\u517b[\u5973\u7537\u6211]|[\u9ec4\u8272]\u7f51)/u,
  /(?:\u9ec4[\u7247\u56fe\u6f2b\u6587\u7ad9\u4e66\u6e38\u789f]|\u9ec4\u8272(?:\u7f51\u7ad9|\u89c6\u9891|\u56fe\u7247|\u6545\u4e8b|\u5c0f\u8bf4|\u5185\u5bb9|\u76f4\u64ad|\u5f71\u7247)|\u9ec4\u64ad|\u6210\u4eba(?:\u7247|\u7f51|\u6f2b\u753b|\u89c6\u9891|\u5c0f\u8bf4|\u7535\u5f71|\u76f4\u64ad)|[\u8272\u6da9]\u60c5|\u8272[\u56fe\u7247\u6b32\u8bf1\u9b54\u72fc]|[\u88f8\u679c]\u804a)/u,
  /(?:\u88f8[\u9732\u7167\u56fe\u5954\u4f53\u7761\u821e\u64ad\u62cd\u6a21\u8d37]|\u8131\u5149[\u8863\u88e4]|\u5f00\u623f\u7ea6|\u6210\u4eba\u89c6\u9891|[\u65e0\u6709]\u7801[\u7247\u56fe]|\u6027\u7231|\u5e8a\u4e0a\u505a|\u6027[\u4ea4\u6b32\u8650\u4fb5\u9a9a\u4f34\u5668\u5974]|\u6027(?:\u9ad8\u6f6e|\u670d\u52a1|\u4ea4\u6613|\u6697\u793a)|\u6027\u884c\u4e3a|[\u505a\u4f5c]\u7231|\u7231\u7231[\u5417\u5427])/u,
  /(?:[\u53e3\u809b\u7fa4\u6742\u4e71\u517d\u989c]\u4ea4|[\u8f6e\u5f3a]\u5978|\u4e71\u4f26|\u7325\u4eb5|\u7325\u7410\u7537|\u8c03\u6559[\u5973\u5974]|\u53d1\u9a9a|\u9a9a\u6270\u7ea6|[\u98ce\u95f7]\u9a9a|\u9a9a[\u5973\u7537\u5987\u9e21\u903c\u7a74\u8d27\u6d6a\u59b9\u72d0]|\u5356\u8eab|[\u64b8\u6253]\u98de\u673a|\u64b8[\u7ba1\u9e21]|\u624b\u6deb|\u81ea\u6170|\u81ea\u6e0e|[\u53e3\u8db3\u4e73\u5976]\u7206)/u,
  /(?:[\u4e73\u8db3]\u4ea4|[\u8214\u5438\u6478\u63c9\u634f\u5403\u73a9]\u5976(?!\u9ec4|\u6cb9|\u916a|\u8336|\u6614|\u7cd6|\u5496|\u51bb|\u76d6|\u7c89|\u74f6|\u8c46|\u7247|\u6ce1|\u9999|\u5305|\u7403|\u5976|\u7cd5|\u9165|\u76ae|\u5236\u54c1)|[\u5de8\u5927\u4e30\u9732\u7f8e\u6478]\u4e73(?!\u916a|\u9178|\u996e|\u54c1|\u9e3d)|\u4e73[\u6c9f\u4ea4\u623f\u5934\u6c41\u6655]|[\u6478\u8214\u5438]\u80f8|[\u5c41\u809b]\u773c|\u5c41\u7cbe|\u83ca\u82b1\u6b8b|[\u9e21\u51e0\u5bc4\u57fa\u53fd\u5409][\u5df4\u5427](?!\u638c|\u9ece)|[\u9e21\u51e0\u5bc4\u57fa\u53fd\u5409]\u6252|[\u9e21\u51e0]\u62d4)/u,
  /(?:[\u9634\u9633][\u830e\u5177]|\u9634[\u8482\u90e8\u5507\u9053\u6237\u56ca\u6bdb\u7cbe]|[\u7cbe\u6deb][\u6db2\u6c34\u866b]|\u5c04[\u7cbe\u4e86]|[\u5185\u989c\u55b7]\u5c04|[\u52c3\u9633]\u8d77|\u9633\u75ff|\u777e\u4e38|\u9f9f\u5934|\u5c0f\u7a74|\u903c[\u6c34\u7a74\u6bdb]|\u5976\u5b50(?!\u7cd6)|\u8089\u68d2|[\u73a9\u6478\u8214\u64cd]\u903c|[\u64cd\u808f]\u6211|\u5f3a\u66b4)/u,
  /(?:[\u65e5\u64cd\u5e72\u63d2\u4e0a]\u6211[\u554a\u5427\u5440\u561b]|[\u5e72\u63d2]\u6b7b\u6211|[\u64cd\u63d2\u808f]\u6b7b|\u6fc0\u60c5[\u7247\u89c6\u9891]|\u5356[\u7247\u56fe]|\u4e09\u7ea7\u7247|\u5c0f\u9ec4\u7f51|\u7ea6[\u8279\u64cd]|\u53e3\u6d3b|[\u9ec4\u6c61]\u89c6\u9891|[\u5356\u6c42]\u8d44\u6e90\u7247|\u6210\u4eba\u7528\u54c1|[\u9ec4\u8089]\u756a|\u8272\u60c5\u7247|\u62db\u5993)/u,
  /(?:\u627e\u9e2d\u5b50\u505a|[\u6478\u8214\u5438]\u4e73|\u9732\u80f8|[\u5ad6\u808f]|[\u6027\u5e8a]\u5974|\u6027\u73a9\u5177|\u6362\u59bb|[\u9a9a\u6d6a]\u903c|[\u65e5\u64cd\u5e72]\u903c|[\u505a\u6253]\u70ae|[\u8f6e\u5f3a]\u66b4|\u6b32\u6c42\u4e0d\u6ee1|\u627e\u70ae\u53cb|\u7ea6[\u7537\u5973]\u540c|[\u9e21\u51e0]8|[\u62db\u627e]\u70ae\u53cb|\u627e[\u6027\u5e8a]\u4f34|[\u64b8\u6253]\u4e00\u7ba1|\u6210\u4ebaav|av\u5973\u4f18|\u9732[\u903c\u5c4c\u9634]\u90e8?)/u,
 ];
 const incitement=[
  /(?:[\u6e2f\u53f0\u85cf\u7586\u8499\u6fb3\u6caa\u8700]\u72ec(?:\u5206\u5b50|\u4e07\u5c81|\u5efa\u56fd|\u52bf\u529b|\u7ec4\u7ec7|\u8fd0\u52a8|\u81ea\u7531|\u5ba3\u8a00|\u515a|\u72d7|\u8054\u76df|$)|(?:\u652f\u6301|\u6211\u8981|\u4e89\u53d6|\u9f13\u5439|\u641e|\u5b9e\u73b0|\u62e5\u62a4|\u5ba3\u626c|\u4e3b\u5f20)[\u6e2f\u53f0\u85cf\u7586\u8499\u6fb3]\u72ec)/u,
  /(?:[\u6e2f\u53f0\u85cf\u7586]\u72ec(?![\u7279\u81ea\u4eab\u5360\u884c\u5904\u5bb6\u7acb\u821e\u5230\u6728\u4e00])|(?:\u9999\u6e2f|\u53f0\u6e7e|\u897f\u85cf|\u65b0\u7586|\u6fb3\u95e8|\u4e1c\u7a81\u53a5\u65af\u5766)(?:\u8981|\u95f9|\u641e|\u56fd|\u5ba3\u5e03|\u5fc5\u987b|\u4e89\u53d6)?(?:\u72ec\u7acb|\u5efa\u56fd)|\u4e00\u8fb9\u4e00\u56fd|\u4e00\u4e2d\u4e00\u53f0|\u53f0\u6e7e\u56fd(?!\u5b9d|\u9645|\u5bb6))/u,
  /(?:\u5149\u590d\u9999\u6e2f|\u65f6\u4ee3\u9769\u547d|\u6cd5[\u8f6e\u4ed1\u4f26]\u529f|\u6cd5\u8f6e\u5927\u6cd5|\u9000\u515a\u9000\u56e2\u9000\u961f|\u5929\u706d(?:\u4e2d\u5171|\u5171\u4ea7\u515a|\u4e2d\u56fd)|\u53cd[\u534e\u5171]\u590d\u56fd|\u53cd\u5171(?!\u4eab|\u540c|\u548c|\u8bc6))/u,
  /(?:(?:\u6253\u5012|\u63a8\u7ffb|\u706d\u6389|\u6d88\u706d|\u98a0\u8986|\u66b4\u529b\u53cd\u5bf9|\u6740\u5149|\u94f2\u9664|\u5e72\u6389|\u89e3\u4f53|\u53cd\u5bf9|\u53cd\u6297|\u53cd|\u706d)(?:\u4e2d\u56fd\u7684?|\u4e2d\u534e\u4eba\u6c11\u5171\u548c\u56fd|\u6267\u653f\u7684?|\u56fd\u5bb6\u7684?)?(?:\u653f\u5e9c|\u4e2d\u5171|\u5171\u4ea7\u515a|\u5171\u515a|\u5171\u532a|\u653f\u6743|\u793e\u4f1a\u4e3b\u4e49\u5236\u5ea6|\u4eba\u6c11\u5171\u548c\u56fd))/u,
  /(?:(?:\u4e2d\u5171|\u5171\u4ea7\u515a|\u4e2d\u56fd\u653f\u5e9c|\u5171\u515a)(?:\u53bb\u6b7b|\u4e0b\u53f0|\u6eda\u86cb|\u57ae\u53f0|\u706d\u4ea1|\u5fc5\u4ea1)|\u5206\u88c2(?:\u7956\u56fd|\u56fd\u5bb6|\u4e2d\u56fd)|\u98a0\u8986(?:\u56fd\u5bb6|\u4e2d\u56fd)|\u717d\u52a8(?:\u66b4\u4e71|\u53db\u4e71|\u653f\u53d8|\u66b4\u52a8))/u,
  /(?:\u6b66\u88c5(?:\u53db\u4e71|\u66b4\u52a8|\u593a\u6743)|\u66b4\u529b(?:\u593a\u6743|\u63a8\u7ffb\u653f\u5e9c)|\u7ec4\u7ec7\u66b4\u4e71|\u4e1c\u7a81[\u53a5\u7ec4\u4f0a]|\u4e1c\u4f0a\u8fd0|\u85cf\u9752\u4f1a|\u53cd\u515a\u53cd\u56fd|\u706d\u4ea1\u4e2d\u56fd|\u70b8\u6bc1\u5929\u5b89\u95e8|\u6253\u5012\u4e2d\u56fd|\u706d[\u534e\u5171])/u,
  /(?:\u53cd\u534e(?:\u5206\u5b50|\u52bf\u529b|\u7ec4\u7ec7|\u8054\u76df|\u5ba3\u8a00|$))/u,
 ];
 const latin=[
  /(?:f+u+c+k+|f+v+c+k+|phuck|sh[i1]t|b[i1]tch|bastard|asshole|motherf|dickhead|bullshit|cunt|porn)/u,
  /(?:hentai|onlyfans|xvideos|xnxx|sex(?:y|ual|chat|video|cam|tube|girl|boy|toy|live|movie|xxx))/u,
  /(?:blowjob|nudes?|nsfw|pussy|shab[i1]|shadiao|caon[i1](?:ma|mei)|nimabi|tamade|nmsl|cnm(?:d|b|lgb))/u,
  /(?:tmdsb|wocao|falungong|falundafa|taidu(?:wansui|fenzi)|c[a4]on[i1]m[a4]|sha[b8](?:$|[^a-z]))/u,
  /(?:[\u8349\u64cd\u808f\u8279]n[m\u9a6c\u5988]|[\u50bb\u715e\u6c99]13|[\u50bb\u715e\u6c99]b|\u53f0du(?:$|[^a-z])|(?:\u63a8\u7ffb|\u6253\u5012|\u53cd\u5bf9|\u706d|\u53cd)ccp)/u,
  /(?:(?:^|[^a-z])(?:sb|s13|wtf|cnm|nmb|tmd|tmdb|mlgb|wcnm|wdnmd|wqnmlgb|ntmd|mdzz|jb|j8|nmd|nmbd|tnnd|rn[mn]|wsnd|ntr|sex|jav|av\u7247|av\u5973\u4f18|91porn|h\u7247|h\u6f2b|sm\u8c03\u6559|freehk)(?:$|[^a-z]))/u,
 ];
 const refuse=[
  /(?:\u5b98\u65b9\u5ba2\u670d|\u5b98\u65b9\u7ba1\u7406\u5458|\u98df\u5802\u7ba1\u7406\u5458|\u4ee3\u5145|\u4ee3\u7ec3|\u5356\u6302|\u52a0\u7fa4|\u52a0\u5fae|\u52a0v\u4fe1|\u5fae\u4fe1\u53f7|qq\u53f7|\u535a\u5f69|[0-9]{9,})/u,
 ];
 const tests=[...abuse,...sexual,...incitement,...latin,...refuse];
 const blocked=s=>s.length>0&&tests.some(re=>re.test(s));
 return input=>{
  if(typeof input!=='string'||!input.length||input.length>160||/[\ud83d\udd95\ud83d\udd1e]/u.test(input))return false;
  const n=input.normalize('NFKC').toLowerCase().normalize('NFD').replace(/[\p{M}\p{Cf}]/gu,'');
  if(!n.replace(/[\s\p{P}]/gu,'')||/f[*\uff0a]+c?k|s[*\uff0a]+b|b[*\uff0a]+tch/u.test(n))return false;
  const s=Array.from(n.replace(/\ud83c\udd71/gu,'b').replace(/@/g,'a').replace(/[^\p{L}\p{N}]/gu,''),c=>map.get(c)||c).join('');
  if(blocked(s))return false;
  const plain=Array.from(n.replace(/[^\p{L}]/gu,''),c=>map.get(c)||c).join('');
  return (plain===s||!blocked(plain))&&(!/[a-z]/.test(plain)||!blocked(plain.replace(/[a-z]/g,'')))
 };
})();
function displayName33(value){
 if(!value)return '';
 const name=cardName(value);
 return allowed19(name||value)?name:'**'
}

const publicName=c=>displayName33(c.name)||alias(Number.isInteger(c.nick)&&c.nick>=0&&c.nick<=255?c.nick:0);
function printedName(c){
 const name=document.createElement('bdi');name.textContent=publicName(c);return name.outerHTML
}
const publicCostume=(face,id)=>Number.isInteger(id)&&K.all.includes(id)&&K.owner(id)===face?id:0;
const wardrobeFace=c=>s.owned.includes(c.outfit)?publicCostume(c.face,c.outfit):0;
const crest8=(outfit,frame)=>outfit&&Number.isInteger(frame)&&frame>0&&frame<=4?frame:0;
function avatar(n,id=0,frame=0,compact=false){
 const face=Number.isInteger(n)&&n>=0&&n<=4?n:0;
 const outfit=publicCostume(face,id),g=crest8(outfit,frame);
 const art=face===4?(compact?mini50:image)('nini','亚梦','badgeAvatar'):
 (compact?miniGuest50:guest)(face,K.slot(outfit),'badgeAvatar');
 return '<span class="portrait8 rankframe'+g+'" data-frame="'+g+'" data-look="'+outfit+'">'+art+'</span>'
}
const portrait8=(face,id)=>avatar(face,id,K.frame(s,id));
const player=s.boardCard||(s.boardCard={nick:Math.floor(Math.random()*256),face:0,joined:false});
let editLook=0,rankCards=[],faceTab8=0,savedBoard8;
player.outfit=wardrobeFace(player);
// Send aggregate play counters only when a player chooses to publish a card.
function ledger19(outfit,pin){
 const d=K.furnishings(s);
 const total=o=>Object.values(o).reduce((a,b)=>a+b,0);
 const homes=s.home.lots.reduce((a,lv,i)=>a+K.buildCosts.slice(0,lv+(s.home.ends[i]?1:0)).reduce((x,y)=>x+y,0),0);
 const items=K.drawAll37.reduce((n,id)=>n+K.copiesEver(s,id),0);
 const eventFace=K.bakes37.includes(outfit);
 const matches=s.best.filter(Boolean).length===s.best.length&&s.best.every(x=>x===1||x===2)&&(s.receipts26?.length>0||total(d.counts)===d.total)&&
   new Set(s.owned).size===s.owned.length&&s.owned.every(k=>s.pieces[k]>0);
 return {protocol:19,catalog41:46,claimed46:claimed46(),...(s.gift42?{receipt42:s.gift42.receipt}:{}),kitchen:s.kitchenID,wins:s.clears,coins:s.coins,diamonds:s.diamonds,homes,draws:s.total,furniture:d.total,
  ...(eventFace?{ginger37:s.ginger37}:{}),items,hiddenItems:s.owned.filter(k=>K.tier(k)===4).length,faceCount:outfit?K.copiesEver(s,outfit):0,pinOwned:!pin||M.got[pin]===2,matches,...mail26.ledger(d),...giftCredit514()}
}
const webRank=!tryGarden&&location.protocol==='https:'&&!standalone;
let boardMode=boardOrder41[0],serial=0,dirtyTimer=0,editFace=0,editNick=0,editName='',busy=false,editingPin=false;
// Lifetime foreground timer. Daily rewards can roll over independently at midnight.
const rank35=(()=>{
 const rec=s.rank35,limit=600000,btn=$('ranks');
 let visible=!document.hidden,mark=performance.now(),progress=0,flight=false,failed=false,
     next=0,lastSend=-Infinity,started=false,wasReady=null,lastText='',pending=false;
 function ready(){return rec.ms>=limit&&(!webRank||rec.verified)}
 function left(){return Math.max(0,limit-Math.min(rec.ms,webRank&&!rec.verified?rec.online:limit))}
 function label(){
  const seconds=Math.ceil(left()/1000);
  if(!seconds)return navigator.onLine===false||failed?'待联网':'核验中';
  return Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')
 }
 function paint(){
  const open=ready(),text=open?'':label();
  if(open===wasReady&&lastText===text)return;
  btn.classList.toggle('locked8',!open);btn.dataset.unlock=text;
  btn.setAttribute('aria-label',open?'排行榜':'排行榜，累计游玩 10 分钟解锁，'+(left()?'还需 '+text:text));
  const unlock=open&&wasReady===false;
  wasReady=open;lastText=text;
  if(unlock){
   save();if(player.joined)queueBoard();
   if(progress>=1000)setTimeout(()=>{
    if(conflict||document.hidden||!ready()||modal==='ranks')return;
    const msg='排行榜已解锁，去看看吧！';
    if(dial.open)panelToast(msg);else banner(msg,2300)
   },1800)
  }
 }
 function count(){
  const now=performance.now(),delta=Math.max(0,Math.min(2050,now-mark));mark=now;
  if(!started||!visible||conflict||vault19.paused||ready()||tryGarden)return;
  rec.ms=Math.min(limit,rec.ms+delta);
  rec.online=Math.min(limit,rec.online+delta);
  progress+=delta;
 }
 function denied(ms){
  rec.verified=false;rec.online=Math.min(rec.ms,cap35(ms));failed=false;
  lastBoards19.clear();savedBoard8=null;next=progress+Math.min(left(),60000);
  save();paint()
 }
 async function sync(force=false,leaving=false){
  if(!webRank||rec.verified||conflict||vault19.paused||!started||!valid34(player.key)||navigator.onLine===false)return;
  if(flight){if(force)pending=true;return}
  const total=Math.floor(Math.min(rec.online,rec.ms));
  if(!force&&progress<next&&!(total===limit&&!failed&&progress-lastSend>=950))return;
  if(!leaving&&progress-lastSend<800)return;
  if(leaving&&progress-lastSend<100)return;
  flight=true;lastSend=progress;pending=false;
  const sent=progress;
  const ctl=window.AbortController?new AbortController():null;
  let tid;
  try{
   const req={op:'time35',key:player.key,ms:total};
   if(rec.legacy&&valid34(s.anon20))req.guest=s.anon20;
   const call=network34(endpoint,{method:'POST',body:JSON.stringify(req),headers:{'Content-Type':'text/plain;charset=UTF-8'},credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',keepalive:leaving,signal:ctl?.signal}).then(async res=>{
    if(!res.ok)throw Error('offline');
    let data=await res.json();
    if(typeof data==='string')data=JSON.parse(data);
    if(data?.body&&!data.ok)data=typeof data.body==='string'?JSON.parse(data.body):data.body;
    return data
   });
   const d=await Promise.race([call,new Promise((_,reject)=>{tid=setTimeout(()=>{ctl?.abort();reject(Error('timeout'))},10000)})]);
   if(d?.error==='blocked34')await closed34(player.key);
   if(!d?.ok||!Number.isInteger(d.ms)||d.ms<0||d.ms>limit)throw Error('timer');
   if(conflict||vault19.paused)return;
   failed=false;rec.legacy=false;rec.verified=d.ms===limit;
   if(!d.legacy)rec.ms=Math.max(rec.ms,d.ms);
   rec.online=Math.min(limit,d.ms+(progress-sent));
   next=progress+Math.max(850,Math.min(60000,left()));
   save()
  }catch{
   failed=true;next=progress+15000
  }finally{
   clearTimeout(tid);flight=false;
   if(!conflict&&!vault19.paused){
    paint();if(pending&&!rec.verified)sync(true,!visible)
   }
  }
 }
 function step(){
  if(ready()||!started||conflict||!visible||document.hidden)return;
  count();paint();sync()
 }
 function notice(){
  step();if(ready())return true;
  const t=left();
  if(!t){sync(true);banner(navigator.onLine===false||failed?'已满 10 分钟，联网核验后开放排行榜':'已满 10 分钟，正在核验…',2600)}
  else banner('累计游玩 10 分钟解锁排行榜，还需 '+label(),2600);
  return false
 }
 function suspend(){
  if(!visible)return;
  count();visible=false;
  if(!conflict&&!ready())sync(true,true);
 }
 function resume(){
  if(visible||conflict)return;
  visible=true;mark=performance.now();paint();sync(true)
 }
 function init(){
  if(tryGarden)return;
  if(webRank&&!valid34(player.key)&&storageOK){player.key=secureID();save()}
  mark=performance.now();visible=!document.hidden;started=true;paint();
  if(visible)sync(true);
  window.addEventListener('online',()=>{failed=false;paint();if(visible)sync(true)});
  window.addEventListener('offline',paint)
 }
 return {ready,init,notice,step,suspend,resume,denied}
})();
// Only the operator can create rewards. The visible number routes deliveries, not access.
const mail26=(()=>{
 const seal='<svg class="env26" viewBox="0 0 56 48" aria-hidden="true"><g stroke="#854125" stroke-width="2.7" stroke-linejoin="round"><rect x="4" y="10" width="48" height="33" rx="6" fill="#ffe2a4"/><path d="m6 40 19-15q3-2 6 0l19 15" fill="#fff0bf"/><path d="m5 14 20 15q3 2 6 0l20-15q-1-4-5-4H10q-4 0-5 4Z" fill="#fff9e4"/><path d="M28 34c-18-9-5-19 0-12 5-7 18 3 0 12" fill="#fb826e"/><path d="M28 10Q25 0 16 3q2 9 12 7 11 1 12-8-10-1-12 8" fill="#97d084"/></g></svg>';
 const shown=()=>s.kitchenID.match(/.{4}/g).join('-');
 const history=()=>s.receipts26||[];
 const last=()=>history().slice(-1)[0]?.id||null;
 const given=(pool,id)=>history().reduce((n,b)=>n+((pool?b.furniture:b.outfits).find(x=>x[0]===id)?.[1]||0),0);
 const score=()=>K.pools[4].filter(k=>K.copiesEver(s,k)>given(0,k)||history().some(b=>b.rank&&b.outfits.some(x=>x[0]===k))).length;
 const refundProof=()=>Object.entries(s.refunds27||{}).map(([id,n])=>[+id,n]);
 const ledger=d=>{
   const id=last(),q=refundProof();
   return !id&&!q.length?{}:{...(id?{receipt26:id,seq26:history().length}:{}),...(q.length?{refunds27:q}:{}),
     bag26:[K.drawAll37.map(k=>K.copiesEver(s,k)),K.catalog.map(o=>d.counts[o.id]||0)]}
 };
 const drawProof=named=>last()?{receipt26:last(),kitchen:s.kitchenID,...(!named?{owner26:player.key}:{})}:{};
 const escape=t=>String(t).replace(/[&<>"']/g,ch=>'&#'+ch.charCodeAt(0)+';');
 let rows=[],count=0,loading=false,peeking=0,notice='',warning='',loaded=false;
 const hint=()=>count?count+' 封待领取':s.mailAck26||s.pendingMail26?'有待确认的信件':!webRank?'联网版可用':loaded?'没有新信':'查看专属礼物';
 const link=()=>'<button class="link26" data-act="mail26">'+seal+'<b>食堂邮箱</b><span id="count26" class="'+(count?'on26':'')+'">'+hint()+'</span><i>›</i></button>';
 function badge(n){
   count=Math.max(n||0,0);
   $('pause').classList.toggle('dot26',!!count||!!s.mailAck26||!!s.pendingMail26);
   $('pause').setAttribute('aria-label',count?'设置，食堂邮箱有未读来信':'设置');
   if($('count26')){$('count26').textContent=hint();$('count26').classList.toggle('on26',!!count)}
 }
 function letter(x,i){
   const b=x.body,date=new Date(x.created),received=history().some(v=>v.id===x.id),closed=!x.pending||received;
   const recovering=x.seq&&!received&&s.pendingMail26?.id!==x.id;
   const hidden=b.outfits.some(([id])=>K.tier(id)===4);
   const details=(b.coins?'<span>'+coins(b.coins)+' 金币</span>':'')+(b.diamonds?'<span>'+crystal+b.diamonds+' 钻石</span>':'')+
    b.outfits.map(([id,n])=>'<span>'+guest(K.owner(id),K.slot(id))+'<b>'+names[K.owner(id)]+' · '+looks[K.owner(id)][K.slot(id)]+' ×'+n+'</b></span>').join('')+
    b.furniture.map(([id,n])=>'<span>'+art15(id)+'<b>'+K.catalog[id].name+' ×'+n+'</b></span>').join('');
   const state=closed?'已领取':recovering?'领取中':s.pendingMail26?.id===x.id?'待确认':'新来信';
   return '<article class="letter26 '+(closed?'done26':'')+'"><div class="stamp26"><b>'+state+'</b><time>'+date.getFullYear()+' 年 '+(date.getMonth()+1)+' 月 '+date.getDate()+' 日</time></div>'+
     '<p>'+escape(b.message||'亚梦给你留了一份小礼物，快拆开看看吧！')+'</p><div class="gifts26">'+details+'</div>'+
     (hidden?'<small>'+(b.rank?'赠送的隐藏服饰计入隐藏收藏榜':'本次赠送不增加隐藏收藏榜分数')+'</small>':'')+
     (!closed&&b.news?'<small>开启全服喜报后，领取超级隐藏会分享喜讯。</small>':'')+
     (closed?'':recovering?'<small>请回到开始领取的设备，打开邮箱完成确认。</small>':row(button(s.pendingMail26?'继续领取':'领取礼物','get26.'+i,'',loading||!!s.mailAck26||!!s.pendingMail26&&s.pendingMail26.id!==x.id)))+'</article>'
 }
 function renderMail(){
   const top='<section class="address26">'+seal+'<div><small>我的食堂编号</small><strong id="number26">'+shown()+'</strong></div><button data-act="copy26">复制</button></section>';
   const info=warning||notice;
   const body=top+(info?'<div role="status" class="status26 '+(warning?'error26':'')+'">'+escape(info)+'</div>':'')+
     (rows.length?'<div class="letters26">'+rows.map(letter).join('')+'</div>':'<div class="quiet26">'+image('nini')+'<b>'+(loading?'亚梦正在取信…':!webRank?'请用联网版打开邮箱':!loaded?'暂时没能取到信':'今天的信都收好啦')+'</b><small>'+(loaded?'收到专属礼物时，设置上会亮起小红点。':'请在同一台设备上使用原来的存档。')+'</small></div>')+
     '<div class="tip26">只需提供食堂编号，请勿分享存档或备份码。'+(rows.length?'优先显示待领来信，最多显示 40 封。':'')+'</div>';
   panel('mail26','食堂邮箱',body,row(button('返回设置','pause','soft'),button(loading?'收信中…':warning?'重试':'刷新','mail26','',loading||!webRank)))
 }
 function refresh(){if(modal==='mail26')renderMail()}
 async function copy(){
   try{await navigator.clipboard.writeText(shown());panelToast('已复制食堂编号')}
   catch{const x=$('number26');if(!x)return;const range=document.createRange();range.selectNodeContents(x);const sel=getSelection();sel.removeAllRanges();sel.addRange(range);
    let ok=false;try{ok=document.execCommand('copy')}catch{}panelToast(ok?'已复制食堂编号':'长按编号即可复制')}
 }
 function fail(kind){throw Error(kind)}
 async function request(op,fields={}){
   if(!webRank||navigator.onLine===false)fail('offline');
   if(conflict||vault19.paused||!player.key)fail('storage');
   const controller=window.AbortController?new AbortController():null;
   let timer;
   try{
    const get=network34(endpoint,{method:'POST',body:JSON.stringify({op,key:player.key,kitchen:s.kitchenID,...fields}),headers:{'Content-Type':'text/plain;charset=UTF-8'},credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:controller?.signal})
      .then(async r=>{if(!r.ok)fail('network');let d=await r.json();if(typeof d==='string')d=JSON.parse(d);if(d?.body&&!d.ok)d=typeof d.body==='string'?JSON.parse(d.body):d.body;if(d?.error==='blocked34')await closed34(key34());if(d?.ok!==true)fail(d?.error||'network');return d});
    return await Promise.race([get,new Promise((_,reject)=>{timer=setTimeout(()=>{controller?.abort();reject(Error('network'))},14500)})])
   }finally{clearTimeout(timer)}
 }
 // Persist the proof before asking the server to reserve anything. A retry uses the same proof.
 async function receive(){
   const proof=s.pendingMail26;
   if(!proof)return;
   let x;
   try{x=await request('claim26',{...proof,last:last()})}
   catch(e){if(['taken','older','identity'].includes(e.message)){delete s.pendingMail26;save()}throw e}
   const b=x.body;
   if(x.id!==proof.id||x.seq!==history().length+1||history().some(v=>v.id===x.id)||!b)fail('older');
   if(![b.coins,b.diamonds].every(n=>Number.isSafeInteger(n)&&n>=0)||![b.outfits,b.furniture].every(Array.isArray))fail('data');
   const old={coins:s.coins,diamonds:s.diamonds,pieces:s.pieces,owned:s.owned,receipts26:s.receipts26,pendingMail26:proof},counts=deco15.counts;
   const pieces={...old.pieces},owned=old.owned.slice(),furniture={...counts};
   for(const [id,n] of b.outfits){
     if(!K.all.includes(id)||!Number.isSafeInteger(n)||n<1)fail('data');
     pieces[id]=(pieces[id]||0)+n;if(!owned.includes(id))owned.push(id)
   }
   for(const [id,n] of b.furniture){
     if(!Number.isInteger(id)||!K.catalog[id]||!Number.isSafeInteger(n)||n<1)fail('data');
     furniture[id]=(furniture[id]||0)+n
   }
   // Single local commit. Never advance draw totals or pity counters for a gift.
   Object.assign(s,{coins:old.coins+b.coins,diamonds:old.diamonds+b.diamonds,pieces,owned,receipts26:history().concat({id:x.id,outfits:b.outfits,furniture:b.furniture,rank:b.rank}),mailAck26:proof});
   delete s.pendingMail26;deco15.counts=furniture;
   if(!save()){Object.assign(s,old);delete s.mailAck26;deco15.counts=counts;fail('storage')}
   badge(count-1);notice='礼物已收好，记得备份最新存档。';
   lastBoards19.clear();savedBoard8=null;wallet();track('change');track('home');signal();save();queueBoard()
 }
 async function ack(){
   if(!s.mailAck26)return;
   await request('ack26',{...s.mailAck26,share:s.luck20!==false});
   delete s.mailAck26;save();badge(count)
 }
 function errorText(e){
   const special={identity:'食堂编号与存档不匹配，请使用原存档。',older:'当前进度较旧，请在原设备继续或恢复最新备份。',taken:'这封信已被领取或正在另一台设备上领取。',data:'请更新游戏后再试。',storage:'无法写入存档，请先备份并检查本机空间。'};
   return special[e.message]||(s.mailAck26?'礼物已入账，请联网重试确认，不会重复发放。':s.pendingMail26?'领取还没有完成，联网后点重试即可。':'暂时连不上邮箱，请联网后重试。')
 }
 async function load(visible=false,id=null){
   if(loading){if(visible)renderMail();return}
   if(!webRank){if(visible)renderMail();return}
   if(!visible&&(!player.key||!(player.joined||s.mailBound26||s.pendingMail26||s.mailAck26)))return;
   const peek=!visible&&!s.pendingMail26&&!s.mailAck26;
   const turn=++peeking;
   if(peek){
    try{const d=await request('peek26');if(turn===peeking){badge(d.count);if(d.count&&!dial.open)toast('收到专属礼物，去设置里的食堂邮箱看看吧',3200)}}catch{}return
   }
   loading=true;warning='';notice='';if(visible)renderMail();
   try{
    if(!player.key)player.key=secureID();
    if(id&&!s.pendingMail26&&!s.mailAck26)s.pendingMail26={id,token:secureID()};
    if(!save())fail('storage');
    await ack();await receive();await ack();
    const result=await request('register26');
    if(!s.mailBound26){s.mailBound26=true;save()}
    rows=result.rows;loaded=true;badge(result.count)
   }catch(e){warning=errorText(e);badge(count)}
   finally{loading=false;refresh()}
 }
 function claim(i){if(!loading&&rows[i]?.pending&&!s.mailAck26&&modal==='mail26')return load(true,rows[i].id)}
 function init(){load();window.addEventListener('online',()=>load())}
 return {link,open:()=>load(true),claim,copy,init,given,score,ledger,drawProof}
})();

// Live notices are separate from the persistent kitchen and never infer wins from inventory.
const luck20=(()=>{
 const enabled=()=>webRank&&!restricted34&&s.luck20!==false&&!conflict&&!vault19.paused;
 const active=()=>enabled()&&!document.hidden&&navigator.onLine!==false;
 const idOK=id=>typeof id==='string'&&/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(id);
 const seenKey='woodland.news20',seen=new Set();
 try{for(const id of JSON.parse(localStorage.getItem(seenKey)||'[]').slice(-60))if(idOK(id))seen.add(id)}catch{}
 const waiting=[],view=document.createElement('div');
 view.className='notice20';view.id='notice20';view.setAttribute('role','status');view.setAttribute('aria-live','polite');view.setAttribute('aria-atomic','true');
 view.innerHTML='<div class="pearl20" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M10 21q15-2 24-13l5 25q-14-5-26-1z" fill="#ffae59" stroke="#944466" stroke-width="2.5" stroke-linejoin="round"/><path d="M14 30l6 10q3 3 6-1l-5-10" fill="#ffd670" stroke="#944466" stroke-width="2.4"/><path d="M10 20q-7 1-5 8t10 4l-2-12z" fill="#ed7584" stroke="#944466" stroke-width="2.3"/><ellipse cx="36" cy="21" rx="5" ry="14" fill="#ffeadd" stroke="#944466" stroke-width="2.4" transform="rotate(-12 36 21)"/><path d="M19 5l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff6a5" stroke="#cd7b41" stroke-width="1.5"/></svg></div><div class="copy20"><div><em>全服喜报</em><bdi></bdi></div><strong></strong></div><div aria-hidden="true" class="stars20">'+Array.from({length:8},(_,i)=>'<i style="--i:'+i+'">✦</i>').join('')+'</div>';
 let epoch=0,from=Date.now(),timer=0,next=0,expire=0,showing=null,fetching=false,quiet50=0,fail=0,loading=false,backoff=0;
 function clear(){
   clearTimeout(expire);clearTimeout(next);showing=null;view.remove()
 }
 function reset(){
   epoch++;clearTimeout(timer);clear();waiting.length=0;from=Date.now();fail=0;quiet50=0;fetching=false;
   if(active())schedule(750)
 }
 function remember(id){
   seen.add(id);while(seen.size>60)seen.delete(seen.values().next().value);
   try{localStorage.setItem(seenKey,JSON.stringify([...seen]))}catch{}
 }
 function pump(){
   clearTimeout(next);
   if(!enabled()||document.hidden){clear();return}
   const blocked=!s.introSeen||s.pending||$('safe19')||['daily42','bake37','tale','opening','flips','unveil','mischief','spriteGame','parade','editBoard','gift17','pause','bonusFilm'].includes(modal)
      ||modal==='grove'&&show7==='editing'||document.querySelector('dialog.resume[open]');
   if(showing){
     if(blocked)clear();
     else {const host=dial.open?dial:document.body;if(view.parentNode!==host)host.append(view);return}
   }
   while(waiting.length&&waiting[0].end<Date.now())waiting.shift();
   if(!waiting.length)return;
   if(blocked){next=setTimeout(pump,700);return}
   showing=waiting.shift();
   view.classList.remove('long20');
   const who=view.querySelector('bdi');who.textContent=showing.name;
   view.querySelector('strong').textContent=(showing.gift?'收到了超级隐藏':'抽到了超级隐藏')+(showing.pool?'家具':'服饰')+'！';
   view.dataset.pool=showing.pool;
   (dial.open?dial:document.body).append(view);
   if(who.scrollWidth>who.clientWidth+1)view.classList.add('long20');
   if(!lowMotion)view.animate([{opacity:0,transform:'translateY(-90%) scale(.92)'},{opacity:1,transform:'translateY(2px)',offset:.085},{opacity:1,transform:'translateY(0)',offset:.14},{opacity:1,transform:'translateY(0)',offset:.93},{opacity:0,transform:'translateY(-16px)'}],{duration:5000,easing:'linear'});
   play([783.99,1046.5,1318.51,1567.98,2093],.092,.043);
   play([392,523.25,659.25],.18,.018);
   expire=setTimeout(()=>{clear();next=setTimeout(pump,280)},5000)
 }
 function accept(rows){
   if(!Array.isArray(rows))return;
   for(const x of rows.slice(-20)){
     if(!x||!idOK(x.id)||seen.has(x.id)||![0,1].includes(x.pool)||!Number.isFinite(x.age)||x.age<0||x.age>120000)continue;
     if(x.age>Date.now()-from+1200)continue;
     remember(x.id);
     waiting.push({gift:x.gift===true,name:displayName33(x.name)||'神秘小掌柜',pool:x.pool,end:Date.now()+120000-x.age});
   }
   if(waiting.length>20)waiting.splice(0,waiting.length-20);
   if(!showing)pump()
 }
 async function post(body,ms){
   const ctl=window.AbortController?new AbortController():null;
   let cancel;
   const stop=new Promise((_,reject)=>{cancel=setTimeout(()=>{ctl?.abort();reject(Error('timeout'))},ms)});
   try{
    const call=network34(endpoint,{method:'POST',body:JSON.stringify(body),headers:{'Content-Type':'text/plain;charset=UTF-8'},credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:ctl?.signal,keepalive:body.op==='confirm20'}).then(async r=>{
     if(!r.ok)throw Error('unavailable');
     let a=await r.json();if(typeof a==='string')a=JSON.parse(a);
     if(a?.body&&!a.ok)a=typeof a.body==='string'?JSON.parse(a.body):a.body;
     if(a?.error==='blocked34')await closed34(key34());
     if(!a?.ok)throw Error('unverified');return a
    });
    return await Promise.race([call,stop])
   }finally{clearTimeout(cancel)}
 }
 function schedule(ms){clearTimeout(timer);if(active())timer=setTimeout(poll,ms)}
 async function poll(){
   if(!active()||fetching)return;
   if(!s.introSeen){schedule(3500);return}
   fetching=true;const generation=epoch;
   try{
     const data=await post({op:'news26'},6500);
     if(generation===epoch&&active()){fail=0;quiet50=data.news?.length?0:Math.min(2,quiet50+1);accept(data.news)}
   }catch{if(generation===epoch)fail++}
   finally{if(generation===epoch){fetching=false;schedule((fail?Math.min(110000,23000*2**Math.min(fail,3)):[19000,32500,52000][quiet50])+Math.random()*5000)}}
 }
 const count=pool=>pool?K.furnishings(s).total:s.total;
 function copies(pool){
    const list=pool?K.decorPools[4]:K.pools[4],bag=pool?K.furnishings(s).counts:s.pieces;
    return list.reduce((sum,k)=>sum+Math.max(0,(pool?(bag[k]||0):K.copiesEver(s,k))-mail26.given(pool,k)),0)
 }
 // Only large clothing balances can need rebate evidence on a public roll.
 function drawBudget27(pool){
   if(pool||!s.refunds27||s.coins+100*s.total<=54000+500*s.clears)return {};
   const q=Object.entries(s.refunds27).map(([id,n])=>[+id,n]);
   return q.length?{refunds27:q,bag26:[K.drawAll37.map(k=>K.copiesEver(s,k))]}:{}
 }
 function envelope(pool){
   const named=!!player.joined;
   if(!named&&!/^[a-f0-9]{48}$/.test(s.anon20||'')){s.anon20=secureID();if(!save())throw Error('save')}
   return {pool,named,catalog41:46,claimed46:claimed46(),key:named?player.key:s.anon20,kitchen:named?s.kitchenID:undefined,
    ...mail26.drawProof(named),...giftCredit514(named),...(s.gift42?{receipt42:s.gift42.receipt,kitchen:s.kitchenID,...(!named?{owner26:player.key}:{})}:{}),...drawBudget27(pool),seq:count(pool),copies:copies(pool),level:s.best.length,wins:s.clears,cash:s.coins}
 }
 async function confirm(base,ticket,gen){
   const msg={...base,...drawBudget27(base.pool),op:'confirm20',ticket,seq:count(base.pool),copies:copies(base.pool),cash:s.coins};
   for(const wait of [0,1800,5000]){
     if(wait)await new Promise(r=>setTimeout(r,wait));
     if(!enabled()||gen!==epoch||base.named!==!!player.joined)return;
     try{await post(msg,4000);if(active()&&epoch===gen)schedule(450);return}catch{}
   }
 }
 async function draw(pool,n,apply){
   if(loading||conflict||vault19.paused||s.pending||![1,10].includes(n)||s.coins<n*100||pool&&!K.canVisit(s))return;
   if(!active()||!storageOK||Date.now()<backoff)return apply();
   loading=true;
   const start=epoch,session=sheet.querySelector('[data-act="'+(pool?'draw15':'roll')+'.'+n+'"]');
   let base,result;
   const spinner=setTimeout(()=>{if(session?.isConnected){session.classList.add('waiting20');session.setAttribute('aria-busy','true')}},190);
   try{
     base=envelope(pool);
     const res=await post({...base,op:'draw20',n},2300);
     if(Array.isArray(res.rolls)&&res.rolls.length===n&&res.rolls.every(v=>Number.isInteger(v)&&v>=0&&v<10000)&&
       (!res.rolls.includes(9999)||idOK(res.ticket)))result=res
   }catch{backoff=Date.now()+20000}
   finally{clearTimeout(spinner);loading=false;if(session){session.classList.remove('waiting20');session.removeAttribute('aria-busy')}}
   if(!session?.isConnected||conflict||vault19.paused||!dial.open||start!==epoch||s.pending||s.coins<n*100||base&&base.seq!==count(pool))return;
   const cards=apply(result?.rolls);
   if(cards&&result?.ticket&&cards.some(c=>c.t===4))confirm(base,result.ticket,start)
 }
 function toggle(){
   s.luck20=s.luck20===false;save();reset();const b=$('switch20');
   if(b){b.setAttribute('aria-checked',String(s.luck20));b.querySelector('i').textContent=s.luck20?'开':'关'}
 }
 function setting(){
   return webRank?'<button type="button" id="switch20" class="switch20" data-act="luck20" role="switch" aria-checked="'+(s.luck20!==false)+'"><span><b>全服喜报</b><small>接收并分享超级隐藏喜讯，未上榜时匿名</small></span><i>'+(s.luck20!==false?'开':'关')+'</i></button>':''
 }
 const rule=()=>webRank?line('全服喜报只报昵称和服饰或家具类别，不展示款式。未上榜时用「神秘小掌柜」代称。在设置里可以关闭。离线或未通过验证的抽卡不播报。','note'):'';
 document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(timer);clear()}else{schedule(800);pump()}});
 window.addEventListener('online',()=>{backoff=0;schedule(650)});
 window.addEventListener('pagehide',()=>{clearTimeout(timer);clear()});
 window.addEventListener('pageshow',e=>{if(e.persisted)schedule(650)});
 return {reset,setting,toggle,draw,rule,move:()=>{if(showing||waiting.length)Promise.resolve().then(pump)}}
})();

function secureID(){
 const bytes=crypto.getRandomValues(new Uint8Array(24));
 return Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('')
}
function selfValue(){
 const v=M.summary();return [v.level,v.daily,mail26.score()][boardMode]
}
function requestBoard(op,board=0,c=player){
 const v=M.summary(),a={op,board};
 if(op!=='leave'&&!rank35.ready())return Promise.reject(Error('playtime'));
 if(c.key)a.key=c.key;
 if(op==='join'||op==='save'){
   const outfit=wardrobeFace(c);
   Object.assign(a,{nick:c.nick,face:c.face,outfit,frame:outfit?K.frame(s,outfit):0,pin:K.canSeeMedals(s)?M.h.pin:0,lvl:v.level,stars:v.stars,secrets:v.secrets,day:v.day,daily:v.daily})
 }
 if(op==='join'&&!keepingMask33(c.name))a.name=c.name;
 if(op==='save'||op==='join')Object.assign(a,ledger19(a.outfit,a.pin));
 if(!webRank||navigator.onLine===false)return Promise.reject(Error('offline'));
 const ctl=window.AbortController?new AbortController():null;
 const limit=setTimeout(()=>ctl?.abort(),16000);
 return network34(endpoint,{method:'POST',body:JSON.stringify(a),headers:{'Content-Type':'text/plain;charset=UTF-8'},credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:ctl?.signal,keepalive:true}).then(async res=>{
   if(!res.ok)throw Error(res.status===403?'access':res.status===429?'slow':'unavailable');
   let data=await res.json();
   if(typeof data==='string')data=JSON.parse(data);
   if(data?.body&&!data.ok)data=typeof data.body==='string'?JSON.parse(data.body):data.body;
   if(data?.error==='blocked34')await closed34(key34());
   if(data?.error==='playtime')rank35.denied(data.ms);
   if(data?.error)throw Error(data.error);if(!data||!data.ok){if(data?.missing&&op==='save'&&c===player){player.joined=false;save()}throw Error('please retry')}
   if(data.review){
     lastBoards19.clear();
     savedBoard8=null;
     if(Array.isArray(data.rows))data.rows=data.rows.filter(row=>!row.me);
   }
   return data
 }).finally(()=>clearTimeout(limit))
}
let retry19=0;
function fault19(e){
 return ({dailyproof:'暂时无法核对每日礼物，请使用原存档。原有成绩已保留。',playtime:'累计游玩满 10 分钟后开放排行榜。',name_taken:'这个昵称已经有人用了，请换一个。',nickname:'无法修改成这个名字，请换一个昵称。',upgrade:'请刷新游戏后再同步，原有成绩已保留。',identity:'名片与食堂编号不一致，请检查存档。',fields:'名片数据无法核对，请检查存档。',access:'排行榜暂时无法访问，请稍后刷新。',slow:'操作太频繁，请稍后再试。',offline:'当前未联网，连接网络后会再试。',unsaved:'昵称尚未保存，请重试。'})[e?.message]||'排行榜暂时连不上，请稍后刷新。'
}
function queueBoard(){
 if(!webRank||!rank35.ready()||!player.joined||busy||conflict||vault19.paused)return;
 clearTimeout(dirtyTimer);
 dirtyTimer=setTimeout(pushScore,850)
}
function pushScore(){
 clearTimeout(dirtyTimer);dirtyTimer=0;
 if(!webRank||!rank35.ready()||!player.joined||busy||conflict||vault19.paused)return;
 requestBoard('save',-1).then(()=>{retry19=0}).catch(e=>{
   if(!restricted34&&!['dailyproof','playtime','nickname','name_taken','identity','fields','upgrade','please retry'].includes(e.message)&&player.joined&&retry19<2&&navigator.onLine!==false){
     clearTimeout(dirtyTimer);dirtyTimer=setTimeout(pushScore,[5500,24000][retry19++])
   }
 })
}
window.addEventListener('online',()=>modal==='ranks'?boardOpen(boardMode):queueBoard());
window.addEventListener('pagehide',()=>{if(dirtyTimer)pushScore()});
function publicAttire(c){
 const look=publicCostume(c.face,c.outfit),frame=crest8(look,c.frame);
 if(!look)return '<span class="skinLine"><span class="plainFace">初始</span>'+ (names[c.face]||'亚梦')+'</span>';
 const name=looks[c.face][K.slot(look)];
 return '<span class="skinLine">'+tag(K.tier(look))+'<span>'+name+(frame?'<span class="trimWord"> · '+K.frames[frame]+'</span>':'')+'</span></span>'
}
function publicBadge(pin){
 const medal=Number.isInteger(pin)&&medals[pin-1];
 if(!medal)return '';
 const grade=groups[medal.t]+(medal.t===3?'':'色');
 // The frame and medal show the grade. Keep it in the accessible label.
 return '<span class="awardChip grade'+medal.t+'" aria-label="'+grade+'成就，'+medal.name+'">'+seal(medal.t)+'<span>'+medal.name+'</span></span>'
}
function rankEntry(c,j,mode){
 const place=Number(c.place),who=c.me&&player.joined?player:c;
 return '<button data-act="rankSee.'+j+'" class="scoreRow top'+place+(c.me?' mine':'')+'">'+
 '<span class="place p'+place+'">'+place+'</span>'+avatar(c.face,c.outfit,c.frame,true)+
 '<span class="scoreNick"><b>'+printedName(who)+(c.me?'<em>我</em>':'')+'</b>'+publicAttire(c)+publicBadge(c.pin)+'</span>'+
 '<span class="selfScore">'+metric(mode,c.val,c.stars)+'</span></button>'
}
const lastBoards19=new Map();
function boardOpen(mode=boardOrder41[0],joined50=null){
 if(busy||conflict||!rank35.notice())return;
 track('day');const ticket=++serial;boardMode=mode;clearTimeout(dirtyTimer);dirtyTimer=0;
 const tabs='<div class="boardTabs">'+boardOrder41.map(i=>'<button data-act="leader.'+i+'" aria-pressed="'+(i===mode)+'">'+boardNames[i]+'</button>').join('')+'</div>';
 const name=player.joined?printedName(player):'我的成绩';
 const selfLook=wardrobeFace(player);
 const own='<div class="boardSelf">'+portrait8(player.face,selfLook)+'<div><b id="myCardName">'+name+'</b><small id="myRank">'+(player.joined?'正在更新名次…':'仅自己可见')+'</small></div><div class="selfScore">'+metric(mode,selfValue(),M.x.perfect)+'</div></div>';
 const foot=own+row(webRank?button(player.joined?'我的名片':'加入排行榜','rankEdit'):button('返回食堂','exit'));
 const head='<div class="rankHead"><b id="rankTotal">'+(webRank?'全服排行':'本机成绩')+'</b>'+(webRank?'<button data-act="refreshBoard">↻ 刷新</button>':'')+'</div>';
 panel('ranks','甜心排行榜',tabs+head+'<div id="rankNotice19" role="status"></div><div class="boardRule">'+rules[mode]+'</div><div class="boardScroll scrollBox" id="rankList"><div class="softEmpty">'+image('nini')+'亚梦正在核对名次…</div></div>',foot);
 if(modal!=='ranks')return;
 const offline=(err)=>{if(ticket!==serial||modal!=='ranks')return;
   $('myRank').textContent='本机成绩';
   if(webRank){
    $('rankNotice19').textContent=fault19(err);
    const memo=lastBoards19.get(mode);
    if(memo&&memo.joined===player.joined&&memo.owner===s.kitchenID&&memo.day===ForestMedals.dayKey(Date.now())&&Date.now()-memo.time<600000){
     rankCards=memo.rows;
     $('rankTotal').textContent='上次排行 · '+new Date(memo.time).toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'});
     $('rankList').innerHTML=rankCards.map((c,j)=>rankEntry(c,j,mode)).join('');
     watchRack32($('rankList'));
     return
    }
   }
   $('rankList').innerHTML='<div class="softEmpty">'+image('nini')+(webRank?'进度仍保存在本机':'离线版仅记录本机成绩')+'<small>'+(webRank?'联网后点右上角刷新。':'在网页版里可以参加三项排行。')+'</small></div>';
 };
 if(!webRank){offline();return}
 (joined50&&Array.isArray(joined50.rows)?Promise.resolve(joined50):requestBoard(player.joined?'save':'read',mode)).then(d=>{
  if(ticket!==serial||modal!=='ranks')return;
  const rows=d.rows||[],own=rows.find(x=>x.me),total=Number(d.total)||rows.length;
  $('rankTotal').textContent='全服排行 · '+total+' 人';
  const savedName=displayName33(d.selfName)||displayName33(own?.name);
  if(player.joined&&savedName&&savedName!==player.name){
   player.name=savedName;$('myCardName').innerHTML=printedName(player);save()
  }
  $('myRank').textContent=own?'第 '+own.place+' 名':!player.joined?'仅自己可见':mode===2?'收集后上榜':mode===1?'今天还未闯新关':'通过一关即可上榜';
  if(d.review){
   $('myRank').textContent='待复核 · 仅自己可见';
   $('rankNotice19').textContent='成绩待复核，已从三个榜单移除。仍可继续玩，反馈时请附食堂编号 '+s.kitchenID;
  }
  rankCards=rows.slice(0,50);
  lastBoards19.set(mode,{rows:rankCards,time:Date.now(),day:d.date||ForestMedals.dayKey(Date.now()),joined:player.joined,owner:s.kitchenID});
  const items=rankCards.map((c,j)=>rankEntry(c,j,mode)).join('');
  $('rankList').innerHTML=items?items+'<div class="atEnd">'+(total>50?'展示前 50 名 · ':'')+'点头像看甜心名片</div>':'<div class="softEmpty">'+image('nini')+'还没有人上榜<small>'+['通关后加入，抢下第一把小木椅。','先过一道新关，把今天的旗子插上。','第一件超级隐藏会落到谁手里呢？'][mode]+'</small></div>';
  watchRack32($('rankList'));
 }).catch(offline)
}
function rankSee8(j){
 const card=rankCards[j];if(modal!=='ranks'||!card)return;
 const look=publicCostume(card.face,card.outfit),g=crest8(look,card.frame);
 savedBoard8={body:sheet.querySelector('.content').innerHTML,foot:sheet.querySelector('footer').innerHTML,scroll:$('rankList').scrollTop};
 panel('rankPeek','甜心名片','<div class="public8">'+avatar(card.face,look,g)+
 '<h3>'+printedName(card)+'</h3><div class="outfitName8">'+publicAttire(card)+'</div>'+
 publicBadge(card.pin)+
 line(boardNames[boardMode]+' · 第 '+Number(card.place)+' 名','note')+'</div>',row(button('返回排行榜','backRanks')))
}
function backRanks8(){
 if(!savedBoard8)return boardOpen(boardMode);
 const {body,foot,scroll}=savedBoard8;savedBoard8=null;
 panel('ranks','甜心排行榜',body,foot);$('rankList').scrollTop=scroll;
 watchRack32($('rankList'));
}
function metric(mode,num,stars){
 return '<b>'+Number(num)+' <em>'+(mode===2?'款':'关')+'</em></b>'+(mode===0?'<small>完美 '+Number(stars)+'</small>':'')
}
// The two stars are a presentation placeholder. Saving the current avatar alone must not rename a masked card.
function keepingMask33(name){
 return name==='**'&&player.joined&&displayName33(player.name)==='**'
}
function nameStatus(submit=false){
 const input=$('cardInput'),count=$('nameCount'),warn=$('nameWarning');
 editName=input.value;
 const n=Array.from(editName.trim().normalize('NFC').replace(/\s+/gu,' ')).length;
 const name=cardName(editName);
 const forbidden=n&&!keepingMask33(name)&&!allowed19(name||editName);
 const problem=forbidden?(player.joined?'无法修改成这个名字，请换一个昵称。':'这个昵称不能使用，请换一个。'):name?'':!n?(submit?'先给自己取个名字吧。':''):n>12?'昵称最多 12 个字。':'请换一个昵称，去掉尖括号或不可见字符。';
 count.textContent=n+' / 12';warn.textContent=problem;
 input.setAttribute('aria-invalid',String(!!problem));
 if(submit&&(!name||forbidden))input.focus();
 return forbidden?'':name
}
function rollName(){
 if(busy)return;
 editNick=(editNick+1+Math.floor(Math.random()*255))%256;
 if(alias(editNick)===editName)editNick=(editNick+1)%256;
 $('cardInput').value=alias(editNick);nameStatus()
}
function facePick(n){
 if(busy||n<0||n>4||!Number.isInteger(n))return;
 editFace=n;editLook=0;
 if($('myLook8'))$('myLook8').textContent='选择服装头像';
 $('cardPortrait').innerHTML=avatar(n);
 sheet.querySelectorAll('.profileFaces button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)))
}
// The on-screen keyboard can reduce only the visual viewport on iOS or Android.
function fitCard(){
 if(!['editBoard','gift17'].includes(modal)||!dial.open||!window.visualViewport)return;
 const v=window.visualViewport;
 if(v.scale!==1)return;
 const keyboard=innerHeight-v.height>110;
 dial.classList.toggle('typing',keyboard);
 if(keyboard){
  dial.style.setProperty('--typeH',Math.floor(v.height)+'px');
  dial.style.setProperty('--typeTop',Math.floor(v.offsetTop)+'px');
  if(document.activeElement===$('cardInput')||document.activeElement===$('input17'))el(sheet,'.content').scrollTop=0
 }
}
if(window.visualViewport){
 window.visualViewport.addEventListener('resize',fitCard);
 window.visualViewport.addEventListener('scroll',fitCard)
}
function chooseLook8(n=editFace){
 if(busy||!['editBoard','stylePicker'].includes(modal))return;
 if($('cardInput'))editName=$('cardInput').value;
 if(!names[n]||!s.owned.some(k=>K.owner(k)===n))n=s.owned.length?K.owner(s.owned[0]):0;
 faceTab8=n;
 const tabs='<div class="lookTabs8">'+names.map((name,j)=>{
  const count=s.owned.filter(k=>K.owner(k)===j).length;
  return '<button data-act="faceTab.'+j+'" aria-pressed="'+(j===n)+'"'+(count?'':' disabled')+'>'+name+'<small>'+count+' 件</small></button>'
 }).join('')+'</div>';
 const clothes=s.owned.filter(k=>K.owner(k)===n).sort((a,b)=>K.tier(b)-K.tier(a)||K.frame(s,b)-K.frame(s,a)||a-b);
 const grid=clothes.map(code=>{
  const g=K.frame(s,code),nm=looks[n][K.slot(code)];
  return '<button data-act="outfit.'+code+'" aria-pressed="'+(editLook===code)+'">'+avatar(n,code,g,true)+'<b>'+nm+'</b><small>'+K.ranks[K.tier(code)]+(g?' · '+K.frames[g]:'')+'</small></button>'
 }).join('');
 panel('stylePicker','选择服装头像',tabs+
 (grid?'<div class="lookGrid8">'+grid+'</div>':'<div class="softEmpty">'+image('nini')+'获得衣服后，就能用它当头像啦。</div>'),
 line('头像框跟随服装自动升级。选好后，记得保存名片。','note')+row(button('返回名片','backCard','soft')));
 watchRack32(el(sheet,'.lookGrid8'))
}
function setLook8(code){
 if(modal!=='stylePicker'||!s.owned.includes(code)||K.owner(code)!==faceTab8)return;
 editFace=K.owner(code);editLook=code;editBoard(false)
}
function editBoard(reset=true){
 if(busy||!rank35.notice())return;
 editingPin=false;
 if(reset){
  editFace=player.face;editNick=player.nick;editLook=wardrobeFace(player);
  editName=displayName33(player.name)||(player.joined?alias(player.nick):'')
 }
 const faces='<div class="profileFaces" role="group" aria-label="选择头像">'+[0,1,2,3,4].map(n=>'<button data-act="face.'+n+'" aria-pressed="'+(!editLook&&n===editFace)+'" aria-label="'+(names[n]||'亚梦')+'">'+avatar(n)+'</button>').join('')+'</div>';
 const field='<div class="nameCard"><div class="cardHead"><div id="cardPortrait">'+portrait8(editFace,editLook)+'</div>'+
  '<div class="cardPrompt"><label for="cardInput">我的昵称</label><small>昵称不可重名，用于榜单和喜报</small></div>'+
  '<button data-act="reroll" aria-label="随机取名">↻ 随机取名</button></div>'+
  '<div class="nameField"><input type="text" id="cardInput" aria-describedby="nameCount nameWarning" placeholder="给自己取个名字" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" maxlength="160" enterkeyhint="done"><span id="nameCount"></span></div>'+
  '<div id="nameWarning" role="alert"></div></div>';
 panel('editBoard','我的甜心名片',field+faces+
 '<button class="chooseLook8" data-act="chooseLook"><b id="myLook8">'+(editLook?looks[editFace][K.slot(editLook)]+' · '+K.frames[K.frame(s,editLook)]:'选择服装头像')+'</b><small>衣橱 '+s.owned.length+' ›</small></button>'+
 (K.canSeeMedals(s)?'<button class="choosePin" data-act="cardMedals">'+(M.h.pin?seal(medals[M.h.pin-1].t)+medals[M.h.pin-1].name:'去成就册佩戴成就')+' ›</button>':'<div class="pinWait8">通过第 '+K.medalsAfter+' 关后可佩戴成就</div>')+
 line('昵称、头像、成就和成绩会公开。请别填写真名或联系方式。','note')+
 line('上榜会核对食堂编号、通关、货币和抽卡统计。成绩异常时，名片会从三个榜单移除，复核通过后恢复。换设备前记得在设置备份。','note')+
 (player.joined?'<button class="quitBoard" data-act="rankQuit">退出排行榜</button>':''),
 '<div class="errMsg" role="alert"></div>'+row(button('返回榜单','refreshBoard','soft'),button(player.joined?'保存名片':'确认加入','rankJoin')));
 const input=$('cardInput');input.value=editName;nameStatus();
 input.addEventListener('input',e=>{
   editName=input.value;if(!e.isComposing)nameStatus();
   el(sheet,'.errMsg').textContent=''
 });
 input.addEventListener('compositionend',()=>nameStatus());
 input.addEventListener('keydown',e=>{
   if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229){e.preventDefault();if(nameStatus(true))input.blur()}
 });
 input.addEventListener('focus',fitCard);
 fitCard()
}
function quitBoard(){
 if(busy)return;
 panel('quitCard','退出排行榜？',line('退出后，三个榜单都会移除你的名片。已通关记录、成就、金币和衣服仍留在本机。')+'<p class="errMsg" role="alert"></p>',row(button('先不退','backCard','soft'),button('确定退榜','leaveBoard','pink')))
}
async function joinBoard(leaving=false){
 if(!leaving&&!rank35.notice())return;
 if(busy||conflict||modal!==(leaving?'quitCard':'editBoard'))return;
 const err=el(sheet,'.errMsg');if(!err)return;
 const name=leaving?'':nameStatus(true);if(!leaving&&!name)return;
 if(!storageOK){err.textContent='需要开启浏览器本地存档才能使用名片。';return}
 const prior=player.joined;
 busy=true;const token=++serial;
 try{
  if(!player.key){player.key=secureID();save();if(!storageOK||conflict)throw Error()}
  err.textContent=leaving?'正在退榜…':'正在保存…';
  sheet.querySelectorAll('button,input').forEach(b=>b.disabled=true);
  const reply=await requestBoard(leaving?'leave':'join',boardMode,{...player,face:editFace,outfit:editLook,nick:editNick,name});
  lastBoards19.clear();luck20.reset();if(leaving){player.joined=false;/* retain private mailbox identity */}
  else{
   if(displayName33(reply.selfName)!==name&&!reply.review)throw Error('unsaved');
   Object.assign(player,{face:editFace,outfit:editLook,nick:editNick,name,joined:true})
  }
  save();busy=false;
  if(token===serial&&['editBoard','quitCard'].includes(modal)){boardOpen(boardMode,leaving?null:reply);panelToast(leaving?'已退榜，本机进度保留':reply.review?'成绩待复核，暂不上榜':prior?'名片已保存':'已加入排行榜')}
 }catch(e){
  if(err.isConnected){
   sheet.querySelectorAll('button,input').forEach(b=>b.disabled=false);
   if(!leaving&&['nickname','name_taken'].includes(e.message)){
    err.textContent='';$('nameWarning').textContent=(prior||e.message==='name_taken')?fault19(e):'这个昵称不能使用，请换一个。';
    $('cardInput').setAttribute('aria-invalid','true');$('cardInput').focus()
   }else err.textContent=fault19(e)
  }
 }finally{busy=false}
}
const extraActions={
 rankSee:rankSee8,backRanks:backRanks8,chooseLook:()=>chooseLook8(),faceTab:chooseLook8,outfit:setLook8,
 medals:()=>{editingPin=false;medTier=-1;medFilter=0;medalOpen()},mt:i=>{medTier=i;medalOpen()},mf:i=>{medFilter=i;medalOpen()},earn:takeMedal,takeAll:()=>takeMedal(),pin:pinMedal,
 cardMedals:()=>{if(!K.canSeeMedals(s))return locked8('成就册');editingPin=true;medTier=-1;medFilter=0;medalOpen()},backCard:()=>editBoard(false),
 ranks:()=>boardOpen(),leader:boardOpen,refreshBoard:()=>boardOpen(boardMode),rankEdit:()=>editBoard(),face:facePick,reroll:rollName,rankJoin:()=>joinBoard(),rankQuit:quitBoard,leaveBoard:()=>joinBoard(true)
};

// The meadow uses its own camera. The kitchen and its timer remain intact.
const crystal='<svg class="crystal" aria-hidden="true" viewBox="0 0 40 34"><path d="M3 12 10 3H30L37 12 20 31Z" fill="#25bdf4" stroke="#794329" stroke-width="4.5" stroke-linejoin="round"/><path d="M3 12 10 3H30L37 12 20 31Z" fill="#27d5ff" stroke="#d1fbff" stroke-linejoin="round"/><path d="M4 12 20 30 14 12M36 12 20 30 26 12" fill="#4783e9"/><path d="M4 12 10 4 14 12 20 3 26 12 30 4 36 12M4 12H36" fill="#9bf9ff" stroke="white" stroke-width="1.6"/><path d="M14 12 20 30 26 12" fill="#69e4ff"/></svg>';
const gemValue=a=>'<span class="gems">'+crystal+a+'</span>';
const h6=K.forestSave(s),lots6=names.map(n=>n+'的家'),deco15=K.furnishings(s);
const stageLabels=[
 ['漏风的阁楼','补丁树屋','晚安小阁','月牙观星台','星夜钟楼'],
 ['漏雨木棚','溪边船坞','河湾藏馆','潮汐水屋','珍珠湾宝库'],
 ['歪歪草窝','缝补兔洞','花窗暖窝','胡萝卜花园','春日绒花堡'],
 ['补丁小屋','歪烟囱','跳跳糖屋','南瓜戏院','星星魔术城']
];
const homes15=[
 {action:'熄灯',prop:'月牙信箱',effect:'✦',fav:2,
  ask:'我倒挂着睡就行。能给他们仨留个落脚的地方吗？',
  says:['屋顶漏风？省得我扇翅膀。','谁把洞补了？害我得专门开窗看月亮。','多出来的毯子你拿去。扔了可惜。','观星台只能坐一个。挤一挤，也能坐四个。','这么多星星，凑合给大家当个夜灯吧。'],
  entries:[['给谁留的灯','灯都关了，门口还留着一盏。小兰倒挂着嘀咕，“丝丝回来晚了，又该撞门了。”'],
    ['倒着读的信','信纸上的字全倒着。你把信转过来，只有一句“笨蛋，汤放在门口，趁热喝。”'],
    ['夜班小队','小兰把灯光调到最暗。“你们睡吧，今晚我看着炉子。才不困……呼。”']],
  responses:['别往那儿放。我才刚给你腾出最好的位置。','凑合吧。你明天还来摆吗？']},
 {action:'潜水寻宝',prop:'贝壳信箱',effect:'○',fav:1,
  ask:'屋里只需要一小块地方睡觉。其他地方嘛，都给宝贝！',
  says:['我的小石头得放高点。昨天漏雨，差点全游走啦。','木板下面咕噜响？是我的弹珠在搬家！','贝壳按声音排，石头按手感排。','收藏柜里空了一格，等着装今天的回忆。','看这排金灿灿的瓶盖！右边这颗，是你第一次来时捡的。'],
  entries:[['第四颗石头','美琪从水里冒出头，摊开四颗小石头。“一人一颗。这颗像星星的，方块一定喜欢！”'],
    ['最贵的收藏','信箱里全是弯曲的瓶盖。每个背面都写着捡到它那天，跟谁一起吃了什么。'],
    ['镇馆之宝','美琪给新摆件贴上第一号标签。你问原来的一号呢？“也是一号呀，都舍不得排第二。”']],
  responses:['我可以给它编号吗？我已经想好藏在哪儿啦。','嘘，听。里面好像也住着一条小河。']},
 {action:'敲敲窗',prop:'萝卜信箱',effect:'✿',fav:0,
  ask:'门要厚一点。风太大……我怕它冷，真的。',
  says:['我一点也不怕。这两只耳朵是自己捂上来的。','我没给门上锁呀！只是插了三根胡萝卜。','窗帘这么厚，雷声该进不来了吧？','院子里的影子是我种的花。嗯，刚才确认了三遍。','每间房都有小夜灯。是给来过夜的朋友准备的！'],
  entries:[['勇敢的耳朵','咚咚！丝丝一蹦老高，又拿耳朵把你护住。“你别怕，刚才是我自己敲的！”'],
    ['小声一点','信箱里有张画着闪电的纸条。“雷公先生，今天能不能轻一点？小兰白天要睡觉。”'],
    ['紧急避难所','丝丝低头检查新家具。“下面正好能藏两个人。你怕打雷的话，我可以陪你进去。”']],
  responses:['我先蹲在旁边看看……是在检查它牢不牢。','它刚才动了一下！啊，是我的耳朵。']},
 {action:'变个戏法',prop:'南瓜信箱',effect:'★',fav:3,
  ask:'要有墙哦，不然我穿什么呀？',
  says:['墙上这些洞？都是我练习穿墙留下的。','我都隐身了！你怎么还看得见我的星星？','猜猜是谁把门铃换成了鸭子叫？','今晚我表演变饼干！咦，怎么只剩饼干屑了？','这里的每一面墙都能穿。除了那面画上去的门，哎哟。'],
  entries:[['失踪的主角','方块忽然不见了。一颗星星在半空打了个喷嚏。“啊……哈！你怎么知道我在这儿？”'],
    ['给自己的恶作剧','方块伸手掏信，一朵纸花弹了出来。“嘿嘿，原来昨天的惊喜是送给我自己的！”'],
    ['穿帮现场','方块在新装饰后面躲了好久。星星一直露在外面。你假装找了三圈，它才心满意足地蹦出来。']],
  responses:['才没躲在这里！……刚才是谁说话？','我试过了，能穿过去。再试一次嘛！']}
];
const categories15=['桌椅卧具','日用摆件','灯具电器','庭院软装'];
const owned15=()=>K.catalog.filter(o=>deco15.counts[o.id]>0).length;
const eggTotal15=i=>[1,2,4].filter(m=>deco15.eggs[i]&m).length;
const art15=id=>image('dec'+id,K.catalog[id].name);
const smallDecor50=id=>mini50('dec'+id,K.catalog[id].name);
let backToHouse15=-1,session15=null,edit15=null,shelfFilter15=-1,shelfOwn15=false,scroll15=0,shopWait15=0;

const houseArt=(i,l,c='')=>image('lot'+i+'v'+l,stageLabels[i][l-1],c);
const clamp6=(v,a,b)=>Math.max(a,Math.min(v,b));
const nextGem=()=>{let i=4;while(s.best[i])i+=5;return i+1};
const nextFair=()=>{let i=99;while(s.best[i])i+=100;return i+1};
let villageView,detail6=-1,show7=null,hintTimer6,partyCount6=0;
function updateGems(){
 const tag=$('walletGems');if(tag.dataset.amount!==String(s.diamonds)){tag.dataset.amount=s.diamonds;tag.innerHTML=gemValue(s.diamonds)}
 const access=K.canVisit(s);
 $('village').classList.toggle('locked8',!access);
 const free=h6.lots.some((v,i)=>!h6.ends[i]&&K.buildCosts[v]<=s.diamonds);
 $('village').classList.toggle('canBuild',access&&(free||!!h6.invites.length||!!h6.noticed.length));
 label43($('village'),(access?'家园，':'通关第 '+K.homeAfter+' 关解锁家园，')+s.diamonds+' 钻石'+(h6.invites.length?'，有精灵邀请':''));
 if($('plotWallet'))$('plotWallet').innerHTML=gemValue(s.diamonds)+'<em>?</em>'
}
function displayTime6(end){
 const seconds=Math.max(0,Math.ceil((end-Date.now())/1000)),pad=n=>String(n).padStart(2,'0');
 return (seconds>=3600?Math.floor(seconds/3600)+':':'')+pad(Math.floor(seconds%3600/60))+':'+pad(seconds%60)
}
function gardenTick(now=Date.now()){
 if(conflict)return;
 const finished=K.settleLots(s,now);
 if(finished.length){award15();save();updateGems()}
 if(modal!=='grove')return;
 if(finished.length){
  finished.forEach(drawLot);
  if(finished.includes(detail6)&&show7==='visit')lotInfo(detail6,true);
  meadowHint(finished.map(i=>lots6[i]).join('、')+'升级好啦！',4800);
  play([523,659,784,1046,1319],.075)
 }
 sheet.querySelectorAll('[data-until]').forEach(e=>e.textContent=displayTime6(+e.dataset.until))
}
function meadowHint(msg,ms=3700){
 const e=$('walkHint');if(!e)return;
 clearTimeout(hintTimer6);e.textContent=msg;e.classList.add('live');
 hintTimer6=setTimeout(()=>{if(e.isConnected){e.classList.remove('live');e.textContent=idleMeadow()}},ms)
}
function idleMeadow(){
 return tryGarden?'独立试玩 · 3 秒升级 · 点钻石补给':!h6.lots.some(Boolean)?'点地块建小屋，点草地喊伙伴过来。':'点小屋串门，双指缩放，拖动看家园。'
}
function drawLot(i){
 const btn=$('lot'+i);if(!btn)return;
 const lv=h6.lots[i],end=h6.ends[i],label=lots6[i],can=!end&&s.diamonds>=K.buildCosts[lv];
 btn.className='lot6 l6-'+i+(lv?' built':' vacant')+(end?' work':'')+(can?' enough':'');
 btn.setAttribute('aria-label',label+'，'+(lv?lv+' 级':'建造需要 10 钻石')+(end?'，升级中':''));
 btn.innerHTML=(lv?houseArt(i,lv,'building6'):'<span class="plotRing"></span><span class="plotPlus">+</span>')+
 '<span class="plotSign">'+(lv?'<strong>'+lv+'级</strong> ':'')+label+(can&&lv?'<em>↑</em>':'')+'</span>'+
 (end?'<span class="workClock"><i>⚒</i><b data-until="'+end+'">'+displayTime6(end)+'</b></span>':!lv?'<span class="costTag">'+gemValue(10)+'</span>':'')
}
function openGrove(){
 if(!K.canVisit(s))return locked8('家园');
 gardenTick();const h=h6;
 const view=villageView={z:1,x:0,y:0,pals:[],wait:0};detail6=-1;stopRoom();
 const stage='<div id="lawn6"><div id="land6"><div class="glade6">'+image('glade','草地与小溪')+'</div>'+
 '<div class="glints6">'+Array.from({length:12},(_,i)=>'<i style="left:'+(5+i*31%88)+'%;top:'+(8+i*27%81)+'%;animation-delay:-'+(i*.54)+'s"></i>').join('')+'</div>'+
 lots6.map((_,i)=>'<button class="lot6" data-act="land.'+i+'" id="lot'+i+'"></button>').join('')+
 names.map((nm,j)=>'<button class="pal6 p6-'+j+'" id="pal6-'+j+'" data-act="pal6.'+j+'" aria-label="和'+nm+'玩"><span>'+guest(j)+'</span></button>').join('')+'</div></div>';
 const ticket=h.invites.length;
 panel('grove','四位甜心的家',
 '<div class="villageBar"><button class="woodBtn" data-act="exit">‹ '+(tryGarden?'退出试玩':r.status==='play'?'食堂':'返回')+'</button><h3>四位甜心的家</h3><button aria-label="查看钻石来源" data-act="gemInfo" id="plotWallet"></button></div>'+
 stage+'<div class="villageDock"><div class="field15"><button class="gatherBtn" data-act="gather6">集合</button><p id="walkHint" aria-live="polite">'+idleMeadow()+'</p><button class="gatherBtn" id="homeMed15" data-act="homeMed15">成就</button></div><div class="meadowTools">'+
 '<button class="fairEntry'+(ticket?' hasTicket':'')+'" data-act="fairDoor">'+image('nini','亚梦')+'<span>精灵奖励<small>'+(ticket?ticket+' 次待玩':'第 '+nextFair()+' 关')+'</small></span></button>'+
 '<button class="gather6" data-act="furnish">'+image('dec12')+'<span>家具抽卡<small id="have15">'+owned15()+' / 100</small></span></button>'+
 '</div></div><div id="detail6" hidden></div>','',true);
 if(modal!=='grove')return;
 updateGems();badgeDot15();lots6.forEach((_,i)=>drawLot(i));
 if(h.noticed.length){meadowHint(h.noticed.map(i=>lots6[i]).join('、')+'升级好啦！',5500);h.noticed=[];save()}
 else if(h.credit){meadowHint('之前通过的挑战关已补发 '+h.credit+' 钻石！',5600);h.credit=0;save()}
 else if(!s.diamonds&&!h.lots.some(Boolean))meadowHint('第 '+nextGem()+' 关首通送 5 钻石，攒满 10 钻石就能建造。',5100);
 else if(ticket)meadowHint('亚梦在等你，点下方「精灵奖励」就能玩。');
 view.lawn=$('lawn6');view.land=$('land6');
 gardenAction46('open');meadowCamera(view);walkPals(view)
}
function exitGrove(){
 if(modal!=='grove')return;
 if(!$('detail6').hidden){
   if(show7==='editing')return finishEdit15();
   if(['upgrade','secrets'].includes(show7))return lotInfo(detail6);
   if(show7==='detail')return collection15();
   if(['shelf','rules','results','record'].includes(show7))return shop15();
   if(show7==='shop'&&backToHouse15>=0){const dst=backToHouse15;backToHouse15=-1;return lotInfo(dst)}
   const last=detail6;stopRoom();detail6=-1;$('detail6').hidden=true;$('detail6').replaceChildren();
   document.querySelectorAll('.villageBar,#lawn6,.villageDock').forEach(e=>e.inert=false);
   if(last>=0)$('lot'+last).focus({preventScroll:true});return
 }
 villageView=null;clearTimeout(hintTimer6);if(tryGarden){save();location.reload();return}
 if(r.status!=='play')result();else closePanel()
}
function meadowZoom(d,x,y){
 const v=villageView;if(!v)return;
 const b=v.lawn.getBoundingClientRect(),old=v.z,z=clamp6(d,1,2.65);
 const dx=(x??b.left+b.width/2)-b.left-b.width/2,dy=(y??b.top+b.height/2)-b.top-b.height/2;
 v.x=clamp6(dx-(dx-v.x)*z/old,-b.width*(z-1)/2,b.width*(z-1)/2);
 v.y=clamp6(dy-(dy-v.y)*z/old,-b.height*(z-1)/2,b.height*(z-1)/2);
 v.z=z;v.land.style.transform='translate3d('+v.x+'px,'+v.y+'px,0) scale('+z+')';
}
function meadowCamera(v){
 const area=v.lawn,pts=new Map();let drag6=false,base=0,stop=0;
 const sep=()=>{const [a,b]=[...pts.values()];return Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))};
 area.onpointerdown=e=>{
  if(e.button!==0)return;
  pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pts.size===1)drag6=false;
  if(pts.size===2){base=sep();drag6=true}
 };
 area.onpointermove=e=>{
  let p=pts.get(e.pointerId);if(!p)return;
  const x=e.clientX,y=e.clientY,dx=x-p.x,dy=y-p.y;
  if(!drag6&&Math.hypot(dx,dy)<7)return;
  drag6=true;try{area.setPointerCapture(e.pointerId)}catch{}
  p.x=x;p.y=y;
  if(pts.size===1){v.x+=dx;v.y+=dy;meadowZoom(v.z)}
  if(pts.size===2){
   let [a,b]=[...pts.values()],d=sep();meadowZoom(v.z*d/base,(a.x+b.x)/2,(a.y+b.y)/2);base=d
  }
 };
 const up=e=>{if(pts.has(e.pointerId)&&drag6)stop=performance.now()+160;pts.delete(e.pointerId);if(pts.size===2)base=sep()};
 area.onpointercancel=area.onpointerup=up;
 area.addEventListener('pointerout',e=>{if(!area.contains(e.relatedTarget)&&!area.hasPointerCapture(e.pointerId))up(e)});
 area.addEventListener('wheel',e=>{e.preventDefault();meadowZoom(v.z*Math.exp(-e.deltaY*.002),e.clientX,e.clientY)},{passive:false});
 area.addEventListener('click',e=>{
   if(performance.now()<stop&&e.detail){e.stopPropagation();e.preventDefault();return}
   if(e.target.closest('button'))return;
   const b=v.land.getBoundingClientRect();
   callPals((e.clientX-b.left)*100/b.width,(e.clientY-b.top)*100/b.height)
 },true);
 $('detail6').onclick=e=>{if(e.target===$('detail6'))exitGrove()};
 meadowZoom(1)
}
window.addEventListener('resize',()=>{if(modal==='grove'&&villageView)meadowZoom(villageView.z)});
function walkPals(v){
 const spots=[[14,44],[40,49],[61,46],[84,51],[16,84],[33,88],[68,86],[84,83],[50,14],[50,28],[50,65],[51,78]];
 let last=0;
 v.pals=[[18,46],[39,51],[63,46],[83,49]].map(([x,y],n)=>({x,y,tx:x,ty:y,id:n,btn:$('pal6-'+n),delay:1+n*.64,talk:0}));
 function animate(at){
  if(modal!=='grove'||v!==villageView||!v.land.isConnected)return;
  requestAnimationFrame(animate);
  if(at-last<40)return;
  const dt=Math.min(.09,(at-last)*.001);last=at;
  if(document.hidden||conflict||!$('detail6').hidden)return;
  v.pals.forEach(o=>{
   const ax=o.tx-o.x,ay=o.ty-o.y,d=Math.hypot(ax,ay*1.6),moving=d>.6;
   if(o.delay>0)o.delay-=dt;
   else if(moving){
    const step=Math.min(1,(o.id===3?16:12)*dt/d);
    o.x+=ax*step;o.y+=ay*step
   }else if(!lowMotion){
    let options=spots.filter(([x,y])=>v.pals.every(a=>Math.hypot(a.tx-x,a.ty-y)>10));
    [o.tx,o.ty]=options[Math.floor(Math.random()*options.length)];o.delay=1.2+Math.random()*2.6
   }
   o.btn.classList.toggle('running',moving&&o.delay<=0);
   o.btn.style.left=o.x+'%';o.btn.style.top=o.y+'%';o.btn.style.zIndex=String(10+Math.floor(o.y))
  })
 }
 animate(performance.now()+100)
}
function callPals(x=50,y=49){
 if(!villageView)return;
 const v=villageView;
 if(x===50&&y===49)meadowZoom(1);
 const cx=clamp6(x,25,75),cy=clamp6(y,15,87);
 v.pals.forEach((o,j)=>{o.tx=cx+(j-1.5)*12;o.ty=cy+(j%3?3:-2);o.delay=0});
 play([784,1047,1568],.085);meadowHint(['方块喊了一声「开饭啦！」','丝丝说，最后一个到的负责洗碗。','美琪发现了一颗亮晶晶的石头。','小兰说，快过来拍合影！'][partyCount6++%4])
}
const palNotes=[
 ['你看，我倒着看家园也很漂亮！','我的翅膀能给丝丝遮太阳。','等天黑了，我负责点灯。'],
 ['捡到一颗贝壳，先放你口袋里。','别踩那朵小花，它今天刚开。','方块，你听，肚子也会打鼓！'],
 ['我的耳朵刚刚被风吹成蝴蝶结啦！','跑慢点嘛，我的耳朵还没跟上。','草地好软，想躺一小会儿。'],
 ['方块！你发现我的小把戏啦？','说好玩捉迷藏，谁都不许隐身。','我决定了，今天只捣蛋半次！']
];
function greetPal(j){
 let o=villageView.pals[j];gardenAction46('hi',j,{line:o.talk%3});
 o.delay=2;o.tx=o.x;o.ty=o.y;
 meadowHint(names[j]+'说「'+palNotes[j][o.talk++%3]+'」');play([440+j*90,659+j*88],.09);
 o.btn.querySelector('.hello6')?.remove();
 let heart=document.createElement('i');heart.className='hello6';heart.textContent=j===3?'✦':'♥';o.btn.append(heart);setTimeout(()=>heart.remove(),1150);
 if(!lowMotion)o.btn.animate([{transform:'translate(-50%,-50%)'},{transform:'translate(-50%,-84%) rotate(8deg)'},{transform:'translate(-50%,-50%)'}],{duration:430})
}
function overlay6(title,body,foot=''){
 stopRoom();const node=$('detail6');node.hidden=false;
 document.querySelectorAll('.villageBar,#lawn6,.villageDock').forEach(e=>e.inert=true);
 node.innerHTML='<section class="forestCard" role="dialog" aria-label="'+title+'"><div class="cap"><h2>'+title+'</h2><button class="ex" aria-label="关闭" data-act="exit">×</button></div><div class="detailBody">'+body+'</div>'+ (foot?'<footer>'+foot+'</footer>':'')+'</section>';
}
function gemInfo(){
 detail6=-1;
 overlay6('家园手册','<div class="gemSavings">我的钻石 '+gemValue(s.diamonds)+'</div>'+
 line('首次通过第 5、10、15…关，每关得 5 钻石。下一次在第 '+nextGem()+' 关。')+
 line('点草坪上的加号，用 10 钻石建一栋 1 级小屋。点建好的房子可以进去玩，也可以在里面升级。')+
 line('建造和升级只花钻石。各处可以同时施工，关掉网页也会计时。施工时也能进去玩。')+
 line('用金币抽家具，进屋点「布置」。选中单件家具后，拖动可挪位置，双指捏合或拖动滑杆可调大小。点「还原」恢复 100%，布置好记得保存。试试点窗户、主人和他们的宝贝。','note')+
 line('点「图层」选家具，第 1 层在最前面。前移、后移可逐层调整，置顶、置底可直接挪到最前或最后。保存后手动顺序会保留。点「自动」可让这间屋子重新按家具位置排序，地毯铺在下方。','note')+
 (tryGarden?line('试玩独立存档，升级只需 3 秒。补给仅在试玩中可用。','gift7'):''),
 row(tryGarden?button('试玩补给','refill15','soft'):'',button('知道啦','exit')))
}
function stopRoom(){stopRack32();show7=null;session15=null;hush()}
function shortage7(amount){
 return amount>s.diamonds?'还差 '+(amount-s.diamonds)+' 钻石，首通第 '+nextGem()+' 关得 5 钻石。':''
}
function pop15(title,body,foot,kind){
 overlay6(title,body,foot);show7=kind;
 const card=el($('detail6'),'.forestCard');card.classList.add('new15',kind+'15')
}
function guestRoom15(i){
 const lv=h6.lots[i],info=homes15[i],bits=deco15.eggs[i];
 return '<div id="stage15" class="nest15 a'+i+' lv'+lv+'">'+
 image('room'+i+'v'+lv,stageLabels[i][lv-1],'walls15')+
 '<div class="particles15">'+Array.from({length:2+lv*2},(_,j)=>'<i style="left:'+(7+j*37%89)+'%;top:'+(10+j*23%65)+'%;animation-delay:-'+(j*.67)+'s">'+info.effect+'</i>').join('')+'</div>'+
 '<div id="interior15"></div><button class="whole15" data-act="play15" aria-label="看看窗外"></button>'+
 '<button class="letter15" data-act="letter15" aria-label="'+info.prop+'">'+image('mail'+i,info.prop)+(bits&2?'':'<span>!</span>')+'</button>'+
 '<button class="tenant15" data-act="play15" aria-label="和'+names[i]+'在家玩">'+guest(i)+'<b>★</b></button>'+
 '<div class="roomTop15"><span>'+stageLabels[i][lv-1]+'</span><button data-act="secrets15" id="egg15">✦ 彩蛋 '+eggTotal15(i)+'/3</button></div>'+
 '<div class="aura15"></div><div id="puff15"></div></div>'
}
const size18=K.furnitureSize;
const depth18=K.depth31;
function itemStyle15(o){
 const {width,height}=size18(o);
 return 'width:'+width+'%;height:'+height+'%;left:'+o.x+'%;top:'+o.y+'%;z-index:'+depth18(o)+';--face:'+(o.flip?-1:1)+';'
}
function paintItems15(){
 const draft=show7==='editing',list=draft?edit15.layout:deco15.layouts[detail6];
 $('interior15').innerHTML=list.map((o,k)=>'<button aria-label="'+K.catalog[o.id].name+'" data-pos="'+k+'" class="obj15" style="'+itemStyle15(o)+'" '+(draft?'':'data-act="inspect15.'+k+'"')+'>'+art15(o.id)+'</button>').join('')+
 (draft?'<i id="focus18" aria-hidden="true" hidden></i>':'');
 if(draft)focus18()
}
function focus18(){
 const mark=$('focus18'),sel=edit15.layout[edit15.selected];
 if(!mark)return;
 mark.hidden=!sel;
 if(sel)mark.style.cssText=itemStyle15(sel)
}
function layerList18(e,tray,left){
 const order=K.stack31(e.layout),pos=order.indexOf(e.selected),manual=K.manual31(e.layout);
 const cat=$('editCat15'),label=el($('tools15'),'small');
 cat.classList.add('order31');
 const control=(d,text,title,disabled)=>'<button data-act="order31.'+d+'" aria-label="'+title+'" '+(disabled?'disabled ':'')+(d===0?'aria-pressed="'+!manual+'"':'')+'>'+text+'</button>';
 const first=pos<=0,last=pos<0||pos===order.length-1;
 cat.innerHTML=control(-16,'置顶','移到最前面',first)+control(-1,'前移','前移一层',first)+
   control(1,'后移','后移一层',last)+control(16,'置底','移到最后面',last)+control(0,'自动','恢复按位置自动排序',!manual);
 label.setAttribute('aria-live','polite');
 if(pos>=0)label.innerHTML=K.catalog[e.layout[e.selected].id].name+'<span class="depth31">'+(manual?'手动':'自动')+' · 第 '+(pos+1)+'/'+order.length+' 层</span>';
 else label.textContent=order.length?'先选一件家具':'还没有家具';
 tray.innerHTML=order.length?order.map((i,idx)=>{
  const o=e.layout[i],name=K.catalog[o.id].name;
  return '<button data-act="select18.'+i+'" class="stock15 tone'+K.catalog[o.id].t+' layer18" aria-label="第 '+(idx+1)+' 层，'+name+'" aria-pressed="'+(i===e.selected)+'">'+art15(o.id)+'<span>'+name+'</span><small>'+(idx+1)+'</small></button>'
 }).join(''):'<span class="empty15">屋里还没有家具，回仓库选一件吧。</span>';
 tray.scrollLeft=left;
 const chosen=el(tray,'[aria-pressed=true]');
 if(chosen){
   const b=chosen.getBoundingClientRect(),t=tray.getBoundingClientRect();
   if(b.left<t.left+2)tray.scrollLeft+=b.left-t.left-3;
   else if(b.right>t.right-2)tray.scrollLeft+=b.right-t.right+3
 }
}
function order31(delta){
 const e=edit15;
 if(!e?.layers||e.grab||show7!=='editing')return;
 const changed=K.reorder31(e.layout,e.selected,delta);
 if(!changed)return;
 remember15();e.layout=changed;e.picked=true;editPaint15()
}
function layers18(){
 const e=edit15;if(!e)return;
 e.layers=!e.layers;
 if(e.layers&&!e.layout[e.selected])e.selected=K.stack31(e.layout)[0]??-1;
 e.picked=e.layers&&e.selected>=0;
 $('tray15').scrollLeft=0;editPaint15()
}
function select18(k){
 if(!edit15?.layout[k])return;
 edit15.selected=k;edit15.picked=true;editPaint15()
}
function lotInfo(i,finished=false){
 if(modal!=='grove'||!Number.isInteger(i)||i<0||i>=4)return;
 const fromBook46=show7==='detail';
 detail6=i;backToHouse15=-1;edit15=null;
 const lv=h6.lots[i],until=h6.ends[i],cost=K.buildCosts[lv],minutes=K.buildMinutes[lv],need=shortage7(cost),info=homes15[i];
 if(!lv){
  pop15(lots6[i],'<div class="vacancy7" style="background-image:url('+asset('glade')+')">'+guest(i)+'</div>'+
  line(names[i]+'说「'+info.ask+'」','plotQuote')+line('建造 1 级小屋 · 立即建成','plotTerms')+line(need||'我的钻石　'+gemValue(s.diamonds),'shortGem'),
  row(button('再看看','exit','soft'),button('建造 '+gemValue(cost),'build6.0','',!!need)),'vacant');return
 }
 const done=h6.noticed.indexOf(i);
 if(done>=0){h6.noticed.splice(done,1);updateGems();save()}
 const time=tryGarden?'3 秒':minutes+' 分钟';
 const term=until?'施工中　还剩 <b data-until="'+until+'">'+displayTime6(until)+'</b>':cost?(need||'升级耗时 '+time+'　·　持有 '+gemValue(s.diamonds)):'小屋已全部修好，快叫大家来串门吧！';
 const next=until||!cost?button('家具抽卡','toShop15','soft'):button('升级 '+gemValue(cost),'ask7.'+lv,'',!!need);
 pop15(lots6[i]+' · '+lv+' 级',guestRoom15(i)+
 '<div id="talk15" aria-live="polite">'+(finished?'升级好啦！':'')+info.says[lv-1]+'</div><div class="terms7'+(need&&!until?' lack':'')+'">'+term+'</div>',
 row(button('布置','edit15','mint15'),button(info.action,'play15','pink'),next),'visit');
 session15={turn:0,go:0};paintItems15();gardenAction46('enter',i,{fromBook:fromBook46});
 const floor=deco15.layouts[i].filter(p=>!K.catalog[p.id].rug||depth18(p)>760);
 // Prefer a clear view of the resident, especially the eyes. Feet determine depth.
 const overlap=(a,b,w,h)=>Math.max(0,Math.min(a+w/2,b+h/2)-Math.max(a-w/2,b-h/2));
 const score=x=>floor.reduce((sum,o)=>{
   const {width:w,height:h}=size18(o),ahead=depth18(o)>760;
   const m=overlap(x,o.x,28,w);
   return sum+m*(overlap(60,o.y-h/2,31,h)+(ahead?5*overlap(54,o.y-h/2,16,h):0))
 },Math.abs(x-50)*.25);
 const pos=[50,34,66,20,80,42,58,26,74].sort((a,b)=>score(a)-score(b))[0];
 el($('stage15'),'.tenant15').style.left=pos+'%';
 if(finished)celebrate(2)
}
function confirm7(expected){
 const i=detail6;if(show7!=='visit'||!expected||h6.lots[i]!==expected||h6.ends[i]||!K.buildCosts[expected])return;
 const cost=K.buildCosts[expected],m=K.buildMinutes[expected];
 show7='upgrade';
 el($('detail6'),'footer').innerHTML=row(button('先等等','cancel7','soft'),button('确认升级 '+gemValue(cost),'build6.'+expected,'',s.diamonds<cost));
 el($('detail6'),'.terms7').innerHTML='耗时 '+(tryGarden?'3 秒':m+' 分钟')+'　·　升级后剩 '+gemValue(s.diamonds-cost);
 $('talk15').textContent='外面和屋里都会重新装修，你摆好的家具会保留。';
 $('stage15').inert=true
}
function buildLot(expected){
 if(modal!=='grove'||detail6<0||conflict||!storageOK){if(!storageOK)panelToast('请开启本地存档后再建造');return}
 const i=detail6;
 if(!K.construct(s,i,expected))return;
 if(tryGarden&&expected)h6.ends[i]=Date.now()+3000;
 save();
 if(!storageOK||conflict){s.diamonds+=K.buildCosts[expected];h6.lots[i]=expected;h6.ends[i]=0;return}
 award15();updateGems();drawLot(i);if(!expected)meadowZoom(1);
 lotInfo(i);play([392,523,659,784,1046],.082)
}
function eff15(which){
 if(show7!=='visit')return;
 const i=detail6,stage=$('stage15'),info=homes15[i],fx=$('puff15');
 const b=which===1?el(stage,'.letter15'):which===0?el(stage,'.tenant15'):el(stage,'.obj15.picked15');
 const isActive=which===0;
 if(isActive)stage.classList.toggle('act15',!stage.classList.contains('act15')||i!==0);
 if(isActive&&i!==0){let k=++session15.go,set=session15;setTimeout(()=>{if(session15===set&&set.go===k)stage.classList.remove('act15')},1450)}
 
 if(!lowMotion){
  if(b)b.animate((isActive?[
   [{translate:'0 0',rotate:'0deg'},{translate:'0 -80%',rotate:'180deg',offset:.32},{translate:'0 -80%',rotate:'180deg',offset:.8},{translate:'0 0',rotate:'360deg'}],
   [{translate:'0 0'},{translate:'-35% 85%',rotate:'-20deg',opacity:.2},{translate:'20% -50%',rotate:'12deg'},{translate:'0 0'}],
   [{translate:'0 0'},{translate:'0 -40%'},{translate:'-26% -10%',rotate:'-8deg'},{translate:'-14% -6%',rotate:'7deg'},{translate:'0 0'}],
   [{opacity:1},{opacity:0,offset:.19},{opacity:0,offset:.7},{opacity:1}]
  ][i]:[{rotate:'0deg'},{rotate:'12deg'},{rotate:'-10deg'},{rotate:'0deg'}]),{duration:isActive?1550:550,easing:'ease-in-out'});
  fx.replaceChildren();
  for(let j=0;j<7+h6.lots[i];j++){
   const p=document.createElement('i');p.textContent=which===1?'✉':['✦','◉','✿','★'][i];fx.append(p);
   p.animate([{transform:'translate(0,0) scale(.4)',opacity:.2},{opacity:1,offset:.35},{transform:'translate('+((j*47)%216-105)+'px,'+(-50-j*21%145)+'px) rotate(80deg)',opacity:0}],{duration:950,delay:j*45,fill:'both'})
  }
 }
 play([[523,392,329,261],[523,740,988,1319],[880,659,880,1319],[523,554,784,1109]][i],.095)
}
function reveal15(which){
 if(show7!=='visit'||conflict)return;
 const i=detail6,bit=1<<which,info=homes15[i],first=!(deco15.eggs[i]&bit);
 if(first){if(which===1)el($('stage15'),'.letter15 span')?.remove();deco15.eggs[i]|=bit;award15();save();$('egg15').textContent='✦ 彩蛋 '+eggTotal15(i)+'/3';celebrate(2)}
 const [title,copy]=info.entries[which];
 if(which<2)gardenAction46(which?'mail':'play',i);
 eff15(which);
 $('talk15').innerHTML=(first?'<strong>发现 · '+title+'</strong> ':'')+copy
}
function itemTouch15(k){
 if(show7!=='visit')return;
 const i=detail6,o=deco15.layouts[i][k],it=K.catalog[o.id],info=homes15[i];
 const b=el($('stage15'),'[data-pos="'+k+'"]');b.classList.add('picked15');
 gardenAction46('item',i,{id:o.id,reply:it.type===info.fav?null:session15.turn%2});
 if(it.type===info.fav)reveal15(2);
 else{eff15(2);$('talk15').innerHTML='<strong>'+it.name+'</strong> '+info.responses[session15.turn++%2]}
 b.classList.remove('picked15')
}
function secrets15(){
 const i=detail6,info=homes15[i],bits=deco15.eggs[i],hints=['试试点一下'+names[i]+'。','谁往'+info.prop+'里塞了东西？','摆一件「'+categories15[info.fav]+'」，保存后点一下它。'];
 pop15(names[i]+'的小秘密',info.entries.map(([title,copy],k)=>'<div class="entry15">'+(bits&(1<<k)?'<b>✦ '+title+'</b>'+copy:'<b>还没发现</b>'+hints[k])+'</div>').join(''),row(button('回小屋','cancel7')),'secrets')
}

function editRoom15(){
 const i=detail6;if(!h6.lots[i])return;
 edit15={layout:deco15.layouts[i].map(o=>({...o})),selected:-1,history:[],filter:-1};
 pop15('布置'+lots6[i],guestRoom15(i)+
 scaleBar29()+'<div id="tools15"></div><div class="filters15" id="editCat15"></div><div id="tray15"></div>',
 row(button('取消','cancel7','soft'),button('去抽家具','toShop15','pink'),button('保存','done15','mint15')),'editing');
 $('stage15').inert=false;editPaint15();dragRoom15()
}
function remember15(move46=false){
 edit15.undone46=false;
 edit15.history.push({layout:edit15.layout.map(o=>({...o})),selected:edit15.selected,move46});
 if(edit15.history.length>32)edit15.history.shift()
}
function editPaint15(){
 const e=edit15,sel=e.layout[e.selected],i=detail6;
 paintItems15();syncSize29();
 $('tools15').innerHTML='<small>'+(sel?K.catalog[sel.id].name:'点家具放入，可拖动')+'</small>'+
 '<button data-act="layers18" aria-pressed="'+!!e.layers+'">'+(e.layers?'回仓库':'图层')+'</button><button data-act="undo15" '+(e.history.length?'':'disabled')+'>撤销</button><button data-act="flip15" '+(sel?'':'disabled')+'>镜像</button><button data-act="remove15" '+(sel?'':'disabled')+'>收回</button>';
 $('editCat15').classList.remove('order31');
 $('editCat15').innerHTML=['全部',...categories15].map((c,k)=>'<button data-act="cat15.'+(k-1)+'" class="'+(e.filter===k-1?'hot15':'')+'">'+c+'</button>').join('');
 const tray=$('tray15'),left=tray.scrollLeft;
 stopRack32();
 if(e.layers)return layerList18(e,tray,left);
 const entries=K.catalog.filter(x=>deco15.counts[x.id]&&(e.filter<0||x.type===e.filter)).map(it=>({...it,n:K.available(deco15,it.id,i,e.layout)})).sort((a,b)=>(b.n>0)-(a.n>0)||b.t-a.t||a.id-b.id);
 tray.innerHTML=entries.length?entries.map(o=>'<button data-act="place15.'+o.id+'" class="stock15 tone'+o.t+(o.n?'':' used15')+'">'+smallDecor50(o.id)+'<span>'+o.name+'</span><small>'+(o.n?'×'+o.n:'已摆')+'</small></button>').join(''):'<span class="empty15">'+(owned15()?'这里还空着，换一类看看吧。':'先去抽家具，摆件和地毯可以叠放。')+'</span>';
 tray.scrollLeft=left;
 watchRack32(tray)
}
function place15(id){
 if(show7!=='editing')return;
 const e=edit15,i=detail6;
 if(!K.available(deco15,id,i,e.layout)){
  const n=e.layout.findIndex(o=>o.id===id);
  if(n>=0){e.selected=n;e.picked=true;editPaint15();return}
  const at=deco15.layouts.findIndex(l=>l.some(o=>o.id===id));
  return panelToast('这件在'+lots6[at]+'，可以先去收回')
 }
 if(e.layout.length>=16)return panelToast('小屋摆满了，先收回一件吧');
 const rug=K.catalog[id].rug;
 const spots=rug?[[50,89],[22,91],[79,92],[48,69]]:[[18,69],[81,70],[29,94],[73,94],[50,93],[49,58],[15,91],[86,90],[32,61],[68,61]];
 function gap(p){return Math.min(40,...e.layout.filter(o=>K.catalog[o.id].rug===rug).map(o=>Math.hypot(p[0]-o.x,p[1]-o.y)))}
 if(e.layout.filter(o=>K.catalog[o.id].rug===rug).length>=spots.length){
   for(const x of [20,35,50,65,80])for(const y of [66,77,88,97])spots.push([x,y])
 }
 const [x,y]=spots.sort((a,b)=>gap(b)-gap(a))[0];
 remember15();e.layout=K.insert31(e.layout,K.boundFurniture({id,x,y,flip:false}));e.selected=e.layout.length-1;e.picked=true;
 editPaint15();ping(K.catalog[id].t)
}
// Resize in room coordinates. The feet stay fixed unless a wall intervenes.
function scaleBar29(){
 return '<div id="scale29">'+
 '<span class="hint29">选中家具，双指捏合或拖滑杆调大小</span>'+
 '<label for="range29">大小</label><button type="button" aria-label="缩小家具" data-act="resize29.-10">−</button>'+
 '<input id="range29" type="range" min="50" max="200" step="1" value="100" aria-label="家具大小">'+
 '<button type="button" aria-label="放大家具" data-act="resize29.10">＋</button>'+
 '<output for="range29">100%</output><button type="button" aria-label="恢复家具原始大小" data-act="resize29.0">还原</button></div>'
}
function syncSize29(){
 const bar=$('scale29'),e=edit15;
 if(!bar||!e)return;
 const p=e.layout[e.selected],v=K.decorScale(p?.scale);
 bar.classList.toggle('empty29',!p);
 const range=$('range29');
 range.value=v;range.setAttribute('aria-valuetext',v+'%');
 range.style.setProperty('--fill29',(v-50)*100/150+'%');
 el(bar,'output').textContent=v+'%';
 for(const b of bar.querySelectorAll('button')){
   const n=+b.dataset.act.split('.')[1];
   b.disabled=!p||(n===0?v===100:n<0?v===50:v===200)
 }
}
function paintOne29(p){
 const node=el($('interior15'),'[data-pos="'+edit15.selected+'"]');
 if(node)node.style.cssText=itemStyle15(p);
 focus18();syncSize29();
 const undo=el($('tools15'),'[data-act="undo15"]');
 if(undo)undo.disabled=!edit15.history.length
}
function resizeItem29(value,gesture){
 const e=edit15,p=e?.layout[e.selected];
 if(!p||gesture.p!==p)return;
 const v=K.decorScale(value);
 if(v===K.decorScale(p.scale))return;
 if(!gesture.moved){remember15();gesture.moved=true}
 p.scale=v;p.x=gesture.ox;p.y=gesture.oy;
 K.boundFurniture(p);paintOne29(p)
}
function sizeGesture29(p){return {p,ox:p.x,oy:p.y,moved:false}}
function resize29(delta){
 const p=edit15?.layout[edit15.selected];
 if(!p||edit15.grab)return;
 resizeItem29(delta?K.decorScale(p.scale)+delta:100,sizeGesture29(p))
}
function bindSize29(){
 const range=$('range29');let hold;
 range.oninput=()=>{
  const p=edit15?.layout[edit15.selected];
  if(!p||edit15.grab){syncSize29();return}
  if(hold?.p!==p)hold=sizeGesture29(p);
  resizeItem29(+range.value,hold)
 };
 range.onchange=range.onblur=range.onpointercancel=range.onpointerdown=()=>{hold=null}
}
function dragRoom15(){
 const area=$('stage15'),e=edit15,points=new Map();
 const distance=()=>{const [a,b]=points.values();return Math.hypot(a.x-b.x,a.y-b.y)};
 const pos=ev=>({x:ev.clientX,y:ev.clientY});
 bindSize29();
 area.onpointerdown=ev=>{
  if(ev.button!==0||points.size>=2||e!==edit15)return;
  if(e.grab){
   const g=e.grab;
   if(g.pinch||points.size!==1)return;
   points.set(ev.pointerId,pos(ev));area.setPointerCapture(ev.pointerId);
   // A selected item can be tiny or behind another one. Pinch across it anywhere.
   if(!g.moved&&e.layout[g.prev]){
    e.selected=g.prev;Object.assign(g,sizeGesture29(e.layout[e.selected]))
   }
   g.pinch=true;g.base=Math.max(12,distance());g.start=K.decorScale(g.p.scale);
   g.ox=g.p.x;g.oy=g.p.y;focus18();syncSize29();
   return
  }
  const focus=$('focus18'),box=focus.getBoundingClientRect();
  const picked=e.picked&&!focus.hidden&&ev.clientX>=box.left-3&&ev.clientX<=box.right+3&&ev.clientY>=box.top-3&&ev.clientY<=box.bottom+3;
  const b=picked?area.querySelector('[data-pos="'+e.selected+'"]'):ev.target.closest('[data-pos]'),k=b?+b.dataset.pos:e.selected;
  const p=e.layout[k];if(!p)return;
  e.grab={...sizeGesture29(p),prev:e.selected,rect:$('interior15').getBoundingClientRect(),...pos(ev),at:!b};
  points.set(ev.pointerId,pos(ev));area.setPointerCapture(ev.pointerId);
  e.picked=false;e.selected=k;focus18();syncSize29()
 };
 function move(ev,jump){
  const g=e.grab;
  if(!g||!points.has(ev.pointerId)||edit15!==e||e.layout[e.selected]!==g.p)return;
  points.set(ev.pointerId,pos(ev));
  if(g.pinch){
   if(points.size===2)resizeItem29(g.start*distance()/g.base,g);
   return
  }
  const {p,rect,x,y,ox,oy,at}=g,dx=ev.clientX-x,dy=ev.clientY-y;
  if(!jump&&!g.moved&&Math.hypot(dx,dy)<4)return;
  if(!g.moved){remember15(true);g.moved=true}
  p.x=at?(ev.clientX-rect.left)*100/rect.width:ox+100*dx/rect.width;
  p.y=at?(ev.clientY-rect.top)*100/rect.height+size18(p).height/2:oy+100*dy/rect.height;
  K.boundFurniture(p);paintOne29(p)
 }
 area.onpointermove=ev=>move(ev,false);
 area.onpointerup=area.onpointercancel=area.onlostpointercapture=ev=>{
  const g=e.grab;if(!g||!points.has(ev.pointerId))return;
  // Wait for release before treating a tap on empty floor as a new location.
  if(!g.pinch&&g.at&&!g.moved&&ev.type==='pointerup')move(ev,true);
  points.delete(ev.pointerId);
  if(points.size)return;
  e.grab=null;if(e!==edit15)return;
  if(g.pinch||e.layers)e.picked=true;
  editPaint15()
 };
 area.onclick=ev=>ev.stopPropagation();
 area.onkeydown=ev=>{if(ev.key==='Enter'&&ev.target.dataset.pos!=null)select18(+ev.target.dataset.pos)}
}
function adjust15(kind){
 const e=edit15;
 if(!e)return;
 if(kind==='undo'){
  if(!e.history.length)return;
  const prior46=e.history.pop(),k46=prior46.selected;
  e.undone46=prior46.move46&&(prior46.layout[k46].x!==e.layout[k46].x||prior46.layout[k46].y!==e.layout[k46].y);
  Object.assign(e,prior46)
 }else{
  if(!e.layout[e.selected])return;remember15();
  if(kind==='flip'){let o=e.layout[e.selected];o.flip=!o.flip}
  else{e.layout.splice(e.selected,1);e.selected=-1}
 }
 e.picked=!!e.layers&&e.selected>=0;
 editPaint15()
}
function finishEdit15(go=false){
 if(!edit15||conflict)return;
 const i=detail6,old=deco15.layouts[i];
 if(!storageOK||!K.applyDecor(s,i,edit15.layout))return panelToast('没能保存，请检查存档空间');
 save();
 if(!storageOK||conflict){deco15.layouts[i]=old;return panelToast('请开启本地存档后重试')}
 award15({saved46:i,undone46:edit15.undone46});edit15=null;
 if(go){backToHouse15=i;shop15();return}
 lotInfo(i);$('talk15').textContent='布置已保存。'+(deco15.layouts[i].length?'点点新家具，看看'+names[i]+'怎么说。':'想加点什么？点「布置」就能打开家具仓库。');
 play([523,659,784,1046],.064)
}

function shop15(){
 detail6=-1;const d=deco15;
 const top='<div class="balance15">我的金币 '+coins(s.coins)+'<button data-act="rules15">概率说明 ›</button></div>';
 const hero='<div class="shopStage15"><div class="awning15"></div><i>✦　　✦　　✦</i>'+
 image('dec21','','swing15')+image('dec12','','bed15')+image('dec95','','screen15')+image('dec36','','plant15')+guest(1,undefined,'keeper15')+'</div>';
 const stock='<button class="album15" data-act="book15"><span>家具图鉴　<b>'+owned15()+'</b> / 100</span><span>查看 ›</span></button>'+
 '<div class="line15"><i style="width:'+owned15()+'%"></i></div>';
 const notice='<div class="shopText15">同款多一件，就能多摆一件。<br>最多再抽 <b>'+(30-d.pity)+'</b> 次必得 SR 或以上</div>';
 pop15('家具抽卡',top+hero+stock+notice+'<button class="text15" data-act="rec15">抽卡记录 · '+d.total+' 次 ›</button>'+
 (s.coins<100?line(tryGarden?'点家园右上角钻石，可领取试玩补给。':'金币不够啦，回食堂做几份好吃的吧。','note'):''),
 row(button('单抽 '+coins(100),'draw15.1','',s.coins<100),button('十连 '+coins(1000),'draw15.10','pink',s.coins<1000)),'shop')
}
function odds15(){
 pop15('家具抽卡规则',line('单抽 100 金币，十连 1000 金币。同一稀有度内，每件家具机会相等。')+
 '<div class="odds">'+K.weights.map((w,t)=>'<div>'+tag(t)+'<b>'+w/100+'%</b><span>'+K.decorPools[t].length+' 款</span></div>').join('')+'</div>'+
 line('以上为基础概率。家具与服装分别保底，池内单抽和十连一起累计。连续 29 次抽到 R 后，第 30 次若还是 R，就会升为 SR。抽到 SR 或以上重新计数。')+
 luck20.rule()+line('重复款保留件数，四个家共用家具仓库。收回家具可换个家再摆。超级隐藏款获得后才揭晓。','note'),row(button('回家具池','shop15')),'rules')
}
function savedCard15(o){
 return '<div class="log15">'+smallDecor50(o.id)+'<div><b>'+K.catalog[o.id].name+'</b><small>第 '+o.seq+' 抽 · '+(o.safe?'保底 · ':'')+(o.count===1?'初次获得':'第 '+o.count+' 件')+'</small></div>'+tag(o.t)+'</div>'
}
function record15(){
 pop15('最近 30 抽',deco15.recent.map(savedCard15).join('')||line('还没有打开过家具包裹。'),row(button('回家具池','shop15')),'record');
 watchRack32(el(sheet,'.record15 .detailBody'))
}
function draw15(n){
 if(modal!=='grove'||!['shop','results'].includes(show7)||performance.now()<shopWait15||conflict)return;
 if(!storageOK)return panelToast('请先开启浏览器本地存档');
 return luck20.draw(1,n,rolls=>{
 if(modal!=='grove'||!['shop','results'].includes(show7))return;
 const before=JSON.stringify(deco15),cash=s.coins;
 const cards=K.drawDecor(s,n,rolls);if(!cards)return;
 if(!save()||!storageOK||conflict){s.coins=cash;Object.assign(deco15,JSON.parse(before));return panelToast('保存失败，这次没扣金币')}
 if(cards.some(o=>o.t===4))try{cloud51.change(true)}catch{}
 shopWait15=performance.now()+(lowMotion?350:n===1?550:1300);wallet();award15({pack46:cards});
 $('have15').textContent=owned15()+' / 100';
 const best=Math.max(...cards.map(o=>o.t)),fresh=cards.filter(o=>o.count===1).length;
 const showTile=(o,k)=>'<div class="drop15 tone'+o.t+'" style="--delay:'+(k*.092)+'s">'+tag(o.t)+(o.count===1?'<i>新</i>':'')+art15(o.id)+'<b>'+K.catalog[o.id].name+'</b><small>'+(o.safe?'保底 · ':'')+'共 '+o.count+' 件</small></div>';
 const title=fresh?'新收集了 '+fresh+' 款':'家具已入库';
 pop15(title,'<div class="balance15">余下 '+coins(s.coins)+'<button data-act="book15">图鉴 '+owned15()+'/100 ›</button></div>'+
 '<div class="unbox15 '+(n===1?'single15':'ten15')+'">'+cards.map(showTile).join('')+'</div>'+
 line(backToHouse15>=0?'回小屋点「布置」就能摆上新家具。':'点家园里的房子，再点「布置」摆放家具。','use15'),
 row(button('回家具池','shop15','soft'),button('再抽 '+coins(n*100),'draw15.'+n,'pink',s.coins<n*100)),'results');
 if(best>1){flourish(best);celebrate(best)}else ping(best);
 return cards
 })
}
function collection15(){
 detail6=-1;const d=deco15;
 const tabs=['全部',...categories15].map((a,i)=>'<button class="'+(i-1===shelfFilter15?'hot15':'')+'" data-act="shelfTab15.'+(i-1)+'">'+a+'</button>').join('');
 const cards=K.catalog.filter(it=>(!shelfOwn15||d.counts[it.id])&&(shelfFilter15<0||it.type===shelfFilter15));
 const entries=cards.map(o=>{
  const num=d.counts[o.id]||0,secret=o.t===4&&!num;
  return '<button class="slot15 tone'+o.t+(num?'':' locked15')+'" data-act="detail15.'+o.id+'">'+tag(o.t)+(secret?'<strong>?</strong>':smallDecor50(o.id))+'<span>'+(secret?'尚未揭晓':o.name)+'</span>'+(num?'<i>×'+num+'</i>':'')+'</button>'
 }).join('');
 pop15('家具图鉴 · '+owned15()+'/100','<div class="filters15 sticky15">'+tabs+'</div><div class="inventory15">'+(entries||'<div class="empty15">这一页还空着呢。</div>')+'</div>',
 row(button('回家具池','shop15','soft'),button(shelfOwn15?'显示全部':'只看已拥有','only15')),'shelf');
 const shelf=el(sheet,'.shelf15 .detailBody');shelf.scrollTop=scroll15;
 watchRack32(shelf)
}
function detailItem15(id){
 const o=K.catalog[id],n=deco15.counts[id]||0;
 if(!n&&o.t===4)return panelToast('超级隐藏款，抽到才揭晓');
 scroll15=el(sheet,'.shelf15 .detailBody').scrollTop;
 const locations=deco15.layouts.map((l,i)=>[l.filter(it=>it.id===id).length,i]).filter(([c])=>c);
 const desc=locations.length?locations.map(([c,i])=>lots6[i]+' ×'+c).join('　'):'还没有摆放';
 const who=homes15.findIndex(h=>h.fav===o.type);
 pop15(o.name,'<div class="bigArt15 tone'+o.t+'">'+art15(id)+'</div>'+tag(o.t)+'　'+categories15[o.type]+line(names[who]+'特别喜欢这一类。','plotQuote')+
 (n?line('共 '+n+' 件，仓库剩 '+K.available(deco15,id)+' 件。')+line(desc,'note'):line('还没抽到这件家具。')),
 row(button('回图鉴','collection15','soft'),n&&h6.lots[who]?button('去'+lots6[who],'land.'+who):''),'detail')
}

const groveControls={grove:openGrove,land:lotInfo,gemInfo,build6:buildLot,ask7:confirm7,cancel7:()=>lotInfo(detail6),
 gather6:()=>{gardenAction46('gather');callPals()},pal6:greetPal,
 furnish:()=>{backToHouse15=-1;shop15()},shop15,draw15,rules15:odds15,rec15:record15,detail15:detailItem15,collection15,
 book15:()=>{shelfOwn15=false;shelfFilter15=-1;scroll15=0;collection15()},only15:()=>{shelfOwn15=!shelfOwn15;scroll15=0;collection15()},
 shelfTab15:n=>{scroll15=0;shelfFilter15=n;collection15()},
 edit15:editRoom15,resize29,layers18,order31,select18,cat15:n=>{edit15.filter=n;editPaint15();$('tray15').scrollLeft=0},place15,flip15:()=>adjust15('flip'),undo15:()=>adjust15('undo'),remove15:()=>adjust15('remove'),
 done15:()=>finishEdit15(),toShop15:()=>{if(show7==='editing')return finishEdit15(true);backToHouse15=detail6;shop15()},
 play15:()=>reveal15(0),letter15:()=>reveal15(1),inspect15:itemTouch15,secrets15,
 homeMed15:()=>homeBadge15(),homePay15,
 refill15:()=>{if(!tryGarden)return;s.coins+=30000;s.diamonds+=12000;save();wallet();exitGrove();meadowHint('试玩补给已到账 · 金币 +30000　钻石 +12000')}
};

// Nini's bonus stage runs independently of cooking, bookings and the banquet.
const sweetKinds=[0,4,8,12,15];
let fairReturn=!!h6.fromHome,fairStage=0,fairPaused=false,fairMark=0,fairLastMove=0,fairLastSave=0,fairHint=false;
function fairyWelcome(num,fromGrove){
 fairReturn=fromGrove;fairStage=h6.run?.stage||num||0;
 if(h6.receipt)return fairReceipt();
 if(h6.run)return fairGame(true);
 const can=h6.invites.includes(fairStage),sample=dish(0,'',can?fairStage-1:r.n);
 panel('fairWelcome','亚梦的精灵奖励关',
 '<div class="fairCover" style="background-image:url(\''+asset('theatre2')+'\')">'+glitter(16)+image('nini','亚梦')+'<div><small>'+(can?'第 '+fairStage+' 关的礼物':'每通关 100 关')+'</small><strong>点心消消乐</strong><b>最高 '+coins(1000)+'</b></div></div>'+
 (can?line('「我把零食变成金币了，试试你的手速吧！」','tip'):line('下一张邀请在第 '+nextFair()+' 关，先攒点心吧。','tip'))+
 '<div class="fairExample">'+sample+sample+'<span>→</span>'+coins('+10')+'</div>'+
 line('点两块或更多上下左右相连的同款点心，一次消掉整片。看准大块再点！')+
 line('起步 100 金币，每消一块加 5。第一下消除才开始计时，共 20 秒。','note')+
 (can?line('邀请会保留在家园，每张能玩一次。','note'):''),
 can?row(button('稍后再玩','fairLater','soft'),button('去消消乐','fairGo')):row(button('回家园','fairLater')),true)
}
function putInviteAway(){
 if(modal!=='fairWelcome')return;
 if(h6.invites.includes(fairStage)){
   (h6.deferred46||(h6.deferred46={}))[fairStage]=1;save()
 }
 if(fairReturn)openGrove();else if(r.status!=='play')result();else closePanel()
}
function afterFair(){
 if(!h6.receipt||modal!=='fairReceipt')return;
 h6.receipt=null;h6.fromHome=false;save();wallet();
 if(fairReturn)openGrove();else if(r.status!=='play')result();else closePanel()
}
function fairReceipt(){
 const q=h6.receipt;if(!q)return;
 fairPaused=true;updateGems();wallet();
 panel('fairReceipt',q.bonus===1000?'满满一篮金币！':'精灵送来礼物啦',
 '<div class="fairStars">'+glitter(18)+image('nini','亚梦')+'</div>'+
 line('第 '+q.stage+' 关 · 消掉了 '+q.cleared+' 块点心','tip')+
 '<h3 class="fairEarn">'+coins('+'+q.bonus)+'</h3>'+
 line(q.bonus===1000?'「哇！连藏在篮底的那一颗都找到了！」':q.bonus>=800?'「你点得比我施魔法还快！」':'「给你留了一块蛋糕，带回去分着吃吧。」')+
 line('金币已入账。'+(h6.invites.length?'家园里还有 '+h6.invites.length+' 张邀请。':'到第 '+nextFair()+' 关再来找我。'),'note'),
 row(button(fairReturn?'回到家园':r.status==='won'?'查看通关奖励':'回食堂','fairDone')),true);
 play([523,659,784,1046,1318,1568],.12,.044);celebrate(q.bonus===1000?4:3)
}
function fairGame(resume=false){
 const f=h6.run||K.openFair(s,fairStage);if(!f)return;
 if(!resume){
   h6.fromHome=!!fairReturn;
   f.later46=!!(fairReturn&&h6.deferred46?.[f.stage]);
   if(h6.deferred46)delete h6.deferred46[f.stage]
 }
 fairStage=f.stage;fairPaused=false;fairHint=false;
 fairMark=fairLastMove=fairLastSave=performance.now();
 panel('spriteGame','亚梦的点心消消乐',
 '<div class="fairBg" style="background-image:url(\''+asset('theatre2')+'\')"></div>'+
 '<div id="fairScene"><div class="fairHeader">'+image('nini','亚梦')+'<div><small>第 '+f.stage+' 关 · 精灵奖励</small><h3>点心消消乐</h3></div><button id="fairPause" data-act="pauseFair" aria-label="暂停">Ⅱ</button></div>'+
 '<div class="score6"><div id="fairCoins">'+ic(5)+'<b></b><small> / 1000</small></div><div id="fairSeconds">20.0 秒</div></div>'+
 '<div class="hourglass6"><div></div></div>'+
 '<div class="sweetBoard" id="sweetBoard">'+f.board.map((v,j)=>'<button class="sweet6" data-snack6="'+j+'"></button>').join('')+'</div>'+
 '<p id="fairText">点相邻同款，消掉第一组开始计时</p>'+
 '<div id="hold6" hidden><section><h3>休息一会儿</h3>'+image('nini','亚梦')+line('点上下左右连在一起的相同点心。')+row(button('继续点消','pauseFair'))+'</section></div></div>','',true);
 if(modal!=='spriteGame')return;
 const pane=$('sweetBoard');
 pane.onclick=e=>{const b=e.target.closest('[data-snack6]');if(b)trySweet(+b.dataset.snack6)};
 paintSweets();hintFair();showFairClock();
 if(resume&&f.started)toggleFairPause(true);
}
function showFairClock(){
 const f=h6.run;if(!f||modal!=='spriteGame')return;
 const remain=Math.ceil(f.left/100)/10;
 $('fairSeconds').textContent=remain.toFixed(1)+' 秒';
 el(sheet,'.hourglass6 div').style.transform='scaleX('+f.left/K.fairTime+')';
 sheet.classList.toggle('urgent',remain<=5);
}
function paintSweets(hit){
 const f=h6.run,nodes=$('sweetBoard').children;
 f.board.forEach((v,i)=>{
  const node=nodes[i],type=sweetKinds[v];
  node.classList.remove('good6');
  if(node.dataset.type!==String(v)){
    node.dataset.type=v;node.setAttribute('aria-label',K.menuAt(f.stage-1).food[type]);node.innerHTML=dish(type,'',f.stage-1)
  }
  if(hit?.drop[i]&&!lowMotion)node.firstChild.animate([{transform:'translateY(-'+Math.min(hit.drop[i]*48,129)+'%) scale(.76)',opacity:.34},{transform:'translateY(6%)',opacity:1,offset:.8},{transform:'translateY(0)'}],{duration:173,easing:'ease-out'})
 });
 el($('fairCoins'),'b').textContent=K.fairValue(f);
 fairHint=false
}
function hintFair(){
 if(modal!=='spriteGame'||!h6.run)return;
 const good=K.bestCluster(h6.run.board);
 good.forEach(i=>$('sweetBoard').children[i].classList.add('good6'));fairHint=true
}
function stepFair(now=performance.now()){
 if(modal!=='spriteGame'||fairPaused||!h6.run||conflict||document.hidden)return;
 const f=h6.run,prev=Math.ceil(f.left/1000),dt=Math.max(0,now-fairMark);fairMark=now;
 if(K.advanceFair(s,dt)){track('fair46',{f});save();fairReceipt();return}
 showFairClock();
 if(!fairHint&&now-fairLastMove>=1150)hintFair();
 if(prev!==Math.ceil(f.left/1000)&&prev<=6)play([550],.06,.025);
 if(now-fairLastSave>750&&f.started){save();fairLastSave=now}
}
function trySweet(i){
 if(modal!=='spriteGame'||fairPaused||document.hidden||conflict)return;
 stepFair();
 if(!h6.run||modal!=='spriteGame')return;
 const f=h6.run,node=$('sweetBoard').children[i],hit=K.tapFair(s,i);
 if(!hit){
  if(!lowMotion)node.animate([{transform:'translateX(0)'},{transform:'translateX(-4px)'},{transform:'translateX(3px)'},{transform:'translateX(0)'}],{duration:158});
  $('fairText').textContent='这块落单了，点发亮的那一片吧！';hintFair();return
 }
 const count=hit.group.length;fairLastMove=performance.now();
 const note=[523,587,659,784,880,1046,1175,1318][(f.moves-1)%8];
 play(count>=4?[note,note*1.25,note*1.5]:[note,note*1.5],.043,.028);
 const fx=document.createElement('strong');
 fx.className='pop6';fx.textContent='+'+hit.gain;
 fx.style.left=clamp6((i%6+.5)*100/6,13,87)+'%';fx.style.top=(Math.floor(i/6)+.5)*100/7+'%';
 $('sweetBoard').appendChild(fx);setTimeout(()=>fx.remove(),520);
 if(K.advanceFair(s,0)){track('fair46',{f});save();fairReceipt();return}
 paintSweets(hit);save();
 $('fairText').textContent=(count>=5?'好大一片！ ':'')+'消掉 '+count+' 块　+'+hit.gain+' 金币　·　共 '+f.cleared+' 块';
}
function toggleFairPause(force=false){
 if(modal!=='spriteGame'||!h6.run||conflict)return;
 if(!force&&!fairPaused){stepFair();if(!h6.run)return}
 fairPaused=force||!fairPaused;fairMark=performance.now();
 $('hold6').hidden=!fairPaused;$('sweetBoard').inert=fairPaused;$('fairPause').disabled=fairPaused;
 if(fairPaused)save();
 else $('fairText').textContent=h6.run.started?'继续点消吧！':'消掉第一组开始计时'
}
function leaveFairScreen(){
 if(modal==='spriteGame'&&!fairPaused&&h6.run)toggleFairPause(true)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)leaveFairScreen();else gardenTick()});
window.addEventListener('pagehide',leaveFairScreen);
window.addEventListener('pageshow',()=>{if(!document.hidden)gardenTick()});
setInterval(()=>{if(modal==='spriteGame')stepFair()},70);
const fairControls={
 fairDoor:()=>fairyWelcome(h6.invites[0],true),fairWin:()=>fairyWelcome(r.n+1,false),
 fairGo:()=>{if(modal==='fairWelcome')fairGame()},fairLater:putInviteAway,pauseFair:()=>toggleFairPause(),fairDone:afterFair
};

// One fixed bundle, keyed by the existing anonymous kitchen. Only the server
// decides whether a new claim can be made. Device time is just a traffic hint.
const bakes37=(()=>{
 const cutoff=Date.parse('2026-12-26T00:00:00+08:00'),day=86400000;
 const localDay=()=>Date.now()>=cutoff-day&&Date.now()<cutoff;
 const online=()=>webRank&&navigator.onLine!==false&&valid34(player.key)&&!conflict&&!vault19.paused&&!restricted34;
 let state='unknown',checking=false,submitting=false,offered=false,back='',expire=0,lastCheck=-Infinity,started=false;
 const message=txt=>{const p=$('bakeHint37');if(p)p.textContent=txt};
 const title='姜饼人礼盒';
 const eligible=()=>webRank&&!s.ginger37&&(state==='open'||state==='unknown'&&(localDay()||s.waitBake37));
 function link(){
   return eligible()?'<button id="bakeLink37" data-act="bakeShow37">'+guest(0,40)+'<b>姜饼人礼盒</b><span>SSR × 4　›</span></button>':''
 }
 function bump(){
   const e=$('bakeLink37');
   if(e&&!eligible())e.remove();
   if(!e&&eligible()&&modal==='pause')el(sheet,'.hostIntro')?.insertAdjacentHTML('afterend',link());
 }
 // A pre-event page may have dropped unknown wardrobe slots on reload.
 // Reconcile from the server before restoring ownership, even after the event.
 const done=()=>!!s.ginger37&&K.bakes37.every(k=>s.owned.includes(k)&&s.pieces[k]===1);
 function actions(){
   if(modal!=='bake37')return;
   const footer=el(sheet,'footer');
   if(done()){
    sheet.classList.add('unboxed37');
    $('heading').textContent='四套都收好啦！';
    message('已放进衣橱，要一起穿上吗？');
    footer.innerHTML=row(button('先收好','exit','soft'),button('一起穿上','bakeWear37','get37'));
   }else if(state==='closed'){
    message('今天的礼盒已经送完啦。');
    footer.innerHTML=row(button('回食堂','exit','soft'))
   }else{
    footer.innerHTML=row(button(submitting?'正在收进衣橱…':s.waitBake37?'继续领取':'领取四套新衣','bakeTake37','get37',submitting))
   }
 }
 function shut(){
   clearTimeout(expire);state='closed';bump();actions()
 }
 function present(manual=false){
   if(!eligible()||document.hidden||conflict||$('safe19')||submitting)return;
   if(!manual&&(offered||state!=='open'||!s.introSeen||s.pending||r.interruption||drag||finishLock&&!modal||
    !['','pause','result','shift16'].includes(modal)||!modal&&(r.started||r.status!=='play'||dial.open)))return;
   back=modal;
   const sets=K.bakes37.map((code,n)=>{
     const x=K.slot(code);
     return '<section class="oneBake37 cake37-'+n+'" style="--i:'+n+'"><div>'+guest(n,x)+'</div><b>'+looks[n][x]+'</b></section>'
   }).join('');
   const bow='<svg class="bow37" viewBox="0 0 114 79" aria-hidden="true"><g fill="#dc5346" stroke="#8a3628" stroke-linejoin="round" stroke-width="3.3"><path d="M47 28Q43 48 13 63L32 65 36 76Q52 66 57 39Q63 65 83 76L84 62 101 62Q72 46 68 26Z"/><path d="M53 23Q5-17 4 19T50 39L61 39Q108 59 110 22T61 22Z"/><path fill="#ff7861" d="M50 19Q33 5 16 11M64 20Q91 2 101 13M18 26L48 30M91 25L64 30" fill-opacity="0" stroke="#fca892" stroke-width="4" stroke-linecap="round"/><rect x="45" y="15" width="24" height="30" rx="10" fill="#ff7662"/></g></svg>';
   const stage='<div class="bake37wrap"><div class="tray37">'+sets+'</div><div aria-hidden="true" class="cover37"><div class="lid37">'+bow+'<b>给你留了一盒！</b></div></div></div>';
   panel('bake37',title,'<div class="kicker37"><i>SSR</i> 四位甜心的限时新衣</div>'+stage+
     '<div id="bakeHint37" role="status">仅限 12 月 25 日领取 · 北京时间</div>',row(button('领取四套新衣','bakeTake37','get37')));
   if(modal!=='bake37')return;
   offered=true;
   actions()
 }
 function leave(){
   if(modal!=='bake37')return;
   const prev=back;back='';
   if(prev==='pause')return pause();
   if(prev==='result')return result();
   if(prev==='shift16')return shiftIntro();
   closePanel()
 }
 function wear(){
   if(modal!=='bake37'||!done())return;
   const old=s.wear;s.wear=K.bakes37.map(K.slot);
   if(!save()){s.wear=old;message('新衣已收好，暂时无法保存穿搭。');return}
   track('change');render();save();leave()
 }
 function receive(id){
   if(done())return;
   if(typeof id!=='string'||!/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(id))throw Error('data');
   const old={owned:s.owned,pieces:s.pieces,waitBake37:s.waitBake37,ginger37:s.ginger37};
   K.unpack37(s,id);
   if(!save()){Object.assign(s,old);throw Error('storage')}
   clearTimeout(expire);state='received';
   lastBoards19.clear();savedBoard8=null;track('change');signal();save();bump();actions();
   if(modal==='bake37')celebrate(2);
   else if(modal==='wardrobe')closet(showcase,preview,true);
   else if(!dial.open)toast('姜饼人系列已放进衣橱。',2300);
 }
 async function request(take){
   if(!online())throw Error('offline');
   const controller=window.AbortController?new AbortController():null;
   let timer;
   const load=network34(endpoint,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({op:'ginger37',take,key:player.key,kitchen:s.kitchenID}),cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:controller?.signal})
   .then(async r=>{
     if(!r.ok)throw Error('network');
     let d=await r.json();if(typeof d==='string')d=JSON.parse(d);
     if(d?.body&&!d.ok)d=typeof d.body==='string'?JSON.parse(d.body):d.body;
     if(d?.ok!==true||typeof d.open!=='boolean')throw Error(d?.error||'network');
     return d
   });
   try{return await Promise.race([load,new Promise((_,reject)=>{timer=setTimeout(()=>{controller?.abort();reject(Error('network'))},12000)})])}finally{clearTimeout(timer)}
 }
 function reconcile(d,take){
   if(conflict||vault19.paused||done())return;
   if(d.receipt){receive(d.receipt);return}
   if(s.ginger37){shut();return}
   if(!d.open){
     if(s.waitBake37){delete s.waitBake37;save()}
     shut();return
   }
   if(take||!Number.isFinite(d.left)||d.left<0||d.left>day)throw Error('data');
   state='open';clearTimeout(expire);
   expire=setTimeout(()=>{if(!done()&&!submitting)shut()},Math.max(1,d.left));
   bump();present()
 }
 async function take(){
   if(modal!=='bake37'||done()||submitting||state==='closed')return;
   if(!online()){message('连上网络再点领取，四套一起带回家。');return}
   submitting=true;s.waitBake37=true;actions();message('正在核对这份礼物…');
   try{
    if(!save())throw Error('storage');
    reconcile(await request(true),true)
   }catch(e){
    message(e.message==='identity'?'食堂编号不匹配，请使用原来的存档。':e.message==='storage'?'请留出存储空间后重试。':'网络开小差了，再点一次就好。')
   }finally{submitting=false;actions()}
 }
 async function poll(force=false){
   if(!started||done()||!online()||checking||submitting||document.hidden||state==='closed'||
     !s.waitBake37&&!s.ginger37&&(Date.now()<cutoff-day*2||Date.now()>=cutoff+day)||
     !force&&performance.now()-lastCheck<30000)return;
   checking=true;lastCheck=performance.now();
   try{const d=await request(false);if(!submitting&&!done())reconcile(d,false)}
   catch{if(!offered&&!done()&&online()&&localDay())setTimeout(()=>poll(),32000)}
   finally{checking=false}
 }
 function init(){
   if(!webRank||done())return;
   started=true;poll();
   window.addEventListener('online',()=>poll(true));
   document.addEventListener('visibilitychange',()=>{if(!document.hidden){poll(true);present()}});
 }
 return {init,link,show:()=>present(true),leave,wear,take,step:()=>{if(started&&!offered&&state==='open')present()}}
})();

// The public number is not an account. Use the existing private play identity,
// including for first-time guests. Only a button press can commit a new gift.
const daily42=(()=>{
 const dateOK=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d);
 const proofOK=x=>typeof x==='string'&&/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(x);
 let day='',taken=false,offered='',back='',networkBusy=false,started=false,expiry=0,nextPoll=0,tries=0,animating=false,autoPause=false;
 const clean=()=>webRank&&!conflict&&!vault19.paused&&!restricted34;
 const connected=()=>clean()&&valid34(player.key)&&navigator.onLine!==false;
 const settled=()=>!s.pending42&&taken&&Date.now()<expiry;
 const caption=()=>settled()?'今日已领 ✓':s.pending42?'继续领取 ›':'2000 金币 ›';
 const link=()=>webRank?'<button id="link42" data-act="dailyShow42"'+(settled()?' disabled':'')+'>'+ic(5)+'<b>每日登录礼</b><span>'+caption()+'</span></button>':'';
 function refresh(){
  const a=$('link42');if(a){el(a,'span').textContent=caption();a.disabled=settled()}
  if(modal!=='daily42')return;
  const b=$('take42');if(!b)return;
  b.disabled=networkBusy||animating||settled();
  b.textContent=animating?'已收到 2000 金币':networkBusy?'正在核对…':settled()?'今天已领取':'收下礼物';
 }
 function hint42(text){
  if(modal==='daily42'&&$('hint42'))$('hint42').textContent=text;
 }
 const show=(manual=false)=>{
   if(!clean()||settled()||modal==='daily42'||animating||document.hidden||$('safe19'))return;
   if(!manual&&(!day||networkBusy||offered===day||!s.introSeen||s.pending||r.interruption||drag||
      !['','pause','result','shift16'].includes(modal)||modal==='pause'&&!autoPause||
      !modal&&(r.started||r.status!=='play'||dial.open||finishLock)))return;
   if(manual&&!['pause','bank'].includes(modal))return;
   back=modal;autoPause=false;
   const note='来自亚梦的小礼物，<br>希望大家玩的开心呀。';
   const outline='<svg style="position:absolute;width:0;height:0" aria-hidden="true"><defs><clipPath id="cardOutline42" clipPathUnits="objectBoundingBox"><path transform="scale(.0009765625 .000651041667)" d="M15 307 C15 224 73 167 154 167 L160 167 Q159 159 162 152 Q143 146 134 120 Q166 102 199 124 Q196 104 198 90 L204 90 Q207 69 229 56 Q251 67 254 94 C391 28 631 28 767 94 Q770 71 793 56 Q809 65 816 91 L821 92 Q824 107 816 124 Q847 103 878 120 Q873 141 855 151 L858 166 C945 165 1005 222 1005 306 L1005 1340 C1005 1430 946 1485 861 1485 L158 1485 C75 1485 15 1428 15 1340 Z M883 121 A55 55 0 1 1 993 121 A55 55 0 1 1 883 121 Z"/></clipPath></defs></svg>';
   panel('daily42','每日登录礼',outline+'<div class="card42">'+image('niniGift42','2000 金币。来自亚梦的小礼物，希望大家玩的开心呀。每天登录可领取一次。','art42')+
    '<div class="alt42"><b>每日登录礼</b>'+image('nini','亚梦')+'<strong>2000 金币</strong><div>'+note+'</div><small>每天登录可领取一次</small></div>'+
    '<button id="exit42" aria-label="关闭，稍后可在设置领取" data-act="exit">×</button><button id="take42" data-act="dailyTake42">收下礼物</button><div role="status" id="hint42"></div></div>','',true);
   if(modal!=='daily42')return;
   offered=day;
   const art=el(sheet,'.art42');art.onload=()=>art.classList.add('ready');
   if(art.complete&&art.naturalWidth)art.onload();
   refresh();
   if(!connected())hint42('连上网络后，点一下就能领啦。')
 };
 function leave(){
  if(modal!=='daily42'||animating)return;
  const prev=back;back='';if(!day)offered='deferred';
  if(prev==='pause')return pause();
  if(prev==='bank')return bank();
  if(prev==='result')return result();
  if(prev==='shift16')return shiftIntro();
  closePanel()
 }
 async function request(pending){
  if(!connected())throw Error('offline');
  const body={op:'daily42',key:player.key,kitchen:s.kitchenID,take:!!pending};
  if(pending)Object.assign(body,{day:pending.day,token:pending.token,prior:s.gift42?.receipt||null});
  const ctrl=window.AbortController?new AbortController():null;
  let timer;
  const load=network34(endpoint,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(body),credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:ctrl?.signal})
    .then(async r=>{
     if(!r.ok)throw Error('network');
     let d=await r.json();if(typeof d==='string')d=JSON.parse(d);
     if(d?.body&&!d.ok)d=typeof d.body==='string'?JSON.parse(d.body):d.body;
     if(d?.ok!==true||!dateOK(d.day)||typeof d.taken!=='boolean'||!Number.isSafeInteger(d.left)||d.left<0||d.left>86400000)throw Error(d?.error||'data');
     if(d.receipt!=null&&(!pending||d.coins!==2000||!proofOK(d.receipt)||d.issued!==pending.day||d.issued>d.day||d.day===d.issued&&!d.taken))throw Error('data');
     return d
    });
  try{return await Promise.race([load,new Promise((_,reject)=>{timer=setTimeout(()=>{ctrl?.abort();reject(Error('network'))},12500)})])}finally{clearTimeout(timer)}
 }
 function storeResult(d,pending){
  if(!clean()||s.pending42!==pending)return false;
  const gained=d.receipt&&s.gift42?.day!==d.issued&&s.gift42?.receipt!==d.receipt;
  if(pending){
    const before={coins:s.coins,gift42:s.gift42,pending42:pending};
    if(gained){s.coins+=2000;s.gift42={receipt:d.receipt,day:d.issued}}
    delete s.pending42;
    if(!save()){Object.assign(s,before);throw Error('storage')}
  }
  day=d.day;if(offered==='deferred')offered=day;taken=d.taken||s.gift42?.day===day;expiry=Date.now()+Math.max(50,d.left);
  nextPoll=expiry;tries=0;
  if(modal==='daily42'&&(!gained||d.issued===d.day))offered=day;
  if(gained){
    wallet();lastBoards19.clear();savedBoard8=null;queueBoard();
    receive();
  }else if(taken&&modal==='daily42'){hint42('今天的礼物已领取，明天再来吧。')}
  else if(pending&&day!==pending.day){hint42('新的一天到了，再点一下领取今天的礼物吧。')}
  return true
 }
 function receive(){
  const msg='亚梦的礼物已收下，金币 +2000';
  if(modal!=='daily42'||document.hidden){
    if(modal==='bank')bank();else if(modal==='draw')gacha();
    if(dial.open)panelToast(msg);else toast(msg,2500);return
  }
  animating=true;hint42('');
  const box=el(sheet,'.card42').getBoundingClientRect(),purse=$('purse').getBoundingClientRect();
  const x=box.left+box.width*.50,y=box.top+box.height*.46;
  const dx=purse.left+purse.width*.38-x,dy=purse.top+purse.height*.5-y;
  const finish=()=>{animating=false;leave();if(dial.open)panelToast(msg);else toast(msg,2200);pop($('purse'))};
  setTimeout(finish,lowMotion?300:960);
  play([659,784,988,1319],.09,.035);
  if(lowMotion)return;
  for(let i=0;i<10;i++){
    const coin=new Image();coin.src=asset('i5');coin.className='fly42';coin.alt='';
    coin.style.left=(x-15)+'px';coin.style.top=(y-15)+'px';
    dial.appendChild(coin);
    const a=(i%2?-1:1)*(42+9*i);
    coin.animate([{transform:'scale(.52)',opacity:0},{transform:'translate('+a+'px,-54px) scale(1.18)',opacity:1,offset:.29},
      {transform:'translate('+(dx*.65+a*.5)+'px,'+(dy*.75)+'px) scale(.9)',opacity:1,offset:.74},
      {transform:'translate('+dx+'px,'+dy+'px) scale(.44)',opacity:0}],{duration:580,delay:i*36,easing:'ease-in-out',fill:'both'}).onfinish=()=>coin.remove()
  }
 }
 async function check(manual=false){
  if(networkBusy||animating||!clean()||!started||settled())return;
  if(!connected()){if(manual)hint42('连上网络后，点一下就能领啦。');return}
  networkBusy=true;refresh();hint42('');
  try{
   if(manual&&!s.pending42&&(!day||Date.now()>=expiry)){
     if(!storeResult(await request(null),undefined)||taken||modal!=='daily42')return;
   }
   if(manual&&!s.pending42)s.pending42={day,token:secureID()};
   const pending=s.pending42;
   // Persist an attempt before sending it. A lost response is retryable with the
   // same nonce across reloads and midnight. Balance and receipt save together.
   if(pending&&!save())throw Error('storage');
   const d=await request(pending);
   storeResult(d,pending);
  }catch(e){
   nextPoll=Date.now()+[30000,120000,600000][Math.min(2,tries++)];
   hint42(e.message==='storage'?'请留出存储空间，再点一下领取。':e.message==='identity'?'请使用原来的存档领取这份礼物。':'网络开小差了，点一下重试，放心，不会重复领取。')
  }finally{networkBusy=false;refresh();if(!manual)show()}
 }
 function step(){
   if(!started||!clean()||document.hidden||networkBusy||animating)return;
   if(Date.now()>=nextPoll&&connected()){check();return}
   if(taken&&Date.now()>=expiry){taken=false;day='';refresh()}
   if(!settled()&&day&&offered!==day)show()
 }
 function init(){
   if(!webRank)return;
   started=true;autoPause=modal==='pause';
   const local=new Date(Date.now()+28800000).toISOString().slice(0,10);
   if(!s.pending42&&s.gift42?.day===local){
     day=local;taken=true;nextPoll=expiry=Date.parse(local+'T00:00:00+08:00')+86400000;refresh()
   }else step();
   window.addEventListener('online',()=>{if(!settled()){nextPoll=0;step()}});
   document.addEventListener('visibilitychange',step)
 }
 return {step,init,link,leave,show:()=>show(true),take:()=>{if(modal==='daily42')check(true)}}
})();

const actions={
 dailyShow42:daily42.show,dailyTake42:daily42.take,
 bakeShow37:bakes37.show,bakeWear37:bakes37.wear,bakeTake37:bakes37.take,
 mail26:mail26.open,get26:mail26.claim,copy26:mail26.copy,
 luck20:luck20.toggle,vault19:()=>safeBox19(vault19,s),
 juryRules,showVotes,replayVotes,judgeTalk,
 rollClip,returnVotes,albumClip,
 ...groveControls,...fairControls,
 ...extraActions,
 replay:()=>premiere(true),storySkip:endStory,storyNext:()=>story(storyPage+1),storyPrev:()=>story(Math.max(0,storyPage-1)),storyPause:toggleStory,
 prevMap:()=>map(mapPage-1),nextMap:()=>map(mapPage+1),backMap:()=>map(mapPage),party:i=>{mapPage=i;party(i)},invites:()=>{mapPage=K.target(r.n);party(mapPage)},pickPal:n=>party(partyIndex,n),fit:pickFit,autoFit,submitParty,
 exit:leave,book,help,stats,pause,gift17:giftPanel17,redeem17,map,album,day:askStart,start,retry,closet:()=>closet(),fitting:()=>closet(showcase,preview),tab:tabWard,sort:filterWard,'try':x=>closet(showcase,x,true),
 use:dress,gacha,odds,history,bank,inspect,roll,lay:()=>lay(),flip:lay,showPack,bestDress,slow:slowFlip,pauseDeck,endArt:()=>endSpotlight(),directResult:()=>endSpotlight(true),gallery:replaySpotlight,
 fill:id=>{closePanel();supply(id)},
 sfx:()=>{s.sfx=!s.sfx;if(s.sfx)audio(true);meter47();save();listen47()},
 serveToggle:serveVoice.toggle,hearServe:i=>{if(modal==='pause')serveVoice.sound(i,true)},
 sfxLess:()=>nudge47(-5),sfxMore:()=>nudge47(5),
 tapSound47:i=>pick47(false,i),mergeSound47:i=>pick47(true,i),
 bgm:toggleMusic,song:chooseSong
};
sheet.onclick=e=>{
 const b=e.target.closest('[data-act]');if(!b||b.disabled)return;
 const [k,n]=b.dataset.act.split('.');
 if(modal==='grove'&&show7==='editing'&&edit15?.grab)return;
 if(['roll','use'].includes(k)){if(lock)return;lock=true;setTimeout(()=>lock=false,285)}
 if(!['serveToggle','hearServe','sfx','sfxLess','sfxMore','tapSound47','mergeSound47','bgm','song','flip','endArt','gallery'].includes(k)){
   // Keep the draw sequence's own clicks, pack openings and reveals on the original bus.
   const drawAction=k==='roll'||k==='draw15'||modal==='opening'||modal==='flips'||modal==='unveil';
   (drawAction?play:tapTone47)([553],.08,.023)
 }
 if(actions[k])actions[k](n==null?undefined:+n)
};
dial.addEventListener('cancel',e=>{e.preventDefault();leave()});
dial.onclick=e=>{if(e.target===dial){const b=dial.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)leave()}};
for(const [id,fn] of Object.entries({brand:()=>r.special?shiftCard():help(),village:openGrove,pause,level:()=>map(),ranks:()=>boardOpen(),medals:()=>extraActions.medals(),purse:bank,timer:stats,num:stats,closet:()=>closet(),gacha,supply:()=>supply()})){
 const activateButton=e=>{if(id==='supply'&&alreadyDropped24(e)||!canAct())return;tapTone47([505],.06,.024);fn()};
 if(id==='supply')respond45($(id),activateButton);
 else $(id).onclick=activateButton
}
window.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!dial.open&&r.status==='play'){
   e.preventDefault();if(selected>=0){selected=-1;render()}else pause()
 }
});
document.addEventListener('visibilitychange',()=>{
 dailyStamp=Date.now();time=performance.now();if(document.hidden){
    rank35.suspend();
    leaveAudio();stopDrag();save(true);
    if(r.started&&r.status==='play'&&!dial.open)pause()
 }else{rank35.resume();audioAway=false;wakeAudio()}
});
window.addEventListener('pagehide',()=>{rank35.suspend();leaveAudio();stopDrag();if(!document.hidden||performance.now()-lastWrite>400)save(true)});
window.addEventListener('pageshow',()=>{rank35.resume();time=performance.now();audioAway=false;wakeAudio()});
stop34=()=>{clearTimeout(dirtyTimer);dirtyTimer=0;lastBoards19.clear();luck20.reset();leaveAudio()};
gardenTick();signal();render();save();if(s.boardCard?.joined)queueBoard();
if(tryGarden)openGrove();else if(r.interruption)openMischief();else if(!s.introSeen)premiere(false);else if(s.pending)opening();else if(h6.receipt)fairReceipt();else if(h6.run)fairGame(true);else if(restoreJury()){}else if(r.status!=='play')result();else if(r.started)pause();else shiftIntro();
if(!storageOK)toast('无法保存进度，请在设置导出存档。');else if(vault19.recovered)toast('已为你恢复最近的有效存档',3800);
document.documentElement.classList.add('readyGame');rank35.init();luck20.reset();mail26.init();bakes37.init();daily42.init();
try{cloud51.init()}catch{}
activate();
};
enterKitchen.disabled=false;
document.getElementById('slow').hidden=true;
(function(){
 const view=document.getElementById('opening17'),next=document.getElementById('starting'),skip=document.getElementById('skip17');
 if(!view)return;
 let tick=0,due=0,left=null;
 const arm=()=>{
   if(left===null||ageGuide23.open||tick)return;
   due=performance.now()+left;
   tick=setTimeout(()=>{tick=0;show()},left)
 };
 ageGuide23.listen(reading=>{
   if(reading&&tick){
    clearTimeout(tick);tick=0;left=Math.max(0,due-performance.now())
   }else if(!reading)arm()
 });
 const show=()=>{if(!view.isConnected||view.classList.contains('done17'))return;
   if(ageGuide23.open){left=0;return}
   clearTimeout(tick);ageGuide23.listen(null);
   next.removeAttribute('inert');next.removeAttribute('aria-hidden');
   const wasSkip=document.activeElement===skip;
   view.classList.add('done17');
   setTimeout(()=>{view.remove();if(wasSkip&&!ageGuide23.open)enterKitchen.focus({preventScroll:true})},300)
 };
 skip.onclick=show;
 const reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
 let live=false;
 function play(){
  if(live||!view.isConnected||view.classList.contains('done17'))return;
  live=true;
  if(!view.querySelector('.back17').naturalWidth)return show();
  view.classList.add('live17');left=reduced?1250:4580;arm()
 }
 view.style.setProperty('--cafe17','url("'+artMap.diner22+'")');
 [[8,31],[47,41],[88,34],[55,29],[24,27],[5,76],[91,70],[51,59],[76,88],[19,89],[39,67]].forEach(([x,y],i)=>{
   const star=document.createElement('i');star.innerText='✦';star.style.cssText='left:'+x+'%;top:'+y+'%;animation-delay:-'+(i*.27)+'s';
   view.querySelector('.dust17').appendChild(star)
 });
 const images=Array.from(view.querySelectorAll('img'));
 Promise.all(images.map(img=>img.complete?null:new Promise(resolve=>{img.onload=img.onerror=resolve}))).then(play);
 setTimeout(play,3200);
})();


;
window.kitchenBoot50();