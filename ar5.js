/* grade 5 Arabic layer - data in ar5t.js and ar5d*.js */
(function(){
  var A = window.AR5DATA = window.AR5DATA || {};
  var T5 = window.AR5T = window.AR5T || {};
  window.AR5ADD = function(k, p){
    var o = A[k] = A[k] || {sec:[], q:[], cards:[]};
    if(p.sec) o.sec = o.sec.concat(p.sec);
    if(p.q) o.q = o.q.concat(p.q);
    if(p.cards) o.cards = o.cards.concat(p.cards);
    ['qonly','vocab','title'].forEach(function(f){ if(p[f]!==undefined) o[f] = p[f]; });
  };
  if(typeof CH==='undefined' || typeof genLessonHtml!=='function') return;
  var prevGen = genLessonHtml, prevQ = qlist, prevT = T, prevSec = secHtml;

  function ar(e){ return lang==='ar' && A[e] && CH[e] ? A[e] : null; }

  function cards(a){
    if(!a.cards || !a.cards.length) return '';
    return '<div dir="rtl">' + secHtml({h:'أسئلة للقراءة والمراجعة', gr:a.cards}) + '</div>';
  }

  var AR5TXT = [["In spring season:","فى فصل الربيع:"],["where the weather is warm, luffa dark seeds planted and start to sprout.","حيث يكون الطقس دافئًا، تُزرع بذور اللوف الداكنة وتبدأ فى الإنبات."],["In summer season:","فى فصل الصيف:"],["where the weather is hot, growth of the luffa plant increases where flowers produced then fruits appear containing new seeds.","حيث يكون الطقس حارًا، يزداد نمو نبات اللوف، فتظهر الأزهار ثم الثمار التى تحتوى على بذور جديدة."],["In autumn season:","فى فصل الخريف:"],["where the weather is slightly cold, luffa leaves wither and fruits start to dry out where it changed into brown color.","حيث يميل الطقس إلى البرودة، تذبل أوراق اللوف وتبدأ الثمار فى الجفاف ويتحول لونها إلى البنى."],["In winter season:","فى فصل الشتاء:"],["where the weather is extremely cold, luffa fruits dry out completely containing dark seed. (which can be planted in the new coming spring season).","حيث يكون الطقس شديد البرودة، تجف ثمار اللوف تمامًا وتحتوى على بذور داكنة يمكن زراعتها فى فصل الربيع القادم."],["The seed sprouts in summer","تنبت البذرة فى الصيف"],["The plant grows","ينمو النبات"],["Flowers bloom","تتفتح الأزهار"],["The green fruits grow","تنمو الثمار الخضراء"],["The red fruits containing new seeds which can be planted in the new coming season","الثمار الحمراء التى تحتوى على بذور جديدة يمكن زراعتها فى الموسم القادم"],["The plant completely withers and dies in winter","يذبل النبات تمامًا ويموت فى الشتاء"]].sort(function(a,b){return b[0].length-a[0].length;});
  function ar5txt(h){
    for(var i=0;i<AR5TXT.length;i++){ h = h.split(AR5TXT[i][0]).join(AR5TXT[i][1]); }
    return h;
  }

  genLessonHtml = function(e){
    var a = ar(e);
    if(!a) return prevGen(e);
    var en = CH[e];
    CH[e] = {
      sec: a.sec || [],
      q: a.q || en.q,
      vocab: a.vocab || [],
      qonly: en.qonly,
      partial: 0,
      ar5: 1
    };
    var out;
    try { out = prevGen(e); } finally { CH[e] = en; }
    var c = cards(a);
    if(c){
      var i = out.lastIndexOf('<div class="btns">');
      out = i < 0 ? out + c : out.slice(0, i) + c + out.slice(i);
    }
    if (lang === 'ar') return ar5txt(out).replace(/ dir="ltr"/g, ' dir="rtl"');
    return out;
  };

  secHtml = function(a){
    if(lang === 'ar' && a && a.h === undefined){
      var b = {}; for(var k in a) b[k] = a[k];
      b.h = '';
      return prevSec(b).replace('<h3></h3>', '');
    }
    return prevSec(a);
  };

  /* توزيع الإجابة الصحيحة على الاختيارات (مش دايمًا الأول) - ثابت لكل سؤال ومتوازن جوه كل درس */
  function a5h(s){ var x = 5381; for (var i = 0; i < s.length; i++) x = ((x << 5) + x + s.charCodeAt(i)) | 0; return (x >>> 0); }
  function a5mix(t, e, i){
    var o = t[1] || [], r = t[2];
    if (!o.length || typeof r !== 'number' || r < 0 || r >= o.length) return { o: o, r: r };
    var n = o.length, tgt = (a5h(e) + i) % n;
    if (tgt === r) return { o: o, r: r };
    var c = o.slice(), tmp = c[tgt]; c[tgt] = c[r]; c[r] = tmp;
    return { o: c, r: tgt };
  }
  qlist = function(e){
    var a = lang==='ar' && A[e] ? A[e] : null;
    if(!a || !a.q) return prevQ(e);
    return a.q.map(function(t, i){
      var m = a5mix(t, e, i);
      return {l:e, q:{en:t[0]}, opts:m.o.map(function(o){return {en:o};}), right:m.r, line:{en:t[3]||''}, page:''};
    });
  };


  var prevLH = lessonHtml;
  lessonHtml = function(e){
    var out = prevLH(e);
    if(lang !== 'ar' || !e || !e.g5) return out;
    out = out.replace(/<div class="card[^"]*"[^>]*>[\s\S]*?<\/div>/g, function(m){
      return /\u0642\u0631\u064a\u0628\u0627/.test(m) ? '' : m;
    });
    return out.replace(/<a[^>]*data-act="go:(f\d+-s)"[^>]*>[\s\S]*?<\/a>/g, function(m, k){
      return A[k] ? m : '';
    });
  };

  T = function(o){
    if(o && typeof o==='object' && lang==='ar' && o.en && T5[o.en]) return T5[o.en];
    return prevT(o);
  };


  /* --- Arabic text for the interactive simulations --- */
  window.AR5S = window.AR5S || function(s){
    var o = window.AR5SIM = window.AR5SIM || {};
    if(!s) return o;
    s.split('|').forEach(function(p){
      var i = p.indexOf('~');
      if(i > 0) o[p.slice(0, i)] = p.slice(i + 1);
    });
    return o;
  };
  function ar5h(s){
    var x = 5381;
    for(var i = 0; i < s.length; i++){ x = ((x << 5) + x + s.charCodeAt(i)) | 0; }
    return ((x >>> 0) & 0xFFFFFF).toString(36);
  }
  var AR5FRAG = [['Sunny or clear', '\u0645\u0634\u0645\u0633 \u0623\u0648 \u0635\u0627\u0641\u064d'], ['Cloudy', '\u063a\u0627\u0626\u0645']];
  var AR5GS = window.G5SIM;
  if(AR5GS){
    Object.keys(AR5GS).forEach(function(k){
      var orig = AR5GS[k];
      AR5GS[k] = function(state, isAr){
        var html = orig(state, isAr);
        if(!isAr || !html) return html;
        var M = window.AR5SIM || {};
        html = html.replace(/>([^<>]+)</g, function(m, t){
          var key = t.trim();
          if(!key) return m;
          var a = M[ar5h(key)];
          return a === undefined ? m : '>' + a + '<';
        });
        AR5FRAG.forEach(function(f){ html = html.split(f[0]).join(f[1]); });
        return html.replace(/role="status" dir="ltr"/g, 'role="status" dir="rtl"').replace(/<p dir="ltr">/g, '<p dir="rtl">');
      };
    });
  }
  if(typeof render==='function') setTimeout(function(){ try{ render(); }catch(e){} }, 0);
})();
