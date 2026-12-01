const language = new URLSearchParams(location.search).get('lang');
let chinese = language === 'zh';

function localizedProjectUrl(id, image) {
  return 'project.html?id=' + id + '&image=' + image + (chinese ? '&lang=zh' : '');
}

document.documentElement.lang = chinese ? 'zh-CN' : 'en';

const chineseTitles = {
  pendant:'三合一', terminal:'中国 · 天山机场', kunming:'中国 · 昆明机场',
  ink:'山水画', glass:'从废弃到重生', garden:'鸟之林', classroom:'上海市静安区图书馆',
  threshold:'秩序的刻度', courtyard:'冥想乐园', 'growing-room':'Peckham 社区再生计划', reading:'秘密花园'
};
const chineseIntros = {
  milk:'《Milk Archive》将 UAL Art Shop 位于 Millbank 的店铺想象成一座英国牛奶包装档案馆。我参考历史资料，手绘不同时期的奶瓶、奶壶和纸盒，将它们并排编入循环重复的壁纸图案。',
  threshold:'项目以对强迫症症状的深入研究为基础，将不同的强迫行为归纳为四类，并转化为相应的空间设计策略。参观者通过与空间互动，逐步理解强迫症的内在逻辑，以及这种逻辑如何驱动外在行为。',
  kunming:'我参与昆明机场国际出发区的空间优化，研究商业店面的照明与造型，并为旅客卫生间绘制布局、比较饰面方案。',
  pendant:'我们五人小组为 Yogarise Peckham 瑜伽工作室设计了一款结合绿植与氛围照明的陶瓷花器。我负责花器的造型和功能设计，并参与材料测试、绘图与客户访谈。',
  terminal:'我为航站楼候机厅设计座椅，对比不同排布下的旅客动线，并协助整理机场设计案例、投标资料和设计说明。',
  ink:'这些作品来自我多年对中国山水画的学习，涵盖山水立轴与扇面小景。',
  glass:'作为组长，我和组员将废弃塑料瓶的瓶底拼合成悬挂球体。我们在球体内部装入细沙，使它成为一个巨大的沙漏。装置通过沙漏的意象，将废弃塑料与材料再生的概念联系起来。',
  garden:'方案位于伦敦 Ladywell Fields，通过架空步道、鸟类庇护所与观察点，让访客观察城市野生动物，同时为鸟类留出筑巢和觅食的空间。',
  classroom:'试岗期间，我为上海市静安区图书馆及社区中心制作材料研究与室内效果图。',
  courtyard:'可移动的平台模块通过不同的拼接方式，形成用于冥想的空间。',
  'growing-room':'项目将佩卡姆的两栋维多利亚式住宅改为共享居所，并以社区温室将两栋住宅相连。居民与邻里可以一起种植、烹饪和堆肥。',
  reading:'在伦敦展览路，一处倾斜的植被屋顶覆盖着无障碍公厕，也为路人提供休憩空间。'
};

const languageBindings = [];
function bindTranslation(node, property, translated) {
  const original = node[property];
  languageBindings.push(() => { node[property] = chinese ? translated : original; });
}

