// 生成 REP 网站：node site-src/build.js [网址前缀]。内容改这里，不要直接改 docs/ 里的 HTML。
const fs=require('fs'),path=require('path');
const BASE=(process.argv[2]||'https://zrinwho.github.io/rep-app/').replace(/\/?$/,'/');
const VER='2.9',VDATE='2026-12-29',FIRST='2026-10-25',PUB='2026-12-25',MOD='2026-12-29',KEY='4b7e19c2d05f48a6b3e1c97a60d2f815';
const REPO='https://github.com/Zrinwho/rep-app',DL=REPO+'/releases/latest',MAIL='laww627@outlook.com';
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const strip=s=>s.replace(/<[^>]+>/g,'');
const url=(l,f)=>BASE+(l=='en'?'en/':'')+(f=='index.html'?'':f);
const NAME={zh:'REP 训练记录',en:'REP: Quiet Workout Log'};
const app=l=>({'@type':'MobileApplication','@id':BASE+'#app',name:NAME[l],alternateName:['REP','REP 训练记录','REP训练记录','REP: Quiet Workout Log'],description:T[l].desc,url:url(l,'index.html'),image:BASE+`assets/og-${l}.png`,operatingSystem:'Android 5.1+',applicationCategory:'HealthApplication',applicationSubCategory:'Strength training log',softwareVersion:VER,datePublished:FIRST,dateModified:VDATE,downloadUrl:DL,releaseNotes:DL,inLanguage:['zh-CN','en'],isAccessibleForFree:true,offers:{'@type':'Offer',price:'0',priceCurrency:'CNY'},author:{'@type':'Person',name:'Zrin',url:'https://github.com/Zrinwho'},sameAs:[REPO]});
const page=(l,f,{title,desc,body,ld,script=''})=>{const up=l=='en'?'../':'',o=l=='zh'?'en':'zh';
const alt=o=='en'?`en/${f}`:`../${f}`;
const html=`<!DOCTYPE html>
<html lang="${l=='zh'?'zh-CN':'en'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url(l,f)}">
<link rel="alternate" hreflang="zh-CN" href="${url('zh',f)}">
<link rel="alternate" hreflang="en" href="${url('en',f)}">
<link rel="alternate" hreflang="x-default" href="${url('en',f)}">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url(l,f)}"><meta property="og:image" content="${BASE}assets/og-${l}.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#163a90">
<link rel="icon" href="${up}assets/icon.png">
<link rel="stylesheet" href="${up}assets/style.css">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':ld}).replace(/</g,'\\u003c')}</script>
</head>
<body>
${body(`<div class="top"><a class="brand" href="index.html">REP</a><nav><a href="index.html#faq">${l=='zh'?'常见问题':'FAQ'}</a><a href="${REPO}">GitHub</a><a href="${alt}" hreflang="${o}" lang="${o}">${o=='en'?'English':'中文'}</a></nav></div>`,up)}
<footer class="band"><div class="in"><p><b>${NAME[l]}</b></p><p>${T[l].foot}</p></div></footer>${script}
</body>
</html>
`;
const p=path.join(__dirname,'../docs',l=='en'?'en':'',f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,html)};

