/* ==========================================================================
   原创卡通绘本风 SVG 插画库（零外部图片依赖，微信/平板高清矢量渲染）
   ========================================================================== */
(function (global) {
  'use strict';

  function wrap(inner, viewBox) {
    var vb = viewBox || '0 0 120 120';
    return '<svg viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">' + inner + '</svg>';
  }

  function colorBlob(fill, stroke, cheek) {
    /* Pure layered glossy 3D candy-drop fill — zero SVG <defs> ID collisions inside display:none / WeChat WebView */
    return wrap(
      '<path d="M60 12 C86 12 106 38 104 68 C102 96 82 108 60 108 C38 108 18 96 16 68 C14 38 34 12 60 12 Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="4.5"/>' +
      '<path d="M22 72 C24 94 40 104 60 104 C80 104 96 94 98 72 C92 86 78 94 60 94 C42 94 28 86 22 72 Z" fill="' + stroke + '" opacity="0.22"/>' +
      '<path d="M60 18 C80 18 94 36 92 56 C86 38 74 28 56 28 C38 28 28 40 26 56 C24 36 38 18 60 18 Z" fill="#FFFFFF" opacity="0.26"/>' +
      '<ellipse cx="42" cy="36" rx="11" ry="6.5" fill="#FFFFFF" opacity="0.62" transform="rotate(-25 42 36)"/>' +
      '<circle cx="44" cy="64" r="5.5" fill="#1E293B"/><circle cx="42.5" cy="62.2" r="2" fill="#FFF"/>' +
      '<circle cx="76" cy="64" r="5.5" fill="#1E293B"/><circle cx="74.5" cy="62.2" r="2" fill="#FFF"/>' +
      '<circle cx="34" cy="73" r="6" fill="' + cheek + '" opacity="0.68"/>' +
      '<circle cx="86" cy="73" r="6" fill="' + cheek + '" opacity="0.68"/>' +
      '<path d="M49 76 Q60 88 71 76" fill="none" stroke="#1E293B" stroke-width="4.2" stroke-linecap="round"/>'
    );
  }

  function numberCard(num, bg, border) {
    var dots = '';
    var positions = {
      1: [[60, 95]],
      2: [[44, 95], [76, 95]],
      3: [[32, 95], [60, 95], [88, 95]],
      4: [[24, 95], [48, 95], [72, 95], [96, 95]],
      5: [[19, 95], [39.5, 95], [60, 95], [80.5, 95], [101, 95]]
    };
    var pts = positions[num] || [];
    for (var i = 0; i < pts.length; i++) {
      var x = pts[i][0], y = pts[i][1];
      dots += '<circle cx="' + x + '" cy="' + y + '" r="8" fill="#FDE047" stroke="#D97706" stroke-width="2.5"/>' +
              '<circle cx="' + (x - 2.2) + '" cy="' + (y - 2.2) + '" r="2.4" fill="#FFFFFF"/>';
    }
    return wrap(
      '<rect x="10" y="12" width="100" height="100" rx="26" fill="' + border + '"/>' +
      '<rect x="10" y="6" width="100" height="100" rx="26" fill="' + bg + '" stroke="' + border + '" stroke-width="4.5"/>' +
      '<rect x="18" y="13" width="84" height="24" rx="12" fill="#FFFFFF" opacity="0.24"/>' +
      '<text x="60" y="68" text-anchor="middle" font-size="56" font-weight="900" fill="#FFFFFF" stroke="' + border + '" stroke-width="4" paint-order="stroke" font-family="Nunito, PingFang SC, Arial Rounded MT Bold, sans-serif">' + num + '</text>' +
      dots
    );
  }

  function phonicsBadge(letter, _unused, bg, border) {
    return wrap(
      '<rect x="8" y="12" width="104" height="102" rx="28" fill="' + border + '"/>' +
      '<rect x="8" y="6" width="104" height="100" rx="28" fill="' + bg + '" stroke="' + border + '" stroke-width="4.5"/>' +
      '<rect x="16" y="13" width="88" height="24" rx="12" fill="#FFFFFF" opacity="0.24"/>' +
      '<circle cx="92" cy="26" r="5" fill="#FFFFFF" opacity="0.5"/>' +
      '<circle cx="80" cy="22" r="2.8" fill="#FFFFFF" opacity="0.55"/>' +
      '<text x="45" y="77" text-anchor="middle" font-size="58" font-weight="900" fill="#FFFFFF" stroke="' + border + '" stroke-width="4" paint-order="stroke" font-family="Nunito, Arial Rounded MT Bold, PingFang SC, sans-serif">' + letter + '</text>' +
      '<text x="86" y="77" text-anchor="middle" font-size="38" font-weight="900" fill="#FFFBEB" stroke="' + border + '" stroke-width="2.5" paint-order="stroke" font-family="Nunito, Arial Rounded MT Bold, PingFang SC, sans-serif">' + letter.toLowerCase() + '</text>' +
      '<rect x="30" y="88" width="60" height="7" rx="3.5" fill="#FFFFFF" opacity="0.32"/>'
    );
  }

  var ART = {
    /* ==================== MASCOTS & HEROES ==================== */
    'rex': wrap(
      '<ellipse cx="60" cy="108" rx="34" ry="8" fill="#0F172A" opacity="0.1"/>' +
      '<path d="M24 84 Q10 74 16 64 Q24 72 34 74 Z" fill="#22C55E" stroke="#15803D" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M36 96 C32 66 42 42 64 42 C86 42 96 62 92 94 C88 106 40 106 36 96 Z" fill="#4ADE80" stroke="#15803D" stroke-width="4"/>' +
      '<ellipse cx="68" cy="84" rx="18" ry="16" fill="#FEF08A"/>' +
      '<path d="M40 34 C40 16 88 14 96 34 C102 48 92 60 72 60 L48 60 C38 60 36 48 40 34 Z" fill="#4ADE80" stroke="#15803D" stroke-width="4"/>' +
      '<path d="M44 20 L52 10 L58 19 L68 10 L74 19" fill="#F97316" stroke="#C2410C" stroke-width="3" stroke-linejoin="round"/>' +
      '<circle cx="62" cy="36" r="6" fill="#1E293B"/><circle cx="60" cy="34" r="2.2" fill="#FFF"/>' +
      '<circle cx="84" cy="36" r="5" fill="#1E293B"/><circle cx="82.5" cy="34.5" r="1.8" fill="#FFF"/>' +
      '<circle cx="53" cy="45" r="5" fill="#FB7185" opacity="0.5"/>' +
      '<path d="M64 49 Q76 56 88 47" fill="none" stroke="#15803D" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path d="M78 52 L81 56 L84 51" fill="#FFFFFF"/>' +
      '<rect x="44" y="96" width="14" height="12" rx="6" fill="#22C55E" stroke="#15803D" stroke-width="3.5"/>' +
      '<rect x="72" y="96" width="14" height="12" rx="6" fill="#22C55E" stroke="#15803D" stroke-width="3.5"/>' +
      '<path d="M36 68 Q26 74 34 80" fill="none" stroke="#15803D" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M90 68 Q102 74 92 80" fill="none" stroke="#15803D" stroke-width="4" stroke-linecap="round"/>'
    ),

    'luna': wrap(
      '<ellipse cx="60" cy="108" rx="34" ry="8" fill="#0F172A" opacity="0.1"/>' +
      '<path d="M22 76 Q8 58 26 52 Q20 66 36 74 Z" fill="#F472B6" stroke="#DB2777" stroke-width="3"/>' +
      '<path d="M24 82 Q12 72 28 66 Q24 76 38 82 Z" fill="#C084FC" stroke="#9333EA" stroke-width="2.5"/>' +
      '<ellipse cx="62" cy="82" rx="28" ry="22" fill="#FFFFFF" stroke="#E879F9" stroke-width="4"/>' +
      '<path d="M40 50 C40 24 84 24 84 50 C84 66 74 72 62 72 C50 72 40 66 40 50 Z" fill="#FFFFFF" stroke="#E879F9" stroke-width="4"/>' +
      '<polygon points="62,6 54,30 70,30" fill="#FDE047" stroke="#D97706" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M44 30 L34 16 L52 24 Z" fill="#FBCFE8" stroke="#EC4899" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M80 30 L90 16 L72 24 Z" fill="#FBCFE8" stroke="#EC4899" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M44 34 Q62 22 78 36 Q66 40 52 38 Z" fill="#F472B6"/>' +
      '<circle cx="51" cy="50" r="5" fill="#1E293B"/><circle cx="49.5" cy="48.2" r="2" fill="#FFF"/>' +
      '<circle cx="73" cy="50" r="5" fill="#1E293B"/><circle cx="71.5" cy="48.2" r="2" fill="#FFF"/>' +
      '<circle cx="44" cy="57" r="5" fill="#F9A8D4" opacity="0.7"/>' +
      '<circle cx="80" cy="57" r="5" fill="#F9A8D4" opacity="0.7"/>' +
      '<path d="M55 60 Q62 67 69 60" fill="none" stroke="#DB2777" stroke-width="3.2" stroke-linecap="round"/>' +
      '<rect x="44" y="96" width="12" height="12" rx="6" fill="#FBCFE8" stroke="#EC4899" stroke-width="3"/>' +
      '<rect x="68" y="96" width="12" height="12" rx="6" fill="#FBCFE8" stroke="#EC4899" stroke-width="3"/>' +
      '<text x="94" y="28" font-size="16">✨</text>'
    ),

    'boy-hero': wrap(
      '<circle cx="60" cy="60" r="54" fill="#E0F2FE" stroke="#38BDF8" stroke-width="4"/>' +
      /* Boy Leo */
      '<circle cx="46" cy="58" r="24" fill="#FDE6C4" stroke="#D97706" stroke-width="3"/>' +
      '<path d="M22 52 C24 28 68 28 70 52 Z" fill="#0284C7" stroke="#0369A1" stroke-width="3"/>' +
      '<path d="M18 52 L76 52 L72 46 L22 46 Z" fill="#38BDF8" stroke="#0369A1" stroke-width="2.5"/>' +
      '<circle cx="38" cy="59" r="3.8" fill="#1E293B"/><circle cx="54" cy="59" r="3.8" fill="#1E293B"/>' +
      '<circle cx="32" cy="65" r="4" fill="#FDA4AF" opacity="0.65"/><circle cx="60" cy="65" r="4" fill="#FDA4AF" opacity="0.65"/>' +
      '<path d="M40 69 Q46 76 52 69" fill="none" stroke="#9A3412" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M26 84 C26 76 66 76 66 84 L68 106 L24 106 Z" fill="#0EA5E9" stroke="#0369A1" stroke-width="3"/>' +
      '<polygon points="46,84 49,91 56,91 50,95 52,102 46,98 40,102 42,95 36,91 43,91" fill="#FDE047"/>' +
      /* Mini Dino Rex peeking on right */
      '<path d="M72 72 C72 54 102 54 102 74 C102 90 96 104 82 104 C72 104 70 90 72 72 Z" fill="#4ADE80" stroke="#15803D" stroke-width="3"/>' +
      '<path d="M78 55 L83 47 L88 55 L94 49 L97 58" fill="#F97316" stroke="#C2410C" stroke-width="2"/>' +
      '<circle cx="84" cy="69" r="3.5" fill="#1E293B"/><circle cx="95" cy="69" r="3" fill="#1E293B"/>' +
      '<path d="M84 78 Q90 83 96 78" fill="none" stroke="#15803D" stroke-width="2.5" stroke-linecap="round"/>'
    ),

    'girl-hero': wrap(
      '<circle cx="60" cy="60" r="54" fill="#FCE7F3" stroke="#F472B6" stroke-width="4"/>' +
      /* Girl Mia */
      '<circle cx="24" cy="54" r="11" fill="#78350F"/><circle cx="68" cy="54" r="11" fill="#78350F"/>' +
      '<circle cx="46" cy="58" r="24" fill="#FDE6C4" stroke="#D97706" stroke-width="3"/>' +
      '<path d="M22 54 C24 30 68 30 70 54 Q58 44 46 48 Q34 44 22 54 Z" fill="#78350F"/>' +
      '<polygon points="34,36 40,22 46,32 52,22 58,36" fill="#FDE047" stroke="#D97706" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<circle cx="38" cy="60" r="3.8" fill="#1E293B"/><circle cx="54" cy="60" r="3.8" fill="#1E293B"/>' +
      '<circle cx="32" cy="66" r="4.2" fill="#F9A8D4" opacity="0.8"/><circle cx="60" cy="66" r="4.2" fill="#F9A8D4" opacity="0.8"/>' +
      '<path d="M40 70 Q46 76 52 70" fill="none" stroke="#BE185D" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M26 84 C26 76 66 76 66 84 L70 106 L22 106 Z" fill="#EC4899" stroke="#BE185D" stroke-width="3"/>' +
      '<circle cx="46" cy="94" r="6" fill="#FDE047"/>' +
      /* Mini Unicorn Luna peeking on right */
      '<path d="M72 74 C72 56 102 56 102 74 C102 90 96 104 86 104 C74 104 72 90 72 74 Z" fill="#FFFFFF" stroke="#E879F9" stroke-width="3"/>' +
      '<polygon points="87,40 82,58 92,58" fill="#FDE047" stroke="#D97706" stroke-width="2"/>' +
      '<path d="M75 62 Q87 54 98 64" fill="#F472B6"/>' +
      '<circle cx="82" cy="72" r="3.2" fill="#1E293B"/><circle cx="94" cy="72" r="3.2" fill="#1E293B"/>' +
      '<path d="M84 80 Q88 84 92 80" fill="none" stroke="#DB2777" stroke-width="2.5" stroke-linecap="round"/>'
    ),

    /* ==================== COLORS ==================== */
    'red': colorBlob('#EF4444', '#B91C1C', '#FCA5A5'),
    'blue': colorBlob('#38BDF8', '#0284C7', '#BAE6FD'),
    'yellow': colorBlob('#FACC15', '#CA8A04', '#FDE047'),
    'green': colorBlob('#22C55E', '#15803D', '#86EFAC'),
    'orange': colorBlob('#FB923C', '#C2410C', '#FED7AA'),
    'purple': colorBlob('#A855F7', '#7E22CE', '#E9D5FF'),
    'pink': colorBlob('#F472B6', '#BE185D', '#FBCFE8'),

    /* ==================== NUMBERS 1-5 & COUNT TOKENS ==================== */
    'one': numberCard(1, '#38BDF8', '#0284C7'),
    'two': numberCard(2, '#34D399', '#059669'),
    'three': numberCard(3, '#FB923C', '#C2410C'),
    'four': numberCard(4, '#A855F7', '#7E22CE'),
    'five': numberCard(5, '#F472B6', '#BE185D'),

    'dino-egg': wrap(
      '<path d="M60 14 C86 14 98 54 94 82 C90 102 78 108 60 108 C42 108 30 102 26 82 C22 54 34 14 60 14 Z" fill="#DCFCE7" stroke="#16A34A" stroke-width="4.5"/>' +
      '<circle cx="46" cy="54" r="10" fill="#4ADE80"/><circle cx="76" cy="70" r="12" fill="#22C55E"/><circle cx="52" cy="86" r="8" fill="#86EFAC"/>' +
      '<ellipse cx="46" cy="34" rx="7" ry="4" fill="#FFF" opacity="0.8" transform="rotate(-25 46 34)"/>'
    ),

    'magic-star': wrap(
      '<polygon points="60,10 74,42 108,46 82,70 89,104 60,87 31,104 38,70 12,46 46,42" fill="#FDE047" stroke="#D97706" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<circle cx="50" cy="58" r="4" fill="#1E293B"/><circle cx="70" cy="58" r="4" fill="#1E293B"/>' +
      '<path d="M53 68 Q60 75 67 68" fill="none" stroke="#92400E" stroke-width="3.2" stroke-linecap="round"/>' +
      '<circle cx="42" cy="64" r="4.5" fill="#F472B6" opacity="0.6"/><circle cx="78" cy="64" r="4.5" fill="#F472B6" opacity="0.6"/>'
    ),

    /* ==================== FRUITS ==================== */
    'apple': wrap(
      '<path d="M60 30 Q62 12 72 10" fill="none" stroke="#78350F" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M62 24 Q82 12 88 26 Q72 34 62 24 Z" fill="#22C55E" stroke="#15803D" stroke-width="3"/>' +
      '<path d="M60 34 C38 24 18 42 22 70 C26 98 44 108 60 100 C76 108 94 98 98 70 C102 42 82 24 60 34 Z" fill="#EF4444" stroke="#B91C1C" stroke-width="4"/>' +
      '<ellipse cx="38" cy="52" rx="7" ry="12" fill="#FFFFFF" opacity="0.35" transform="rotate(18 38 52)"/>' +
      '<circle cx="48" cy="68" r="4.5" fill="#1E293B"/><circle cx="72" cy="68" r="4.5" fill="#1E293B"/>' +
      '<path d="M53 78 Q60 85 67 78" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>'
    ),

    'banana': wrap(
      '<path d="M24 88 C36 106 82 104 98 66 C106 46 100 26 90 18 C84 14 78 20 82 28 C88 44 76 74 44 78 C32 80 22 78 24 88 Z" fill="#FACC15" stroke="#CA8A04" stroke-width="4" stroke-linejoin="round"/>' +
      '<rect x="86" y="12" width="10" height="10" rx="3" fill="#78350F" transform="rotate(22 91 17)"/>' +
      '<path d="M40 84 C64 84 82 68 88 46" fill="none" stroke="#FEF08A" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="64" cy="74" r="3.8" fill="#1E293B"/><circle cx="77" cy="64" r="3.8" fill="#1E293B"/>' +
      '<path d="M68 78 Q75 81 79 73" fill="none" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>'
    ),

    'orange-fruit': wrap(
      '<circle cx="60" cy="66" r="40" fill="#FB923C" stroke="#C2410C" stroke-width="4.5"/>' +
      '<path d="M60 26 Q62 14 70 12" fill="none" stroke="#78350F" stroke-width="4.5" stroke-linecap="round"/>' +
      '<path d="M60 26 Q78 14 86 26 Q72 34 60 26 Z" fill="#22C55E" stroke="#15803D" stroke-width="3"/>' +
      '<circle cx="38" cy="52" r="3" fill="#FED7AA"/><circle cx="82" cy="50" r="3" fill="#FED7AA"/><circle cx="78" cy="84" r="3" fill="#FED7AA"/>' +
      '<circle cx="48" cy="66" r="4.5" fill="#1E293B"/><circle cx="72" cy="66" r="4.5" fill="#1E293B"/>' +
      '<path d="M53 76 Q60 83 67 76" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>'
    ),

    'grape': wrap(
      '<path d="M60 26 Q64 12 76 12" fill="none" stroke="#78350F" stroke-width="4.5" stroke-linecap="round"/>' +
      '<path d="M58 24 Q40 12 34 26 Q48 34 58 24 Z" fill="#22C55E" stroke="#15803D" stroke-width="3"/>' +
      '<g fill="#A855F7" stroke="#6B21A8" stroke-width="3.5">' +
      '<circle cx="44" cy="44" r="14"/><circle cx="60" cy="42" r="14"/><circle cx="76" cy="44" r="14"/>' +
      '<circle cx="48" cy="62" r="14"/><circle cx="72" cy="62" r="14"/>' +
      '<circle cx="60" cy="78" r="14"/><circle cx="60" cy="95" r="12"/>' +
      '</g>' +
      '<circle cx="40" cy="39" r="3.5" fill="#F3E8FF"/><circle cx="56" cy="37" r="3.5" fill="#F3E8FF"/><circle cx="72" cy="39" r="3.5" fill="#F3E8FF"/>'
    ),

    'strawberry': wrap(
      '<path d="M36 32 Q60 18 84 32 Q74 44 60 36 Q46 44 36 32 Z" fill="#22C55E" stroke="#15803D" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M60 32 C34 30 22 50 32 76 C40 96 52 108 60 108 C68 108 80 96 88 76 C98 50 86 30 60 32 Z" fill="#F43F5E" stroke="#BE123C" stroke-width="4"/>' +
      '<g fill="#FEF08A"><ellipse cx="44" cy="54" rx="2.5" ry="4"/><ellipse cx="76" cy="54" rx="2.5" ry="4"/><ellipse cx="48" cy="84" rx="2.5" ry="4"/><ellipse cx="72" cy="84" rx="2.5" ry="4"/><ellipse cx="60" cy="94" rx="2.5" ry="4"/></g>' +
      '<circle cx="50" cy="64" r="4" fill="#1E293B"/><circle cx="70" cy="64" r="4" fill="#1E293B"/>' +
      '<path d="M55 72 Q60 77 65 72" fill="none" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>'
    ),

    'watermelon': wrap(
      '<path d="M14 48 A48 48 0 0 0 106 48 Z" fill="#16A34A" stroke="#14532D" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M22 48 A40 40 0 0 0 98 48 Z" fill="#DCFCE7"/>' +
      '<path d="M27 48 A35 35 0 0 0 93 48 Z" fill="#FB7185" stroke="#E11D48" stroke-width="2.5"/>' +
      '<ellipse cx="44" cy="60" rx="3" ry="5" fill="#1E293B" transform="rotate(15 44 60)"/>' +
      '<ellipse cx="60" cy="66" rx="3" ry="5" fill="#1E293B"/>' +
      '<ellipse cx="76" cy="60" rx="3" ry="5" fill="#1E293B" transform="rotate(-15 76 60)"/>'
    ),

    /* ==================== BOY VEHICLES (LEVEL 4 BOY) ==================== */
    'car': wrap(
      '<path d="M18 76 L24 52 C28 40 40 36 60 36 C80 36 90 42 94 54 L104 60 C108 64 108 76 102 82 L18 82 C12 82 12 76 18 76 Z" fill="#EF4444" stroke="#991B1B" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M34 54 L40 42 L60 42 L60 54 Z" fill="#BAE6FD" stroke="#0369A1" stroke-width="2.5"/>' +
      '<path d="M66 54 L66 42 L82 42 L88 54 Z" fill="#BAE6FD" stroke="#0369A1" stroke-width="2.5"/>' +
      '<circle cx="99" cy="68" r="5" fill="#FDE047"/>' +
      '<circle cx="36" cy="84" r="14" fill="#334155" stroke="#0F172A" stroke-width="4"/><circle cx="36" cy="84" r="6" fill="#CBD5E1"/>' +
      '<circle cx="84" cy="84" r="14" fill="#334155" stroke="#0F172A" stroke-width="4"/><circle cx="84" cy="84" r="6" fill="#CBD5E1"/>'
    ),

    'bus': wrap(
      '<rect x="14" y="30" width="92" height="54" rx="14" fill="#FACC15" stroke="#CA8A04" stroke-width="4"/>' +
      '<rect x="22" y="40" width="20" height="20" rx="5" fill="#E0F2FE" stroke="#0284C7" stroke-width="2.5"/>' +
      '<rect x="48" y="40" width="20" height="20" rx="5" fill="#E0F2FE" stroke="#0284C7" stroke-width="2.5"/>' +
      '<rect x="74" y="40" width="24" height="20" rx="5" fill="#E0F2FE" stroke="#0284C7" stroke-width="2.5"/>' +
      '<rect x="14" y="66" width="92" height="6" fill="#F97316"/>' +
      '<circle cx="34" cy="86" r="12" fill="#334155" stroke="#0F172A" stroke-width="3.5"/><circle cx="34" cy="86" r="5" fill="#E2E8F0"/>' +
      '<circle cx="84" cy="86" r="12" fill="#334155" stroke="#0F172A" stroke-width="3.5"/><circle cx="84" cy="86" r="5" fill="#E2E8F0"/>'
    ),

    'train': wrap(
      '<rect x="22" y="44" width="66" height="40" rx="10" fill="#3B82F6" stroke="#1D4ED8" stroke-width="4"/>' +
      '<rect x="64" y="26" width="26" height="24" rx="6" fill="#EF4444" stroke="#B91C1C" stroke-width="3.5"/>' +
      '<rect x="30" y="24" width="14" height="20" rx="4" fill="#334155"/>' +
      '<circle cx="34" cy="15" r="7" fill="#E2E8F0"/><circle cx="46" cy="12" r="5" fill="#F1F5F9"/>' +
      '<rect x="70" y="32" width="14" height="12" rx="3" fill="#BAE6FD"/>' +
      '<polygon points="22,68 10,84 22,84" fill="#FACC15" stroke="#CA8A04" stroke-width="3"/>' +
      '<circle cx="36" cy="88" r="11" fill="#FACC15" stroke="#B45309" stroke-width="3.5"/>' +
      '<circle cx="60" cy="88" r="11" fill="#FACC15" stroke="#B45309" stroke-width="3.5"/>' +
      '<circle cx="82" cy="88" r="11" fill="#FACC15" stroke="#B45309" stroke-width="3.5"/>'
    ),

    'plane': wrap(
      '<path d="M16 62 L44 54 L60 22 L72 22 L66 52 L98 48 C108 48 110 62 98 64 L66 66 L72 94 L60 94 L44 68 L18 72 L12 58 Z" fill="#38BDF8" stroke="#0369A1" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="82" cy="56" r="5" fill="#FEF08A"/><circle cx="68" cy="57" r="4" fill="#FFFFFF"/><circle cx="54" cy="58" r="4" fill="#FFFFFF"/>'
    ),

    'rocket': wrap(
      '<path d="M46 90 Q60 116 74 90 Z" fill="#F97316"/><path d="M52 90 Q60 108 68 90 Z" fill="#FDE047"/>' +
      '<path d="M36 74 L22 92 L40 88 Z" fill="#EF4444" stroke="#991B1B" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M84 74 L98 92 L80 88 Z" fill="#EF4444" stroke="#991B1B" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M60 10 C78 24 84 54 80 88 L40 88 C36 54 42 24 60 10 Z" fill="#F8FAFC" stroke="#0284C7" stroke-width="4"/>' +
      '<path d="M46 28 C52 16 68 16 74 28 Z" fill="#EF4444"/>' +
      '<circle cx="60" cy="52" r="13" fill="#38BDF8" stroke="#0369A1" stroke-width="3.5"/>' +
      '<circle cx="56" cy="48" r="4" fill="#FFFFFF" opacity="0.75"/>'
    ),

    'firetruck': wrap(
      '<rect x="14" y="38" width="92" height="46" rx="10" fill="#DC2626" stroke="#991B1B" stroke-width="4"/>' +
      '<rect x="74" y="46" width="24" height="18" rx="4" fill="#BAE6FD" stroke="#0369A1" stroke-width="2.5"/>' +
      '<rect x="20" y="28" width="54" height="10" rx="4" fill="#FDE047" stroke="#CA8A04" stroke-width="2.5"/>' +
      '<circle cx="86" cy="33" r="6" fill="#38BDF8" stroke="#0284C7" stroke-width="2.5"/>' +
      '<rect x="24" y="54" width="40" height="8" rx="3" fill="#FFFFFF"/>' +
      '<circle cx="34" cy="86" r="12" fill="#334155" stroke="#0F172A" stroke-width="3.5"/><circle cx="34" cy="86" r="5" fill="#FDE047"/>' +
      '<circle cx="84" cy="86" r="12" fill="#334155" stroke="#0F172A" stroke-width="3.5"/><circle cx="84" cy="86" r="5" fill="#FDE047"/>'
    ),

    /* ==================== GIRL MAGIC GARDEN (LEVEL 4 GIRL) ==================== */
    'flower': wrap(
      '<path d="M60 70 L60 108" stroke="#16A34A" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M60 92 Q78 80 86 92 Q74 102 60 92 Z" fill="#4ADE80" stroke="#15803D" stroke-width="3"/>' +
      '<g fill="#F472B6" stroke="#DB2777" stroke-width="3.5">' +
      '<circle cx="60" cy="28" r="16"/><circle cx="84" cy="44" r="16"/><circle cx="76" cy="70" r="16"/>' +
      '<circle cx="44" cy="70" r="16"/><circle cx="36" cy="44" r="16"/>' +
      '</g>' +
      '<circle cx="60" cy="52" r="17" fill="#FDE047" stroke="#D97706" stroke-width="3.5"/>' +
      '<circle cx="54" cy="50" r="3" fill="#1E293B"/><circle cx="66" cy="50" r="3" fill="#1E293B"/>' +
      '<path d="M55 57 Q60 62 65 57" fill="none" stroke="#92400E" stroke-width="2.8" stroke-linecap="round"/>'
    ),

    'butterfly': wrap(
      '<ellipse cx="36" cy="46" rx="24" ry="20" fill="#F472B6" stroke="#BE185D" stroke-width="3.5" transform="rotate(-18 36 46)"/>' +
      '<ellipse cx="84" cy="46" rx="24" ry="20" fill="#F472B6" stroke="#BE185D" stroke-width="3.5" transform="rotate(18 84 46)"/>' +
      '<ellipse cx="40" cy="76" rx="18" ry="15" fill="#C084FC" stroke="#7E22CE" stroke-width="3.5" transform="rotate(16 40 76)"/>' +
      '<ellipse cx="80" cy="76" rx="18" ry="15" fill="#C084FC" stroke="#7E22CE" stroke-width="3.5" transform="rotate(-16 80 76)"/>' +
      '<circle cx="34" cy="44" r="7" fill="#FDE047"/><circle cx="86" cy="44" r="7" fill="#FDE047"/>' +
      '<rect x="54" y="34" width="12" height="58" rx="6" fill="#4C1D95"/>' +
      '<path d="M56 36 Q48 18 40 22" fill="none" stroke="#4C1D95" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path d="M64 36 Q72 18 80 22" fill="none" stroke="#4C1D95" stroke-width="3.5" stroke-linecap="round"/>'
    ),

    'rainbow': wrap(
      '<path d="M14 86 A46 46 0 0 1 106 86" fill="none" stroke="#EF4444" stroke-width="11" stroke-linecap="round"/>' +
      '<path d="M24 86 A36 36 0 0 1 96 86" fill="none" stroke="#FACC15" stroke-width="11" stroke-linecap="round"/>' +
      '<path d="M34 86 A26 26 0 0 1 86 86" fill="none" stroke="#34D399" stroke-width="11" stroke-linecap="round"/>' +
      '<path d="M44 86 A16 16 0 0 1 76 86" fill="none" stroke="#38BDF8" stroke-width="11" stroke-linecap="round"/>' +
      '<g fill="#FFFFFF" stroke="#BAE6FD" stroke-width="3">' +
      '<circle cx="22" cy="88" r="14"/><circle cx="34" cy="92" r="11"/>' +
      '<circle cx="98" cy="88" r="14"/><circle cx="86" cy="92" r="11"/>' +
      '</g>'
    ),

    'crown': wrap(
      '<path d="M18 86 L14 38 L40 56 L60 22 L80 56 L106 38 L102 86 Z" fill="#FACC15" stroke="#B45309" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<rect x="18" y="84" width="84" height="14" rx="7" fill="#F59E0B" stroke="#B45309" stroke-width="4"/>' +
      '<circle cx="60" cy="64" r="9" fill="#EC4899" stroke="#FFFFFF" stroke-width="3"/>' +
      '<circle cx="34" cy="70" r="6" fill="#38BDF8" stroke="#FFFFFF" stroke-width="2.5"/>' +
      '<circle cx="86" cy="70" r="6" fill="#A855F7" stroke="#FFFFFF" stroke-width="2.5"/>' +
      '<circle cx="60" cy="20" r="6" fill="#FEF08A" stroke="#D97706" stroke-width="2.5"/>'
    ),

    'dress': wrap(
      '<path d="M42 20 L78 20 L72 48 L98 98 C82 108 38 108 22 98 L48 48 Z" fill="#F472B6" stroke="#BE185D" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M42 20 Q60 34 78 20" fill="#FCE7F3" stroke="#BE185D" stroke-width="3"/>' +
      '<rect x="44" y="45" width="32" height="10" rx="5" fill="#FDE047" stroke="#D97706" stroke-width="2.5"/>' +
      '<circle cx="60" cy="50" r="6" fill="#EC4899"/>' +
      '<path d="M36 86 Q60 96 84 86" fill="none" stroke="#FBCFE8" stroke-width="4" stroke-linecap="round"/>'
    ),

    'castle': wrap(
      '<rect x="26" y="46" width="68" height="58" rx="6" fill="#FCE7F3" stroke="#EC4899" stroke-width="4"/>' +
      '<rect x="16" y="34" width="22" height="70" rx="4" fill="#FBCFE8" stroke="#EC4899" stroke-width="3.5"/>' +
      '<rect x="82" y="34" width="22" height="70" rx="4" fill="#FBCFE8" stroke="#EC4899" stroke-width="3.5"/>' +
      '<polygon points="27,12 12,36 42,36" fill="#A855F7" stroke="#7E22CE" stroke-width="3" stroke-linejoin="round"/>' +
      '<polygon points="93,12 78,36 108,36" fill="#A855F7" stroke="#7E22CE" stroke-width="3" stroke-linejoin="round"/>' +
      '<polygon points="60,18 42,46 78,46" fill="#EC4899" stroke="#BE185D" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M48 104 L48 76 A12 12 0 0 1 72 76 L72 104 Z" fill="#FDE047" stroke="#D97706" stroke-width="3.5"/>'
    ),

    /* ==================== ANIMALS (LEVEL 5) ==================== */
    'cat': wrap(
      '<polygon points="26,52 24,18 52,36" fill="#FDBA74" stroke="#C2410C" stroke-width="4" stroke-linejoin="round"/>' +
      '<polygon points="94,52 96,18 68,36" fill="#FDBA74" stroke="#C2410C" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="60" cy="64" r="36" fill="#FED7AA" stroke="#C2410C" stroke-width="4"/>' +
      '<circle cx="46" cy="60" r="5" fill="#1E293B"/><circle cx="74" cy="60" r="5" fill="#1E293B"/>' +
      '<polygon points="55,68 65,68 60,74" fill="#F43F5E"/>' +
      '<path d="M52 78 Q60 84 68 78" fill="none" stroke="#9A3412" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="16" y1="64" x2="34" y2="66" stroke="#9A3412" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="16" y1="74" x2="34" y2="72" stroke="#9A3412" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="104" y1="64" x2="86" y2="66" stroke="#9A3412" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="104" y1="74" x2="86" y2="72" stroke="#9A3412" stroke-width="3" stroke-linecap="round"/>'
    ),

    'dog': wrap(
      '<ellipse cx="24" cy="62" rx="14" ry="26" fill="#92400E" stroke="#78350F" stroke-width="3.5" transform="rotate(14 24 62)"/>' +
      '<ellipse cx="96" cy="62" rx="14" ry="26" fill="#92400E" stroke="#78350F" stroke-width="3.5" transform="rotate(-14 96 62)"/>' +
      '<circle cx="60" cy="62" r="35" fill="#FDE68A" stroke="#B45309" stroke-width="4"/>' +
      '<ellipse cx="60" cy="74" rx="16" ry="12" fill="#FFFBEB"/>' +
      '<circle cx="46" cy="56" r="5" fill="#1E293B"/><circle cx="74" cy="56" r="5" fill="#1E293B"/>' +
      '<ellipse cx="60" cy="68" rx="7" ry="5" fill="#1E293B"/>' +
      '<path d="M56 76 Q60 88 64 76" fill="#FB7185" stroke="#BE123C" stroke-width="2.5"/>'
    ),

    'duck': wrap(
      '<ellipse cx="62" cy="76" rx="34" ry="26" fill="#FACC15" stroke="#CA8A04" stroke-width="4"/>' +
      '<circle cx="48" cy="44" r="24" fill="#FDE047" stroke="#CA8A04" stroke-width="4"/>' +
      '<ellipse cx="22" cy="48" rx="13" ry="7" fill="#F97316" stroke="#C2410C" stroke-width="3"/>' +
      '<circle cx="42" cy="39" r="4.5" fill="#1E293B"/><circle cx="40.5" cy="37.5" r="1.6" fill="#FFF"/>' +
      '<path d="M56 74 Q74 64 84 78 Q70 88 56 74 Z" fill="#FDE047" stroke="#CA8A04" stroke-width="3"/>'
    ),

    'rabbit': wrap(
      '<ellipse cx="44" cy="28" rx="10" ry="24" fill="#FFFFFF" stroke="#EC4899" stroke-width="3.5"/>' +
      '<ellipse cx="44" cy="28" rx="5" ry="15" fill="#FBCFE8"/>' +
      '<ellipse cx="76" cy="28" rx="10" ry="24" fill="#FFFFFF" stroke="#EC4899" stroke-width="3.5"/>' +
      '<ellipse cx="76" cy="28" rx="5" ry="15" fill="#FBCFE8"/>' +
      '<circle cx="60" cy="70" r="34" fill="#FFFFFF" stroke="#EC4899" stroke-width="4"/>' +
      '<circle cx="47" cy="66" r="5" fill="#1E293B"/><circle cx="73" cy="66" r="5" fill="#1E293B"/>' +
      '<circle cx="38" cy="75" r="6" fill="#F9A8D4" opacity="0.65"/><circle cx="82" cy="75" r="6" fill="#F9A8D4" opacity="0.65"/>' +
      '<ellipse cx="60" cy="74" rx="5" ry="3.5" fill="#F472B6"/>' +
      '<path d="M54 81 Q60 86 66 81" fill="none" stroke="#9D174D" stroke-width="3" stroke-linecap="round"/>'
    ),

    'elephant': wrap(
      '<circle cx="24" cy="58" r="22" fill="#93C5FD" stroke="#2563EB" stroke-width="4"/>' +
      '<circle cx="96" cy="58" r="22" fill="#93C5FD" stroke="#2563EB" stroke-width="4"/>' +
      '<circle cx="60" cy="58" r="32" fill="#BFDBFE" stroke="#2563EB" stroke-width="4"/>' +
      '<path d="M54 68 C54 90 62 104 76 100 C82 98 80 90 72 90 C66 90 66 80 66 68" fill="#BFDBFE" stroke="#2563EB" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="48" cy="54" r="4.8" fill="#1E293B"/><circle cx="72" cy="54" r="4.8" fill="#1E293B"/>' +
      '<circle cx="40" cy="63" r="5" fill="#F9A8D4" opacity="0.6"/><circle cx="80" cy="63" r="5" fill="#F9A8D4" opacity="0.6"/>'
    ),

    'bear': wrap(
      '<circle cx="30" cy="34" r="14" fill="#B45309" stroke="#78350F" stroke-width="4"/>' +
      '<circle cx="90" cy="34" r="14" fill="#B45309" stroke="#78350F" stroke-width="4"/>' +
      '<circle cx="30" cy="34" r="6" fill="#FDE68A"/><circle cx="90" cy="34" r="6" fill="#FDE68A"/>' +
      '<circle cx="60" cy="64" r="36" fill="#D97706" stroke="#78350F" stroke-width="4"/>' +
      '<ellipse cx="60" cy="74" rx="16" ry="13" fill="#FEF3C7"/>' +
      '<circle cx="46" cy="58" r="4.8" fill="#1E293B"/><circle cx="74" cy="58" r="4.8" fill="#1E293B"/>' +
      '<ellipse cx="60" cy="69" rx="6.5" ry="4.5" fill="#451A03"/>' +
      '<path d="M54 78 Q60 83 66 78" fill="none" stroke="#451A03" stroke-width="3" stroke-linecap="round"/>'
    ),

    /* ==================== BOY DINOS & SPACE (LEVEL 6 BOY) ==================== */
    'dinosaur': wrap(
      '<path d="M20 82 Q10 72 18 64 L36 74 Z" fill="#10B981" stroke="#047857" stroke-width="3.5"/>' +
      '<ellipse cx="60" cy="76" rx="28" ry="22" fill="#34D399" stroke="#047857" stroke-width="4"/>' +
      '<circle cx="72" cy="40" r="22" fill="#34D399" stroke="#047857" stroke-width="4"/>' +
      '<path d="M52 24 L58 14 L66 22 L74 14 L80 22" fill="#F59E0B" stroke="#B45309" stroke-width="2.5"/>' +
      '<circle cx="76" cy="36" r="4.5" fill="#1E293B"/><circle cx="74.5" cy="34.5" r="1.6" fill="#FFF"/>' +
      '<path d="M70 48 Q80 54 90 46" fill="none" stroke="#047857" stroke-width="3.2" stroke-linecap="round"/>' +
      '<rect x="42" y="92" width="12" height="14" rx="5" fill="#10B981" stroke="#047857" stroke-width="3"/>' +
      '<rect x="68" y="92" width="12" height="14" rx="5" fill="#10B981" stroke="#047857" stroke-width="3"/>'
    ),

    'robot': wrap(
      '<line x1="60" y1="12" x2="60" y2="28" stroke="#475569" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="60" cy="12" r="7" fill="#F97316"/>' +
      '<rect x="26" y="26" width="68" height="44" rx="14" fill="#94A3B8" stroke="#334155" stroke-width="4"/>' +
      '<rect x="36" y="36" width="48" height="22" rx="8" fill="#0F172A"/>' +
      '<circle cx="48" cy="47" r="6" fill="#38BDF8"/><circle cx="72" cy="47" r="6" fill="#38BDF8"/>' +
      '<rect x="34" y="74" width="52" height="32" rx="10" fill="#38BDF8" stroke="#0369A1" stroke-width="4"/>' +
      '<circle cx="50" cy="90" r="6" fill="#FDE047"/><rect x="62" y="84" width="14" height="12" rx="3" fill="#EF4444"/>'
    ),

    'planet': wrap(
      '<circle cx="60" cy="60" r="30" fill="#FB923C" stroke="#C2410C" stroke-width="4"/>' +
      '<ellipse cx="60" cy="62" rx="52" ry="15" fill="none" stroke="#FDE047" stroke-width="9" transform="rotate(-20 60 62)"/>' +
      '<ellipse cx="60" cy="62" rx="52" ry="15" fill="none" stroke="#F59E0B" stroke-width="3" transform="rotate(-20 60 62)"/>' +
      '<circle cx="50" cy="48" r="6" fill="#FDBA74"/>'
    ),

    'star': wrap(
      '<polygon points="60,12 74,42 106,46 82,70 88,104 60,88 32,104 38,70 14,46 46,42" fill="#FACC15" stroke="#CA8A04" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<circle cx="51" cy="58" r="4" fill="#1E293B"/><circle cx="69" cy="58" r="4" fill="#1E293B"/>' +
      '<path d="M54 68 Q60 74 66 68" fill="none" stroke="#92400E" stroke-width="3" stroke-linecap="round"/>'
    ),

    'moon': wrap(
      '<path d="M74 16 C44 18 24 44 28 74 C32 98 56 110 82 102 C62 98 50 80 54 58 C56 40 64 26 74 16 Z" fill="#FDE047" stroke="#CA8A04" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="44" cy="64" r="4" fill="#1E293B"/>' +
      '<path d="M40 76 Q46 80 50 74" fill="none" stroke="#92400E" stroke-width="3" stroke-linecap="round"/>' +
      '<text x="74" y="54" font-size="22">✨</text>'
    ),

    'astronaut': wrap(
      '<circle cx="60" cy="48" r="28" fill="#F8FAFC" stroke="#475569" stroke-width="4"/>' +
      '<rect x="40" y="34" width="40" height="26" rx="12" fill="#38BDF8" stroke="#0369A1" stroke-width="3"/>' +
      '<circle cx="51" cy="46" r="3.5" fill="#FFFFFF"/><circle cx="69" cy="46" r="3.5" fill="#FFFFFF"/>' +
      '<rect x="34" y="76" width="52" height="30" rx="14" fill="#F8FAFC" stroke="#475569" stroke-width="4"/>' +
      '<rect x="48" y="84" width="24" height="14" rx="4" fill="#EF4444"/>'
    ),

    /* ==================== GIRL FAIRYTALE (LEVEL 6 GIRL) ==================== */
    'unicorn': wrap(
      '<path d="M36 52 C36 26 84 26 84 52 C84 74 72 86 60 86 C48 86 36 74 36 52 Z" fill="#FFFFFF" stroke="#E879F9" stroke-width="4"/>' +
      '<polygon points="60,6 52,32 68,32" fill="#FDE047" stroke="#D97706" stroke-width="3"/>' +
      '<path d="M38 34 L28 18 L48 26 Z" fill="#FBCFE8" stroke="#EC4899" stroke-width="3"/>' +
      '<path d="M82 34 L92 18 L72 26 Z" fill="#FBCFE8" stroke="#EC4899" stroke-width="3"/>' +
      '<path d="M40 38 Q60 24 80 40" fill="#F472B6"/>' +
      '<circle cx="49" cy="54" r="4.5" fill="#1E293B"/><circle cx="71" cy="54" r="4.5" fill="#1E293B"/>' +
      '<path d="M54 66 Q60 72 66 66" fill="none" stroke="#DB2777" stroke-width="3" stroke-linecap="round"/>'
    ),

    'wand': wrap(
      '<line x1="22" y1="100" x2="68" y2="54" stroke="#F472B6" stroke-width="10" stroke-linecap="round"/>' +
      '<line x1="22" y1="100" x2="68" y2="54" stroke="#FCE7F3" stroke-width="3" stroke-linecap="round"/>' +
      '<polygon points="78,14 86,34 108,36 92,50 96,72 78,60 60,72 64,50 48,36 70,34" fill="#FDE047" stroke="#D97706" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<text x="18" y="42" font-size="22">✨</text>'
    ),

    'cake': wrap(
      '<rect x="24" y="64" width="72" height="38" rx="10" fill="#FBCFE8" stroke="#EC4899" stroke-width="4"/>' +
      '<path d="M24 66 Q36 80 48 66 Q60 80 72 66 Q84 80 96 66 L96 54 L24 54 Z" fill="#FFFFFF" stroke="#F472B6" stroke-width="3"/>' +
      '<rect x="55" y="28" width="10" height="26" rx="3" fill="#38BDF8" stroke="#0284C7" stroke-width="2.5"/>' +
      '<path d="M60 12 Q68 22 60 28 Q52 22 60 12 Z" fill="#FACC15" stroke="#EA580C" stroke-width="2"/>' +
      '<circle cx="40" cy="52" r="7" fill="#F43F5E"/><circle cx="80" cy="52" r="7" fill="#F43F5E"/>'
    ),

    'ribbon': wrap(
      '<path d="M60 56 C38 28 14 34 18 58 C22 80 42 74 60 56 Z" fill="#EC4899" stroke="#BE185D" stroke-width="4"/>' +
      '<path d="M60 56 C82 28 106 34 102 58 C98 80 78 74 60 56 Z" fill="#EC4899" stroke="#BE185D" stroke-width="4"/>' +
      '<path d="M52 64 L36 102 L50 96 L58 66" fill="#F472B6" stroke="#BE185D" stroke-width="3"/>' +
      '<path d="M68 64 L84 102 L70 96 L62 66" fill="#F472B6" stroke="#BE185D" stroke-width="3"/>' +
      '<circle cx="60" cy="56" r="12" fill="#FDE047" stroke="#D97706" stroke-width="3.5"/>'
    ),

    'kitten': wrap(
      '<polygon points="28,50 26,20 50,36" fill="#FBCFE8" stroke="#DB2777" stroke-width="3.5"/>' +
      '<polygon points="92,50 94,20 70,36" fill="#FBCFE8" stroke="#DB2777" stroke-width="3.5"/>' +
      '<circle cx="60" cy="64" r="34" fill="#FFFFFF" stroke="#EC4899" stroke-width="4"/>' +
      '<circle cx="47" cy="60" r="4.8" fill="#1E293B"/><circle cx="73" cy="60" r="4.8" fill="#1E293B"/>' +
      '<polygon points="56,67 64,67 60,72" fill="#F472B6"/>' +
      '<path d="M52 76 Q60 82 68 76" fill="none" stroke="#BE185D" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="38" cy="36" r="6" fill="#F472B6"/>'
    ),

    /* ==================== BODY PARTS (LEVEL 7) ==================== */
    'head': wrap(
      '<circle cx="60" cy="62" r="36" fill="#FDE6C4" stroke="#D97706" stroke-width="4"/>' +
      '<path d="M24 54 C28 24 92 24 96 54 Q78 40 60 46 Q42 40 24 54 Z" fill="#78350F"/>' +
      '<circle cx="47" cy="62" r="4.5" fill="#1E293B"/><circle cx="73" cy="62" r="4.5" fill="#1E293B"/>' +
      '<path d="M50 76 Q60 84 70 76" fill="none" stroke="#9A3412" stroke-width="3.5" stroke-linecap="round"/>'
    ),

    'eyes': wrap(
      '<ellipse cx="36" cy="60" rx="20" ry="24" fill="#FFFFFF" stroke="#1E293B" stroke-width="4"/>' +
      '<ellipse cx="84" cy="60" rx="20" ry="24" fill="#FFFFFF" stroke="#1E293B" stroke-width="4"/>' +
      '<circle cx="40" cy="62" r="10" fill="#0284C7"/><circle cx="43" cy="58" r="3.5" fill="#FFFFFF"/>' +
      '<circle cx="80" cy="62" r="10" fill="#0284C7"/><circle cx="83" cy="58" r="3.5" fill="#FFFFFF"/>'
    ),

    'ears': wrap(
      '<path d="M36 28 C16 28 14 78 36 88 C46 92 50 82 48 66 C48 48 46 28 36 28 Z" fill="#FDE6C4" stroke="#D97706" stroke-width="4"/>' +
      '<path d="M34 42 C24 44 24 68 34 74" fill="none" stroke="#EA580C" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path d="M84 28 C104 28 106 78 84 88 C74 92 70 82 72 66 C72 48 74 28 84 28 Z" fill="#FDE6C4" stroke="#D97706" stroke-width="4"/>' +
      '<path d="M86 42 C96 44 96 68 86 74" fill="none" stroke="#EA580C" stroke-width="3.5" stroke-linecap="round"/>'
    ),

    'nose': wrap(
      '<circle cx="60" cy="62" r="36" fill="#FEF3C7" stroke="#F59E0B" stroke-width="3.5"/>' +
      '<path d="M60 34 C60 54 74 68 68 78 C64 84 52 84 48 76" fill="#FDBA74" stroke="#C2410C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="60" cy="64" r="10" fill="#FB7185" opacity="0.45"/>'
    ),

    'mouth': wrap(
      '<path d="M22 54 Q60 40 98 54 C94 86 78 96 60 96 C42 96 26 86 22 54 Z" fill="#F43F5E" stroke="#BE123C" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M34 56 L86 56 L82 68 L38 68 Z" fill="#FFFFFF"/>' +
      '<path d="M44 88 Q60 76 76 88" fill="#FB7185"/>'
    ),

    'hands': wrap(
      '<path d="M42 104 L42 66 L32 48 C28 42 36 36 42 44 L48 54 L48 26 C48 20 56 20 56 26 L56 50 L62 22 C62 16 70 16 70 22 L70 50 L76 28 C76 22 84 22 84 28 L82 54 L90 40 C94 34 100 40 96 48 L84 74 L84 104 Z" fill="#FDE6C4" stroke="#D97706" stroke-width="4" stroke-linejoin="round"/>'
    ),

    /* ==================== INTERACTIVE TPR BODY CHARACTER ==================== */
    'tpr-boy': wrap(
      '<ellipse cx="120" cy="224" rx="56" ry="10" fill="#0F172A" opacity="0.1"/>' +
      /* Body */
      '<rect x="76" y="140" width="88" height="74" rx="28" fill="#0EA5E9" stroke="#0369A1" stroke-width="4.5"/>' +
      '<polygon points="120,156 125,168 138,168 128,176 132,188 120,180 108,188 112,176 102,168 115,168" fill="#FDE047"/>' +
      /* Hands */
      '<circle cx="48" cy="172" r="22" fill="#FDE6C4" stroke="#D97706" stroke-width="4"/>' +
      '<circle cx="192" cy="172" r="22" fill="#FDE6C4" stroke="#D97706" stroke-width="4"/>' +
      /* Ears */
      '<circle cx="52" cy="86" r="16" fill="#FDE6C4" stroke="#D97706" stroke-width="4"/>' +
      '<circle cx="188" cy="86" r="16" fill="#FDE6C4" stroke="#D97706" stroke-width="4"/>' +
      /* Head */
      '<circle cx="120" cy="84" r="62" fill="#FDE6C4" stroke="#D97706" stroke-width="4.5"/>' +
      '<path d="M58 72 C64 20 176 20 182 72 Q150 52 120 62 Q90 52 58 72 Z" fill="#0284C7" stroke="#0369A1" stroke-width="3.5"/>' +
      /* Eyes */
      '<circle cx="94" cy="84" r="11" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/><circle cx="96" cy="84" r="6" fill="#1E293B"/><circle cx="94" cy="82" r="2.2" fill="#FFF"/>' +
      '<circle cx="146" cy="84" r="11" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/><circle cx="144" cy="84" r="6" fill="#1E293B"/><circle cx="142" cy="82" r="2.2" fill="#FFF"/>' +
      /* Nose */
      '<circle cx="120" cy="99" r="7" fill="#FB923C" stroke="#C2410C" stroke-width="2.5"/>' +
      /* Mouth */
      '<path d="M98 115 Q120 134 142 115" fill="#F43F5E" stroke="#BE123C" stroke-width="3.5" stroke-linecap="round"/>',
      '0 0 240 240'
    ),

    'tpr-girl': wrap(
      '<ellipse cx="120" cy="224" rx="56" ry="10" fill="#0F172A" opacity="0.1"/>' +
      /* Hair buns */
      '<circle cx="62" cy="40" r="20" fill="#78350F"/><circle cx="178" cy="40" r="20" fill="#78350F"/>' +
      /* Dress Body */
      '<path d="M78 142 L162 142 L176 214 L64 214 Z" fill="#EC4899" stroke="#BE185D" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<circle cx="120" cy="176" r="13" fill="#FDE047"/>' +
      /* Hands */
      '<circle cx="48" cy="172" r="22" fill="#FDE6C4" stroke="#D97706" stroke-width="4"/>' +
      '<circle cx="192" cy="172" r="22" fill="#FDE6C4" stroke="#D97706" stroke-width="4"/>' +
      /* Ears */
      '<circle cx="52" cy="86" r="16" fill="#FDE6C4" stroke="#D97706" stroke-width="4"/>' +
      '<circle cx="188" cy="86" r="16" fill="#FDE6C4" stroke="#D97706" stroke-width="4"/>' +
      /* Head */
      '<circle cx="120" cy="84" r="62" fill="#FDE6C4" stroke="#D97706" stroke-width="4.5"/>' +
      '<path d="M58 76 C64 22 176 22 182 76 Q150 56 120 64 Q90 56 58 76 Z" fill="#78350F"/>' +
      '<polygon points="96,34 108,14 120,28 132,14 144,34" fill="#FDE047" stroke="#D97706" stroke-width="3" stroke-linejoin="round"/>' +
      /* Eyes */
      '<circle cx="94" cy="84" r="11" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/><circle cx="96" cy="84" r="6" fill="#1E293B"/><circle cx="94" cy="82" r="2.2" fill="#FFF"/>' +
      '<circle cx="146" cy="84" r="11" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/><circle cx="144" cy="84" r="6" fill="#1E293B"/><circle cx="142" cy="82" r="2.2" fill="#FFF"/>' +
      /* Cheeks + Nose + Mouth */
      '<circle cx="78" cy="102" r="8" fill="#F9A8D4" opacity="0.75"/><circle cx="162" cy="102" r="8" fill="#F9A8D4" opacity="0.75"/>' +
      '<circle cx="120" cy="99" r="7" fill="#FB923C" stroke="#C2410C" stroke-width="2.5"/>' +
      '<path d="M98 115 Q120 134 142 115" fill="#F43F5E" stroke="#BE123C" stroke-width="3.5" stroke-linecap="round"/>',
      '0 0 240 240'
    ),

    /* ==================== FAMILY MEMBERS (S1 U2) ==================== */
    'daddy': wrap(
      '<circle cx="60" cy="62" r="36" fill="#FDE6C4" stroke="#D97706" stroke-width="4"/>' +
      '<path d="M24 54 C28 24 92 24 96 54 Q80 40 60 44 Q40 40 24 54 Z" fill="#475569"/>' +
      '<rect x="38" y="54" width="18" height="12" rx="4" fill="#E0F2FE" stroke="#1E293B" stroke-width="3"/>' +
      '<rect x="64" y="54" width="18" height="12" rx="4" fill="#E0F2FE" stroke="#1E293B" stroke-width="3"/>' +
      '<line x1="56" y1="60" x2="64" y2="60" stroke="#1E293B" stroke-width="3"/>' +
      '<circle cx="47" cy="60" r="2.8" fill="#1E293B"/><circle cx="73" cy="60" r="2.8" fill="#1E293B"/>' +
      '<path d="M48 78 Q60 88 72 78" fill="none" stroke="#9A3412" stroke-width="3.5" stroke-linecap="round"/>' +
      '<polygon points="48,96 72,96 66,112 54,112" fill="#0284C7"/>'
    ),

    'mommy': wrap(
      '<ellipse cx="60" cy="64" rx="44" ry="42" fill="#78350F"/>' +
      '<circle cx="60" cy="62" r="34" fill="#FDE6C4" stroke="#D97706" stroke-width="4"/>' +
      '<path d="M26 56 C30 28 90 28 94 56 Q76 42 60 48 Q44 42 26 56 Z" fill="#78350F"/>' +
      '<circle cx="47" cy="62" r="4.5" fill="#1E293B"/><circle cx="73" cy="62" r="4.5" fill="#1E293B"/>' +
      '<circle cx="38" cy="70" r="5" fill="#F9A8D4" opacity="0.75"/><circle cx="82" cy="70" r="5" fill="#F9A8D4" opacity="0.75"/>' +
      '<path d="M49 76 Q60 85 71 76" fill="none" stroke="#BE185D" stroke-width="3.5" stroke-linecap="round"/>' +
      '<circle cx="88" cy="34" r="9" fill="#F472B6" stroke="#BE185D" stroke-width="2.5"/>'
    ),

    'baby': wrap(
      '<circle cx="60" cy="64" r="34" fill="#FDE6C4" stroke="#D97706" stroke-width="4"/>' +
      '<path d="M56 30 Q62 16 70 28 Q62 34 56 30 Z" fill="#78350F" stroke="#78350F" stroke-width="3"/>' +
      '<circle cx="47" cy="60" r="4.8" fill="#1E293B"/><circle cx="45.5" cy="58.5" r="1.8" fill="#FFF"/>' +
      '<circle cx="73" cy="60" r="4.8" fill="#1E293B"/><circle cx="71.5" cy="58.5" r="1.8" fill="#FFF"/>' +
      '<circle cx="38" cy="69" r="5.5" fill="#FDA4AF" opacity="0.7"/><circle cx="82" cy="69" r="5.5" fill="#FDA4AF" opacity="0.7"/>' +
      '<circle cx="60" cy="77" r="9" fill="#38BDF8" stroke="#0284C7" stroke-width="3"/>' +
      '<circle cx="60" cy="77" r="4" fill="#FDE047"/>'
    ),

    'brother': wrap(
      '<circle cx="60" cy="64" r="33" fill="#FDE6C4" stroke="#D97706" stroke-width="4"/>' +
      '<path d="M27 54 C30 26 90 26 93 54 Z" fill="#22C55E" stroke="#15803D" stroke-width="3.5"/>' +
      '<path d="M24 54 L100 54 L94 46 L28 46 Z" fill="#4ADE80" stroke="#15803D" stroke-width="3"/>' +
      '<circle cx="48" cy="65" r="4.5" fill="#1E293B"/><circle cx="72" cy="65" r="4.5" fill="#1E293B"/>' +
      '<path d="M49 78 Q60 87 71 78" fill="none" stroke="#9A3412" stroke-width="3.5" stroke-linecap="round"/>'
    ),

    'sister': wrap(
      '<circle cx="26" cy="58" r="14" fill="#92400E"/><circle cx="94" cy="58" r="14" fill="#92400E"/>' +
      '<circle cx="60" cy="64" r="33" fill="#FDE6C4" stroke="#D97706" stroke-width="4"/>' +
      '<path d="M27 56 C30 28 90 28 93 56 Q74 44 60 50 Q46 44 27 56 Z" fill="#92400E"/>' +
      '<circle cx="34" cy="44" r="7" fill="#FACC15" stroke="#CA8A04" stroke-width="2.5"/>' +
      '<circle cx="86" cy="44" r="7" fill="#FACC15" stroke="#CA8A04" stroke-width="2.5"/>' +
      '<circle cx="48" cy="65" r="4.5" fill="#1E293B"/><circle cx="72" cy="65" r="4.5" fill="#1E293B"/>' +
      '<path d="M49 78 Q60 86 71 78" fill="none" stroke="#BE185D" stroke-width="3.5" stroke-linecap="round"/>'
    ),

    'family': wrap(
      '<path d="M60 104 C22 82 14 54 24 36 C32 22 50 24 60 38 C70 24 88 22 96 36 C106 54 98 82 60 104 Z" fill="#FDA4AF" stroke="#E11D48" stroke-width="4"/>' +
      '<circle cx="44" cy="56" r="12" fill="#FDE6C4" stroke="#B45309" stroke-width="2.5"/>' +
      '<circle cx="76" cy="56" r="12" fill="#FDE6C4" stroke="#B45309" stroke-width="2.5"/>' +
      '<circle cx="60" cy="70" r="10" fill="#FDE6C4" stroke="#B45309" stroke-width="2.5"/>' +
      '<circle cx="41" cy="55" r="1.8" fill="#1E293B"/><circle cx="47" cy="55" r="1.8" fill="#1E293B"/>' +
      '<circle cx="73" cy="55" r="1.8" fill="#1E293B"/><circle cx="79" cy="55" r="1.8" fill="#1E293B"/>' +
      '<circle cx="57" cy="69" r="1.6" fill="#1E293B"/><circle cx="63" cy="69" r="1.6" fill="#1E293B"/>'
    ),

    /* ==================== DAILY CLOTHES (S1 U8) ==================== */
    'hat': wrap(
      '<path d="M26 72 C26 32 94 32 94 72 Z" fill="#38BDF8" stroke="#0369A1" stroke-width="4"/>' +
      '<ellipse cx="60" cy="76" rx="48" ry="14" fill="#0EA5E9" stroke="#0369A1" stroke-width="4"/>' +
      '<path d="M30 66 Q60 74 90 66" fill="none" stroke="#FDE047" stroke-width="8" stroke-linecap="round"/>' +
      '<circle cx="60" cy="24" r="9" fill="#FDE047" stroke="#CA8A04" stroke-width="3"/>'
    ),

    'shoes': wrap(
      '<path d="M16 78 C16 62 32 42 46 42 L56 64 L88 68 C100 70 104 78 102 88 L18 88 C14 88 14 84 16 78 Z" fill="#EF4444" stroke="#991B1B" stroke-width="4" stroke-linejoin="round"/>' +
      '<rect x="16" y="84" width="88" height="10" rx="5" fill="#FFFFFF" stroke="#991B1B" stroke-width="3.5"/>' +
      '<line x1="50" y1="56" x2="64" y2="54" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>' +
      '<line x1="56" y1="64" x2="70" y2="62" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="34" cy="74" r="6" fill="#FDE047"/>'
    ),

    'socks': wrap(
      '<path d="M42 18 L72 18 L72 68 C72 82 94 82 94 94 C94 104 78 108 62 104 C44 100 38 86 40 70 Z" fill="#A855F7" stroke="#6B21A8" stroke-width="4" stroke-linejoin="round"/>' +
      '<rect x="42" y="24" width="30" height="8" fill="#FDE047"/>' +
      '<rect x="42" y="38" width="30" height="8" fill="#F472B6"/>' +
      '<path d="M74 84 C84 84 94 88 92 98 C86 104 76 102 72 96 Z" fill="#FDE047"/>'
    ),

    'shirt': wrap(
      '<path d="M36 22 L84 22 L108 42 L94 60 L82 50 L82 98 L38 98 L38 50 L26 60 L12 42 Z" fill="#4ADE80" stroke="#15803D" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M46 22 Q60 36 74 22" fill="#FFFFFF" stroke="#15803D" stroke-width="3.5"/>' +
      '<polygon points="60,46 64,56 74,56 66,62 69,72 60,66 51,72 54,62 46,56 56,56" fill="#FDE047" stroke="#CA8A04" stroke-width="2"/>'
    ),

    'coat': wrap(
      '<path d="M34 22 L86 22 L106 46 L94 64 L84 54 L84 102 L36 102 L36 54 L26 64 L14 46 Z" fill="#FB923C" stroke="#C2410C" stroke-width="4" stroke-linejoin="round"/>' +
      '<line x1="60" y1="30" x2="60" y2="102" stroke="#C2410C" stroke-width="4"/>' +
      '<circle cx="52" cy="52" r="4" fill="#FEF08A"/><circle cx="52" cy="70" r="4" fill="#FEF08A"/><circle cx="52" cy="88" r="4" fill="#FEF08A"/>' +
      '<path d="M44 22 L60 36 L76 22" fill="#FED7AA" stroke="#C2410C" stroke-width="3"/>'
    ),

    'pants': wrap(
      '<path d="M30 20 L90 20 L96 102 L68 102 L60 56 L52 102 L24 102 Z" fill="#3B82F6" stroke="#1D4ED8" stroke-width="4" stroke-linejoin="round"/>' +
      '<rect x="30" y="20" width="60" height="12" rx="3" fill="#F59E0B" stroke="#B45309" stroke-width="3"/>' +
      '<circle cx="60" cy="26" r="4" fill="#FEF08A"/>'
    ),

    /* ==================== NATURE & WEATHER (S1 U9) ==================== */
    'sun': wrap(
      '<g stroke="#F59E0B" stroke-width="6" stroke-linecap="round">' +
      '<line x1="60" y1="8" x2="60" y2="20"/><line x1="60" y1="100" x2="60" y2="112"/>' +
      '<line x1="8" y1="60" x2="20" y2="60"/><line x1="100" y1="60" x2="112" y2="60"/>' +
      '<line x1="22" y1="22" x2="31" y2="31"/><line x1="89" y1="89" x2="98" y2="98"/>' +
      '<line x1="98" y1="22" x2="89" y2="31"/><line x1="31" y1="89" x2="22" y2="98"/>' +
      '</g>' +
      '<circle cx="60" cy="60" r="30" fill="#FDE047" stroke="#D97706" stroke-width="4"/>' +
      '<circle cx="49" cy="56" r="4" fill="#1E293B"/><circle cx="71" cy="56" r="4" fill="#1E293B"/>' +
      '<path d="M52 68 Q60 75 68 68" fill="none" stroke="#92400E" stroke-width="3.2" stroke-linecap="round"/>'
    ),

    'rain': wrap(
      '<path d="M30 62 C18 62 14 48 24 40 C26 24 46 18 58 28 C68 18 90 24 90 40 C102 44 102 62 88 62 Z" fill="#93C5FD" stroke="#2563EB" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M36 74 Q32 88 38 92 Q44 88 40 74 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="2.5"/>' +
      '<path d="M60 78 Q56 92 62 96 Q68 92 64 78 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="2.5"/>' +
      '<path d="M84 74 Q80 88 86 92 Q92 88 88 74 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="2.5"/>'
    ),

    'cloud': wrap(
      '<path d="M26 82 C12 82 10 62 24 54 C24 34 48 24 64 36 C76 26 98 34 96 54 C110 58 108 82 92 82 Z" fill="#FFFFFF" stroke="#38BDF8" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<circle cx="48" cy="62" r="4" fill="#1E293B"/><circle cx="72" cy="62" r="4" fill="#1E293B"/>' +
      '<circle cx="40" cy="68" r="4.5" fill="#F9A8D4" opacity="0.65"/><circle cx="80" cy="68" r="4.5" fill="#F9A8D4" opacity="0.65"/>' +
      '<path d="M54 70 Q60 76 66 70" fill="none" stroke="#0284C7" stroke-width="3" stroke-linecap="round"/>'
    ),

    'snow': wrap(
      '<g stroke="#38BDF8" stroke-width="7" stroke-linecap="round">' +
      '<line x1="60" y1="14" x2="60" y2="106"/><line x1="14" y1="60" x2="106" y2="60"/>' +
      '<line x1="27" y1="27" x2="93" y2="93"/><line x1="93" y1="27" x2="27" y2="93"/>' +
      '</g>' +
      '<circle cx="60" cy="60" r="14" fill="#E0F2FE" stroke="#0284C7" stroke-width="4"/>' +
      '<circle cx="60" cy="18" r="6" fill="#BAE6FD"/><circle cx="60" cy="102" r="6" fill="#BAE6FD"/>' +
      '<circle cx="18" cy="60" r="6" fill="#BAE6FD"/><circle cx="102" cy="60" r="6" fill="#BAE6FD"/>'
    ),

    'wind': wrap(
      '<path d="M16 42 L76 42 C92 42 94 24 80 22 C70 20 66 28 70 34" fill="none" stroke="#38BDF8" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M14 64 L92 64 C106 64 108 82 94 84 C84 86 80 78 84 72" fill="none" stroke="#0EA5E9" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M24 86 L62 86 C72 86 74 98 64 100" fill="none" stroke="#7DD3FC" stroke-width="7" stroke-linecap="round"/>'
    ),

    'tree': wrap(
      '<rect x="48" y="68" width="24" height="38" rx="6" fill="#92400E" stroke="#78350F" stroke-width="4"/>' +
      '<circle cx="60" cy="46" r="28" fill="#22C55E" stroke="#15803D" stroke-width="4"/>' +
      '<circle cx="38" cy="58" r="20" fill="#4ADE80" stroke="#15803D" stroke-width="3.5"/>' +
      '<circle cx="82" cy="58" r="20" fill="#4ADE80" stroke="#15803D" stroke-width="3.5"/>' +
      '<circle cx="48" cy="44" r="5" fill="#EF4444"/><circle cx="72" cy="50" r="5" fill="#EF4444"/>'
    ),

    /* ==================== OCEAN WORLD (S1 U10) ==================== */
    'shark': wrap(
      '<path d="M56 32 L68 12 L76 34 Z" fill="#64748B" stroke="#334155" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<polygon points="88,60 110,38 106,60 110,82" fill="#64748B" stroke="#334155" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<ellipse cx="56" cy="60" rx="42" ry="26" fill="#94A3B8" stroke="#334155" stroke-width="4"/>' +
      '<path d="M18 66 Q56 84 88 68 Q60 90 18 66 Z" fill="#F8FAFC"/>' +
      '<circle cx="34" cy="52" r="5" fill="#1E293B"/><circle cx="32.5" cy="50.5" r="1.8" fill="#FFF"/>' +
      '<path d="M22 68 L28 63 L34 69 L40 63 L46 68" fill="none" stroke="#334155" stroke-width="3" stroke-linecap="round"/>'
    ),

    'whale': wrap(
      '<path d="M58 24 Q52 10 42 14 M62 24 Q68 10 78 14" fill="none" stroke="#38BDF8" stroke-width="4.5" stroke-linecap="round"/>' +
      '<path d="M18 66 C18 36 82 32 90 64 C94 78 104 72 108 62 C110 76 102 92 86 90 L30 90 C20 90 18 78 18 66 Z" fill="#3B82F6" stroke="#1D4ED8" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M22 76 Q54 70 80 88 L28 88 Z" fill="#DBEAFE"/>' +
      '<circle cx="38" cy="60" r="5" fill="#1E293B"/><circle cx="36.5" cy="58.5" r="1.8" fill="#FFF"/>' +
      '<path d="M24 72 Q36 78 46 72" fill="none" stroke="#1D4ED8" stroke-width="3" stroke-linecap="round"/>'
    ),

    'crab': wrap(
      '<path d="M24 44 C10 34 14 16 28 22 C24 30 30 34 36 28 C40 38 34 48 24 44 Z" fill="#EF4444" stroke="#991B1B" stroke-width="3.5"/>' +
      '<path d="M96 44 C110 34 106 16 92 22 C96 30 90 34 84 28 C80 38 86 48 96 44 Z" fill="#EF4444" stroke="#991B1B" stroke-width="3.5"/>' +
      '<g stroke="#991B1B" stroke-width="4" stroke-linecap="round">' +
      '<line x1="28" y1="74" x2="14" y2="86"/><line x1="34" y1="84" x2="22" y2="98"/>' +
      '<line x1="92" y1="74" x2="106" y2="86"/><line x1="86" y1="84" x2="98" y2="98"/>' +
      '</g>' +
      '<ellipse cx="60" cy="68" rx="34" ry="24" fill="#F87171" stroke="#B91C1C" stroke-width="4"/>' +
      '<circle cx="46" cy="44" r="8" fill="#FFFFFF" stroke="#B91C1C" stroke-width="3"/><circle cx="46" cy="44" r="4" fill="#1E293B"/>' +
      '<circle cx="74" cy="44" r="8" fill="#FFFFFF" stroke="#B91C1C" stroke-width="3"/><circle cx="74" cy="44" r="4" fill="#1E293B"/>' +
      '<path d="M48 72 Q60 80 72 72" fill="none" stroke="#7F1D1D" stroke-width="3.5" stroke-linecap="round"/>'
    ),

    'starfish': wrap(
      '<polygon points="60,12 73,42 106,46 81,69 88,102 60,86 32,102 39,69 14,46 47,42" fill="#FB923C" stroke="#C2410C" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<circle cx="50" cy="58" r="4.5" fill="#1E293B"/><circle cx="70" cy="58" r="4.5" fill="#1E293B"/>' +
      '<circle cx="60" cy="34" r="3" fill="#FED7AA"/><circle cx="84" cy="54" r="3" fill="#FED7AA"/><circle cx="36" cy="54" r="3" fill="#FED7AA"/>' +
      '<path d="M52 68 Q60 75 68 68" fill="none" stroke="#7C2D12" stroke-width="3.2" stroke-linecap="round"/>'
    ),

    'octopus': wrap(
      '<g stroke="#9333EA" stroke-width="9" stroke-linecap="round" fill="none">' +
      '<path d="M36 74 Q22 90 18 100"/><path d="M48 78 Q42 96 36 104"/>' +
      '<path d="M72 78 Q78 96 84 104"/><path d="M84 74 Q98 90 102 100"/>' +
      '</g>' +
      '<circle cx="60" cy="50" r="32" fill="#C084FC" stroke="#7E22CE" stroke-width="4"/>' +
      '<circle cx="48" cy="50" r="5" fill="#1E293B"/><circle cx="46.5" cy="48.5" r="1.8" fill="#FFF"/>' +
      '<circle cx="72" cy="50" r="5" fill="#1E293B"/><circle cx="70.5" cy="48.5" r="1.8" fill="#FFF"/>' +
      '<circle cx="38" cy="59" r="5" fill="#F9A8D4" opacity="0.7"/><circle cx="82" cy="59" r="5" fill="#F9A8D4" opacity="0.7"/>' +
      '<path d="M52 62 Q60 69 68 62" fill="none" stroke="#581C87" stroke-width="3.2" stroke-linecap="round"/>'
    ),

    /* ==================== PHONICS A-Z COMPLETE 26 LETTER BADGES ==================== */
    'phonics-a': phonicsBadge('A', '🍎', '#EF4444', '#B91C1C'),
    'phonics-b': phonicsBadge('B', '⚽', '#38BDF8', '#0284C7'),
    'phonics-c': phonicsBadge('C', '🐱', '#FB923C', '#C2410C'),
    'phonics-d': phonicsBadge('D', '🐶', '#FACC15', '#CA8A04'),
    'phonics-e': phonicsBadge('E', '🥚', '#22C55E', '#15803D'),
    'phonics-f': phonicsBadge('F', '🐟', '#A855F7', '#7E22CE'),
    'phonics-g': phonicsBadge('G', '🍇', '#9333EA', '#6B21A8'),
    'phonics-h': phonicsBadge('H', '🎩', '#0EA5E9', '#0369A1'),
    'phonics-i': phonicsBadge('I', '🍦', '#F472B6', '#BE185D'),
    'phonics-j': phonicsBadge('J', '🧃', '#F97316', '#C2410C'),
    'phonics-k': phonicsBadge('K', '🪁', '#10B981', '#047857'),
    'phonics-l': phonicsBadge('L', '🦁', '#F59E0B', '#B45309'),
    'phonics-m': phonicsBadge('M', '🌙', '#6366F1', '#4338CA'),
    'phonics-n': phonicsBadge('N', '👃', '#EC4899', '#BE185D'),
    'phonics-o': phonicsBadge('O', '🍊', '#FB923C', '#C2410C'),
    'phonics-p': phonicsBadge('P', '🐷', '#F472B6', '#DB2777'),
    'phonics-q': phonicsBadge('Q', '👑', '#A855F7', '#7E22CE'),
    'phonics-r': phonicsBadge('R', '🐰', '#38BDF8', '#0284C7'),
    'phonics-s': phonicsBadge('S', '☀️', '#FACC15', '#CA8A04'),
    'phonics-t': phonicsBadge('T', '🚂', '#3B82F6', '#1D4ED8'),
    'phonics-u': phonicsBadge('U', '☂️', '#8B5CF6', '#6D28D9'),
    'phonics-v': phonicsBadge('V', '🚐', '#14B8A6', '#0F766E'),
    'phonics-w': phonicsBadge('W', '🐳', '#0EA5E9', '#0369A1'),
    'phonics-x': phonicsBadge('X', '🎹', '#EF4444', '#B91C1C'),
    'phonics-y': phonicsBadge('Y', '🪀', '#F59E0B', '#B45309'),
    'phonics-z': phonicsBadge('Z', '🦓', '#22C55E', '#15803D'),

    /* ==================== EXTRA PHONICS A-Z OBJECT ILLUSTRATIONS ==================== */
    'icecream': wrap(
      '<polygon points="40,62 80,62 60,110" fill="#F59E0B" stroke="#B45309" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="46" cy="50" r="18" fill="#F472B6" stroke="#BE185D" stroke-width="3.5"/>' +
      '<circle cx="74" cy="50" r="18" fill="#38BDF8" stroke="#0284C7" stroke-width="3.5"/>' +
      '<circle cx="60" cy="34" r="18" fill="#FEF08A" stroke="#CA8A04" stroke-width="3.5"/>' +
      '<circle cx="60" cy="14" r="6" fill="#EF4444" stroke="#991B1B" stroke-width="2.5"/>'
    ),

    'juice': wrap(
      '<rect x="34" y="36" width="52" height="68" rx="10" fill="#FB923C" stroke="#C2410C" stroke-width="4"/>' +
      '<path d="M68 36 L74 14 L90 12" fill="none" stroke="#EF4444" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="40" y="54" width="40" height="28" rx="8" fill="#FFFBEB"/>' +
      '<circle cx="60" cy="68" r="9" fill="#FACC15" stroke="#EA580C" stroke-width="2.5"/>'
    ),

    'kite': wrap(
      '<path d="M60 92 Q74 102 62 112" fill="none" stroke="#64748B" stroke-width="4" stroke-linecap="round"/>' +
      '<polygon points="60,14 96,52 60,92 24,52" fill="#38BDF8" stroke="#0369A1" stroke-width="4" stroke-linejoin="round"/>' +
      '<polygon points="60,14 96,52 60,52" fill="#FACC15"/><polygon points="60,52 24,52 60,92" fill="#F472B6"/>' +
      '<line x1="60" y1="14" x2="60" y2="92" stroke="#0369A1" stroke-width="3"/>' +
      '<line x1="24" y1="52" x2="96" y2="52" stroke="#0369A1" stroke-width="3"/>'
    ),

    'lion': wrap(
      '<circle cx="60" cy="60" r="44" fill="#EA580C" stroke="#9A3412" stroke-width="4"/>' +
      '<circle cx="60" cy="60" r="30" fill="#FDE047" stroke="#CA8A04" stroke-width="3.5"/>' +
      '<circle cx="48" cy="56" r="4.5" fill="#1E293B"/><circle cx="72" cy="56" r="4.5" fill="#1E293B"/>' +
      '<polygon points="55,64 65,64 60,70" fill="#9A3412"/>' +
      '<path d="M52 74 Q60 80 68 74" fill="none" stroke="#9A3412" stroke-width="3" stroke-linecap="round"/>'
    ),

    'pig': wrap(
      '<polygon points="28,44 26,20 50,32" fill="#F9A8D4" stroke="#DB2777" stroke-width="3.5"/>' +
      '<polygon points="92,44 94,20 70,32" fill="#F9A8D4" stroke="#DB2777" stroke-width="3.5"/>' +
      '<circle cx="60" cy="62" r="36" fill="#FBCFE8" stroke="#DB2777" stroke-width="4"/>' +
      '<ellipse cx="60" cy="70" rx="16" ry="12" fill="#F472B6" stroke="#BE185D" stroke-width="3"/>' +
      '<circle cx="54" cy="70" r="3.2" fill="#831843"/><circle cx="66" cy="70" r="3.2" fill="#831843"/>' +
      '<circle cx="46" cy="52" r="4.5" fill="#1E293B"/><circle cx="74" cy="52" r="4.5" fill="#1E293B"/>'
    ),

    'queen': wrap(
      '<circle cx="60" cy="66" r="32" fill="#FDE6C4" stroke="#D97706" stroke-width="4"/>' +
      '<path d="M28 58 C32 34 88 34 92 58 Q74 44 60 50 Q46 44 28 58 Z" fill="#9333EA"/>' +
      '<polygon points="36,40 42,16 54,30 60,12 66,30 78,16 84,40" fill="#FACC15" stroke="#B45309" stroke-width="3" stroke-linejoin="round"/>' +
      '<circle cx="48" cy="66" r="4.2" fill="#1E293B"/><circle cx="72" cy="66" r="4.2" fill="#1E293B"/>' +
      '<path d="M51 78 Q60 85 69 78" fill="none" stroke="#BE185D" stroke-width="3.2" stroke-linecap="round"/>'
    ),

    'umbrella': wrap(
      '<path d="M60 58 L60 96 C60 106 46 106 46 96" fill="none" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M16 60 A44 44 0 0 1 104 60 Q90 50 75 60 Q60 50 45 60 Q30 50 16 60 Z" fill="#A855F7" stroke="#6B21A8" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M45 60 A20 44 0 0 1 75 60 Q60 50 45 60 Z" fill="#F472B6"/>' +
      '<circle cx="60" cy="14" r="5" fill="#FACC15"/>'
    ),

    'van': wrap(
      '<path d="M16 42 C16 34 22 30 32 30 L76 30 C86 30 96 42 102 54 L106 74 C106 80 102 84 96 84 L16 84 Z" fill="#14B8A6" stroke="#0F766E" stroke-width="4" stroke-linejoin="round"/>' +
      '<rect x="26" y="40" width="22" height="18" rx="4" fill="#E0F2FE" stroke="#0F766E" stroke-width="2.5"/>' +
      '<rect x="56" y="40" width="26" height="18" rx="4" fill="#E0F2FE" stroke="#0F766E" stroke-width="2.5"/>' +
      '<circle cx="34" cy="86" r="12" fill="#334155" stroke="#0F172A" stroke-width="3.5"/><circle cx="34" cy="86" r="5" fill="#E2E8F0"/>' +
      '<circle cx="84" cy="86" r="12" fill="#334155" stroke="#0F172A" stroke-width="3.5"/><circle cx="84" cy="86" r="5" fill="#E2E8F0"/>'
    ),

    'xylophone': wrap(
      '<rect x="14" y="34" width="92" height="52" rx="10" fill="#78350F" opacity="0.2"/>' +
      '<rect x="18" y="24" width="14" height="72" rx="6" fill="#EF4444" stroke="#991B1B" stroke-width="3"/>' +
      '<rect x="36" y="30" width="14" height="60" rx="6" fill="#FB923C" stroke="#C2410C" stroke-width="3"/>' +
      '<rect x="54" y="36" width="14" height="48" rx="6" fill="#FACC15" stroke="#CA8A04" stroke-width="3"/>' +
      '<rect x="72" y="42" width="14" height="36" rx="6" fill="#4ADE80" stroke="#15803D" stroke-width="3"/>' +
      '<rect x="90" y="48" width="14" height="24" rx="6" fill="#38BDF8" stroke="#0284C7" stroke-width="3"/>'
    ),

    'yoyo': wrap(
      '<path d="M60 12 L60 40" stroke="#64748B" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="60" cy="68" r="34" fill="#F43F5E" stroke="#9F1239" stroke-width="4.5"/>' +
      '<circle cx="60" cy="68" r="20" fill="#FDE047" stroke="#CA8A04" stroke-width="3.5"/>' +
      '<polygon points="60,55 64,64 73,64 66,70 68,79 60,74 52,79 54,70 47,64 56,64" fill="#FFFFFF"/>'
    ),

    'zebra': wrap(
      '<path d="M40 24 L46 12 L54 22 L62 12 L68 24" fill="#1E293B"/>' +
      '<ellipse cx="32" cy="36" rx="10" ry="14" fill="#FFFFFF" stroke="#1E293B" stroke-width="3.5" transform="rotate(-24 32 36)"/>' +
      '<ellipse cx="88" cy="36" rx="10" ry="14" fill="#FFFFFF" stroke="#1E293B" stroke-width="3.5" transform="rotate(24 88 36)"/>' +
      '<circle cx="60" cy="62" r="34" fill="#FFFFFF" stroke="#1E293B" stroke-width="4"/>' +
      '<path d="M36 44 L52 52 M84 44 L68 52 M30 62 L44 64 M90 62 L76 64" stroke="#1E293B" stroke-width="6" stroke-linecap="round"/>' +
      '<ellipse cx="60" cy="78" rx="18" ry="13" fill="#CBD5E1" stroke="#475569" stroke-width="3"/>' +
      '<circle cx="48" cy="58" r="4.5" fill="#1E293B"/><circle cx="72" cy="58" r="4.5" fill="#1E293B"/>' +
      '<circle cx="53" cy="76" r="2.8" fill="#1E293B"/><circle cx="67" cy="76" r="2.8" fill="#1E293B"/>'
    ),

    'ball': wrap(
      '<circle cx="60" cy="60" r="44" fill="#FFFFFF" stroke="#1E293B" stroke-width="4"/>' +
      '<polygon points="60,36 78,48 72,70 48,70 42,48" fill="#1E293B"/>' +
      '<line x1="60" y1="36" x2="60" y2="16" stroke="#1E293B" stroke-width="4"/>' +
      '<line x1="78" y1="48" x2="98" y2="40" stroke="#1E293B" stroke-width="4"/>' +
      '<line x1="72" y1="70" x2="86" y2="92" stroke="#1E293B" stroke-width="4"/>' +
      '<line x1="48" y1="70" x2="34" y2="92" stroke="#1E293B" stroke-width="4"/>' +
      '<line x1="42" y1="48" x2="22" y2="40" stroke="#1E293B" stroke-width="4"/>'
    ),

    'egg': wrap(
      '<path d="M60 16 C84 16 96 54 92 80 C88 100 76 106 60 106 C44 106 32 100 28 80 C24 54 36 16 60 16 Z" fill="#FEF3C7" stroke="#D97706" stroke-width="4.5"/>' +
      '<ellipse cx="48" cy="40" rx="8" ry="14" fill="#FFFFFF" opacity="0.7" transform="rotate(15 48 40)"/>' +
      '<circle cx="50" cy="66" r="4" fill="#1E293B"/><circle cx="70" cy="66" r="4" fill="#1E293B"/>' +
      '<path d="M54 76 Q60 82 66 76" fill="none" stroke="#92400E" stroke-width="3" stroke-linecap="round"/>'
    ),

    'fish': wrap(
      '<polygon points="84,60 108,38 108,82" fill="#38BDF8" stroke="#0284C7" stroke-width="4" stroke-linejoin="round"/>' +
      '<ellipse cx="54" cy="60" rx="38" ry="26" fill="#60A5FA" stroke="#0284C7" stroke-width="4"/>' +
      '<path d="M46 36 Q58 18 70 36" fill="#FACC15" stroke="#CA8A04" stroke-width="3"/>' +
      '<circle cx="34" cy="54" r="5.5" fill="#1E293B"/><circle cx="32.5" cy="52.5" r="2" fill="#FFF"/>' +
      '<path d="M22 66 Q30 70 36 66" fill="none" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>'
    ),

    'trophy': wrap(
      '<path d="M32 22 L88 22 L82 62 C78 76 42 76 38 62 Z" fill="#FACC15" stroke="#B45309" stroke-width="4"/>' +
      '<path d="M32 30 C16 30 16 56 36 56" fill="none" stroke="#D97706" stroke-width="6"/>' +
      '<path d="M88 30 C104 30 104 56 84 56" fill="none" stroke="#D97706" stroke-width="6"/>' +
      '<rect x="52" y="72" width="16" height="18" fill="#F59E0B" stroke="#B45309" stroke-width="3.5"/>' +
      '<rect x="34" y="90" width="52" height="14" rx="6" fill="#D97706" stroke="#92400E" stroke-width="3.5"/>' +
      '<polygon points="60,32 64,42 74,42 66,48 69,58 60,52 51,58 54,48 46,42 56,42" fill="#FFFFFF"/>'
    ),

    'sentence-book': wrap(
      '<rect x="14" y="24" width="46" height="72" rx="8" fill="#FFFFFF" stroke="#0EA5E9" stroke-width="4"/>' +
      '<rect x="60" y="24" width="46" height="72" rx="8" fill="#FFFFFF" stroke="#0EA5E9" stroke-width="4"/>' +
      '<line x1="24" y1="44" x2="50" y2="44" stroke="#38BDF8" stroke-width="5" stroke-linecap="round"/>' +
      '<line x1="24" y1="58" x2="48" y2="58" stroke="#BAE6FD" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="83" cy="56" r="14" fill="#FDE047" stroke="#D97706" stroke-width="3"/>' +
      '<text x="83" y="62" text-anchor="middle" font-size="18">⭐</text>'
    )
  };

  /* ==================== CRISP UNIFIED VECTOR UI ICONS ==================== */
  var ICONS = {
    'speaker': '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 12.5C5 11.4 5.9 10.5 7 10.5H10.6L16.3 5.8C17.4 4.9 19 5.7 19 7.1V24.9C19 26.3 17.4 27.1 16.3 26.2L10.6 21.5H7C5.9 21.5 5 20.6 5 19.5V12.5Z" fill="currentColor"/><path d="M22.5 11.5C24.2 13.2 24.2 18.8 22.5 20.5" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/><path d="M25.8 8.2C29.1 11.5 29.1 20.5 25.8 23.8" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg>',
    'back': '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18.5 7.5L10 16L18.5 24.5" stroke="currentColor" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M11 16H24" stroke="currentColor" stroke-width="3.8" stroke-linecap="round"/></svg>',
    'star': '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16 3L19.9 10.9L28.6 12.2L22.3 18.3L23.8 27L16 22.9L8.2 27L9.7 18.3L3.4 12.2L12.1 10.9L16 3Z" fill="#FACC15" stroke="#D97706" stroke-width="2" stroke-linejoin="round"/><path d="M16 6.2L18.2 10.6L14 12.8L16 6.2Z" fill="#FEF08A"/></svg>',
    'star-dim': '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16 3L19.9 10.9L28.6 12.2L22.3 18.3L23.8 27L16 22.9L8.2 27L9.7 18.3L3.4 12.2L12.1 10.9L16 3Z" fill="#E2E8F0" stroke="#CBD5E1" stroke-width="2" stroke-linejoin="round"/></svg>',
    'mic': '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="11" y="4" width="10" height="16" rx="5" fill="currentColor"/><path d="M7.5 15.5C7.5 20.2 11.3 24 16 24C20.7 24 24.5 20.2 24.5 15.5" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M16 24V28.5M11.5 28.5H20.5" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
    'gear': '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="16" cy="16" r="4.5" stroke="currentColor" stroke-width="2.8"/><path d="M16 4.5V7.5M16 24.5V27.5M4.5 16H7.5M24.5 16H27.5M7.9 7.9L10 10M22 22L24.1 24.1M24.1 7.9L22 10M10 22L7.9 24.1" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="16" r="9" stroke="currentColor" stroke-width="2.5"/></svg>',
    'lock': '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.5 14V10.5C10.5 7.5 13 5 16 5C19 5 21.5 7.5 21.5 10.5V14" stroke="#64748B" stroke-width="3" stroke-linecap="round"/><rect x="7" y="13.5" width="18" height="13.5" rx="4.5" fill="#94A3B8" stroke="#64748B" stroke-width="2.2"/><circle cx="16" cy="20" r="2.2" fill="#FFFFFF"/></svg>',
    'medal': '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 4L14 14H18L22 4H10Z" fill="#EF4444"/><circle cx="16" cy="20" r="8.5" fill="#FACC15" stroke="#D97706" stroke-width="2"/><path d="M16 14.5L17.6 17.8L21.2 18.3L18.6 20.8L19.2 24.4L16 22.7L12.8 24.4L13.4 20.8L10.8 18.3L14.4 17.8L16 14.5Z" fill="#FFFBEB"/></svg>',
    'abc': '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="4" width="26" height="24" rx="7" fill="#8B5CF6"/><text x="16" y="21" text-anchor="middle" font-size="13" font-weight="900" fill="#FFFFFF" font-family="Nunito, Arial Rounded MT Bold, sans-serif">Az</text></svg>',
    'play': '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 7.5C10 6.1 11.5 5.2 12.7 5.9L25.2 13.4C26.4 14.1 26.4 15.9 25.2 16.6L12.7 24.1C11.5 24.8 10 23.9 10 22.5V7.5Z" fill="currentColor"/></svg>',
    'check': '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 12.5L10 17.5L19 7.5" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  function getArt(key) {
    return ART[key] || ART['star'];
  }

  function getIcon(name) {
    return ICONS[name] || '';
  }

  global.ZebraArt = {
    get: getArt,
    icon: getIcon,
    has: function (key) { return Boolean(ART[key]); }
  };
})(window);