function applyHomeLanguage(useChinese) {
  chinese = useChinese;
  document.querySelector('#cv').href = 'assets/cv/Qingyun-Chen-CV' + (chinese ? '-zh' : '') + '.pdf';
  document.documentElement.lang = chinese ? 'zh-CN' : 'en';
  for (const apply of languageBindings) apply();
  for (const link of document.querySelectorAll('#language a')) {
    if (link.lang === document.documentElement.lang) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  for (const link of document.querySelectorAll('#about a[href^="project.html?"]')) {
    const url = new URL(link.href);
    if (chinese) url.searchParams.set('lang', 'zh');
    else url.searchParams.delete('lang');
    link.href = url.href;
  }
}

if (document.querySelector('#space')) {
  const copy = {
    '#directory-toggle':['项目目录'], '#about .eyebrow':['关于我'], '#about-name':['陈清云'],
    '#about .lead':['具备系统的室内与空间设计训练，熟悉调研、场地分析、模型制作与可视化表达等全流程。对空间与人群行为具有敏锐观察力，能够主动思考并提出实用且具有体验性的设计方案。'],
    '#about aside h3':['软件','技能','语言'],
    '#about aside h3+p':['Rhino、AutoCAD、SketchUp、Grasshopper（基础）、Enscape、Twinmotion、KeyShot、D5 Render、Photoshop、Illustrator、InDesign、Microsoft Office','场地调研与观察、模型制作、VR 场景建模与后期处理、AI 辅助概念设计与可视化、手绘草图与制图、照片与视频编辑、中国山水画','中文、英语'],
    '#about aside nav a, .chapters h2':['教育背景','实习经历','客户合作','收藏与展出','教育背景','实习经历','客户合作','收藏与展出'],
    '#education small':['2025年9月起','2022年9月–2025年6月'],
    '#education h3':['室内与空间设计硕士','室内与空间设计本科'],
    '#education p':['伦敦艺术大学','伦敦艺术大学 · 二等一级荣誉学位'],
    '#internships small':['2026年7–9月','2026年8月24–28日 · 试岗','2023年7–9月'],
    '#internships h3 a':['空港院 · 建筑设计实习生','创作中心装饰三部 · 试岗','空港院 · 建筑设计实习生'],
    '#internships .employer':['华东建筑设计研究院','上海现代建筑装饰环境设计研究院','华东建筑设计研究院'],
    '#internships p:not(.employer)':['参与昆明机场国际出发商业区空间优化，开展高端商业空间方案研究、灯光分析及细节深化，并完成建模与可视化。','参与上海市静安区图书馆及社区文化中心项目，协助室内方案深化、材料替换、效果图修改与汇报材料整理。','独立完成候机大厅部分区域的座椅布局，进行动线分析、尺度控制与方案对比，并协助整理机场案例、制作图纸和投标材料。'],
    '#collaborations small':['2022年 · 伦敦 Yogarise Peckham · 五人团队'],
    '#collaborations h3 a':['三合一（Matter of Rest）'],
    '#collaborations p':['独立负责多用途陶土盆的概念、造型与使用场景设计，参与草模、图纸与材料测试，并主导场地测绘及最终汇报。成品获得客户认可，并在 Yogarise 投入使用。'],
    '#awards small':['2023–2024年','2019年起'],
    '#awards h3 a':['秘密花园','山水画'],
    '#awards p':['《秘密花园》在伦敦、墨尔本和多伦多的设计节展出。','两幅个人山水画作品被清华大学美术学院收藏。'],
    '#cv':['下载简历'], '#reach .eyebrow':['联系方式'], '#reach h2':['欢迎进一步交流。'], '#reach button':['复制邮箱'], '#reach .footer-line a':['返回顶部 ↑'], '#reach .footer-line small':['© 2026 陈清云'],
    '#closePreview':['返回'], '#enter':['查看']
  };
  for (const [selector, values] of Object.entries(copy)) {
    document.querySelectorAll(selector).forEach((node, i) => bindTranslation(node, 'textContent', values[i]));
  }
  bindTranslation(document.querySelector('#view').firstChild, 'textContent', '查看作品 ');
  bindTranslation(document.querySelector('#copyFeedback span').lastChild, 'textContent', '邮箱已复制');
  for (const [selector,label] of Object.entries({
    '#index':'作品索引', '#language':'语言', '#about aside nav':'关于我章节',
    '#preview':'作品预览', '#large':'查看作品'
  })) bindTranslation(document.querySelector(selector), 'ariaLabel', label);
  document.querySelectorAll('#internships h3 a').forEach((link,i)=>{
    bindTranslation(link, 'ariaLabel', ['昆明机场项目','上海市静安区图书馆及社区文化中心项目','天山机场项目'][i]);
  });
  applyHomeLanguage(chinese);
}