const T={zh:{
title:'REP 训练记录：免费、无广告的安卓力量训练记录 App',
desc:'REP 是一款免费的安卓力量训练记录 App：按计划列出今天的动作，提醒什么时候加重，组间自动倒计时，并统计每块肌肉一周的组数。不用账号，没有广告，记录只存在手机里。',
h1:'REP 训练记录',lead:'今天练什么，要不要加重，休息够了没有。',
intro:'REP 是一款免费的安卓力量训练记录 App。不用账号，没有广告，训练记录只存在你的手机里。',
btn:'下载安卓版',meta:`REP ${VER} · 安卓 5.1 及以上 · 约 20 MB · 从 GitHub 下载`,
h2a:'练的时候，只看这几样',
feats:[['today','今天练什么','按你的计划和今天星期几，列出动作、组数和建议重量。没有计划，就边练边记。'],['map','这周练够没有','肌群图显示近 7 天每块肌肉练了几组，练多了会提醒。'],['lift','有没有进步','每个动作一条预估 1RM 曲线，练完有总结，每月有回顾。']],
h2b:'它怎么替你判断',rulesIntro:`规则都是固定的，写在这里，你可以自己核对。以 REP ${VER} 为准。`,
rules:[['什么时候加重','上次每一组都做到目标次数的上限，这次就加一档。没做满，重量不变。孤立动作重量小，如果一档超过当前重量的 10%，要连续两次做满，或最后一组多做 2 次，才加。'],['什么时候降重','连续两次在同一重量有组没到次数下限，复合动作建议降约 10%，孤立动作退一档，再重新往上加。'],['休息多久','6 次以内的大重量复合动作 150 秒，其他复合动作 90 秒，孤立动作 60 秒。每个动作都可以自己改。'],['热身怎么做','复合动作按正式重量的约 50% 做 5 次、70% 做 3 次、85% 做 1 次。重量太轻时会省略。'],['一周算几组','直接练到算 1 组，辅助练到算半组。'],['什么时候减载','至少 3 个动作最近三次都没有进步，就建议减载一周：重量不变，组数减半。']],
h2c:'适合谁，不适合谁',
yes:['适合你，如果你','练力量，想知道每次该用多重',['按计划练，或者跟着教练边练边记','已经有写好的计划：文字、Excel、CSV 或截图都能导入','不想注册账号，也不想看动态和排行']],
no:['先别装，如果你',null,['用 iPhone：目前只有安卓版','想看动作教学视频','主要记录跑步、骑车','想在多台设备之间自动同步']],
h2g:'讲清楚几件事',
faqT:'常见问题',
faq:[['REP 是免费的吗？','目前免费，没有广告，也没有内购。'],
['REP 需要账号或联网吗？','不需要账号，记录训练也不用联网。GitHub 上的版本有两处会用到网络：检查更新时访问 GitHub；识别图片文字用的是 Google ML Kit，图片在手机上识别、不会上传，但这个组件联网时可能向 Google 发送诊断信息。'],
['我的训练数据存在哪里？','只存在你的手机里，没有 REP 的服务器。卸载会删掉数据，换手机或卸载前，请先在“设置”里导出备份，再到新手机上导入。'],
['有 iPhone 版吗？','目前没有，只有安卓版，需要安卓 5.1 或以上。'],
['怎么把现有的训练计划放进去？','可以粘贴文字，也可以导入 Excel、CSV、照片或截图。中文、英文和德文的计划都能识别，识别后你检查一遍再使用。'],
['没有训练计划能用吗？','能。选“自由训练”就可以边练边加动作，也可以先用自带的推、拉、腿示例计划。动作库有 180 多个动作。'],
['锁屏后还会提醒休息结束吗？','会，到点会振动并提醒。部分手机会限制后台，需要按 REP 里的提示允许后台运行，否则提醒可能会晚。'],
['能读取手环数据吗？','不能直接连手环。可以导入小米运动健康、Keep 等 App 的运动截图，识别时长、心率和消耗，核对后保存。'],
['在哪里下载？打不开怎么办？',`安装包在 <a href="${DL}">GitHub 的发布页</a>，下载 REP-${VER}.apk 后在手机上打开即可。国内访问 GitHub 有时较慢，可以换个网络再试。`],
['REP 是谁做的？','REP 由 Zrin 独立开发，Zrin 自己训练时也用它。第一个公开版本发布于 2026 年 10 月 25 日。']],
foot:`由 Zrin 独立开发 · <a href="mailto:${MAIL}">${MAIL}</a> · <a href="${REPO}">GitHub</a><br>训练、身体和饮食数值都是估算参考，不是医疗建议。截图中的数据为演示数据。`,
tryT:'让 REP 替你算',tryP:'这些规则都已经写进 REP。你只管记下每组的重量和次数。',more:'继续看'},
en:{
title:'REP: Quiet Workout Log, a free strength training app for Android',
desc:'REP is a free Android strength training log. It lists the day’s lifts from your plan, says when to add weight, times your rest and counts weekly sets per muscle. No account, no ads, and your log stays on your phone.',
h1:'REP, a quiet workout log',lead:'What to lift today, whether to add weight, and how long to rest.',
intro:'REP is a free strength training log for Android. No account, no ads, and your training log stays on your phone.',
btn:'Download for Android',meta:`REP ${VER} · Android 5.1 or later · about 20 MB · from GitHub`,
h2a:'All you need between sets',
feats:[['today','Today’s lifts','Exercises, sets and a suggested weight, taken from your plan and the day of the week. No plan? Log as you go.'],['map','Enough this week?','A muscle map shows sets per muscle over the last seven days, and tells you when it is too much.'],['lift','Getting stronger?','An estimated 1RM curve for every lift, a summary after each workout and a review each month.']],
h2b:'How REP decides',rulesIntro:`The rules are fixed, and you can check them here. They describe REP ${VER}.`,
rules:[['When to add weight','Every set reached the top of its rep range last time: go up one step. Otherwise the weight stays. On light isolation lifts, where one step is more than 10% of the weight, do it twice in a row, or get 2 extra reps on the last set, before adding.'],['When to go lighter','Sets fell short of the bottom of the range at the same weight twice in a row: drop about 10% on compound lifts, or one step on isolation lifts, and build up again.'],['How long to rest','150 seconds for heavy compound lifts of up to 6 reps, 90 for other compound lifts, 60 for isolation work. You can set your own for any exercise.'],['How to warm up','For compound lifts: about 50% of the working weight for 5 reps, 70% for 3 and 85% for 1. Skipped when the weight is light.'],['What counts as a set','Direct work counts as one set, assisting work as half.'],['When to take an easy week','At least three lifts with no progress in their last three sessions: keep the weights and halve the sets for a week.']],
h2c:'Who it is for',
yes:['A good fit if you',null,['lift weights and want to know what to load next','follow a plan, or log as you go with a coach','already have a plan as text, Excel, CSV or a screenshot','want no account, no feed and no ranking']],
no:['Not for you if you',null,['use an iPhone: REP is Android only for now','want exercise videos','mainly track running or cycling','need automatic sync between devices']],
h2g:'Three things worth knowing',
faqT:'Questions',
faq:[['Is REP free?','Yes, at the moment. There are no ads and no in-app purchases.'],
['Does REP need an account or the internet?','No account, and logging works offline. The GitHub version uses the network in two places: it contacts GitHub to check for updates, and it reads text in pictures with Google ML Kit. Pictures are read on the phone and are not uploaded, but that component may send diagnostics to Google when online.'],
['Where is my training data?','Only on your phone. REP has no server. Uninstalling deletes the data, so export a backup in Settings first and import it on the new phone.'],
['Is there an iPhone version?','Not at the moment. REP runs on Android 5.1 or later.'],
['How do I bring in my plan?','Paste it as text, or import Excel, CSV, a photo or a screenshot. Plans in English, Chinese and German are recognized, and you check the result before using it.'],
['Can I use REP without a plan?','Yes. Choose free training and add exercises as you go, or start with the built-in push, pull, legs example. The library has more than 180 exercises.'],
['Does the rest timer work with the screen locked?','Yes, the phone vibrates and alerts you. Some phones restrict background apps, so follow the hint in REP to allow it, or the alert may come late.'],
['Does REP read fitness bands?','Not directly. It can read duration, heart rate and calories from a workout screenshot taken in apps such as Mi Fitness or Keep, and you check them before saving.'],
['Where do I download it?',`From the <a href="${DL}">GitHub releases page</a>. Get REP-${VER}.apk and open it on your phone.`],
['Who makes REP?','REP is developed independently by Zrin, who also trains with it. The first public version came out on 25 October 2026.']],
foot:`Developed independently by Zrin · <a href="mailto:${MAIL}">${MAIL}</a> · <a href="${REPO}">GitHub</a><br>Training, body and nutrition figures are estimates, not medical advice. Screenshots show demo data.`,
tryT:'Let REP do the math',tryP:'These rules are built into REP. You only log the weight and reps of each set.',more:'Read next'}};

