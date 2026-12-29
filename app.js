'use strict';
const $=q=>document.querySelector(q);
const app=$('#app'),dialog=$('#study');
let en=new URLSearchParams(location.search).get('lang')==='en', filter=0, expanded=false, projects, categories,activeProject,previousFocus;
const t=(vi,us)=>en?us:vi;
const icon=(n)=>`<svg aria-hidden="true" class="icon" width="20" height="20"><use href="assets/icons.svg#i-${n}"></use></svg>`;
const asset=(i)=>`<span class="artwork ${i>=6?'other':''}" aria-hidden="true" style="--col:${i%2*100}%;--row:${i<6?50*Math.floor(i/2):100*Math.floor((i-6)/2)}%"></span>`;
const getPDF=()=>`Bui_Tien_Dat_Portfolio_Talent_Management_LnD_${en?'EN':'VI'}.pdf`;
const pdfButton=()=>`<a class="button download" download href="${getPDF()}">${icon('Download')}${t('Tải portfolio','Download portfolio')}</a>`;
const brand=()=>`<a class="brand" href="#gioi-thieu"><img src="assets/brand.svg" width="42" height="42" alt="">${t('Bùi Tiến Đạt','Tien Dat Bui')}</a>`;
const reflectionData=()=>[
 [t('Khi điểm đánh giá và hành vi khác nhau','When ratings and behaviour disagree'),
 t('Một nhân viên chọn đúng cách xử lý tình huống trên bài kiểm tra, nhưng quản lý hiếm khi thấy người đó làm như vậy. Trước khi đề xuất một lớp học, tôi hỏi lần gần nhất họ gặp tình huống tương tự là khi nào.','An employee chooses the best response on a test, but their manager rarely sees that behaviour. Before proposing a course, I ask when the employee last faced a comparable situation.'),
 t('Nếu họ chưa từng được giao việc đó, tôi đề xuất một nhiệm vụ có hướng dẫn. Nếu đã có cơ hội, tôi cùng quản lý xem lại cách giao việc, phản hồi và những trở ngại khi thực hiện.','If they have never had that responsibility, I suggest a guided assignment. If they have had the opportunity, I review the brief, feedback and obstacles with their manager.'),0],
 [t('Ma trận 9 ô có thể ảnh hưởng đến kỳ vọng ra sao?','How can a nine-box label shape expectations?'),
 t('Một nhãn như “tiềm năng trung bình” dễ khiến người quản lý ít nghĩ đến nhân viên đó khi giao việc khó. Tôi muốn biết nhận định ấy dựa trên việc họ đã làm hay những việc họ chưa có cơ hội thử.','A label like “medium potential” can make a manager less likely to consider someone for a stretch assignment. I want to know whether the judgement reflects work already done or work the person has never had the opportunity to try.'),
 t('Tôi dùng một nhiệm vụ cụ thể, tiêu chí đầu ra và ngày rà soát để cả hai cùng kiểm chứng nhận định ban đầu. Ví dụ, nhân viên có thể chuyển từ tổng hợp số liệu sang đề xuất giải pháp dựa trên chính báo cáo đó.','A specific assignment, an agreed outcome and a review date give both people a way to revisit that judgement. A person who compiles a report might next be asked to recommend actions based on its findings.'),2],
 [t('Sau lớp học, điều gì thực sự thay đổi?','What actually changes after training?'),
 t('Trong phản hồi sau một lớp quản lý, học viên dự định thay đổi cách động viên nhân viên. Tôi xem đây là điểm khởi đầu cho buổi trao đổi tiếp theo.','After one workshop, managers said they wanted to change how they motivated employees. I see that as a useful starting point for a follow-up conversation.'),
 t('Tôi đề xuất hỏi về một nhân viên cụ thể, cách quản lý đã thử và phản ứng họ quan sát được. Một ví dụ như vậy giúp phân biệt điều người học định làm với hành vi họ đã thực sự áp dụng.','I would ask about one employee, the approach the manager tried and the response they observed. A concrete example distinguishes an intention from a behaviour the manager has actually put into practice.'),8]
];
const careerData=()=>[
 ['08/2024 – '+t('nay','present'),t('Chứng khoán Phú Hưng','Phu Hung Securities'),t('Giám sát Phát triển Nhân tài','Talent Development Supervisor'),t('Xây dựng khung năng lực và báo cáo Power BI, thiết kế bản mẫu KPI/OKR, phụ trách lộ trình đào tạo từ hội nhập đến phát triển quản lý.','Built the competency framework and Power BI reports, designed a KPI/OKR prototype, and managed learning paths from onboarding to leadership development.')],
 ['2024','Panasonic Electric Works',t('Phó phòng Hành chính Nhân sự','Assistant General Manager, Human Resources'),t('Phụ trách đánh giá hiệu suất, khung học tập và kiểm tra tay nghề công nhân vận hành máy.','Managed performance reviews, learning frameworks and skills tests for machine operators.')],
 ['2022 – 2023','bolttech Vietnam',t('Chuyên viên Phát triển Năng lực Bán hàng','Sales Capacity Officer'),t('Thiết kế đào tạo bán hàng cho từng đối tác và đối chiếu dữ liệu tham gia với KPI kinh doanh.','Tailored sales training to each partner and compared participation with sales KPIs.')],
 ['2021 – 2022','Chubb Life Vietnam',t('Giảng viên đào tạo đại lý bảo hiểm','Agency Trainer'),t('Đào tạo hơn 300 đại lý mới về bảo hiểm nhân thọ và kỹ năng tư vấn khách hàng.','Trained more than 300 new agents in life insurance and client advisory skills.')],
 ['2019 – 2021','Vua Nệm',t('Giảng viên đào tạo bán hàng cấp cao','Senior Sales Trainer'),t('Thiết kế lộ trình từ nhân viên bán hàng lên quản lý khu vực. Triển khai hơn 10 bài học SCORM cho khoảng 300 người dùng.','Designed a path from sales associate to area manager. Launched more than ten SCORM modules for about 300 LMS users.')],
 ['2017 – 2019','Häfele Vietnam',t('Giảng viên đào tạo sản phẩm','Product Trainer'),t('Đào tạo sản phẩm và kỹ năng bán hàng cho nhân viên, đối tác. Áp dụng bốn cấp độ đánh giá của Kirkpatrick.','Taught product knowledge and selling skills to staff and partners. Applied Kirkpatrick’s four levels of evaluation.')],
 ['2014 – 2017','Samsung SEHC',t('Giảng viên nội bộ','Internal Trainer'),t('Đào tạo hơn 200 công nhân và chủ trì chương trình chứng nhận công nhân đa kỹ năng tại nhà máy.','Trained over 200 workers and led a multi-skilled operator certification programme.')]
];
const jumpIcon=()=>`<span class="toggle-sign">${icon('Plus')}${icon('Minus')}</span>`;
function render(){
 projects=caseLibrary(t);
 categories=[t('Tất cả','All'),t('Nhân tài','Talent'),t('Hiệu suất & dữ liệu','Performance & data'),t('Đào tạo','Learning')];
 document.documentElement.lang=en?'en':'vi';
 document.title=t('Bùi Tiến Đạt','Tien Dat Bui')+' | Talent Management & Learning';
 const menu=[['gioi-thieu',t('Giới thiệu','About')],['du-an',t('Dự án','Projects')],['goc-nhin',t('Góc nhìn','Perspectives')],['hanh-trinh',t('Hành trình','Experience')]];
 const stats=[['BriefcaseBusiness','10+',t('Năm kinh nghiệm','Years in the field')],['Building2','7',t('Doanh nghiệp','Organisations')],['Layers','4',t('Lĩnh vực','Industries')],['FolderOpen','10',t('Dự án tiêu biểu','Selected projects')]];
 const edu=[['2026','USSH',t('Cử nhân Tâm lý học','Bachelor’s degree in Psychology')],['2017','HCMUTE',t('Thạc sĩ Khoa học Giáo dục','Master’s degree in Education Sciences')],['2013','HCMUTE',t('Kỹ sư Công nghệ Tự động hóa','Engineering degree in Automation Technology')]];
 app.innerHTML=`
 <a class="skip" href="#du-an">${t('Đến các dự án','Skip to projects')}</a>
 <header class="masthead">
  <div class="wrap bar-inner">
   ${brand()}
   <nav id="menu" aria-label="${t('Điều hướng','Main navigation')}">${menu.map(([k,v])=>`<a href="#${k}">${v}</a>`).join('')}</nav>
   <div class="header-actions">
    <button type="button" id="language" aria-label="${t('Switch to English','Chuyển sang tiếng Việt')}" title="${t('English','Tiếng Việt')}">${icon('Globe')} ${t('EN','VI')}</button>
    <a class="button contactlink" href="#lien-he">${icon('Mail')}${t('Liên hệ','Contact')}</a>
    <button id="hamburger" type="button" aria-controls="menu" aria-expanded="false" aria-label="${t('Trình đơn','Menu')}">${icon('Menu')}</button>
   </div>
  </div>
 </header>
 <main>
 <section id="gioi-thieu" class="hero">
   <div class="wrap hero-inner">
    <div class="intro">
     <div class="eyebrow">Talent Management &amp; L&amp;D</div>
     <h1>${t('Hiểu con người.','Understanding people.')}<br><em>${t('Phát triển nhân tài.','Developing talent.')}</em></h1>
     <p>${t('Tôi là <strong>Bùi Tiến Đạt</strong>, Giám sát Phát triển Nhân tài tại Chứng khoán Phú Hưng. Tôi kết hợp tâm lý học và dữ liệu nhân sự để thiết kế cách đánh giá, đào tạo và phát triển đội ngũ.','I’m <strong>Tien Dat Bui</strong>, Talent Development Supervisor at Phu Hung Securities. I bring psychology and people analytics together to design assessments and learning experiences that help teams grow.')}</p>
     <div class="actions"><a class="button primary" href="#du-an">${t('Khám phá dự án','Explore projects')}</a>${pdfButton()}</div>
    </div>
    <div class="hero-art"><img fetchpriority="high" src="assets/potential.webp" alt="" width="1374" height="1145"></div>
   </div>
   <dl class="wrap metrics">${stats.map(([k,n,label])=>`<div><dt>${icon(k)}<span>${label}</span></dt><dd>${n}</dd></div>`).join('')}</dl>
 </section>
 <section id="du-an" class="work block">
  <div class="wrap">
   <div class="project-heading"><h2>${t('Dự án tiêu biểu','Selected work')}</h2>
   <div id="filters" role="group" aria-label="${t('Lọc dự án theo lĩnh vực','Filter projects')}">${categories.map((cat,i)=>`<button type="button" data-filter="${i}" aria-pressed="${filter===i}">${cat}</button>`).join('')}</div></div>
   <div id="grid"></div><div id="more-work"></div><div class="sr" role="status" id="results"></div>
  </div>
 </section>
 <section id="goc-nhin" class="thoughts block">
  <div class="wrap split">
   <div><div class="eyebrow">${t('Góc nhìn nghề nghiệp','Perspectives')}</div><h2>${t('Tâm lý học trong<br><em>quản trị nhân tài</em>','Psychology in<br><em>talent management</em>')}</h2><p>${t('Ba câu hỏi tôi thường đặt ra khi xem xét năng lực, tiềm năng và cách một người học trong công việc.','Three questions I ask when looking at ability, potential and how people learn at work.')}</p></div>
   <div class="essays">${reflectionData().map(([title,body,apply,id],i)=>`<details name="essay" ${i==0?'open':''}><summary>${title}${jumpIcon()}</summary><div><p>${body}</p><p>${apply}</p><a class="related" href="#du-an/${projects[id].slug}">${icon('FolderOpen')}${projects[id].title}</a></div></details>`).join('')}</div>
  </div>
 </section>
 <section id="hanh-trinh" class="career block">
  <div class="wrap split">
   <div><div class="eyebrow">${t('Kinh nghiệm & học vấn','Experience & education')}</div><h2>${t('Hành trình<br><em>nghề nghiệp</em>','My career<br><em>so far</em>')}</h2>
    <p>${t('Tôi bắt đầu từ đào tạo tại nhà máy, sau đó làm việc trong ngành bán lẻ, bảo hiểm và tài chính.','I started in factory training, then moved into retail, insurance and financial services.')}</p>
    <div class="education"><h3>${icon('GraduationCap')}${t('Học vấn','Education')}</h3>${edu.map(([year,school,degree])=>`<div><strong>${degree}</strong><span>${school} · ${year}</span></div>`).join('')}</div>
   </div>
   <div class="jobs">${careerData().map(([period,company,job,desc],i)=>`<details name="job" ${i===0?'open':''}><summary><span><span class="date">${period}</span><b>${company}</b><span class="position">${job}</span></span>${jumpIcon()}</summary><p>${desc}</p></details>`).join('')}</div>
  </div>
 </section>
 </main>
 <footer id="lien-he">
 <div class="wrap"><div class="contact-layout">
 <div><div class="eyebrow">${t('Liên hệ','Get in touch')}</div><h2>${t('Kết nối với tôi','Let’s connect')}</h2><p>${t('Bùi Tiến Đạt · TP. Hồ Chí Minh, Việt Nam','Tien Dat Bui · Ho Chi Minh City, Vietnam')}</p></div>
 <div class="connections">
 <a href="mailto:btiendat07@gmail.com">${icon('Mail')}btiendat07@gmail.com</a>
 <a href="tel:+84776795363">${icon('Phone')}${t('077 679 5363','+84 77 679 5363')}</a>
 <a href="https://www.linkedin.com/in/tien-dat-bui/" target="_blank" rel="noopener noreferrer">${icon('Link')}LinkedIn</a>
 </div>
 </div>
 <div class="bottom"><span>© 2026 Bùi Tiến Đạt</span>${pdfButton()}<a href="#gioi-thieu">${t('Về đầu trang','Back to top')}</a></div></div>
 </footer>`;
 renderProjects(); updateNav();
}
function renderProjects(){
 const chosen=projects.filter(p=>!filter||p.group===filter),shown=filter||expanded?chosen:chosen.slice(0,3);
 $('#grid').innerHTML=shown.map(p=>`<article class="card"><a href="#du-an/${p.slug}">
 <div class="cover">${asset(p.id)}</div><div class="projectlabel">${p.label}</div><h3>${p.title}</h3><p>${p.desc}</p><span class="textlink">${t('Xem chi tiết','View project')}${icon('Plus')}</span></a></article>`).join('');
 $('#grid').className='grid size-'+shown.length;
 $('#more-work').innerHTML=filter?'':`<button type="button" id="more" class="button outline" aria-expanded="${expanded}">${icon(expanded?'Minus':'Plus')}${expanded?t('Thu gọn','Show fewer'):t('Xem thêm 7 dự án','View 7 more projects')}</button>`;
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.filter===filter));
 $('#results').textContent=t('Hiển thị '+shown.length+' trên '+chosen.length+' dự án', 'Showing '+shown.length+' of '+chosen.length+' projects');
}
function updateNav(){
 const sections=[...document.querySelectorAll('main>section,footer')];
 const current=sections.filter(s=>s.getBoundingClientRect().top<Math.min(235,innerHeight*.35)).pop()||sections[0];
 document.querySelectorAll('.masthead nav a').forEach(a=>{if(a.hash==='#'+current.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
function closeMenu(){
 if(!$('#menu').classList.contains('show'))return;
 $('#menu').classList.remove('show');$('#hamburger').setAttribute('aria-expanded','false');$('#hamburger').innerHTML=icon('Menu');
}
app.addEventListener('click',e=>{
 const target=e.target.closest('button,a');
 if(!target)return;
 if(target.id!=='hamburger')closeMenu();
 if(target.id==='hamburger'){
   const opened=$('#menu').classList.toggle('show');target.setAttribute('aria-expanded',opened);
   target.innerHTML=icon(opened?'X':'Menu'); if(opened)$('#menu a').focus({preventScroll:true});
 }
 if(target.id==='language'){
   const topEl=[...document.querySelectorAll('main>section,footer')].find(x=>x.getBoundingClientRect().bottom>125);
   const topY=topEl?.getBoundingClientRect().top;
   en=!en;
   const url=new URL(location.href);if(en)url.searchParams.set('lang','en');else url.searchParams.delete('lang');
   history.replaceState(history.state,'',url);render();
   if(topEl)window.scrollBy({top:document.getElementById(topEl.id).getBoundingClientRect().top-topY,behavior:'instant'});
   $('#language').focus({preventScroll:true});
 }
 if(target.dataset.filter!==undefined){filter=+target.dataset.filter;expanded=false;renderProjects()}
 if(target.id==='more'){
   expanded=!expanded;renderProjects();
   if(!expanded){$('#du-an').scrollIntoView();$('#filters button').focus({preventScroll:true})}
   else{const first=$('.card:nth-child(4) a');first.focus({preventScroll:true});first.scrollIntoView({block:'nearest'})}
 }
 if(target.hash?.startsWith('#du-an/')){e.preventDefault();previousFocus=target;history.pushState({caseOpen:true},'',target.hash);showFromURL()}
});
document.addEventListener('click',e=>{if(!e.composedPath().includes($('.masthead')))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#menu').classList.contains('show')){closeMenu();$('#hamburger').focus()}});
let ticking=false;
window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(()=>{updateNav();ticking=false});ticking=true}},{passive:true});
function showFromURL(){
 const item=projects.find(p=>location.hash==='#du-an/'+p.slug);
 if(!item){
   if(dialog.open){dialog.close();document.body.classList.remove('locked');if(previousFocus?.isConnected)previousFocus.focus({preventScroll:true})}
   return;
 }
 activeProject=item;
 dialog.innerHTML=`<div class="case-top"><span>${item.label}</span>
 <button type="button" data-close aria-label="${t('Đóng','Close')}">${icon('X')}</button></div>
 <div class="case-body"><div class="case-meta">PHS &nbsp; / &nbsp; ${item.period}</div>
 <h2 id="case-title">${item.title}</h2><p>${item.lead}</p>
 <h3>${item.heading}</h3>${item.exhibit}
 <p class="caption">${item.note}</p><p>${item.read}</p>
 <div class="case-source"><b>${t('Tài liệu dự án','Project records')}</b>${item.source}</div>
 <div class="case-foot"><button type="button" data-close class="back">${t('Quay lại','Back')}</button>
 <button type="button" id="following" class="button primary">${t('Dự án tiếp theo','Next project')}</button></div></div>`;
 if(!dialog.open){document.body.classList.add('locked');dialog.showModal()}
 dialog.scrollTop=0;dialog.querySelector('button').focus({preventScroll:true});
 if($('#weight')){
   const w=$('#weight');
   const validate=()=>{
    const d=+w.value-100;$('#weight-total').textContent=w.value+'%';
    $('#validation').className=d?'warn':'ok';
    $('#validation').textContent=!d?t('Đủ 100%. Trọng số hợp lệ.','100% allocated. The weight is valid.'):t((d<0?'Còn thiếu ':'Vượt ')+Math.abs(d)+' điểm phần trăm. Chưa thể gửi duyệt.',Math.abs(d)+' percentage points '+(d<0?'short of':'above')+' the target. Submission blocked.');
   };
   w.oninput=validate;validate();
 }
}
function dismiss(){
 if(history.state?.caseOpen)history.back();
 else{history.replaceState(null,'','#du-an');showFromURL();$('#du-an').scrollIntoView({behavior:'instant'})}
}
dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
dialog.addEventListener('click',e=>{
 if(e.target.closest('[data-close]')||e.target===dialog){dismiss();return}
 if(e.target.closest('#following')){
   const list=projects.filter(p=>!filter||p.group===filter||p===activeProject);
   const next=list[(list.indexOf(activeProject)+1)%list.length];
   history.replaceState(history.state,'','#du-an/'+next.slug);showFromURL();
 }
});
window.addEventListener('popstate',showFromURL);
window.addEventListener('hashchange',()=>{if(!dialog.open||location.hash!=='#du-an/'+activeProject?.slug)showFromURL()});
render();showFromURL();
if(location.hash && !dialog.open)document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'});
