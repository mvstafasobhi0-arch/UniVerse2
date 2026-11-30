
/* UniVerse instant site search - v13
   Live results inside the header search overlay on every page.
   Same index as search.html (pages, courses, staff, events). */
(function(){
var DATA={ar:{PAGES:[
 ['الرئيسية','landing.html','الصفحة الرئيسية لجامعة UniVerse - أخبار، أرقام، أنظمة','رئيسية بداية'],
 ['عن الجامعة','about.html','الرؤية والرسالة، ما نبنيه، القيادات، الجودة','رؤية رسالة تاريخ قيادات اعتماد تصنيف'],
 ['الكليات والبرامج','faculties.html','كلية الهندسة والحاسبات وبرامجها الدراسية','كلية برامج هندسة حاسبات معلومات'],
 ['دليل المقررات','courses.html','كتالوج مقررات الترم مع الشعب والمقاعد المتاحة والمتطلبات السابقة','مقررات مواد كتالوج شعب مقاعد تسجيل متطلب'],
 ['القبول والتسجيل','admission.html','خطوات التقديم، المصروفات والمنح، الأسئلة الشائعة','تقديم قبول تسجيل مصروفات منح التحاق'],
 ['حاسبات الطالب','calc.html','حاسبة المصروفات والمعدل التراكمي وحد الساعات وحالة الغياب','حاسبة مصروفات معدل GPA ساعات غياب إنذار حرمان'],
 ['التقويم الأكاديمي','calendar.html','مواعيد التسجيل والمهل المالية والامتحانات والفعاليات','تقويم مواعيد امتحانات إجازات تسجيل'],
 ['البحث العلمي','research.html','مراكز الأبحاث والنشر العلمي والتمويل البحثي','بحث علمي مراكز أبحاث نشر تمويل'],
 ['الحياة الجامعية','campus-life.html','الأنشطة الطلابية والأسر والمكتبة والسكن','حياة جامعية أنشطة أسر مكتبة رياضة'],
 ['الأخبار والفعاليات','news.html','آخر أخبار الجامعة والفعاليات القادمة','أخبار فعاليات أحداث'],
 ['اتصل بنا','contact.html','الخط الساخن والبريد والعنوان وخريطة الحرم الجامعي','اتصل تواصل عنوان خريطة هاتف إيميل وظائف'],
 ['دليل أعضاء هيئة التدريس','directory.html','أسماء أعضاء هيئة التدريس وأقسامهم ومكاتبهم وبريدهم','دكاترة أساتذة معيدين مدرسين مكاتب'],
 ['الجولة الافتراضية','tour.html','جولة مصورة في الحرم الجامعي والقاعات والمعامل','جولة حرم صور قاعات معامل'],
 ['UniVerse LMS','lms.html','نظام إدارة التعلم: المحاضرات والواجبات والكويزات','LMS محاضرات واجبات كويز تعلم'],
 ['UniVerse Portal','portal.html','بوابة الطالب: الجدول والنتائج والمصاريف وبطاقة البوابة','بوابة طالب جدول نتائج مصاريف بطاقة'],
 ['UniVerse Paperless','paperless.html','الطلبات والإعفاءات الإلكترونية بدون ورق','طلبات إعفاء أعذار تظلم بلا ورق'],
 ['السياسات والخصوصية','legal.html','شروط الاستخدام وسياسة الخصوصية وإتاحة الوصول','سياسة خصوصية شروط']
],
CS:[['CS101','أساسيات الحاسب والمعلومات'],['CS102','مقدمة في البرمجة'],['CS201','هياكل البيانات والخوارزميات'],['CS305','قواعد البيانات'],['CS315','نظم التشغيل'],['CS322','شبكات الحاسب'],['CS401','الذكاء الاصطناعي'],['CS410','تعلم الآلة'],['SE210','تحليل وتصميم النظم'],['SE320','هندسة المتطلبات'],['SE430','تطوير تطبيقات الويب'],['CE202','مبادئ الهندسة الكهربية'],['CE240','الدوائر الرقمية'],['CE330','المعالجات الدقيقة'],['MTH110','تفاضل وتكامل (1)'],['MTH210','الاحتمالات والإحصاء'],['MTH310','الجبر الخطي'],['HUM302','مهارات الاتصال والعرض'],['FIN310','إدارة الاستثمار'],['ADV210','تصميم الحملات الإعلانية']],
STAFF:['محمود عبد الرحمن','أحمد فؤاد','مريم صلاح','كريم نبيل','نورهان عادل','محمد سامي','سارة الجندي'],
EVS:[['معرض التوظيف السنوي - نسخة 2026','3 ديسمبر 2026'],['مؤتمر التعلم الرقمي الثالث: مستقبل الجامعات الذكية','10 ديسمبر 2026'],['مسابقة UniVerse للابتكار التكنولوجي - التصفيات النهائية','17 ديسمبر 2026'],['حفل استقبال الطلبة الجدد للفصل الدراسي الثاني','5 يناير 2027'],['امتحانات نهاية الترم Fall 2026','10–21 يناير 2027'],['التسجيل المبكر لترم Spring 2027','1–20 ديسمبر 2026']]},en:{PAGES:[
 ['Home','landing.html','The UniVerse University homepage - news, figures, systems','home start'],
 ['About','about.html','Vision & mission, what we build, leadership, quality','vision mission history leadership accreditation ranking'],
 ['Faculties & Programs','faculties.html','The Faculty of Engineering and Computing and its programs','faculty programs engineering computing information'],
 ['Course Catalog','courses.html','The semester course catalog with sections, available seats, and prerequisites','courses catalog sections seats registration prerequisite'],
 ['Admissions','admission.html','How to apply, tuition & scholarships, FAQ','apply admission registration tuition scholarships enrollment'],
 ['Student Calculators','calc.html','Fee calculator, GPA, hour limits, and attendance standing','calculator fees gpa hours attendance warning debarment'],
 ['Academic Calendar','calendar.html','Registration dates, financial deadlines, exams, and events','calendar dates exams holidays registration'],
 ['Research','research.html','Research centers, scientific publishing, and research funding','research centers publishing funding'],
 ['Campus Life','campus-life.html','Student activities, clubs, the library, and housing','campus life activities clubs library sports'],
 ['News & Events','news.html','Latest university news and upcoming events','news events'],
 ['Contact Us','contact.html','Hotline, email, address, and campus map','contact address map phone email jobs'],
 ['Faculty Directory','directory.html','Faculty names, departments, offices, and emails','professors lecturers faculty offices'],
 ['Virtual Tour','tour.html','A photo tour of the campus, halls, and labs','tour campus photos halls labs'],
 ['UniVerse LMS','lms.html','The learning management system: lectures, assignments, quizzes','lms lectures assignments quizzes learning'],
 ['UniVerse Portal','portal.html','The Student Portal: schedule, results, fees, and gate card','portal student schedule results fees card'],
 ['UniVerse Paperless','paperless.html','Electronic requests and exemptions without paper','requests exemption excuses appeal paperless'],
 ['Policies & Privacy','legal.html','Terms of use, privacy policy, and accessibility','privacy policy terms']
],
CS:[['CS101','Intro to Computing'],['CS102','Intro to Programming'],['CS201','Data Structures & Algorithms'],['CS305','Database Systems'],['CS315','Operating Systems'],['CS322','Computer Networks'],['CS401','Artificial Intelligence'],['CS410','Machine Learning'],['SE210','Systems Analysis & Design'],['SE320','Requirements Engineering'],['SE430','Web Application Development'],['CE202','Principles of Electrical Engineering'],['CE240','Digital Circuits'],['CE330','Microprocessors'],['MTH110','Calculus I'],['MTH210','Probability & Statistics'],['MTH310','Linear Algebra'],['HUM302','Communication & Presentation Skills'],['FIN310','Investment Management'],['ADV210','Ad Campaign Design']],
STAFF:['Mahmoud Abdelrahman','Ahmed Fouad','Mariam Salah','Karim Nabil','Nourhan Adel','Mohamed Samy','Sara El-Gendy'],
EVS:[['Annual Career Fair - 2026 Edition','December 3, 2026'],['3rd Digital Learning Conference: The Future of Smart Universities','December 10, 2026'],['UniVerse Tech Innovation Competition - Grand Finale','December 17, 2026'],['New Student Welcome Ceremony - Spring Semester','January 5, 2027'],['Fall 2026 Final Exams','January 10–21, 2027'],['Early Registration - Spring 2027','December 1–20, 2026']]}};
var isAr=(document.documentElement.lang||'ar').indexOf('ar')===0;
var D=isAr?DATA.ar:DATA.en;
var L=isAr?{
  pages:'صفحات الموقع',courses:'المقررات الدراسية',staff:'أعضاء هيئة التدريس',events:'الفعاليات والمواعيد',
  tpage:'صفحة',tcourse:'مقرر',tstaff:'عضو هيئة تدريس',tevent:'فعالية',
  courseD:'متاح في كتالوج مقررات الترم الحالي',staffD:'القسم والمكتب والبريد في دليل أعضاء هيئة التدريس',
  all:'كل النتائج عن',empty:'لا توجد نتائج مطابقة. جرّب كلمة أعم مثل: تسجيل، مصروفات، امتحانات، LMS',
  hint:'Enter لأول نتيجة · ↑ ↓ للتنقل · Esc للإغلاق',cal:'التقويم الأكاديمي'
}:{
  pages:'Site pages',courses:'Courses',staff:'Faculty & Staff',events:'Events & Dates',
  tpage:'Page',tcourse:'Course',tstaff:'Faculty',tevent:'Event',
  courseD:'Available in the current semester course catalog',staffD:'Department, office and email in the faculty directory',
  all:'All results for',empty:'No matching results. Try broader terms: Registration, Tuition, Exams, LMS',
  hint:'Enter for first result · ↑ ↓ to navigate · Esc to close',cal:'Academic Calendar'
};
var PAGES=D.PAGES,CS=D.CS,STAFF=D.STAFF,EVS=D.EVS;
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function mark(t,q){var i=t.toLowerCase().indexOf(q.toLowerCase());if(i<0)return esc(t);return esc(t.slice(0,i))+'<mark>'+esc(t.substr(i,q.length))+'</mark>'+esc(t.slice(i+q.length))}
function has(t,q){return t.toLowerCase().indexOf(q.toLowerCase())>=0}
function item(url,type,titleHtml,desc){return '<a class="srit" href="'+url+'"><span class="stype">'+type+'</span><span class="srt"><b>'+titleHtml+'</b><small>'+esc(desc)+'</small></span></a>'}
function build(q){
  var groups=[],p=PAGES.filter(function(x){return has(x[0],q)||has(x[2],q)||has(x[3],q)});
  p.sort(function(a,b){return (has(b[0],q)?1:0)-(has(a[0],q)?1:0)});
  if(p.length)groups.push([L.pages,p.slice(0,4).map(function(x){return item(x[1],L.tpage,mark(x[0],q),x[2])}).join('')]);
  var c=CS.filter(function(x){return has(x[0],q)||has(x[1],q)});
  if(c.length)groups.push([L.courses,c.slice(0,4).map(function(x){return item('courses.html',L.tcourse,mark(x[0]+' - '+x[1],q),L.courseD)}).join('')]);
  var s=STAFF.filter(function(x){return has(x,q)});
  if(s.length)groups.push([L.staff,s.slice(0,4).map(function(x){return item('directory.html',L.tstaff,mark(x,q),L.staffD)}).join('')]);
  var e=EVS.filter(function(x){return has(x[0],q)});
  if(e.length)groups.push([L.events,e.slice(0,4).map(function(x){return item('calendar.html',L.tevent,mark(x[0],q),x[1]+' - '+L.cal)}).join('')]);
  return {groups:groups,total:p.length+c.length+s.length+e.length};
}
function init(){
  var ov=document.getElementById('srch'),inp=document.getElementById('srchInput');
  if(!ov||!inp)return;
  var fld=ov.querySelector('.fld'),pop=ov.querySelector('.pop');
  var res=document.createElement('div');res.id='srchRes';res.className='srch-res';res.hidden=true;
  fld.parentNode.insertBefore(res,pop||fld.nextSibling);
  if(pop){var hint=document.createElement('p');hint.className='srhint';hint.textContent=L.hint;pop.appendChild(hint);}
  var act=-1;
  function links(){return res.querySelectorAll('a.srit')}
  function setAct(n){var ls=links();ls.forEach(function(a){a.classList.remove('act')});act=n;if(n>=0&&ls[n]){ls[n].classList.add('act');ls[n].scrollIntoView({block:'nearest'})}}
  function render(){
    var q=inp.value.trim();
    if(q.length<2){res.hidden=true;res.innerHTML='';if(pop)pop.style.display='';setAct(-1);return}
    if(pop)pop.style.display='none';
    var r=build(q),html='';
    if(!r.total){html='<div class="srempty">'+L.empty+'</div>'}
    else{
      html=r.groups.map(function(g){return '<div class="srgrp"><h4>'+g[0]+'</h4>'+g[1]+'</div>'}).join('');
      html+='<a class="srall" href="search.html?q='+encodeURIComponent(q)+'"><svg viewBox="0 0 24 24"><path d="M19 12H5m7 7-7-7 7-7"/></svg>'+L.all+' '+(isAr?'«':'&quot;')+esc(q)+(isAr?'»':'&quot;')+'</a>';
    }
    res.innerHTML=html;res.hidden=false;setAct(-1);
  }
  inp.addEventListener('input',render);
  inp.addEventListener('keydown',function(e){
    var ls=links();
    if(e.key==='ArrowDown'){e.preventDefault();setAct(Math.min(act+1,ls.length-1))}
    else if(e.key==='ArrowUp'){e.preventDefault();setAct(Math.max(act-1,-1))}
    else if(e.key==='Enter'){
      var q=inp.value.trim();if(!q)return;
      if(act>=0&&ls[act]){location.href=ls[act].href}
      else{var f=links()[0];location.href=f?f.href:'search.html?q='+encodeURIComponent(q)}
    }
  });
  document.addEventListener('keydown',function(e){
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();ov.classList.add('open');setTimeout(function(){inp.focus()},120)}
  });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