/* ---------- 指南 ---------- */
const table=(h,rows)=>`<div class="scroll"><table><thead><tr>${h.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td${/^[\d.–% ×kg]+$/.test(c)?' class="n"':''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const RG=[['胸肌','Chest','10–20'],['上背','Upper back','10–20'],['股四头肌','Quads','10–20'],['腘绳肌','Hamstrings','8–16'],['臀肌','Glutes','6–16'],['三角肌中束','Side delts','8–20'],['三角肌后束','Rear delts','6–16'],['肱二头肌','Biceps','6–16'],['肱三头肌','Triceps','6–16'],['腹肌','Abs','6–16'],['小腿','Calves','6–14'],['三角肌前束','Front delts','0–14'],['斜方肌','Traps','0–14'],['下背','Lower back','0–10']];
const pct=[1,2,3,4,5,6,8,10,12].map(r=>[r,r==1?100:100/(1+r/30)]);
const calcScript=l=>`
<script>{const $=i=>document.getElementById(i);const run=()=>{const w=+$('w').value,r=Math.round(+$('r').value);$('o').textContent=w>0&&r>0?(r==1?w:w*(1+r/30)).toFixed(1)+' kg':'–'};$('w').addEventListener('input',run);$('r').addEventListener('input',run);run()}</script>`;
const G={
'when-to-add-weight.html':{zh:{t:'力量训练什么时候该加重？',d:'每一组都做到次数上限，就加一档；没做满就保持；连续两次掉到下限以下，就降一点。附卧推例子。',c:'一条能在健身房直接用的规则，附卧推例子。',
b:`<h2>简单说</h2><p>给每个动作定一个次数范围，比如 4 组、每组 6–8 次。<b>每一组都做到 8 次，下次就加重；有一组没到，就保持重量。</b>这种做法常叫“双重渐进”：先加次数，再加重量。</p>
<h2>卧推的例子</h2><p>计划是 4 组 × 6–8 次，每次加 2.5 kg。以下数字是举例。</p>${table(['训练','重量','每组次数','下次'],[['第 1 次','60 kg','8、7、7、6','保持 60 kg'],['第 2 次','60 kg','8、8、8、7','保持 60 kg'],['第 3 次','60 kg','8、8、8、8','加到 62.5 kg'],['第 4 次','62.5 kg','7、6、6、6','保持 62.5 kg']])}<p>加重以后次数掉回 6 次左右是正常的，再慢慢做回 8 次。</p>
<h2>一次加多少</h2><p>REP ${VER} 的默认值是：杠铃深蹲、硬拉等下肢复合动作 5 kg，其他杠铃、器械和绳索动作 2.5 kg，哑铃每只 2 kg。每个动作都可以改。健身房的最小片更大时，按实际能加的来。</p>
<h2>小重量动作要更慢</h2><p>侧平举、弯举这类孤立动作，一档往往跳得很多。每只 8 kg 加到 10 kg，就是多了 25%。所以当一档超过当前重量的 10% 时，REP 会让你<b>再做满一次</b>，或者<b>最后一组比上限多做 2 次</b>，然后才加。加完次数会掉，从下限重新往上做就行。</p>
<h2>什么时候先别加</h2><ul><li><b>做满了，但已经到极限。</b>再用同样的重量做一次，做稳了再加。</li><li><b>动作变形了。</b>靠借力凑够的次数不算做满。</li><li><b>连续两次有组没到下限。</b>复合动作降约 10%，孤立动作退一档，再重新往上加。</li><li><b>好几个动作同时停滞。</b>这更可能是累了。先用一周把组数减半，重量不变。</li></ul>
<p>如果某个动作带来疼痛，先停下来，必要时看医生，不要靠降重硬练。</p>`},
en:{t:'When should you add weight?',d:'Add one step when every set reaches the top of its rep range. Otherwise hold. Go lighter after two short sessions in a row. With a bench press example.',c:'One rule you can use in the gym, with a bench press example.',
b:`<h2>The short answer</h2><p>Give each lift a rep range, such as 4 sets of 6–8. <b>When every set reaches 8, add weight next time. If one set falls short, keep the weight.</b> This is often called double progression: reps go up first, then the weight.</p>
<h2>A bench press example</h2><p>The plan is 4 sets of 6–8 reps with steps of 2.5 kg. The numbers are made up.</p>${table(['Session','Weight','Reps per set','Next time'],[['1','60 kg','8, 7, 7, 6','Stay at 60 kg'],['2','60 kg','8, 8, 8, 7','Stay at 60 kg'],['3','60 kg','8, 8, 8, 8','Go to 62.5 kg'],['4','62.5 kg','7, 6, 6, 6','Stay at 62.5 kg']])}<p>Falling back to about 6 reps after a step up is normal. Build back to 8 from there.</p>
<h2>How big a step</h2><p>REP ${VER} starts with 5 kg for lower-body barbell compounds such as squats and deadlifts, 2.5 kg for other barbell, machine and cable work, and 2 kg per dumbbell. You can change it for every exercise. If your gym’s smallest plates are bigger, use what it has.</p>
<h2>Go slower on light lifts</h2><p>On isolation lifts such as lateral raises and curls, one step is often a big jump. Going from 8 to 10 kg per dumbbell is 25% more. When a step is more than 10% of the weight, REP asks you to <b>complete all sets once more</b>, or to get <b>2 extra reps on the last set</b>, before adding. Your reps will dip after that, so build up again from the bottom of the range.</p>
<h2>When to wait</h2><ul><li><b>You got all the reps, but at your limit.</b> Repeat the weight once and add when it is steady.</li><li><b>Your form broke down.</b> Reps you had to cheat do not count.</li><li><b>Sets fell below the range twice in a row.</b> Drop about 10% on compound lifts, or one step on isolation lifts, and build up again.</li><li><b>Several lifts stalled together.</b> Fatigue is the likelier cause. Halve your sets for a week and keep the weights.</li></ul>
<p>If a lift hurts, stop and see a doctor if needed. Do not train through pain with a lighter weight.</p>`}},
'weekly-sets-per-muscle.html':{zh:{t:'每块肌肉一周练几组？怎么数？',d:'直接练到算 1 组，辅助练到算半组。附 REP 使用的各肌群每周参考组数：胸、上背、股四头肌 10–20 组，手臂 6–16 组。',c:'怎么数组数，附各肌群的参考范围。',
b:`<h2>简单说</h2><p>胸、上背、大腿前侧这样的大肌群，<b>一周 10–20 组</b>是常见的参考范围；手臂等小肌群少一些。数的时候，<b>直接练到算 1 组，辅助练到算半组</b>，热身组不算。</p>
<h2>为什么辅助只算半组</h2><p>卧推主要练胸，三头和三角肌前束也在用力。如果完全不算，会低估手臂的训练量；按 1 组算，又会高估。算半组是一种折中，不是精确测量。</p><p>例如一周做 8 组卧推和 6 组三头下压：</p>${table(['肌肉','怎么算','一周组数'],[['胸肌','8 组卧推 × 1','8'],['肱三头肌','8 组卧推 × 0.5 + 6 组下压 × 1','10'],['三角肌前束','8 组卧推 × 0.5','4']])}
<h2>各肌群的参考范围</h2><p>这是 REP ${VER} 对一般训练者的默认范围，单位是每周组数。它是起点，不是标准答案。</p>${table(['肌肉','每周组数'],RG.map(r=>[r[0],r[2]]))}<p>前束、斜方肌和下背的下限是 0，因为推、拉和硬拉通常已经练到它们。</p>
<h2>什么时候要调整</h2><ul><li><b>刚开始练：</b>大肌群从 8–14 组开始就够了。</li><li><b>减脂期：</b>恢复变慢，上限降低约 15%。</li><li><b>50 岁以上：</b>上限降低约 10%。</li><li><b>练了 3 年以上：</b>可能需要更多，大肌群可以参考 12–22 组。</li></ul><p>如果现在的安排一直在进步，睡眠和关节也没问题，就不必为了凑数字去改。</p>`},
en:{t:'How many sets per muscle per week?',d:'Count direct work as one set and assisting work as half. Reference ranges used by REP: chest, upper back and quads 10–20 sets, arms 6–16.',c:'How to count them, with a reference range for each muscle.',
b:`<h2>The short answer</h2><p>For large muscles such as chest, upper back and quads, <b>10–20 sets a week</b> is a common reference range. Arms and other small muscles need fewer. <b>Count direct work as one set and assisting work as half</b>, and leave out warm-ups.</p>
<h2>Why assisting work counts as half</h2><p>The bench press trains the chest, but the triceps and front delts work too. Ignoring them undercounts your arms, and a full set overcounts them. Half is a compromise, not a measurement.</p><p>Say you do 8 sets of bench press and 6 sets of pushdowns in a week:</p>${table(['Muscle','How it adds up','Sets a week'],[['Chest','8 bench × 1','8'],['Triceps','8 bench × 0.5 + 6 pushdowns × 1','10'],['Front delts','8 bench × 0.5','4']])}
<h2>Reference ranges by muscle</h2><p>These are REP ${VER}’s defaults for a general lifter, in sets per week. They are a starting point, not the one right answer.</p>${table(['Muscle','Sets a week'],RG.map(r=>[r[1],r[2]]))}<p>Front delts, traps and lower back start at 0 because presses, pulls and deadlifts usually train them already.</p>
<h2>When to adjust</h2><ul><li><b>New to lifting:</b> 8–14 sets for large muscles is enough to start.</li><li><b>Losing fat:</b> recovery slows, so lower the top of the range by about 15%.</li><li><b>Over 50:</b> lower the top by about 10%.</li><li><b>More than three years in:</b> you may need more, around 12–22 sets for large muscles.</li></ul><p>If your current plan keeps working and your sleep and joints are fine, there is no need to chase a number.</p>`}},
'one-rep-max-calculator.html':{zh:{t:'1RM 计算器：不冲极限，估算最大重量',d:'输入重量和次数，用 Epley 公式估算 1RM：重量 ×（1 + 次数 ÷ 30）。附 1–12 次对应的 1RM 百分比表。',c:'输入一组的重量和次数，马上得到估算。',s:1,
b:`<div class="calc"><label>重量（kg）<input id="w" type="number" inputmode="decimal" min="1" step="0.5" value="60"></label><label>次数<input id="r" type="number" inputmode="numeric" min="1" max="30" step="1" value="8"></label><output for="w r">预估 1RM<span class="num" id="o">76.0 kg</span></output></div>
<h2>怎么算的</h2><p>1RM 是你能完整做一次的最大重量。REP 用 Epley 公式估算：<b>1RM = 重量 ×（1 + 次数 ÷ 30）</b>。例如 60 kg 做 8 次：60 ×（1 + 8 ÷ 30）= 76 kg。只做 1 次时，1RM 就是这个重量。</p>
<h2>次数和百分比对照</h2><p>按同一公式反推，大约能做到的重量：</p>${table(['次数','占 1RM','1RM 为 100 kg 时'],pct.map(([r,p])=>[''+r,Math.round(p)+'%',p.toFixed(1)+' kg']))}
<h2>用的时候注意</h2><ul><li>3–8 次、接近力竭的一组估得比较可靠。次数越多，误差越大。</li><li>还能再做好几次就停下的一组，会低估你的 1RM。</li><li>不同动作、不同人都有差别。看同一个动作几周的变化，比看某一次的数字更有用。</li><li>不要拿估算值直接去冲极限，特别是没有人保护的时候。</li></ul>`},
en:{t:'One-rep max calculator',d:'Estimate your 1RM from a weight and reps with the Epley formula: weight × (1 + reps ÷ 30). Includes a table of 1RM percentages for 1–12 reps.',c:'Enter one set and get an estimate at once.',s:1,
b:`<div class="calc"><label>Weight (kg)<input id="w" type="number" inputmode="decimal" min="1" step="0.5" value="60"></label><label>Reps<input id="r" type="number" inputmode="numeric" min="1" max="30" step="1" value="8"></label><output for="w r">Estimated 1RM<span class="num" id="o">76.0 kg</span></output></div>
<h2>How it works</h2><p>Your one-rep max is the most weight you can lift once with full range. REP estimates it with the Epley formula: <b>1RM = weight × (1 + reps ÷ 30)</b>. For 60 kg × 8: 60 × (1 + 8 ÷ 30) = 76 kg. For a single rep, the 1RM is the weight itself.</p>
<h2>Reps and percentages</h2><p>The same formula in reverse gives roughly what you could lift for each rep count:</p>${table(['Reps','Share of 1RM','If your 1RM is 100 kg'],pct.map(([r,p])=>[''+r,Math.round(p)+'%',p.toFixed(1)+' kg']))}
<h2>Before you rely on it</h2><ul><li>Hard sets of 3–8 reps give the better estimates. More reps mean more error.</li><li>A set you stopped with several reps left will underestimate your 1RM.</li><li>Lifts and people differ. The trend of one lift over weeks says more than a single number.</li><li>Do not load the estimate and try it, especially without a spotter.</li></ul>`}}};
const guides=(l,skip)=>`<div class="guides">${Object.entries(G).filter(([f])=>f!=skip).map(([f,g])=>`<a href="${f}"><b>${g[l].t}</b><span>${g[l].c}</span></a>`).join('')}</div>`;

for(const l of ['zh','en']){const t=T[l];
page(l,'index.html',{title:t.title,desc:t.desc,ld:[app(l),{'@type':'WebSite',name:NAME[l],url:url(l,'index.html'),inLanguage:l=='zh'?'zh-CN':'en'},{'@type':'FAQPage',mainEntity:t.faq.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:strip(a)}}))}],
body:(top,up)=>`<header class="hero"><div class="in">${top}<div class="stage"><div><h1>${t.h1}</h1><p class="lead">${t.lead}</p><p>${t.intro}</p><a class="btn" href="${DL}">${t.btn}</a><p class="soft small">${t.meta}</p></div>
<div class="shot"><img class="phone" src="${up}assets/${l}-rest.webp" width="640" height="1242" alt="${l=='zh'?'REP 训练页：卧推已记录两组，底部是组间休息倒计时':'REP during a workout: two bench press sets logged and a rest countdown at the bottom'}">${['strength_6','total_5','records_4'].map((g,i)=>`<img class="gem g${i+1}" src="${up}assets/gem-${g}.webp" width="300" height="300" alt="">`).join('')}</div></div></div></header>
<main><section class="band"><div class="in"><h2>${t.h2a}</h2><div class="pair">${t.feats.map(([i,h,p])=>`<figure><img class="phone" loading="lazy" src="${up}assets/${l}-${i}.webp" width="640" height="1242" alt="${l=='zh'?'REP 界面：':'REP screen: '}${h}"><figcaption><h3>${h}</h3><p>${p}</p></figcaption></figure>`).join('')}</div></div></section>
<section class="band sand"><div class="in"><h2>${t.h2b}</h2><p class="soft">${t.rulesIntro}</p><dl class="rules">${t.rules.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></section>
<section class="band"><div class="in"><h2>${t.h2c}</h2><div class="cols" style="margin-top:28px">${[t.yes,t.no].map(([h,x,li])=>`<div><h3>${h}</h3><ul>${(x?[x]:[]).concat(li).map(i=>`<li>${i}</li>`).join('')}</ul></div>`).join('')}</div></div></section>
<section class="band sand"><div class="in"><h2>${t.h2g}</h2>${guides(l)}</div></section>
<section class="band" id="faq"><div class="in"><h2>${t.faqT}</h2><div style="margin-top:20px">${t.faq.map(([q,a],i)=>`<details${i<2?' open':''}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section></main>`});
for(const [f,g] of Object.entries(G)){const a=g[l];
page(l,f,{title:`${a.t} | REP`,desc:a.d,script:a.s?calcScript(l):'',ld:[{'@type':'Article',headline:a.t,description:a.d,inLanguage:l=='zh'?'zh-CN':'en',datePublished:PUB,dateModified:MOD,mainEntityOfPage:url(l,f),image:BASE+`assets/og-${l}.png`,author:{'@type':'Person',name:'Zrin',url:'https://github.com/Zrinwho'},about:{'@id':BASE+'#app'}}],
body:(top)=>`<header class="head"><div class="in">${top}<h1>${a.t}</h1><p>${a.d}</p></div></header>
<main><section class="band"><article>${a.b}</article></section><section class="band sand"><div class="in"><h2>${t.tryT}</h2><p>${t.tryP}</p><p><a href="index.html">${l=='zh'?'了解 REP':'About REP'}</a> · <a href="${DL}">${t.btn}</a></p><h3 style="margin-top:44px">${t.more}</h3>${guides(l,f)}</div></section></main>`})}}

