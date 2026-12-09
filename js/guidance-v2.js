/* 观己 V2：仅以可确认的答案组织一般健康教育，不改矩阵、题目或评分。 */
window.GJ = window.GJ || {};
GJ.guidanceV2 = function (answers, previous) {
  var a = GJ.normalizeAnswers(answers);
  function has(key) {
    var vals = Array.isArray(a[key]) ? a[key] : a[key] ? [a[key]] : [];
    return Array.prototype.slice.call(arguments, 1).some(function (x) { return vals.indexOf(x) >= 0; });
  }
  function item(key, title, text, actions) { return {key:key, title:title, text:text, actions:actions || []}; }
  var fatigue = has('energy','sometimes','often','morning','afternoon','restore') || has('sleep','tired');
  var sleep = has('sleep','sometimes','often','fall','wake','tired') || has('changes','routine');
  var gut = has('digestion','bloating','reflux','diarrhea','constipation','irregular','food');
  var stress = has('stress','clear','anxious','low') || has('changes','pressure');
  var notes = [], combo = null;
  var additional = {};
  if (has('changes','sick') && has('food','low') && fatigue) {
    combo = item('recovery','营养与恢复支持','这次写下了生病或身体不适、食欲下降和疲劳。若眼下确实在病后恢复，比起急着补回运动量，更值得先照顾吃饭和休息。',['胃口小，可以把一顿饭分成几次：例如一碗软饭配鸡蛋或豆腐，再看自己吃完舒不舒服。','吃饭仍明显受影响、体重无意中持续下降或体力越来越差，可以带上这几天的记录请专业人员评估。']);
  } else if (gut && stress && sleep) {
    combo = item('gut-brain','肠脑协同调养','你同时记下了胃肠、压力和睡眠线索。它们可以放在一块看，但谁先谁后还不知道。可以先让一顿饭吃得慢一点、留一点睡前放松时间，不必一下子大改饮食。',['挑一餐坐下来慢慢吃，饭后记下胃肠感受；如果那天压力或睡眠也变了，把它记在同一行。']);
  } else if (has('changes','routine') && has('food','irregular') && fatigue) {
    combo = item('rhythm','节律再平衡','这次记录里，作息变动、吃饭没准点和白天容易累同时出现。可以先选一个比较做得到的起床时间，再给午餐留一个不容易被挤掉的时间。',['起床后有条件就接触日光，白天找机会轻松活动。先试一个小变化，过几天再回看精力。']);
  } else if (has('focus','skin') && (has('food','changed','outside') || has('changes','diet')) && sleep) {
    combo = item('skin-recovery','滋养与修复','你在意皮肤，也记下了饮食和作息的变化。它们不一定是皮肤问题的原因，但可以从温和护肤、白天防晒、正常吃饭和睡觉开始。',['看看最近一周是否总在吃同几样食物；如果是，先在平常吃得惯的食物里换一种蔬菜、豆类或蛋白质食物。']);
  } else if (stress && has('energy','restore')) {
    combo = item('resilience','身心恢复与韧性','这次记下了压力，也提到休息后不太恢复。可以先少加一件「还得做」的事，把规律吃饭、睡觉和舒服的活动排在前面。',['给自己留片不用完成任务的时间。散步、听音乐、或者只是坐一会儿，选当下舒服的一样。']);
  } else if (!a.focus.length && has('changes','none') && has('sleep','good') && has('energy','good') && has('digestion','normal') && has('food','regular','same') && has('stress','relaxed') && has('activity','regular')) {
    combo = item('steady','守养平衡','这次已填写的状态比较平稳。能让自己吃得舒服、睡得踏实的习惯，本身就是值得留住的东西。',['不必为了追求更好而给自己加饮食限制、检查或补充剂。']);
  }
  if (has('focus','weight')) notes.push(item('weight','体重变化，先看方向','这一题只记录了你在意体重变化，还不知道是增加还是减少。可以先把体重方向、饭量和活动放在一起看。若在没打算减重的情况下持续下降，先评估原因。'));
  if (has('focus','skin') && (!combo || combo.key !== 'skin-recovery')) notes.push(item('skin','给皮肤一点温和的支持','从防晒、减少容易刺激的护肤品、规律睡眠做起。日常可以轮换蔬果、鱼、豆类和坚果等吃得惯的食物；不凭皮肤表现推断缺了什么。'));
  if (has('focus','cycle')) notes.push(item('cycle','把周期与生活变化一起记','可以在周期旁顺手记下睡眠、情绪、吃饭和活动的变化，避免过度节食或超出恢复能力的训练。周期异常持续或影响生活时，请专业人员评估。'));
  if (has('focus','discomfort')) notes.push(item('comfort','让活动适合当下的身体','可以注意疼痛或不舒服是在什么姿势、什么活动后出现；先试不加重不适的姿势变换，不必硬撑。原因不明、持续或加重时先评估。'));
  if (has('duration','days','weeks')) notes.push(item('timeline','找找变化的起点','从变化前后几天回看睡眠、饮食、环境，以及生病或用药的时间。先后能提供线索，不等于找到了原因。'));
  if (has('duration','months','half','long')) notes.push(item('timeline','不只看最初那一天','除了什么时候开始，也记下现在什么情况下容易加重、什么时间比较舒服。持续明显影响生活时，可以拿着这份时间线请专业人员评估。'));
  if (has('changes','medicine') || has('medication','medicine','supplement','both')) notes.push(item('medication','把用药和补充剂留成清单','把药品、补充剂、开始或调整的时间和后来出现的变化记在一起，必要时给医生或药师核对。不要自行停处方药；这份问卷也不能判断缺乏或给出补充方案。'));
  if (sleep) {
    var s = [];
    if (has('changes','routine') || has('sleep','often','sometimes')) s.push('先选一个相对稳定的起床时间；早上有机会就接触自然光，晚上把灯光和节奏放慢。');
    if (has('sleep','fall')) s.push('入睡难时，可以留一小段安静的睡前时间，试试温水洗澡、轻柔伸展或缓慢呼吸；如果下午或晚间喝了含咖啡因饮品，可以观察与睡眠的先后。');
    if (has('sleep','wake')) s.push('夜里容易醒，可以顺手记下晚饭时间、夜间不适和卧室环境。如果还伴明显打鼾、被发现睡眠中呼吸暂停或白天异常困倦，适合找专业人员评估。');
    if (has('sleep','tired')) s.push('睡够还是累，可以把夜里醒没醒、起床后的精神和白天能量放在一起观察；若持续影响生活，不必只靠延长睡眠来解决。');
    additional.sleep = item('sleep','养息有时', '睡眠不只看时长。把起夜、入睡的难易、第二天的精力放在同一条线上，更容易看清变化。', s);
  }
  if (fatigue || gut || has('food','outside','irregular','low','much','changed') || has('changes','diet','sick')) {
    var n = [];
    if (has('energy','morning')) n.push('早上容易累，可以给早餐多留一点时间，用平时吃得惯的主食搭配鸡蛋、奶或豆制品。');
    if (has('energy','afternoon')) n.push('下午没精神，先回看午餐是不是太少、太晚或漏了。下一餐可以让主食、蔬菜和鱼、蛋、豆腐等各占一份位置，饭后若舒服可以走一走。');
    if (has('energy','often','restore')) n.push('持续疲劳别只靠咖啡撑着。日常可以轮换全谷物、豆类、绿叶蔬菜和鱼蛋奶肉等食物；若影响生活，请专业人员结合情况评估，不凭疲劳自行补铁。');
    if (has('digestion','bloating','food')) n.push('腹胀或吃某样不舒服时，先试放慢一餐的速度、把过大一餐分开，记下实际食物与感受。不用一下子长期忌口。');
    if (has('digestion','constipation','irregular')) n.push('排便不顺，可慢慢从燕麦、蔬菜、水果或豆类加纤维，兼顾喝水和适量活动；不要突然加很多。');
    if (has('digestion','diarrhea')) n.push('腹泻时先补充水分，选择能耐受的食物。如果持续、加重或出现脱水迹象，先请专业人员评估。');
    if (has('digestion','reflux')) n.push('如果躺下时容易反酸，可以把晚餐适当提前，避免吃得过饱就躺下；不必把所有常见诱因都禁掉。');
    if (has('food','low')) n.push('胃口小可以试把一顿拆成小份，优先选吃得下的食物；若明显吃不下或持续下滑，不要硬扛。');
    if (has('food','outside','irregular','changed','much') || has('changes','diet')) n.push('从一顿真实的饭开始：保留主食，加一份不同颜色的菜和一份能接受的鱼、蛋、豆制品或瘦肉，不用急着换整套饮食。');
    if (!n.length) n.push('先保住一顿能吃得下、搭配相对完整的饭，再决定其它调整。');
    additional.nutrition = item('nutrition','以食为养', gut ? '肠胃舒服与否，也常和一餐的分量、吃得快慢、当时的压力有关。先挑一件改得动的事。' : '把吃饭与精力、恢复放在一起看。对大多数人来说，先吃够、吃得规律，比忙着加限制更实在。',n);
  }
  if (has('activity','little','less','sometimes','body','more') || has('changes','sick','exercise')) {
    var m = [];
    if (has('activity','body') || has('changes','sick')) m.push('以恢复情况和已有专业建议为先。散步或短时活动只在身体允许时试，不用和过去的运动量比。');
    else if (has('activity','little','less','sometimes')) m.push('可以从饭后轻松走一会儿、久坐时起来换个姿势开始。身体觉得可以，再慢慢试更长的活动或轻量力量练习。');
    if (has('activity','more') || has('changes','exercise')) m.push('如果运动量最近变了，记下活动量、当晚睡眠和第二天的恢复；反复加重时不要硬加量。');
    additional.movement = item('movement','动静相宜','活动和休息都是恢复的一部分。先按现在的体力来，不用追一个统一目标。',m);
  }
  if (stress || has('stress','little','event') || has('changes','event','move')) {
    additional.stress = item('stress','形神相和','把压力、吃饭和睡眠一起看，不急着归因，也不把放松变成新任务。',['给一天留一小段空白：走一段路、洗个澡，或者离开工作消息几分钟。','有想说的话，可以找一个信任的人聊聊。情绪长期低落或明显影响生活，可以寻求专业支持。']);
  }
  var lifestyle = previous.lifestyle.map(function (old) { return additional[old.key] || old; });
  return {combo:combo, notes:notes, lifestyle:lifestyle,
    safety:'如有便血、柏油样黑便或剧烈腹痛，请及时就医；若出血量大、晕厥或突发剧痛，应尽快到急诊。持续加重、明显影响生活，或非意愿体重下降，也值得尽早请专业人员评估。',
    closing:'观己不是寻找一个不够完美的自己。也可以记下那些已经让你吃得舒服、睡得踏实、心里自在的习惯。愿你知身体之所需，循生活之有序，养身亦养心。'};
};
