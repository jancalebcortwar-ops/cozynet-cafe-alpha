const $=s=>document.querySelector(s), esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const nav=[['Home','index.html'],['About','index.html#about'],['Gameplay','index.html#gameplay'],['Roadmap','roadmap.html'],['Dev Blog','blog.html'],['Changelog','changelog.html'],['Open Alpha','alpha.html'],['Downloads','downloads.html'],['FAQ','faq.html']]
const page=document.body.dataset.page
const a=(url,name,cls='')=>`<a class="${cls}" href="${esc(url)}">${name}</a>`
const art=(i,small=false)=>'media/'+String(i).padStart(2,'0')+(small?'-small':'')+'.webp'
const photo=(i,sizes='(max-width:650px) 92vw, 350px',decorative=false)=>`<img alt="${decorative?'':site.shots[i-1]}" width="1280" height="720" loading="lazy" src="${art(i,true)}" srcset="${art(i,true)} 560w, ${art(i)} ${i===2?1920:1280}w" sizes="${sizes}">`
const paths={play:'M7 4v16l13-8Z',menu:'M3 5h18M3 12h18M3 19h18',close:'M5 5l14 14M19 5L5 19',next:'M5 12h14m-6-6 6 6-6 6',back:'M19 12H5m6-6-6 6 6 6',expand:'M4 10V4h6m10 10v6h-6M4 14v6h6m10-10V4h-6',people:'M15 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M3 21v-2a7 5 0 0 1 14 0v2M20 7v6m-3-3h6',android:'M4 16a8 8 0 0 1 16 0ZM8 9 5 4m11 5 3-5M9 13h.1m5.9 0h.1'}
const icon=n=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="${n==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[n]}"/></svg>`
const brand=a('index.html','<img width="50" height="50" alt="" src="media/icon.png">CozyNet <em>Cafe</em>','brand')
const headline=(over,title,desc)=>`<div class="head"><small>${over}</small><h1>${title}</h1><p>${desc}</p></div>`
const accordion=(rows)=>rows.map(([q,...r])=>`<details><summary>${q}</summary>${r.map(t=>'<p>'+t+'</p>').join('')}</details>`).join('')
const pages={}
pages.index=()=>`
<section class="hero" id="home"><div class="wrap split">
<div class="intro">
<div class="badge">${icon('android')} Open Alpha planned <span>•</span> ${site.version}</div>
<h1>CozyNet <em>Cafe</em></h1>
<h2>Start Small. Dream Big.<br>Build Your Empire.</h2>
<p>Start with two PCs, welcome customers, manage rentals, hire employees and grow your business in a cozy living neighborhood.</p>
<div class="row"><button class="cta" data-play>${icon('play')} Watch Official Trailer</button>${a('alpha.html',icon('people')+'About Open Alpha','cta gold')}</div>
<div class="row minor">${a('#gameplay','Explore Gameplay '+icon('next'))}${a('roadmap.html','View Development Roadmap '+icon('next'))}</div>
</div>
<figure id="trailer"><div class="film"><button data-play aria-label="Play official trailer, 1:22" aria-describedby="trailer-desc"><img src="${site.poster}" width="1920" height="1080" alt="CozyNet Cafe Grand Opening trailer" fetchpriority="high"><b>${icon('play')}</b><span>1:22</span></button></div>
<figcaption>Official announcement trailer <span>HD · 720p</span></figcaption><p class="sr" id="trailer-desc">Follow the café from its ribbon cutting through a busy evening in 82 seconds of staged gameplay, cinematic camera moves, original music and sound effects.</p></figure>
</div></section>
<section class="wrap block" id="about">
<div class="center"><small>About the game</small><h2>Welcome to Sunbeam Village</h2><p>Start with two PCs and ₱5,000 in a Filipino-inspired neighborhood. Name the shop, get your permits and cut the ribbon. Who will walk in first?</p></div>
<div id="gameplay"><div class="features">${site.features.map(([name,i,t],j)=>`<article>${photo(i)}<div><small>0${j+1} &nbsp; / &nbsp; Gameplay</small><h3>${name}</h3><p>${t}</p></div></article>`).join('')}</div></div>
</section>
<section class="mint block" id="gallery"><div class="wrap"><small>From the current alpha</small><h2>Life around the café</h2>
<div class="grid gallery">${site.shots.map((label,i)=>`<button data-shot="${i}">${photo(i+1,'(max-width:960px) 45vw, 360px',true)}<span>${label} ${icon('expand')}</span></button>`).join('')}</div></div></section>
<div class="wrap block center"><small>Follow development</small><h2>What’s next for the café?</h2><p>Read the latest stories and see what’s planned after ${site.version}.</p><div class="row">${a('blog.html','Read the Dev Blog','cta')}${a('roadmap.html','View Roadmap','cta gold')}</div></div>
<dialog aria-label="Gameplay gallery"><button aria-label="Close gallery" class="close">${icon('close')}</button><img alt=""><div><button aria-label="Previous screenshot">${icon('back')}</button><output aria-live="polite"></output><button aria-label="Next screenshot">${icon('next')}</button></div></dialog>`
pages.roadmap=()=>headline('Development roadmap','The road ahead','The development roadmap is subject to change based on testing, player feedback and technical requirements.')+`<div class="map">${site.roadmap.map(([v,title,status])=>`<article class="${status?'done':''}"><small>Alpha v${v}</small><b>${status?'✓ '+status:'Planned'}</b><h2>${title}</h2></article>`).join('')}</div>`
pages.blog=()=>headline('Dev Blog','Notes from the café','Stories from development, from the first rental to our Android testing plans.')+site.posts.map(({title,intro,body,shot,date,version},i)=>`<details id="story-${i+1}"><summary>${photo(shot,'220px')}<span><small>${version||site.version}${date?' · '+date:''}</small><strong>${title}</strong><span>${intro}</span></span></summary><div class="story">${body.map(p=>'<p>'+p+'</p>').join('')}${i===3?a('index.html#trailer','Watch the trailer →'):''}<h3>Related stories</h3>${[1,2].map(n=>{let j=(i+n)%site.posts.length;return a('#story-'+(j+1),site.posts[j].title)}).join('')}</div></details>`).join('')
pages.changelog=()=>headline('Changelog','Version history','The Android Open Alpha is in preparation. Google sign-in and cloud recovery still need device testing. Installation may take longer on a first download. See the roadmap for planned updates.')+accordion(site.history.map(([v,title,...lines],i)=>[`Alpha v${v} · ${title}${i?'':' <small>Latest stable</small>'}`,...lines]))
pages.faq=()=>headline('FAQ','Questions about the game','Availability, café management and how to get involved.')+accordion(site.faq)
const panel=(tag,title,copy,inside)=>headline(tag,title,copy)+'<article class="panel">'+inside+'</article>'
const email=(subject,label)=>a('mailto:'+site.contact+'?subject='+encodeURIComponent('CozyNet Cafe — '+subject),label,'cta')
const address=()=>a('mailto:'+site.contact,site.contact)
pages.alpha=()=>panel('Android · Open Alpha','Help shape the café','Anyone can join when downloads open. No invitation or waiting list. Play offline without a Google account.',`
${photo(4,'750px')}<h2>Your first shift</h2><p>We hope to hear from 5–10 players at first. More are welcome. Check the Download Center for availability before installing.</p>
<p>Start as a guest. Optional Google sign-in and cloud recovery are in testing. Online services may reach capacity. Alpha updates can change gameplay or lose progress. Keep your local save.</p>
<div class="row">${a('downloads.html','Check availability','cta')}${a('feedback/','Give feedback','cta gold')}</div>
<p>${a('terms.html','Testing terms')} · ${a('privacy/','Privacy policy')}</p>`)
pages.feedback=()=>panel('Feedback Center','Tell us about your shift','Choose a topic to open your email app. You decide what to send.',`
<h2>Report a bug</h2><p>What did you do, what did you expect and what happened instead? If you can, include the game version and build from Settings → About, your device model and Android version.</p>
${email('Bug report','Email a bug report')}
<h2>Suggest a change</h2><p>Tell us what you would change and how it would help you run your café.</p>
${email('Suggestion','Email a suggestion')}
<h3>Prefer to write directly?</h3><p>${address()}</p><p>Email shares your sender address. Device details are optional. Leave out passwords, codes, device IDs, save files and other people’s details. Crop personal information from screenshots.</p>${a('privacy/','How we handle feedback')}`)
// Only a reviewed GitHub release asset may leave this page.
function approved(r){
 const text=v=>typeof v==='string' && v.trim().length>0
 const list=v=>Array.isArray(v)&&v.every(text)
 return r?.approved===true && r.signatureVerified===true &&
  ['Tester','Public'].includes(r.build) && ['Alpha','Beta','Stable'].includes(r.channel) &&
  text(r.version) && !/dev|debug/i.test(r.version) && Number.isSafeInteger(r.code) && r.code>0 &&
  /^\d{4}-\d{2}-\d{2}$/.test(r.date) && Number.isFinite(Date.parse(r.date)) &&
  new Date(r.date).toISOString().slice(0,10)===r.date &&
  /^[1-9]\d*(\.\d+)*$/.test(r.android) && Number.isSafeInteger(r.bytes) && r.bytes>0 &&
  /^[a-f0-9]{64}$/i.test(r.sha256) && list(r.changes) && r.changes.length>0 && list(r.issues) &&
  /^https:\/\/github\.com\/jancalebcortwar-ops\/cozynet-cafe-releases\/releases\/download\/[a-zA-Z0-9][\w.-]*\/[a-zA-Z0-9][\w.-]*\.apk$/.test(r.apk) &&
  !/dev|debug/i.test(r.apk) &&
  (r.build!=='Tester' || r.apk.endsWith('/tester-'+r.code+'/CozyNet-Tester-'+r.code+'.apk'))
}
const installSteps=[
 ['Save the APK','M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5','Use Download for Android here. Check the filename and size. If you use a SHA-256 tool, compare every character above. Stop if anything differs.'],
 ['Allow this source','M12 2 3 6v5q0 7 9 11 9-4 9-11V6ZM8 11l3 3 5-6','Open the file in Downloads. If Android asks, tap Settings and allow installs from this browser or file manager only.'],
 ['Install','M3 6l9-4 9 4v12l-9 4-9-4ZM3 6l9 4 9-4M12 10v12M8 4l9 4','Return to the installer. Check the app name, tap Install and wait for Android to finish. If Android blocks the app, stop and check the release.'],
 ['Open your café','M4 10v11h16V10M2 10l3-7h14l3 7ZM9 21v-7h6v7','Tap Open or choose CozyNet Cafe from your apps. On an update, check your saved shop before continuing.'],
 ['Restore permission','M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0v3M12 14v3','In Settings, search for Install unknown apps. Select the same browser or file manager and turn off Allow from this source.']
]
function releaseInfo(r){
 const pending='Pending'
 const facts=[['Latest approved version',r?esc(r.version)+' · Build '+r.code:pending],['Channel',r?.channel],['Released',r?.date],['APK size',r?r.bytes.toLocaleString('en-US')+' bytes':pending],['Minimum OS',r?'Android '+r.android:'Android 7.0+ planned · ARM']]
 const notes=list=>list?.length?'<ul>'+list.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>':list?'None reported for this release.':pending
 return '<dl>'+facts.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+(v||pending)+'</dd></div>').join('')+'</dl><p><b>SHA-256</b> <code>'+(r?.sha256||pending)+'</code></p>'+
 '<div class="notes"><div><h3>What’s new</h3>'+notes(r?.changes)+'</div><div><h3>Known issues</h3>'+(r?notes(r.issues):'A first install may take several minutes. Cloud saves and Google sign-in still need physical verification.')+'</div></div>'
}
pages.downloads=()=>{
 const records=site.releases.filter(approved).sort((x,y)=>y.code-x.code)
 const [latest,...past]=records
 const ready=latest?.available===true
 const steps=installSteps.map(([title,path,body])=>'<li><svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg><div><h3>'+title+'</h3>'+body+'</div></li>').join('')
 return '<div class="release"><small>CozyNet Cafe · Android</small><h1>Download Center</h1>'+
 '<div class="package"><div class="offer"><img width="84" height="84" src="media/icon.png" alt=""><div><h2>'+(ready?'Ready to download':latest?'Downloads paused':'Open Alpha — Coming Soon')+'</h2>'+(latest?'':'<p>Get ready to build and manage your own computer café! The first Open Alpha release is coming soon.</p>')+'<p>Development build · '+esc(site.version)+'</p></div>'+
 (ready?a(latest.apk,'Download for Android','cta'):'<button class="cta" disabled>Download for Android</button>')+'</div>'+
 releaseInfo(latest)+'</div><div class="jump">'+a('#install','Installation guide ↓')+a('#update','Updating ↓')+a('#history','Version history ↓')+a('feedback/','Report a Bug','cta')+'</div>'+
 '<section id="install"><small>First visit</small><h2>Install on Android</h2><p>Once a release is available, keep Play Protect on. Wait for the full download. If installation stalls, reopen the verified file from Downloads. Stop if a security warning appears. Never uninstall to fix an update.</p><ol>'+steps+'</ol></section>'+
 '<section id="update"><h2>Update your game</h2><p>Keep the existing app installed. Save your game and use a supported backup if available. Check the release notes for tested upgrade paths. If you cannot back up and your version has not been tested, wait before updating.</p><p>Open the newer official APK and choose <b>Update</b>. Android needs the same package ID and signing identity. Each release must have a higher version code. Keeping progress also depends on compatible save migration.</p><p>If installation fails or your café is missing, stop. Do not uninstall or clear storage. Keep the backup, note both versions and check the feedback page for recovery help. Restore only through a tested recovery method.</p></section>'+
 '<section id="history"><h2>Version history</h2><p>Previous approved releases · Avoid installing an older APK over a newer save.</p>'+
 (past.map(r=>'<details><summary>'+esc(r.version)+' · '+r.date+'</summary>'+releaseInfo(r).replace('Latest approved version','Version')+(r.available===true?a(r.apk,'Download this version','cta'):'Download unavailable')+'</details>').join('')||'<p>No previous approved APKs listed.</p>')+
 a('changelog.html','Read the development changelog →')+'</section></div>'
}
pages.privacy=()=>panel('Privacy Policy','Your café and your data','This notice covers the website and the planned Android Open Alpha. Online features are still being tested.',`
<h2>Play offline</h2><p>Guest play saves your café and settings on your device. No Google account is required. Local recovery copies and queued backups may remain on that device. Clearing storage or uninstalling can permanently erase local progress.</p>
<h2>Optional Google sign-in</h2><p>When you choose Google, Firebase Authentication creates or retrieves a game account. Google and Firebase process your identity, email, display name, profile image if available, account ID and authentication information. The game shows the selected profile so you can check which account you are using. It does not ask for your Google password or inbox access.</p>
<h2>Cloud Save</h2><p>Signing in checks for an existing save. Choose a backup or restore before syncing. A confirmed backup sends your full café snapshot, including its name and progress, with format, revision, timestamp and checksum to Cloud Firestore in Singapore under your user ID. Optional automatic backups queue after completed game days. Reconnect with the same account to recover progress.</p>
<p>Each successful backup replaces the previous cloud snapshot. Turning backup off or signing out keeps that snapshot. The game account and cloud copy persist until deleted. A deletion marker with the user ID, revision and time prevents old sessions from recreating data. The marker has no automatic expiry. Provider logs and recovery systems may have separate retention periods.</p>
<h2>Website and support</h2><p>This site has no analytics scripts or advertising cookies. GitHub may process IP addresses and request details to deliver pages and downloads. Google services process technical information to authenticate and secure requests. See ${a('https://policies.google.com/privacy','Google privacy')} and ${a('https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement','GitHub privacy')}.</p>
<p>Email sends your address, message and any attachments through email providers. Support uses them to respond, troubleshoot or verify a request. There is no automatic deletion schedule for correspondence. Ask about access, correction or removal at ${address()}.</p>
${a('delete-account/','Account deletion options','cta')}`)
pages['delete-account']=()=>panel('Account support','Delete your account','This removes your CozyNet Cafe cloud save and Firebase account. Your Google account stays active and your local café stays on your phone.',`
<h2>In the game</h2><ol><li>Go online and open Settings → General → Account &amp; Cloud Save.</li><li>Sign in with Google if needed. Verify the displayed account and tap Refresh. Wait for the cloud check.</li><li>Choose Delete Account, read the warning and confirm Delete Account. Choose the same Google account again.</li><li>Wait for confirmation. If only the cloud copy was cleared, retry Delete Account to finish. If access is blocked, contact support.</li></ol>
<p>Cloud deletion is permanent. Signing out alone does not delete data. A minimal deletion marker remains to block stale sessions. See ${a('privacy/','retention details')}.</p>
<h2>Without the app</h2><p>Email ${address()} from the linked Google address. Use the subject “CozyNet Cafe account deletion” and ask to delete your game account and cloud save. Support will reply to verify control of the linked address before any manual action. If you lost access, recover your Google account first.</p>
<p>Sending an email does not delete data automatically. Never send passwords, verification codes, private keys or save files. Support cannot erase local copies on your phone.</p>
${email('Account deletion','Request deletion by email')}`)
pages.terms=()=>panel('Alpha Testing Terms','Before you test','Participation is optional and open to Android players.','<p>There is no registration list. Android builds may change, contain bugs or lose progress. Use only the official testing instructions when provided.</p><p>Report issues respectfully without sharing credentials or other people’s personal details. You may stop testing at any time.</p>'+a('privacy/','Privacy and deletion requests'))
pages.copyright=()=>panel('Copyright Notice','Creative credits','Artwork, audio and type credits for CozyNet Cafe.','<p>CozyNet Cafe branding, gameplay images, trailer and original sound design belong to their respective rights holders. Viewing this site does not grant permission to redistribute the game or its assets.</p>'+a('media/OFL.txt','Nunito font license'))
const links=nav.map(([n,u])=>a(u,n)).join('')
document.body.innerHTML=`<a class="skip" href="${document.querySelector('base')?page+'/':''}#main">Skip to content</a><header><div class="wrap bar">${brand}<button aria-expanded="false" aria-controls="menu" class="toggle">Menu ${icon('menu')}</button><nav id="menu">${links}</nav></div></header>
<main id="main" class="${page==='index'?'':'wrap inner '+page}">${pages[page]()}</main>
<footer><div class="wrap">${brand}<div>${a('alpha.html','Alpha Testing')}${a('feedback/','Feedback Center')}${a('downloads.html','Downloads')}${Object.entries(site.socials).filter(([,v])=>v).map(([n,v])=>a(v,n)).join('')}${site.contact?a('mailto:'+site.contact,'Contact'):''}</div><div>${a('privacy/','Privacy')}${a('delete-account/','Delete account')}${a('terms.html','Testing Terms')}${a('copyright.html','Copyright')}</div></div></footer>`
if(location.protocol==="file:") for(const link of document.links){const u=new URL(link.href); if(u.protocol==="file:" && u.pathname.endsWith("/")){u.pathname+="index.html";link.href=u.href}}
const menu=$('nav'),toggle=$('.toggle')
function expand(on){
 menu.classList.toggle('open',on)
 toggle.setAttribute('aria-expanded',on)
 toggle.innerHTML=on?'Close '+icon('close'):'Menu '+icon('menu')
}
toggle.onclick=()=>expand(!menu.classList.contains('open'))
document.addEventListener('click',e=>{if(!e.composedPath().includes(toggle)&&menu.classList.contains("open"))expand(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){expand(false);toggle.focus()}})
function active(hash=''){
 const current=page+'.html'+hash
 for(const item of menu.children){
  if(item.getAttribute('href')===current)item.setAttribute('aria-current',hash?'location':'page')
  else item.removeAttribute('aria-current')
 }
}
active()
if(page==='index'){
 const video=$('.film')
 function watch(){
  let player=video.querySelector('video')
  if(!player){
   player=document.createElement('video')
   player.controls=true;player.playsInline=true;player.poster=site.poster
   player.setAttribute('aria-label','Official announcement trailer, music and sound effects')
   player.src=site.trailer
   video.replaceChildren(player)
   $('#trailer figcaption span').innerHTML=a(site.trailer,'Open MP4 · 22 MB')
  }
  player.focus({preventScroll:true})
  player.scrollIntoView({block:'center'})
  player.play().catch(()=>{})
 }
 document.querySelectorAll('[data-play]').forEach(b=>b.onclick=watch)
 const box=$('dialog'),image=box.querySelector('img')
 let current=0,start=null
 function slide(n){
  current=(n+site.shots.length)%site.shots.length
  image.src=art(current+1);image.alt=site.shots[current]
  $('output').textContent=(current+1)+' / '+site.shots.length+' · '+image.alt
 }
 document.querySelectorAll('[data-shot]').forEach((b,i)=>b.onclick=()=>{slide(i);box.showModal()})
 $('.close').onclick=()=>box.close()
 $('dialog div button').onclick=()=>slide(current-1)
 $('dialog div button:last-child').onclick=()=>slide(current+1)
 box.onkeydown=e=>{if(e.key==='ArrowRight')slide(current+1);if(e.key==='ArrowLeft')slide(current-1)}
 image.ontouchstart=e=>start=e.touches.length===1?e.touches[0].clientX:null
 image.ontouchend=e=>{let dx=e.changedTouches[0].clientX-start;if(start!==null&&Math.abs(dx)>50)slide(current-Math.sign(dx));start=null}
 function track(){active($('#gameplay').getBoundingClientRect().top<155?'#gameplay':$('#about').getBoundingClientRect().top<155?'#about':'')}
 addEventListener('scroll',track,{passive:true});track()
}
if(page==='blog'){
 for(const link of document.querySelectorAll('.story a[href^="#story-"]')){
  link.onclick=()=>{const dest=document.querySelector(link.hash);dest.open=true;dest.querySelector('summary').focus()}
 }
}
if(page==='changelog')$('details').open=true
function deep(){
 const el=document.getElementById(location.hash.slice(1))
 if(el){if(el.tagName==='DETAILS')el.open=true;el.scrollIntoView()}
}
addEventListener('hashchange',deep)
if(location.hash)requestAnimationFrame(deep)