const files=['index.html',...Object.keys(G)];
fs.writeFileSync(__dirname+'/../docs/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['zh','en'].flatMap(l=>files.map(f=>`<url><loc>${url(l,f)}</loc><lastmod>${MOD}</lastmod></url>`)).join('\n')}\n</urlset>\n`);
fs.writeFileSync(__dirname+'/../docs/llms.txt',['zh','en'].map(l=>{const t=T[l];return `# ${NAME[l]}\n\n> ${t.desc}\n\n${t.meta}\n${l=='zh'?'下载':'Download'}: ${DL}\n${l=='zh'?'开发者':'Developer'}: Zrin (${MAIL})\n\n## ${t.h2b}\n\n${t.rulesIntro}\n\n${t.rules.map(r=>`- ${r[0]}: ${r[1]}`).join('\n')}\n\n## ${t.faqT}\n\n${t.faq.map(([q,a])=>`### ${q}\n${strip(a)}`).join('\n\n')}\n\n## ${t.h2g}\n\n${files.slice(1).map(f=>`- [${G[f][l].t}](${url(l,f)}): ${G[f][l].d}`).join('\n')}`}).join('\n\n---\n\n')+'\n');
fs.writeFileSync(__dirname+'/../docs/'+KEY+'.txt',KEY);fs.writeFileSync(__dirname+'/../docs/.nojekyll','');
