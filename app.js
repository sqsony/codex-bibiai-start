'use strict';
const repoDownload = 'https://github.com/sqsony/codex-bibiai-start/releases/download/tutorial-installers/';
const platform = (navigator.userAgentData?.platform || navigator.platform || '').toLowerCase();
const windowsIcon = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 3.5 11 2v9H2zm10 0L22 2v9H12zM2 12h9v9l-9-1.5zm10 0h10v10l-10-1.5z"/></svg>';
const macIcon = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.1 12.1c0-2 1.1-3.5 3.1-4.5-1.1-1.6-2.7-2.5-4.8-2.7-2-.2-3.9 1.2-4.6 1.2-1.1 0-2.7-1.2-4.1-1.2C3.9 5 1 7.2 1 11.7c0 2.7.9 5.6 2.9 8.1 1 1.3 1.8 2.2 3 2.1 1.2-.1 1.6-.8 3.8-.8 2.1 0 2.4.8 3.8.8 1.3 0 2.1-1.1 3-2.4a17 17 0 0 0 1.9-3.7c-2.4-1-2.3-3.4-2.3-3.7ZM14.1 3.2A5.2 5.2 0 0 0 15.4 0a5.5 5.5 0 0 0-3.5 1.8 5 5 0 0 0-1.3 3.3 4.7 4.7 0 0 0 3.5-1.9Z" transform="translate(1 1) scale(.95)"/></svg>';
const check = '✓';
const steps = [
 {nav:'安装 Codex',title:'先把 Codex 装到电脑上',intro:'Codex 就是接下来和 AI 对话、完成任务的软件。我们先下载并打开它，暂时不用登录或配置账号。',check:'Codex 已经安装好，可以正常打开。',next:'安装 CC Switch',sections:[
  {title:'下载适合你电脑的安装包',html:()=>`${downloads('codex')}<p class="small-text">不知道选哪个？普通 Windows 电脑选 Windows 版；使用苹果 M 系列芯片的 Mac 选 Mac 版。Mac 可点击左上角  → 关于本机，查看芯片类型。</p>`},
  {title:'双击安装，再打开软件',html:()=>`<ol><li><strong>Windows：</strong>下载完成后，在“下载”文件夹双击 <code>.msix</code> 文件，按提示安装，再从开始菜单搜索 Codex 打开。</li><li><strong>Mac：</strong>双击 <code>.dmg</code> 文件，把 Codex 拖到“应用程序”里，再打开 Codex。</li></ol><div class="callout"><strong>先不用登录！</strong> 看到 Codex 的启动界面，就可以进入下一步。账号连接会在后面完成。</div>`}
 ]},
 {nav:'安装 CC Switch',title:'安装连接助手 CC Switch',intro:'暂时把 Codex 放一边。我们需要一个小工具，帮 Codex 使用接下来要配置的连接方式。',check:'CC Switch 已打开，能看到类似截图的主界面。',next:'配置体验账号',sections:[
  {title:'先认识一下它是做什么的',html:()=>`<p>可以把 CC Switch 理解成一个<strong>连接方式切换器</strong>：原本 Codex 直接连接官方服务，现在我们通过 CC Switch 设置，让它改用本教程提供的 BiBiAi 中转服务。</p><div class="callout">本体验方案使用第三方服务，需要该服务的体验账号及密钥，不要求你在 Codex 里登录个人 ChatGPT 账号；能否正常连接取决于你的网络、账号和服务状态。</div>`},
  {title:'下载 CC Switch 并安装',html:()=>`${downloads('ccswitch')}<p>Windows 双击 <strong>.msi</strong>，按提示安装；Mac 双击 <strong>.dmg</strong>，拖到“应用程序”。安装后打开 CC Switch。</p>`},
  {title:'看到这样的界面，就装好了',html:()=>`<p>主界面的左边有 Codex 等工具选项。你现在看到的列表不一定和截图完全一样，不影响后面的配置。</p>${figure(1,'CC Switch 安装成功后的示例主界面')}`}
 ]},
 {nav:'配置账号',title:'登录体验账号，创建一把密钥',intro:'密钥就像一把专门给软件使用的钥匙。这一步是在 BiBiAi 网页上操作，不是在 Codex 里。',check:'BiBiAi 的 API 密钥列表中出现了你刚创建的那一条密钥。',next:'导入到 CC Switch',sections:[
  {title:'打开 BiBiAi，并登录你的账号',html:()=>`<a class="external-link" href="https://bibiai.cc/login" target="_blank" rel="noopener noreferrer"><span>打开 BiBiAi 登录页面<small>bibiai.cc/login · 在新标签页打开</small></span><span aria-hidden="true">↗</span></a><p>用之前注册的账号登录。没有账号的话，先点击“注册”，再<strong>在群里提醒群主开通体验账号</strong>，等待开通后继续。</p>${figure(2,'输入自己的账号密码，点击登录',true)}`},
  {title:'进入 API 密钥，点击创建密钥',html:()=>`<p>在网页左侧找到 <strong>API 密钥</strong>，点击右上角的“创建密钥”。</p>${figure(3,'先选左侧 API 密钥，再点击右上角创建密钥')}`},
  {title:'按照截图填写这三项',html:()=>`<ol><li>名称：随便起一个容易记住的名字，例如 <strong>体验key</strong>。</li><li>厂商：务必选择 <strong>OpenAI</strong>。</li><li>分组：务必选择 <strong>福利体验套餐</strong>，其他选项先保持默认。然后点击“创建”。</li></ol>${figure(4,'厂商选 OpenAI，分组选择福利体验套餐',true)}<div class="callout important"><strong>没有“福利体验套餐”？</strong> 先请群主确认你的体验权限。API 密钥属于你的账号，请勿发到群里或分享给别人。</div>`},
  {title:'确认密钥已经创建成功',html:()=>`<p>回到 API 密钥列表，能看到刚创建的名称和一条密钥记录，就成功了。不用手动复制密钥。</p>${figure(5,'成功示例：列表中新增了一条密钥记录')}`}
 ]},
 {nav:'导入配置',title:'把密钥一键导入 CC Switch',intro:'不用手动填写一堆难懂的参数，直接让 BiBiAi 帮你把配置导入到 CC Switch。',check:'CC Switch 的 Codex 列表里已经出现名为 BiBiAi 的供应商。',next:'启动 Codex 并测试',sections:[
  {title:'找到你刚创建的密钥，点击“导入到 CCS”',html:()=>`<p>回到 BiBiAi 网页的 API 密钥列表，在刚创建的那行右侧，点击 <strong>导入到 CCS</strong>。</p>${figure(6,'在对应密钥的操作区域找到“导入到 CCS”')}`},
  {title:'选择 HTTP 连接方式',html:()=>`<p>弹出“选择 Codex 传输方式”后，请点击左边的 <strong>Codex CLI (HTTP)</strong>，不要选右边的 WebSocket。</p>${figure(7,'选择左侧 Codex CLI (HTTP)',true)}`},
  {title:'允许浏览器打开 CC Switch',html:()=>`<p>浏览器弹出确认框时，点击 <strong>打开 CC Switch</strong>。没有弹框的话，检查 CC Switch 是否已安装并重新尝试导入。</p>${figure(8,'点击“打开 CC Switch”',true)}`},
  {title:'在 CC Switch 里确认导入',html:()=>`<p>出现确认导入供应商配置的窗口时，不用修改里面的参数，点击右下角橙色的 <strong>导入</strong> 按钮。</p>${figure(9,'点击橙色“导入”按钮',true)}`},
  {title:'看到 BiBiAi 这一项，就导入成功了',html:()=>`<p>在 CC Switch 左边选择 <strong>Codex</strong>，确认主列表中有 BiBiAi 这一行。</p>${figure(10,'列表里出现 BiBiAi 供应商')}`}
 ]},
 {nav:'启动测试',title:'最后一步，试着让 Codex 回答你',intro:'马上就可以体验了！先做两个很重要的检查，再重新打开 Codex，发送一句测试任务。',check:'Codex 成功返回了测试任务的回答，没有连接或鉴权错误。',next:'完成全部教程',sections:[
  {title:'检查 CC Switch：BiBiAi 必须显示“使用中”',html:()=>`<p>在 CC Switch 左侧选择 Codex，找到 BiBiAi，查看右边的状态。如果还不是“使用中”，点击该行的启用（▶）按钮切换，直到出现 <strong>使用中</strong>。</p>${figure(11,'一定要看到圈出的“使用中”状态')}<div class="callout important"><strong>务必确认：</strong> 仅导入不等于已启用。只有 BiBiAi 已处于使用中，才进行下一项。</div>`},
  {title:'彻底退出 Codex，再重新打开',html:()=>`<p>务必重新启动 Codex，让刚才的连接配置生效。只关闭窗口可能不够。</p><ul><li><strong>Windows：</strong>在桌面右下角托盘中找到 Codex 图标，右键选择退出或重新启动，再打开 Codex。</li><li><strong>Mac：</strong>切换到 Codex，按 <strong>⌘ + Q</strong> 退出软件，再从“应用程序”打开。</li></ul>`},
  {title:'检查左下角的连接名称，选择模型',html:()=>`<p>启动 Codex 后，左下角应该显示 <strong>Sub2API</strong> 或 <strong>BiBiAi</strong>。点击输入框右下角选择模型，按照文档示例，日常任务可选 6.2 Sol，想体验其他能力可试 6.3 Astra，强度选中或高。</p><p class="small-text">模型名称、可用性以你的账号实际显示为准，不需要和截图完全一样。</p>${figure(12,'左下角查看 Sub2API 或 BiBiAi，右下角选择模型')}`},
  {title:'复制下面这句测试话术，发送给 Codex',html:()=>`<p>点击复制，在 Codex 的输入框粘贴，然后点击发送按钮。</p><div class="copy-box"><code id="testPrompt">测试：请检查本机 CPU、内存和硬盘参数，仅查看，不修改任何文件。</code><button class="copy-btn" type="button" id="copyPrompt">复制</button></div>${figure(13,'在输入框输入测试内容后，点击右侧向上箭头')}<p class="small-text">不用为了测试开启截图里的“完全访问”。如果不想让软件查看本机参数，也可以发送“你好，请回复我一句话。”</p>`},
  {title:'出现正常回复，就连接成功了！',html:()=>`<p>像下面这样，Codex 返回了测试内容，说明连接已成功。</p>${figure(14,'正常返回任务内容，代表连接成功')}<div class="callout"><strong>没有回复？</strong> 先检查体验权限、网络和 BiBiAi 的“使用中”状态，再彻底退出重开 Codex 重试。如仍报错，请在群里询问管理员，记得遮住密钥和个人信息。</div>`}
 ]}
];
const installers={codex:{name:'Codex',win:'Codex-Windows-x64.msix',mac:'Codex-mac-arm64.dmg',winsize:'694 MB · x64',macsize:'511 MB · Apple 芯片'},ccswitch:{name:'CC Switch',win:'CC-Switch-v4.0.51-Windows.msi',mac:'CC-Switch-v4.0.51-macOS.dmg',winsize:'22 MB · x64',macsize:'43 MB · macOS'}};
function downloads(type){const item=installers[type],rec=platform.includes('win')?'win':platform.includes('mac')?'mac':'';return `<div class="download"><div class="download-top"><strong>下载安装包 · ${item.name}</strong><span>选一个版本即可</span></div><div class="download-grid"><a class="download-btn ${rec==='win'?'recommended':''}" href="${repoDownload+item.win}" aria-label="下载 ${item.name} Windows 版"><div class="os-icon">${windowsIcon}</div><div class="download-info"><b>Windows 版</b><small>${item.winsize}${rec==='win'?' · 推荐':''}</small></div><span class="download-arrow" aria-hidden="true">↓</span></a><a class="download-btn ${rec==='mac'?'recommended':''}" href="${repoDownload+item.mac}" aria-label="下载 ${item.name} Mac 版"><div class="os-icon">${macIcon}</div><div class="download-info"><b>Mac 版</b><small>${item.macsize}${rec==='mac'?' · 推荐':''}</small></div><span class="download-arrow" aria-hidden="true">↓</span></a></div><div class="download-recommended">配套安装包原文件 · 请在安装前核对来源和发布者${type==='codex'?'。此 Mac 包不适用于 Intel 芯片。':'。'}</div></div>`}
function figure(num,caption,compact=false){const path=`assets/screenshots/${String(num).padStart(2,'0')}.webp`;return `<figure class="figure ${compact?'compact':''}"><button type="button" data-zoom="${path}" data-caption="${caption}" aria-label="放大截图：${caption}"><img src="${path}" alt="${caption}" loading="lazy"></button><figcaption><span>${caption}</span><span class="zoom-label">点击放大 ↗</span></figcaption></figure>`}
const storeKey='codex-bibiai-guide-v1';
let state={current:0,completed:0};
try{const saved=JSON.parse(localStorage.getItem(storeKey));if(saved&&Number.isInteger(saved.current)&&Number.isInteger(saved.completed)){state.completed=Math.min(5,Math.max(0,saved.completed));state.current=Math.min(state.completed,Math.max(0,saved.current));}}catch{}
const qs=id=>document.getElementById(id);
function save(){try{localStorage.setItem(storeKey,JSON.stringify(state))}catch{}}
function navigate(index,replace=false){state.current=Math.max(0,Math.min(state.completed,index,5));save();if(replace)history.replaceState(null,'',`#step-${state.current+1}`);else history.pushState(null,'',`#step-${state.current+1}`);render(true);}
function readHash(){const m=location.hash.match(/^#step-([1-6])$/);if(m)state.current=Math.min(state.completed,Number(m[1])-1);}
function render(scroll=false){
 const {current,completed}=state;
 qs('progressLabel').textContent=`已完成 ${completed} / 5 步`;
 qs('progressBar').style.width=`${completed*20}%`;document.querySelector('.progress-track').setAttribute('aria-valuenow',completed);
 qs('stepsNav').innerHTML=steps.map((s,i)=>`<button class="step-link ${i===current?'current':''} ${i<completed&&i!==current?'done':''}" data-step="${i}" ${i>completed?'disabled':''} ${i===current?'aria-current="step"':''}><span class="step-number">${i<completed&&i!==current?check:String(i+1).padStart(2,'0')}</span><strong class="desktop-nav-name">${s.nav}</strong><strong class="mobile-nav-name">${i===1?'CC Switch':s.nav}</strong></button>`).join('');
 if(current===5){qs('lesson').innerHTML=`<div class="completion-mark" aria-hidden="true">✓</div><div class="lesson-kicker"><span class="kicker-num">5 / 5</span> 全部完成</div><h1 id="lessonTitle">恭喜，连接成功！</h1><p class="lesson-intro">五个步骤全部完成。如果你的测试请求已经得到正常回复，现在就可以在 Codex 里尝试自己的任务了。</p><ul class="completion-list">${steps.map(s=>`<li>${s.nav}<em>✓ 已完成</em></li>`).join('')}</ul><div class="callout">以后使用时，记得确认 CC Switch 中的 BiBiAi 仍在使用中。如果突然无法连接，可以回到第 5 步重新检查。</div>`;
 qs('actions').innerHTML=`<div class="action-top"><span>你的进度</span><span class="action-count">05 / 05</span></div><h2>可以开始体验啦</h2><p class="criterion">这份教程已完成。需要时可以回看任意步骤。</p><button class="next-btn" type="button" id="review">回看最后一步 <span>↗</span></button><button class="restart-btn" type="button" id="restart">重新开始教程</button>`;
 qs('review').onclick=()=>navigate(4);qs('restart').onclick=()=>{state={current:0,completed:0};navigate(0);};
 }else{
 const s=steps[current];qs('lesson').innerHTML=`<div class="lesson-kicker"><span class="kicker-num">STEP ${String(current+1).padStart(2,'0')}</span> 第 ${current+1} 步 · ${s.nav}</div><h1 id="lessonTitle">${s.title}</h1><p class="lesson-intro">${s.intro}</p><div>${s.sections.map((sec,i)=>`<section class="section"><h2 class="section-title"><span class="subindex">${String(i+1).padStart(2,'0')}</span>${sec.title}</h2>${sec.html()}</section>`).join('')}</div><div class="verify"><span class="check-circle">✓</span><div><strong>这一步的完成标准</strong><p>${s.check} 确认后点击“${current===4?'已完成，结束教程':'已完成，进入下一步'}”。</p></div></div>`;
 qs('actions').innerHTML=`<div class="action-top"><span>本步确认</span><span class="action-count">${String(current+1).padStart(2,'0')} / 05</span></div><h2>做完这一步了吗？</h2><p class="criterion">${s.check}</p><button class="next-btn" type="button" id="next">${current===4?'已完成，结束教程':'已完成，进入下一步'} <span aria-hidden="true">→</span></button><p class="next-label">${current===4?'最后一步 · 就快成功了':'下一步：'+s.next}</p>${current>0?'<button class="previous-btn" type="button" id="previous">← 返回上一步</button>':''}`;
 qs('next').onclick=()=>{state.completed=Math.max(completed,current+1);navigate(current+1);};if(current>0)qs('previous').onclick=()=>navigate(current-1);
 }
 qs('lesson').classList.remove('enter');void qs('lesson').offsetWidth;qs('lesson').classList.add('enter');
 if(scroll){window.scrollTo({top:0,behavior:'instant'});qs('lessonTitle').setAttribute('tabindex','-1');qs('lessonTitle').focus({preventScroll:true});}
}
qs('stepsNav').addEventListener('click',e=>{const b=e.target.closest('[data-step]');if(b&&!b.disabled)navigate(Number(b.dataset.step));});
qs('lesson').addEventListener('click',async e=>{const image=e.target.closest('[data-zoom]');if(image){qs('zoomImage').src=image.dataset.zoom;qs('zoomImage').alt=image.dataset.caption;qs('zoomCaption').textContent=image.dataset.caption;qs('zoomDialog').showModal();return;}if(e.target.closest('#copyPrompt')){const text=qs('testPrompt').textContent;try{await navigator.clipboard.writeText(text);}catch{const el=document.createElement('textarea');el.value=text;document.body.append(el);el.select();const copied=document.execCommand('copy');el.remove();if(!copied){showToast('请选中文字后手动复制');return;}}showToast('已复制，去 Codex 粘贴即可');qs('copyPrompt').textContent='已复制 ✓';}});
let toastTimer;function showToast(msg){const t=qs('toast');t.textContent=msg;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{t.hidden=true;},2400);}
qs('closeZoom').onclick=()=>qs('zoomDialog').close();qs('zoomDialog').addEventListener('click',e=>{if(e.target===qs('zoomDialog'))qs('zoomDialog').close();});
window.addEventListener('popstate',()=>{readHash();save();render(true)});
document.querySelector('.brand').addEventListener('click',e=>{e.preventDefault();navigate(0);});
readHash();render();
