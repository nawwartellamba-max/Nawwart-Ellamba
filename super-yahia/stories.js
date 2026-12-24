/* سوبر يحيي — قسم القصص: قصص الأنبياء وحكايات أطفال.
   كل مشهد: صورة رمزية + نص مكتوب + قراءة صوتية.
   مفيش أي رسم لنبي أو صحابي — صور رمزية بس (طبيعة، سفينة، نار، بحر، حوت، نملة، كورة...). */
(function () {
'use strict';

/* ---------- صور المشاهد: رسم رمزي بسيط ---------- */
var ART = {};

ART.night = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#1B3A5C"/><circle cx="252" cy="44" r="22" fill="#FFE9A8"/><circle cx="242" cy="38" r="20" fill="#1B3A5C"/><g fill="#FFF6E3"><circle cx="60" cy="40" r="2.6"/><circle cx="96" cy="66" r="2"/><circle cx="40" cy="96" r="1.8"/><circle cx="140" cy="34" r="2.2"/><circle cx="190" cy="58" r="1.7"/><circle cx="120" cy="104" r="2"/><circle cx="286" cy="96" r="2.2"/><circle cx="212" cy="112" r="1.6"/></g><path d="M0 150c40-16 70 10 108-2s64-24 100-10 78 6 112-6v48H0Z" fill="#122A44"/></svg>';

ART.sunMoon = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#8FD3FF"/><circle cx="78" cy="58" r="30" fill="#FFC53D"/><g stroke="#FFC53D" stroke-width="3.4" stroke-linecap="round"><path d="M78 14v-8M78 110v8M34 58h-8M122 58h8M47 27l-6-6M109 89l6 6M109 27l6-6M47 89l-6 6"/></g><circle cx="246" cy="52" r="22" fill="#FFF6E3"/><circle cx="236" cy="46" r="20" fill="#8FD3FF"/><path d="M0 150c48-14 80 8 120-4s70-22 104-8 66 4 96-4v46H0Z" fill="#4FBB70"/></svg>';

ART.garden = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#D6EDFF"/><path d="M0 128h320v52H0Z" fill="#4FBB70"/><path d="M0 128c30-8 52 6 80 0s56-14 90-6 60 12 90 4 44-4 60 0" fill="none" stroke="#3AA35C" stroke-width="5"/><rect x="60" y="70" width="10" height="58" rx="5" fill="#8B5E34"/><circle cx="65" cy="62" r="30" fill="#3AA35C"/><circle cx="42" cy="76" r="18" fill="#4FBB70"/><circle cx="90" cy="74" r="18" fill="#4FBB70"/><rect x="238" y="86" width="8" height="42" rx="4" fill="#8B5E34"/><circle cx="242" cy="78" r="22" fill="#3AA35C"/><circle cx="214" cy="112" r="6" fill="#FF7BA9"/><circle cx="196" cy="118" r="5" fill="#FFC53D"/><circle cx="118" cy="116" r="5" fill="#FF7BA9"/><circle cx="286" cy="116" r="6" fill="#FFC53D"/></svg>';

ART.tree = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#EAF3FA"/><path d="M0 140h320v40H0Z" fill="#C7E3B5"/><rect x="150" y="76" width="20" height="66" rx="10" fill="#8B5E34"/><path d="M160 104l-26-24M160 118l28-26" stroke="#8B5E34" stroke-width="8" stroke-linecap="round"/><circle cx="160" cy="66" r="44" fill="#3AA35C"/><circle cx="118" cy="82" r="26" fill="#4FBB70"/><circle cx="202" cy="82" r="26" fill="#4FBB70"/><circle cx="136" cy="52" r="7" fill="#E23B3B"/><circle cx="182" cy="64" r="7" fill="#E23B3B"/><circle cx="160" cy="92" r="7" fill="#E23B3B"/></svg>';

ART.river = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#D6EDFF"/><path d="M0 92c46-18 78 14 122 0s72-26 112-8 60 10 86-2v98H0Z" fill="#8FD3FF"/><path d="M0 122c44-14 76 12 120 0s74-22 114-6 56 8 86-2" fill="none" stroke="#5FB6EA" stroke-width="6"/><path d="M0 148c40-10 72 10 116 0s78-18 116-4 60 6 88-2" fill="none" stroke="#5FB6EA" stroke-width="5"/><circle cx="44" cy="60" r="12" fill="#FFF6E3"/><circle cx="52" cy="56" r="12" fill="#D6EDFF"/></svg>';

ART.ark = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#7FB8D8"/><path d="M0 118c30-14 56 12 92 0s64-18 100-4 78 10 128-6v72H0Z" fill="#4A87AB"/><path d="M0 150c36-10 66 12 104 0s72-16 110-2 70 6 106-6v38H0Z" fill="#376F91"/><path d="M78 104h164l-24 34H102Z" fill="#8B5E34"/><path d="M96 104V62h128v42" fill="none" stroke="#6B4527" stroke-width="8"/><path d="M108 62h104v-14H108Z" fill="#A9773F"/><circle cx="160" cy="46" r="9" fill="#FFC53D"/><path d="M258 34v58" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M258 34l26 8-26 8Z" fill="#E23B3B"/></svg>';

ART.flood = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#4A6E8A"/><path d="M0 96c26-16 48 12 82 0s60-20 96-6 70 12 142-8v98H0Z" fill="#376F91"/><path d="M0 132c30-14 52 12 88 0s66-18 102-4 72 8 130-10v62H0Z" fill="#2C5A78"/><path d="M0 162c34-10 58 10 94 0s70-14 106-2 74 4 120-8v28H0Z" fill="#244B66"/><g stroke="#BFE4F5" stroke-width="4" stroke-linecap="round"><path d="M40 26v34M40 26l-14 12M40 26l14 12"/><path d="M92 14v40M92 14l-14 12M92 14l14 12"/><path d="M250 20v36M250 20l-14 12M250 20l14 12"/><path d="M292 34v30M292 34l-12 10M292 34l12 10"/></g><path d="M140 20v30M140 20l-12 10M140 20l12 10" stroke="#BFE4F5" stroke-width="4" stroke-linecap="round"/></svg>';

ART.fire = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#FFE9C7"/><path d="M0 150h320v30H0Z" fill="#E8C79B"/><path d="M160 34c18 26 34 34 34 58a34 34 0 0 1-68 0c0-16 8-22 12-34 6 10 10 14 14 20 4-14 6-30 8-44Z" fill="#E23B3B"/><path d="M160 74c9 14 17 18 17 30a17 17 0 0 1-34 0c0-8 4-12 6-18 3 6 5 8 7 11 2-8 3-16 4-23Z" fill="#FFC53D"/><g fill="#FF7BA9"><circle cx="96" cy="140" r="6"/><circle cx="224" cy="140" r="6"/></g><path d="M60 158c14-10 26 6 40 0" stroke="#4FBB70" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M220 158c14-10 26 6 40 0" stroke="#4FBB70" stroke-width="4" fill="none" stroke-linecap="round"/></svg>';

ART.well = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#F6E2BE"/><path d="M0 132h320v48H0Z" fill="#E8C79B"/><rect x="104" y="86" width="112" height="56" rx="8" fill="#B08A63"/><path d="M96 86h128v-12H96Z" fill="#9C7954"/><rect x="140" y="70" width="40" height="18" fill="#2C5A78"/><path d="M126 86V52h68v34" fill="none" stroke="#8B5E34" stroke-width="6"/><path d="M160 40v14" stroke="#8B5E34" stroke-width="4"/><path d="M154 44h12" stroke="#8B5E34" stroke-width="4"/><g fill="#4A87AB"><circle cx="150" cy="104" r="4"/><circle cx="166" cy="114" r="3"/></g><path d="M240 60l8 18 18 8-18 8-8 18-8-18-18-8 18-8Z" fill="#FFC53D"/></svg>';

ART.desert = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#FFE9C7"/><circle cx="252" cy="48" r="26" fill="#FFC53D"/><path d="M0 118c46-26 82 4 122-10s70-22 108-6 60 12 90 0v78H0Z" fill="#E8C79B"/><path d="M0 146c42-16 76 8 118-4s74-16 112-2 60 6 90-4v44H0Z" fill="#D9B47F"/><rect x="72" y="86" width="9" height="44" rx="4" fill="#8B5E34"/><path d="M76 84c-14-6-22-18-22-30 12 2 20 10 22 22" fill="#3AA35C"/><path d="M76 84c14-6 22-18 22-30-12 2-20 10-22 22" fill="#4FBB70"/></svg>';

ART.camel = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#FFE9C7"/><path d="M0 132h320v48H0Z" fill="#E8C79B"/><path d="M96 128c-6-18 4-30 18-32 6-14 22-16 30-6 12-4 22 4 22 16l4 22Z" fill="#C89B62"/><path d="M164 108c6-14 16-22 26-18 8 2 8 12 2 18" fill="#C89B62"/><rect x="104" y="126" width="7" height="26" rx="3" fill="#A97A45"/><rect x="150" y="126" width="7" height="26" rx="3" fill="#A97A45"/><rect x="186" y="126" width="7" height="26" rx="3" fill="#A97A45"/><path d="M56 126h44l-6 30H62Z" fill="#B08A63"/><path d="M56 126h44" stroke="#8B5E34" stroke-width="4"/><circle cx="238" cy="96" r="5" fill="#FFC53D"/><circle cx="256" cy="110" r="4" fill="#FFC53D"/></svg>';

ART.palace = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#D6EDFF"/><path d="M0 138h320v42H0Z" fill="#E8C79B"/><rect x="70" y="82" width="180" height="56" fill="#F3E4C8"/><path d="M60 82h200v-14H60Z" fill="#E0C79E"/><g fill="#B08A63"><rect x="86" y="94" width="16" height="44" rx="4"/><rect x="126" y="94" width="16" height="44" rx="4"/><rect x="178" y="94" width="16" height="44" rx="4"/><rect x="218" y="94" width="16" height="44" rx="4"/></g><path d="M150 138V104a10 10 0 0 1 20 0v34Z" fill="#4A87AB"/><path d="M40 68l10-16 10 16Z" fill="#C89B62"/><path d="M260 68l10-16 10 16Z" fill="#C89B62"/></svg>';

ART.grain = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#FFF6E3"/><path d="M0 140h320v40H0Z" fill="#D9B47F"/><g stroke="#C9973F" stroke-width="5" stroke-linecap="round" fill="none"><path d="M80 140V76M160 140V64M240 140V80"/></g><g fill="#E8B94F"><ellipse cx="80" cy="70" rx="10" ry="16"/><ellipse cx="66" cy="96" rx="8" ry="13"/><ellipse cx="94" cy="96" rx="8" ry="13"/><ellipse cx="160" cy="58" rx="11" ry="17"/><ellipse cx="145" cy="86" rx="9" ry="14"/><ellipse cx="175" cy="86" rx="9" ry="14"/><ellipse cx="240" cy="74" rx="10" ry="16"/><ellipse cx="226" cy="100" rx="8" ry="13"/><ellipse cx="254" cy="100" rx="8" ry="13"/></g><rect x="196" y="122" width="46" height="26" rx="8" fill="#B08A63"/><path d="M196 134h46" stroke="#8B5E34" stroke-width="4"/></svg>';

ART.sea = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#2C5A78"/><path d="M0 100c28-14 52 10 86-2s66-18 100-4 72 10 134-8v94H0Z" fill="#376F91"/><path d="M0 140c30-12 56 10 92-2s68-16 104-2 74 8 124-10v54H0Z" fill="#244B66"/><g stroke="#BFE4F5" stroke-width="3" stroke-linecap="round" fill="none"><path d="M40 60c8-8 16 8 24 0s16 8 24 0"/><path d="M220 44c8-8 16 8 24 0s16 8 24 0"/></g></svg>';

ART.seasplit = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#BFE4F5"/><path d="M0 0h112c-16 60-10 120 8 180H0Z" fill="#4A87AB"/><path d="M208 0h112v180H196c18-60 24-120 12-180Z" fill="#4A87AB"/><path d="M0 0h104c-14 60-8 120 8 180H0Z" fill="#376F91" opacity=".5"/><path d="M216 0h104v180H204c16-60 22-120 12-180Z" fill="#376F91" opacity=".5"/><path d="M118 0h84l-10 180h-64Z" fill="#E8C79B"/><path d="M124 24l10 20-8 16M188 40l-10 18 8 16" stroke="#D9B47F" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="160" cy="96" r="9" fill="#FFC53D"/></svg>';

ART.whale = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#123A57"/><path d="M0 60c30-10 54 8 86 0s64-14 96-2 76 8 138-6v128H0Z" fill="#1B4A6B"/><path d="M46 104c26-26 74-34 112-24 22 6 34 18 30 30-4 14-26 22-52 22-32 0-64-10-90-28Z" fill="#4A87AB"/><path d="M188 92c14-10 30-4 34 8-12 6-24 4-34-8Z" fill="#4A87AB"/><path d="M56 122c10-8 22-6 28 4-12 6-22 4-28-4Z" fill="#2C5A78"/><circle cx="96" cy="106" r="4" fill="#EAF3FA"/><g fill="#BFE4F5" opacity=".8"><circle cx="240" cy="60" r="4"/><circle cx="258" cy="80" r="3"/><circle cx="228" cy="42" r="3"/></g><g fill="#FFF6E3"><circle cx="286" cy="30" r="2.4"/><circle cx="40" cy="34" r="2"/><circle cx="130" cy="26" r="2.2"/></g></svg>';

ART.cave = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#2B3A47"/><path d="M0 0h320v180H0Z" fill="#3C4C5A"/><path d="M96 180V96c0-34 28-58 64-58s64 24 64 58v84Z" fill="#1E2A34"/><path d="M160 44c-30 0-52 22-52 52v84h104V96c0-30-22-52-52-52Z" fill="#0F1A22" opacity=".55"/><path d="M126 180v-62a34 34 0 0 1 68 0v62Z" fill="#FFE9A8" opacity=".22"/><path d="M0 26l60-12M320 26l-60-12" stroke="#57697A" stroke-width="6" stroke-linecap="round"/><circle cx="160" cy="132" r="4" fill="#FFE9A8" opacity=".8"/></svg>';

ART.ants = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#FFF6E3"/><path d="M0 132h320v48H0Z" fill="#D9B47F"/><path d="M0 132c40-10 70 8 108 0s70-12 106-2 70 4 106-6" stroke="#C9973F" stroke-width="4" fill="none"/><g fill="#8B5E34"><ellipse cx="70" cy="118" rx="9" ry="6"/><ellipse cx="62" cy="112" rx="5" ry="4"/><ellipse cx="106" cy="104" rx="9" ry="6"/><ellipse cx="98" cy="98" rx="5" ry="4"/><ellipse cx="142" cy="118" rx="9" ry="6"/><ellipse cx="134" cy="112" rx="5" ry="4"/></g><g stroke="#8B5E34" stroke-width="2.4" stroke-linecap="round"><path d="M55 124l-4 6M64 126l2 6M91 110l-4 6M100 112l2 6M127 124l-4 6M136 126l2 6"/></g><g fill="#E8B94F"><circle cx="196" cy="120" r="5"/><circle cx="216" cy="112" r="4"/><circle cx="238" cy="122" r="5"/></g><circle cx="252" cy="52" r="22" fill="#FFC53D"/></svg>';

ART.bird = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#D6EDFF"/><path d="M0 140c46-12 78 8 118-2s72-14 108-2 60 4 94-6v50H0Z" fill="#4FBB70"/><path d="M136 96c14-18 44-20 60-6 8 6 10 16 6 26-4 10-16 16-30 16-18 0-40-12-36-36Z" fill="#C89B62"/><path d="M196 92c10-6 20-2 22 8-8 4-16 2-22-8Z" fill="#E23B3B"/><circle cx="186" cy="104" r="3.4" fill="#1B1B1B"/><path d="M146 108c-14 2-24 12-26 24 12-2 22-10 26-24Z" fill="#A97A45"/><path d="M160 130l-4 22M176 130l4 22" stroke="#A97A45" stroke-width="3.4" stroke-linecap="round"/><g fill="#FFC53D"><circle cx="70" cy="60" r="4"/><circle cx="260" cy="72" r="5"/></g></svg>';

ART.ball = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#BFE4F5"/><path d="M0 146h320v34H0Z" fill="#4FBB70"/><path d="M20 40h280" stroke="#fff" stroke-width="5"/><g stroke="#fff" stroke-width="2.4" opacity=".8"><path d="M40 40v70M80 40v70M120 40v70M160 40v70M200 40v70M240 40v70M280 40v70M30 70h270M30 100h270"/></g><circle cx="160" cy="112" r="26" fill="#fff" stroke="#1B1B1B" stroke-width="3"/><path d="M160 98l10 7-4 12h-12l-4-12Z" fill="#1B1B1B"/><path d="M160 86v12M172 105l10-4M148 105l-10-4M166 117l6 10M154 117l-6 10" stroke="#1B1B1B" stroke-width="2.6" stroke-linecap="round"/></svg>';

ART.window = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#EAF3FA"/><rect x="70" y="26" width="180" height="120" rx="8" fill="#D6EDFF" stroke="#B08A63" stroke-width="8"/><path d="M160 30v112M74 86h172" stroke="#B08A63" stroke-width="6"/><g stroke="#8FD3FF" stroke-width="2.4"><path d="M100 50l18 22-10 14M206 60l-16 18 8 12M140 96l12 16"/></g><path d="M188 96l16-12 6 16-14 8Z" fill="#BFE4F5" stroke="#8FD3FF" stroke-width="2"/><path d="M0 146h320v34H0Z" fill="#C7E3B5"/></svg>';

ART.purse = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#EAF3FA"/><path d="M0 132h320v48H0Z" fill="#C7E3B5"/><rect x="112" y="72" width="96" height="58" rx="12" fill="#8B5E34"/><path d="M112 92h96" stroke="#6B4527" stroke-width="4"/><rect x="146" y="104" width="28" height="16" rx="6" fill="#FFC53D"/><path d="M126 72c4-16 18-24 34-24s30 8 34 24" fill="none" stroke="#6B4527" stroke-width="6" stroke-linecap="round"/><g fill="#E8B94F"><circle cx="80" cy="150" r="5"/><circle cx="242" cy="146" r="4"/></g></svg>';

ART.seed = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#EAF3FA"/><circle cx="252" cy="44" r="22" fill="#FFC53D"/><path d="M0 110h320v70H0Z" fill="#8B5E34"/><path d="M0 110h320v14H0Z" fill="#A97A45"/><path d="M160 122V70" stroke="#3AA35C" stroke-width="7" stroke-linecap="round"/><path d="M160 96c-16-2-26-12-28-26 16 0 26 10 28 26Z" fill="#4FBB70"/><path d="M160 82c14-2 24-12 26-24-15 0-24 10-26 24Z" fill="#3AA35C"/><g stroke="#BFE4F5" stroke-width="4" stroke-linecap="round"><path d="M40 40v22M40 40l-10 10M40 40l10 10"/><path d="M96 26v22M96 26l-10 10M96 26l10 10"/></g><path d="M228 150c14-8 24 6 36 0" stroke="#4FBB70" stroke-width="4" fill="none" stroke-linecap="round"/></svg>';

ART.city = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#D6EDFF"/><circle cx="60" cy="40" r="18" fill="#FFC53D"/><path d="M0 140h320v40H0Z" fill="#E8C79B"/><g fill="#F3E4C8"><rect x="40" y="86" width="52" height="54" rx="4"/><rect x="110" y="72" width="44" height="68" rx="4"/><rect x="176" y="92" width="56" height="48" rx="4"/><rect x="248" y="78" width="44" height="62" rx="4"/></g><g fill="#8FD3FF"><rect x="52" y="98" width="12" height="12" rx="2"/><rect x="72" y="98" width="12" height="12" rx="2"/><rect x="120" y="86" width="10" height="10" rx="2"/><rect x="136" y="86" width="10" height="10" rx="2"/><rect x="188" y="104" width="12" height="12" rx="2"/><rect x="210" y="104" width="12" height="12" rx="2"/><rect x="258" y="92" width="10" height="10" rx="2"/><rect x="274" y="92" width="10" height="10" rx="2"/></g><path d="M132 140V108a8 8 0 0 1 16 0v32Z" fill="#8B5E34"/></svg>';

ART.dome = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#1B3A5C"/><g fill="#FFF6E3"><circle cx="50" cy="40" r="2.4"/><circle cx="270" cy="34" r="2"/><circle cx="120" cy="26" r="1.8"/><circle cx="230" cy="58" r="1.6"/></g><path d="M0 140h320v40H0Z" fill="#122A44"/><path d="M96 140V96a64 64 0 0 1 128 0v44Z" fill="#2C5A78"/><path d="M160 32v10" stroke="#FFC53D" stroke-width="4" stroke-linecap="round"/><circle cx="160" cy="28" r="5" fill="#FFC53D"/><g fill="#FFE9A8"><rect x="128" y="112" width="14" height="28" rx="6"/><rect x="178" y="112" width="14" height="28" rx="6"/></g><path d="M152 140v-14a8 8 0 0 1 16 0v14Z" fill="#FFE9A8"/></svg>';

ART.heart = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#FFE9C7"/><path d="M160 148c-46-30-74-54-74-80a38 38 0 0 1 74-14 38 38 0 0 1 74 14c0 26-28 50-74 80Z" fill="#E23B3B"/><g fill="#FF7BA9"><circle cx="52" cy="52" r="7"/><circle cx="266" cy="60" r="6"/><circle cx="240" cy="30" r="4"/></g></svg>';

ART.book = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#EAF3FA"/><path d="M0 142h320v38H0Z" fill="#C7E3B5"/><path d="M60 44h86c8 0 14 6 14 14v82H74c-8 0-14-6-14-14Z" fill="#FFF6E3" stroke="#B08A63" stroke-width="4"/><path d="M260 44h-86c-8 0-14 6-14 14v82h86c8 0 14-6 14-14Z" fill="#FFF6E3" stroke="#B08A63" stroke-width="4"/><path d="M160 58v82" stroke="#B08A63" stroke-width="4"/><g stroke="#8FD3FF" stroke-width="4" stroke-linecap="round"><path d="M82 74h58M82 92h58M82 110h40M180 74h58M180 92h58M180 110h40"/></g></svg>';

ART.mountain = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#BFE4F5"/><circle cx="252" cy="42" r="20" fill="#FFC53D"/><path d="M0 150h320v30H0Z" fill="#8FD3FF"/><path d="M0 150l84-84 56 56 34-30 74 58Z" fill="#8C9AA6"/><path d="M84 66l22 22-14 14-16-16Z" fill="#FFF6E3"/><path d="M174 92l16 14-10 10-14-12Z" fill="#EAF3FA"/><path d="M0 150c40-10 70 8 108 0s72-12 108-2 70 4 104-6v8H0Z" fill="#5FB6EA"/></svg>';

ART.lamp = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#2B3A47"/><path d="M0 148h320v32H0Z" fill="#1E2A34"/><path d="M160 24v18" stroke="#B08A63" stroke-width="4"/><path d="M136 44h48l-6 44h-36Z" fill="#FFE9A8" stroke="#C9973F" stroke-width="4"/><path d="M136 88h48l6 10h-60Z" fill="#C9973F"/><circle cx="160" cy="68" r="10" fill="#FFC53D"/><path d="M160 96v14" stroke="#C9973F" stroke-width="6"/><circle cx="160" cy="118" r="6" fill="#C9973F"/><g fill="#FFE9A8" opacity=".35"><circle cx="160" cy="68" r="34"/></g></svg>';

/* ---------- القصص ---------- */
var STORIES = [

{ id:'adam', kind:'prophet', title:'آدم عليه السلام', sub:'أول إنسان', art:'garden', scenes:[
  {art:'garden', text:'خلق الله السماوات والأرض، وخلق الجبال والأنهار والأشجار. ثم خلق أول إنسان من الأرض، واسمه آدم.'},
  {art:'sunMoon', text:'أمر الله الملائكة أن تسجد لآدم، فسجدوا كلهم. لكن إبليس رفض وتكبّر، وقال: أنا أفضل منه.'},
  {art:'tree', text:'وعلّم الله آدم أسماء كل الأشياء: هذا نهر، وهذا جبل، وهذه شجرة. فصار آدم يعرف ما حوله.'},
  {art:'garden', text:'عاش آدم وزوجه في الجنة، يأكلان من كل الثمر. وقال الله لهما: كلوا من كل مكان، إلا هذه الشجرة فلا تقرباها.'},
  {art:'night', text:'فجاء الشيطان ووسوس لهما حتى أكلا من الشجرة. فندما ندماً شديداً، وقالا: ربنا ظلمنا أنفسنا، وإن لم تغفر لنا وترحمنا لنكونن من الخاسرين.'},
  {art:'heart', text:'فغفر الله لهما، وأنزلهما إلى الأرض ليعيشا فيها ويعمُراها. ومن يومها، باب التوبة مفتوح لكل من أخطأ ورجع.'}
], lesson:'من أخطأ ثم اعترف بغلطه وتاب، غفر الله له. اليأس من رحمة الله هو الغلط الأكبر.',
  q:{q:'ماذا قال آدم وزوجه بعد أن أخطآ؟', right:'ربنا ظلمنا أنفسنا', wrong:['نحن لم نخطئ','الشيطان هو الذي أكل من الشجرة']} },

{ id:'nuh', kind:'prophet', title:'نوح عليه السلام', sub:'السفينة والطوفان', art:'ark', scenes:[
  {art:'city', text:'كان في قرية قوم يعبدون أصناماً من حجر، لا تسمع ولا تنفع. فأرسل الله إليهم نوحاً يقول لهم: يا قوم، اعبدوا الله وحده.'},
  {art:'night', text:'دعاهم نوح ليلاً ونهاراً سنين طويلة، فسخر أكثرهم منه، وآمن معه قليل. ولم ييأس نوح، وظلّ يدعوهم.'},
  {art:'ark', text:'فأمره الله أن يبني سفينة كبيرة. وكان الناس يمرّون عليه فيقولون: سفينة في الصحراء؟! ونوح يبني ولا يلتفت إلى سخريتهم.'},
  {art:'flood', text:'فلما جاء أمر الله، ركب نوح معه من آمن، وحمل من كل زوجين اثنين من الحيوانات. ثم انفتحت أبواب السماء بماء منهمر.'},
  {art:'flood', text:'وارتفع الماء حتى صار كالجبال. ونادى نوح ابنه: يا بُنيّ، اركب معنا. فقال: سآوي إلى جبل يعصمني من الماء. فحال بينهما الموج.'},
  {art:'mountain', text:'ثم قال الله: يا أرض ابلعي ماءك، ويا سماء أقلعي. فتوقّف المطر، ونزل الماء، واستوت السفينة على جبل الجودي.'}
], lesson:'النجاة في طاعة الله والثبات على الحق، والعناد يضرّ صاحبه. والداعية لا ييأس ولو طال الطريق.',
  q:{q:'أين استوت سفينة نوح بعد أن نزل الماء؟', right:'على جبل الجودي', wrong:['على سطح بيت','في وسط المدينة']} },

{ id:'ibrahim', kind:'prophet', title:'إبراهيم عليه السلام', sub:'البحث عن الله والنار الباردة', art:'fire', scenes:[
  {art:'city', text:'كان قوم إبراهيم يعبدون أصناماً من حجر. أما إبراهيم فكان يتفكّر: من خلق السماوات والأرض؟'},
  {art:'night', text:'نظر إبراهيم إلى الكوكب وقال: هذا ربي؟ فلما غاب قال: لا أحب الآفلين. ثم نظر إلى القمر، فلما غاب قال مثله.'},
  {art:'sunMoon', text:'فلما طلعت الشمس قال: هذا ربي؟ هذا أكبر! فلما غابت قال: يا قوم، إني بريء مما تشركون، إني وجهت وجهي للذي فطر السماوات والأرض.'},
  {art:'city', text:'ثم ذهب إبراهيم إلى الأصنام فكسّرها كلها، وترك الكبير لعلّهم يسألونه. فلما رجع قومه غضبوا وقالوا: من فعل هذا؟ قال: اسألوا الكبير، إن كان ينطق!'},
  {art:'fire', text:'فأشعل القوم ناراً عظيمة وألقوا إبراهيم فيها. فقال الله للنار: يا نار، كوني برداً وسلاماً على إبراهيم. فصارت النار باردة، وخرج سالماً.'},
  {art:'desert', text:'ثم هاجر إبراهيم إلى أرض أخرى، وبنى مع ابنه إسماعيل بيت الله الحرام، ورفعا قواعده وهما يدعوان: ربنا تقبّل منا.'},
  {art:'camel', text:'ورأى إبراهيم في المنام أنه يذبح ابنه إسماعيل. فقال إسماعيل: يا أبتِ، افعل ما تُؤمر. فلما أسلما، فداه الله بكبش عظيم، ومن هنا جاء عيد الأضحى.'}
], lesson:'من توكل على الله وصدق معه، كفاه الله وحفظه. والبحث عن الحق يبدأ بعقل يسأل.',
  q:{q:'ماذا حدث للنار عندما ألقي فيها إبراهيم؟', right:'صارت برداً وسلاماً', wrong:['ظلّت تشتعل بقوة','انطفأت وحدها فجأة']} },

{ id:'yusuf', kind:'prophet', title:'يوسف عليه السلام', sub:'أحسن القصص', art:'well', scenes:[
  {art:'night', text:'رأى يوسف في المنام أحد عشر كوكباً والشمس والقمر له ساجدين. فقال له أبوه يعقوب: يا بُنيّ، لا تقصّ رؤياك على إخوتك.'},
  {art:'well', text:'غار إخوة يوسف منه، فأخذوه وألقوه في البئر. ثم رجعوا إلى أبيهم يبكون ويقولون: أكله الذئب!'},
  {art:'camel', text:'ومرّت قافلة بالبئر، فأنزلوا دلوهم فوجدوا يوسف. فأخذوه معهم إلى مصر وباعوه هناك.'},
  {art:'palace', text:'وكبر يوسف في بيت عزيز مصر. ومرّ بظلم فدخل السجن وهو بريء، فصبر ولم يشتكِ، وظلّ يذكر الله.'},
  {art:'grain', text:'ورأى ملك مصر حلماً: سبع بقرات سمان يأكلهن سبع عجاف. ففسّره يوسف: سبع سنين خير، ثم سبع سنين جفاف، فخزّنوا في سنين الخير.'},
  {art:'heart', text:'فصار يوسف على خزائن مصر، فنجّى الله الناس من الجوع. وجاء إخوته يطلبون طعاماً فعرفهم، فقال: أنا يوسف. وسامحهم، وجمع الله شمله بأبيه وأهله.'}
], lesson:'الصبر عند الشدة، والعفو عند القدرة، أقوى من الانتقام. والله لا يضيع أجر من أحسن عملاً.',
  q:{q:'ماذا فعل يوسف مع إخوته في النهاية؟', right:'سامحهم وعفا عنهم', wrong:['عاقبهم بالسجن','طردهم من مصر']} },

{ id:'musa', kind:'prophet', title:'موسى عليه السلام', sub:'البحر ينشق', art:'seasplit', scenes:[
  {art:'river', text:'كان فرعون ملك مصر يظلم بني إسرائيل ويقتل أبناءهم. فأوحى الله إلى أم موسى أن تضعه في صندوق وتلقيه في النيل، فوضعته وقلبها يرتجف.'},
  {art:'palace', text:'وسار الصندوق مع الماء حتى وجدته امرأة فرعون، فأخذته وأحبّته وربّته في القصر. فكبر موسى في بيت عدوّه وهو لا يدري.'},
  {art:'desert', text:'وكبر موسى وخرج من مصر إلى أرض مدين، فرعى الغنم سنين طويلة، ثم رجع في طريقه فرأى ناراً عند الجبل.'},
  {art:'mountain', text:'فنادىه الله: يا موسى، إني أنا الله رب العالمين. وألقِ عصاك. فلما رآها تتحرك كأنها حية خاف وولّى، فقال له الله: لا تخف، إنك من الآمنين.'},
  {art:'palace', text:'فرجع موسى إلى فرعون مع أخيه هارون يدعوه إلى الله. فتكبّر فرعون وقال: أنا ربكم الأعلى. فأرسل الله عليه الآيات: الطوفان والجراد والقمل والضفادع والدم.'},
  {art:'seasplit', text:'فخرج موسى ببني إسرائيل ليلاً، فتبعهم فرعون بجيشه. فلما وصلوا إلى البحر أوحى الله إلى موسى: اضرب بعصاك البحر. فانفلق، فكان كل فرق كالطود العظيم، وعبروا سالمين.'},
  {art:'sea', text:'ولما دخل فرعون وجنوده في الطريق، أطبق الله عليهم البحر فأغرقهم، ونجّى موسى ومن معه. فالله ينصر المستضعفين ولا يترك الظالم.'}
], lesson:'الله مع المستضعفين. والظلم لا يدوم، ولو كان صاحبه قوياً، فالله أقوى من كل ظالم.',
  q:{q:'ماذا فعل الله بفرعون وجنوده؟', right:'أغرقهم في البحر', wrong:['أخرجهم من مصر سالمين','جعلهم يؤمنون بموسى']} },

{ id:'yunus', kind:'prophet', title:'يونس عليه السلام', sub:'في بطن الحوت', art:'whale', scenes:[
  {art:'city', text:'أرسل الله يونس إلى أهل نينوى، وكانوا كثيرين. فدعاهم إلى الله فلم يستجيبوا، فخرج من بينهم قبل أن يأذن الله له.'},
  {art:'ark', text:'فركب سفينة في البحر، فلما ثقلت السفينة اقترعوا على من ينزل منها، فكان يونس من الذين نزلوا، فألقي في البحر.'},
  {art:'whale', text:'فالتقمه حوت عظيم، فصار في بطن الحوت في ظلمات ثلاث: ظلمة الليل، وظلمة البحر، وظلمة بطن الحوت.'},
  {art:'night', text:'فنادى في الظلمات: لا إله إلا أنت، سبحانك، إني كنت من الظالمين. فاستجاب الله له ونجّاه من الغم، وكذلك ينجي المؤمنين.'},
  {art:'sea', text:'وأمر الله الحوت فألقاه على الشاطئ، وأنبت الله عليه شجرة من يقطين تظلّله، فعاد إليه قوته.'},
  {art:'city', text:'ورجع يونس إلى قومه فوجدهم قد آمنوا كلهم، وكانوا مائة ألف أو يزيدون، فآمنوا بالله ومتّعهم إلى حين.'}
], lesson:'الدعاء في الشدة مفتاح الفرج. ومن رجع إلى الله واعترف بذنبه، استجاب الله له.',
  q:{q:'ماذا قال يونس في بطن الحوت؟', right:'لا إله إلا أنت سبحانك إني كنت من الظالمين', wrong:['يا ليتني لم أركب السفينة','أنا لا أستحق الرحمة']} },

{ id:'sulaiman', kind:'prophet', title:'سليمان عليه السلام', sub:'النملة والهدهد', art:'ants', scenes:[
  {art:'dome', text:'كان سليمان نبياً وملكاً، ورث الملك عن أبيه داود. وعلّمه الله منطق الطير، وسخّر له الريح والجن.'},
  {art:'ants', text:'وخرج سليمان بجيشه، حتى إذا أتوا على وادي النمل قالت نملة: يا أيها النمل، ادخلوا مساكنكم لا يحطمنّكم سليمان وجنوده. فتبسّم ضاحكاً من قولها.'},
  {art:'bird', text:'وتفقّد سليمان الطير فلم يجد الهدهد. ثم جاء الهدهد بخبر عجيب: وجدت امرأة تحكم قوماً عظيماً، لها عرش كبير، وقومها يسجدون للشمس من دون الله.'},
  {art:'palace', text:'فأرسل إليها كتاباً يدعوها إلى الله. وأراد أن يريها قدرة الله، فأُتي بعرشها في لمح البصر. فقال سليمان: هذا من فضل ربي ليبلوني أأشكر أم أكفر.'},
  {art:'heart', text:'وجاءت الملكة، فرأت ما أعطاه الله سليمان، فعرفت الحق، وأسلمت مع سليمان لله رب العالمين.'},
  {art:'dome', text:'وكان سليمان يحكم بالعدل، ويشكر الله على كل نعمة، ويعرف أن الملك كله لله يعطيه من يشاء.'}
], lesson:'القوة الحقيقية هي الشكر. والرحمة بأصغر المخلوقات علامة على كبر القلب.',
  q:{q:'ماذا قالت النملة لباقي النمل؟', right:'ادخلوا مساكنكم', wrong:['اهربوا إلى البحر','نادوا على الهدهد']} },

{ id:'muhammad', kind:'prophet', title:'النبي محمد', sub:'الصادق الأمين', art:'dome', scenes:[
  {art:'city', text:'وُلد النبي محمد صلى الله عليه وسلم في مكة. مات أبوه قبل ولادته، وماتت أمه وهو صغير، فكفله جده عبد المطلب ثم عمه أبو طالب.'},
  {art:'desert', text:'ورعى محمد الغنم في الصحراء، فتعلم الصبر والرحمة. وكان صادقاً أميناً، فلقّبته قريش بـ«الصادق الأمين»، وكانوا يتركون أماناتهم عنده.'},
  {art:'cave', text:'ولما بلغ أربعين سنة نزل عليه الوحي في غار حراء، فبدأ يدعو الناس إلى عبادة الله وحده، وترك عبادة الأصنام.'},
  {art:'city', text:'فآذى المشركون النبي صلى الله عليه وسلم وأصحابه، فصبروا واحتسبوا. ثم أذن الله له بالهجرة إلى المدينة، فخرج مع صديقه أبو بكر.'},
  {art:'cave', text:'واختفيا في غار ثور، وجاء المشركون يبحثون عنهما. فقال أبو بكر: لو نظر أحدهم تحت قدميه لرآنا. فقال النبي صلى الله عليه وسلم: لا تحزن، إن الله معنا.'},
  {art:'dome', text:'ووصل إلى المدينة فبنى المسجد، وعاش بين الناس رحيماً عادلاً، فدخل الناس في دين الله أفواجاً، وترك لنا أخلاقاً نتعلم منها كل يوم.'}
], lesson:'الصدق والأمانة يجعلان الناس يثقون فيك. والرحمة والعدل يبنيان القلوب.',
  q:{q:'بماذا لقّبت قريش النبي صلى الله عليه وسلم؟', right:'الصادق الأمين', wrong:['الملك القوي','الشاعر الحكيم']} },

{ id:'haris', kind:'kid', title:'الحارس الذي كان يخاف', sub:'حكاية من ملاعب الكورة', art:'ball', scenes:[
  {art:'ball', text:'كان في فريقنا حارس اسمه رامي، وكان سريعاً وشجاعاً في التمرين، لكنه يخاف وقت الماتش. أول ما يجري الخصم بالكورة، يغمض عينيه.'},
  {art:'ball', text:'في المباراة النهائية، سدد الخصم كرة قوية. رامي خطف خطوة لورا، ودخل الجون. الفريق كله سكت، ورامي قعد على الأرض وزعّل.'},
  {art:'heart', text:'جاءه المدرب وقال: الخوف طبيعي، وكلنا بنخاف. بس اللي بيخاف ويثبت في مكانه، بيبقى الحارس الحقيقي. متبصّش للكورة، بصّ للاعب اللي بيجري.'},
  {art:'ball', text:'في الحصة اللي بعدها، وقف رامي في الجون وساب عينه مفتوحة. جت كرة قوية، فطمر عليها وضمّها لصدره. الفريق كله صقّف.'},
  {art:'heart', text:'وفاز الفريق، ومحدش قال إن رامي مش خايف. قالوا: رامي ثبت وثبت معاه الفريق كله.'}
], lesson:'الخوف مش عيب. العيب إنك تسيبه يمنعك. اللي بيواجه بيقوى.',
  q:{q:'إيه اللي نصح بيه المدرب رامي؟', right:'إنه يفتح عينه ويواجه', wrong:['إنه يسيب الفريق','إنه يبصّ للكورة بس']} },

{ id:'newkid', kind:'kid', title:'الولد الجديد في الفريق', sub:'حكاية عن الترحيب', art:'ball', scenes:[
  {art:'ball', text:'في أول يوم في المدرسة الجديدة، وقف كريم لوحده في الفناء. معاه كورة، بس محدش كلّمه، ومحدش عزمه يلعب.'},
  {art:'heart', text:'شافه ياسين، وقال لأصحابه: تعالى نعزمه. قالوا: أصلنا مش عارفينه. قال: طب نتعرف عليه!'},
  {art:'ball', text:'ياسين راح وقال: إحنا ناقصنا لاعب. تحب تلعب معانا؟ كريم ابتسم أول ابتسامة في يومه، ودخل الملعب.'},
  {art:'ball', text:'كريم كان بيلعب حلو، وسجل هدف في آخر الماتش. وفي الآخر قال: أنا كنت خايف أقف لوحدي، إنتو خليتوني أحس إني في مكاني.'},
  {art:'heart', text:'من يومها بقوا أصحاب. وعرف الفريق إن كلمة واحدة طيبة بتعمل صاحب جديد.'}
], lesson:'كلمة «تعالى العب معانا» ممكن تغيّر يوم حد بالكامل. الترحيب بالناس من أشطر الأهداف.',
  q:{q:'إيه اللي عمله ياسين لما شاف كريم لوحده؟', right:'عزمه يلعب معاهم', wrong:['سابه لوحده','ضحك عليه']} },

{ id:'window', kind:'kid', title:'الشباك المكسور', sub:'حكاية عن الصدق', art:'window', scenes:[
  {art:'ball', text:'كان أحمد بيلعب كورة في الشارع، والكورة طارت ولبست شباك البيت اللي جنبهم. الشباك اتكسر، وأحمد جري ودخل بيته بسرعة.'},
  {art:'window', text:'بالليل، فضل أحمد صاحي. كان بيفكر: لو محدش شافني، يبقى محدش هيعرف. بس هو عارف، وربنا عارف.'},
  {art:'heart', text:'الصبح، راح لأبو رامي الجار وقال: أنا اللي كسرت الشباك، وأنا آسف، وأنا هصلحه من مصروفي. أبو رامي بصّ له وقال: شكراً إنك قلت الحق.'},
  {art:'heart', text:'أبو رامي ما خدش منه فلوس، وقال: الصدق أغلى من الشباك. وبقى يحكي لكل الناس إن أحمد ولد أمين.'},
  {art:'ball', text:'وأحمد كمّل لعبه، بس بقي يلعب بعيد عن الشبابيك، وعرف إن الراحة الحقيقية إنك متخبيش حاجة.'}
], lesson:'الصدق بيريح القلب. لو غلطت، قول الحق واعتذر، أحسن من إنك تعيش خايف.',
  q:{q:'إيه اللي عمله أحمد الصبح؟', right:'راح اعترف واعتذر', wrong:['استخبى في بيته','قال إن القطة كسرت الشباك']} },

{ id:'purse', kind:'kid', title:'المحفظة في الشارع', sub:'حكاية عن الأمانة', art:'purse', scenes:[
  {art:'purse', text:'وهو راجع من المدرسة، لقى سامر محفظة على الأرض. فتحها فلقى فيها فلوس وشوية كروت واسم صاحبها.'},
  {art:'heart', text:'فكّر: الفلوس دي تجيب الكورة اللي نفسي فيها. بس بعدين قال: دي مش بتاعتي، وصاحبها أكيد زعلان ومحتاجها.'},
  {art:'city', text:'راح سامر مع باباه للعنوان اللي في الكارت. طنطوا الجرس، وفتح راجل كبير، ولما شاف المحفظة فرح فرحة كبيرة.'},
  {art:'heart', text:'قال الراجل: أنا كنت فاكرها ضاعت خلاص، وفيها حاجات مهمة. وخد سامر مكافأة، بس سامر قال: أنا مكنتش باخدها عشان مكافأة.'},
  {art:'heart', text:'ولما رجع البيت، حسّ إن قلبه مرتاح أكتر من أي كورة. وعرف إن الأمانة كنز.'}
], lesson:'الأمانة إنك ترجّع حق صاحبه، حتى لو محدش شافك. اللي أمين، الناس بتأمنه على كل حاجة.',
  q:{q:'إيه اللي عمله سامر بالمحفظة؟', right:'رجّعها لصاحبها', wrong:['خد الفلوس ورماها','سابها مكانها']} },

{ id:'seed', kind:'kid', title:'حبة القمح اللي استنّت', sub:'حكاية عن الصبر', art:'seed', scenes:[
  {art:'seed', text:'زرع يوسف حبة قمح في أصيص صغير، وحطّه على الشباك. كل يوم الصبح كان يروح يشوفها ويسقيها.'},
  {art:'seed', text:'عدّ يوم، ويومين، وأسبوع… ومفيش حاجة طلعت. قال: شكلها مش هتطلع. جاله إحباط وسابها.'},
  {art:'heart', text:'قالت له ماما: النبتة بتشتغل تحت الأرض قبل ما تبان. جذورها بتكبر في الهدوء. كمّل سقي واستنى.'},
  {art:'seed', text:'يوسف كمّل سقي كل يوم، ومشّى عن الأصيص. وفي يوم من الأيام، لقى خضرة صغيرة طالعة من التراب!'},
  {art:'tree', text:'شوية شوية، بقت النبتة كبيرة، وبقى ليها سنابل. ويوسف قال: لو كنت سيبتها في الأسبوع الأول، مكنتش شفت ده كله.'}
], lesson:'الصبر مش إنك تستنى وتسكت، الصبر إنك تكمّل شغلك كل يوم ولو مفيش نتيجة بسرعة.',
  q:{q:'إيه اللي قالته ماما ليوسف؟', right:'إن الجذور بتكبر تحت الأرض قبل ما النبتة تبان', wrong:['إن الحبة مش هتطلع','إنه يرمي الأصيص']} }

,
{ id:'idris', kind:'prophet', title:'إدريس عليه السلام', sub:'صديق نبي', art:'idris-1', scenes:[
  {art:'idris-1', text:'كان إدريس صديقاً نبياً، صدّق بالله وأطاعه في كل أمر.'},
  {art:'idris-2', text:'وكان صادقاً في قوله، لا يقول إلا الحق، ولا يخلف وعداً.'},
  {art:'idris-3', text:'وكان صابراً، يذكر الله في كل وقت، ويشكره على ما أعطاه.'},
  {art:'idris-4', text:'وكان من الصالحين، فرفعه الله مكاناً علياً.'},
  {art:'idris-5', text:'والقرآن أخبرنا عنه بأشياء قليلة، فلا نزيد عليها من عندنا.'}
], lesson:'الصدق وذكر الله يرفعان صاحبه.',
  q:{q:'ماذا فعل الله بإدريس؟', right:'رفعه مكاناً علياً', wrong:['أنزله إلى الأرض','جعله ملكاً']} },

{ id:'hud', kind:'prophet', title:'هود عليه السلام', sub:'قوم عاد', art:'hud-1', scenes:[
  {art:'hud-1', text:'أرسل الله هوداً إلى قوم عاد، وكانوا أمة عظيمة، أعطاهم الله أرضاً واسعة وقصوراً عالية وجنات وعيون.'},
  {art:'hud-2', text:'وكانوا يبنون على كل مكان عالٍ آية يعبثون، ويأتون مصانع كأنهم يخلدون.'},
  {art:'hud-3', text:'فقال لهم هود: اعبدوا الله ما لكم من إله غيره، واتقوه وأطيعون.'},
  {art:'hud-4', text:'فاستكبروا وقالوا: من أشد منا قوة؟'},
  {art:'hud-5', text:'فأرسل الله عليهم ريحاً صرصراً عاتية، سخرها عليهم سبع ليالٍ وثمانية أيام حسوماً.'},
  {art:'hud-6', text:'فأصبحوا كأنهم أعجاز نخل خاوية، وأصبحت ديارهم خالية.'},
  {art:'hud-7', text:'ونجا هود والذين آمنوا معه برحمة الله.'}
], lesson:'القوة ما تنفعش صاحبها لو تكبّر على ربه.',
  q:{q:'بماذا أهلك الله قوم عاد؟', right:'بريح شديدة', wrong:['بالطوفان','بالصيحة']} },

{ id:'salih', kind:'prophet', title:'صالح عليه السلام', sub:'ناقة الله', art:'salih-1', scenes:[
  {art:'salih-1', text:'أرسل الله صالحاً إلى قوم ثمود، وكانوا ينحتون من الجبال بيوتاً عظيمة.'},
  {art:'salih-2', text:'دعاهم صالح إلى عبادة الله وحده، فتكبّر أكثرهم وسخروا منه.'},
  {art:'salih-3', text:'وطلبوا آية، فأخرج الله لهم من الصخرة ناقة عظيمة، لها شرب يوم ولهم شرب يوم.'},
  {art:'salih-4', text:'وحذّرهم صالح: لا تمسّوها بسوء. لكنهم عقروها.'},
  {art:'salih-5', text:'فأخذتهم الصيحة، وأصبحت ديارهم خالية.'},
  {art:'salih-6', text:'ونجا صالح والذين آمنوا معه برحمة من الله.'}
], lesson:'العناد يضيّع صاحبه.',
  q:{q:'ماذا أخرج الله لقوم صالح من الصخرة؟', right:'ناقة عظيمة', wrong:['نهر جارٍ','شجرة كبيرة']} },

{ id:'lut', kind:'prophet', title:'لوط عليه السلام', sub:'الطهر والنجاة', art:'lut-1', scenes:[
  {art:'lut-1', text:'أرسل الله لوطاً إلى قوم كانوا يفعلون الفواحش، ويعتدون على الناس.'},
  {art:'lut-2', text:'دعاهم لوط إلى الطهر وترك المنكر، فاستكبروا وهدّدوه.'},
  {art:'lut-3', text:'وجاء رسل الله إلى لوط ضيفاً، فخاف عليهم من قومه.'},
  {art:'lut-4', text:'وأمره الله أن يخرج بأهله ليلاً، وقال: لا يلتفت منكم أحد.'},
  {art:'lut-5', text:'فأصبح قومه، فقلب الله ديارهم عاليها سافلها، وأمطر عليهم حجارة.'},
  {art:'lut-6', text:'ونجا لوط ومن آمن معه، وكانت امرأته من الهالكين.'}
], lesson:'الطهر ينجّي صاحبه.',
  q:{q:'ماذا فعل الله بقرية قوم لوط؟', right:'قلبها عاليها سافلها', wrong:['أغرقها بالبحر','حوّلها إلى جبل']} }
,
{ id:'shuayb', kind:'prophet', title:'شعيب عليه السلام', sub:'الكيل والميزان', art:'shuayb-1', scenes:[
  {art:'shuayb-1', text:'أرسل الله شعيباً إلى أهل مدين، وكانوا يبيعون بالكيل الناقص.'},
  {art:'shuayb-2', text:'قال لهم شعيب: أوفوا الكيل ولا تكونوا من المخسرين، وزنوا بالقسطاس المستقيم.'},
  {art:'shuayb-3', text:'وقال: لا تبخسوا الناس أشياءهم، ولا تعثوا في الأرض مفسدين.'},
  {art:'shuayb-4', text:'فاستهزؤوا به وقالوا: يا شعيب، أصلاتك تأمرك؟'},
  {art:'shuayb-5', text:'فأخذهم عذاب يوم الظلة، وأصبحت ديارهم خاوية.'},
  {art:'shuayb-6', text:'ونجا شعيب والذين آمنوا برحمة الله.'}
], lesson:'الأمانة في البيع والشراء من الإيمان.',
  q:{q:'بماذا أمر شعيب قومه؟', right:'بإتمام الكيل والميزان', wrong:['بزيادة الأرباح','بترك السوق']} },

{ id:'ismail', kind:'prophet', title:'إسماعيل عليه السلام', sub:'صادق الوعد', art:'ismail-1', scenes:[
  {art:'ismail-1', text:'كان إسماعيل ابن إبراهيم، صادق الوعد، لا يخلف ما وعد به.'},
  {art:'ismail-2', text:'وبنى إبراهيم وإسماعيل بيت الله الحرام، يرفعان قواعده ويدعوان الله.'},
  {art:'ismail-3', text:'وكان يأمر أهله بالصلاة والزكاة، ويعلّمهم الخير بفعله قبل قوله.'},
  {art:'ismail-4', text:'وابتُلي مع أبيه في أمر الذبح، فصدق وطاع، وفداه الله بكبش عظيم.'},
  {art:'ismail-5', text:'وسار إسماعيل على طريق الصدق، فكان رسولاً نبياً.'},
  {art:'ismail-6', text:'وترك الله في ذريته النبوة والبركة.'}
], lesson:'صدق الوعد صفة عظيمة.',
  q:{q:'ماذا كان إسماعيل لا يخلف؟', right:'وعده', wrong:['صلاته','سفره']} },

{ id:'ishaq', kind:'prophet', title:'إسحاق عليه السلام', sub:'بشرى الله', art:'ishaq-1', scenes:[
  {art:'ishaq-1', text:'بشّر الله إبراهيم بغلام عليم، وكان إسحاق بشرى من الله لوالده.'},
  {art:'ishaq-2', text:'وجاءت الملائكة بالبشرى، فتعجّبت امرأة إبراهيم، فبشّروها بإسحاق، ومن وراء إسحاق يعقوب.'},
  {art:'ishaq-3', text:'وكان إسحاق نبياً من الصالحين، أنعم الله عليه وهداه إلى صراط مستقيم.'},
  {art:'ishaq-4', text:'وبارك الله فيه وفي ذريته، فكان من نسله يعقوب وأنبياء كثيرون.'},
  {art:'ishaq-5', text:'والقرآن أخبرنا عنه بأشياء قليلة، فنؤمن به ولا نزيد على ما جاء.'}
], lesson:'بشارة الله تجي في وقتها.',
  q:{q:'من كان إسحاق؟', right:'بشرى من الله لإبراهيم', wrong:['ملك من الملائكة','صاحب سفينة']} },

{ id:'yaqub', kind:'prophet', title:'يعقوب عليه السلام', sub:'الصبر الجميل', art:'yaqub-1', scenes:[
  {art:'yaqub-1', text:'كان يعقوب يحب ابنه يوسف حباً كبيراً، وكان يشعر أن له شأناً عظيماً.'},
  {art:'yaqub-2', text:'فلما فقد يوسف صبر صبراً جميلاً، وقال: إنما أشكو بثي وحزني إلى الله.'},
  {art:'yaqub-3', text:'وحزن حتى ابيضّت عيناه، لكنه لم ييأس من رحمة الله.'},
  {art:'yaqub-4', text:'وقال لأبنائه: اذهبوا فتحسّسوا من يوسف وأخيه، ولا تيأسوا من روح الله.'},
  {art:'yaqub-5', text:'ورجع البشير بقميص يوسف، فارتدّ إليه بصره.'},
  {art:'yaqub-6', text:'وجمع الله شمله بابنه، فشكر الله على نعمته.'}
], lesson:'الصبر الجميل لا يقطع الرجاء.',
  q:{q:'ماذا كان يقول يعقوب في حزنه؟', right:'إنما أشكو بثي وحزني إلى الله', wrong:['لا أمل بعد اليوم','سأنتقم']} }
];
/* ---------- واجهة القصص ---------- */
var FKEY = 'super-yahia-stories-v1';
var doneStories = {};
try { var rawDone = localStorage.getItem(FKEY); if (rawDone) doneStories = JSON.parse(rawDone) || {}; } catch (e) { doneStories = {}; }
function saveDone() { try { localStorage.setItem(FKEY, JSON.stringify(doneStories)); } catch (e) {} }

var PROPHET_ORDER = ['adam','idris','nuh','hud','salih','ibrahim','lut','ismail','ishaq','yaqub','yusuf','ayyub','shuayb','musa','harun','dhulkifl','dawud','sulaiman','ilyas','alyasa','yunus','zakariya','yahya','isa','muhammad'];
function prophetRank(id) { var i = PROPHET_ORDER.indexOf(id); return i < 0 ? 999 : i; }

var tab = 'prophet';
var cur = { story: null, page: 0, answered: false };
var autoRead = false;
var audioEl = null;

var CSS = [
'.st-tabs{display:flex;gap:8px;margin:0 0 14px}',
'.st-tab{flex:1;font-family:inherit;font-size:.9rem;font-weight:800;padding:11px 8px;border-radius:14px;border:2px solid #CFE8F8;background:#fff;color:#2C6E8F;cursor:pointer}',
'.st-tab.is-on{background:var(--red,#E23B3B);border-color:var(--red,#E23B3B);color:#FFF6E3}',
'.st-list{display:grid;gap:11px;padding-bottom:8px}',
'.st-card{display:flex;align-items:center;gap:11px;background:var(--card,#FFFDF7);border:2px solid #CFE8F8;border-radius:18px;padding:10px;cursor:pointer;text-align:right;font-family:inherit;box-shadow:0 3px 10px rgba(30,110,160,.08)}',
'.st-card:active{transform:scale(.99)}',
'.st-thumb{flex:0 0 74px;width:74px;height:58px;border-radius:12px;overflow:hidden;background:#D6EDFF}',
'.st-thumb img{width:100%;height:100%;object-fit:cover;display:block}',
'.st-ctext{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}',
'.st-ctext strong{font-size:1rem;color:var(--blue-deep,#12496B)}',
'.st-ctext small{font-size:.76rem;color:#5E86A0;line-height:1.5}',
'.st-done{flex:0 0 24px;width:24px;height:24px;border-radius:50%;background:#4FBB70;color:#fff;display:grid;place-items:center;font-size:.8rem;font-weight:800}',
'.st-art{border-radius:20px;overflow:hidden;background:#D6EDFF;border:2px solid #CFE8F8;box-shadow:0 4px 12px rgba(30,110,160,.12);margin:0 0 14px}',
'.st-art{position:relative;min-height:120px}',
'.st-art img{display:block;width:100%;height:auto;opacity:0;transition:opacity .25s ease}',
'.st-art img.is-ready{opacity:1}',
'.st-spin{position:absolute;top:50%;left:50%;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;border:4px solid rgba(44,110,143,.18);border-top-color:#E23B3B;animation:stspin .8s linear infinite}',
'@keyframes stspin{to{transform:rotate(360deg)}}',
'.st-text{margin:0;font-size:1.12rem;line-height:2.05;color:#1E4055;font-weight:700;letter-spacing:.1px}',
'.st-dots{display:flex;gap:6px;justify-content:center;margin:14px 0 4px}',
'.st-dots i{width:9px;height:9px;border-radius:50%;background:rgba(30,110,160,.22)}',
'.st-dots i.on{background:var(--yellow,#FFC53D);width:22px;border-radius:999px}',
'.st-actions{display:flex;gap:9px;align-items:center;margin-top:16px}',
'.st-actions .next{flex:1;margin:0}',
'.st-audio{flex:0 0 auto;display:flex;align-items:center;gap:7px;font-family:inherit;font-weight:800;font-size:.92rem;padding:12px 14px;border-radius:14px;border:2px solid #CFE8F8;background:#fff;color:#2C6E8F;cursor:pointer}',
'.st-audio.is-on{background:#EAF7FF;border-color:#8FD3FF}',
'.st-audio svg{width:20px;height:20px}',
'.st-end .st-art{margin-bottom:12px}',
'.st-end h3{margin:0 0 6px;font-size:1.2rem;color:var(--blue-deep,#12496B)}',
'.st-end p.lesson{margin:0 0 14px;font-size:1.02rem;line-height:1.95;color:#1E4055;font-weight:700}',
'.st-toast{position:fixed;bottom:22px;left:50%;transform:translateX(-50%);background:#12496B;color:#FFF6E3;font-family:inherit;font-weight:800;font-size:.85rem;padding:11px 16px;border-radius:999px;z-index:99;opacity:0;transition:opacity .2s ease}',
'.st-toast.on{opacity:1}'
].join('\n');

function injectCSS() {
  if (document.getElementById('st-css')) return;
  var s = document.createElement('style');
  s.id = 'st-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
function toast(msg) {
  var t = document.getElementById('st-toast');
  if (!t) { t = document.createElement('div'); t.id = 'st-toast'; t.className = 'st-toast'; document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(t._t);
  t._t = setTimeout(function () { t.classList.remove('on'); }, 2200);
}
function artOf(key) { return '<div class="st-art"><span class="st-spin" aria-hidden="true"></span><img src="art/' + key + '.webp" alt="" width="800" height="450" decoding="async"></div>'; }
function thumbOf(key) { return '<div class="st-thumb"><img src="art/' + key + '.webp" alt="" loading="lazy"></div>'; }
function starsNow() { return typeof prog !== 'undefined' ? toAr(prog.stars) : '٠'; }

var BOOK_SVG = '<svg viewBox="0 0 24 24"><path d="M4 5.4c2.7-.9 5.1-.5 8 1.3 2.9-1.8 5.3-2.2 8-1.3v13c-2.7-.9-5.1-.5-8 1.3-2.9-1.8-5.3-2.2-8-1.3Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M12 6.7v13" fill="none" stroke="currentColor" stroke-width="1.9"/></svg>';
var SPK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.6h3.4L12 5.6v12.8L7.4 14.4H4Z" fill="currentColor"/><path d="M15.4 9.2a4 4 0 0 1 0 5.6M18 6.6a7.6 7.6 0 0 1 0 10.8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';

/* ---------- بناء الشاشات ---------- */
function buildUI() {
  injectCSS();
  var nav = document.querySelector('.sections');
  if (nav && !document.getElementById('go-stories')) {
    var b = document.createElement('button');
    b.className = 'section-card';
    b.id = 'go-stories';
    b.setAttribute('data-go', 'stories');
    b.innerHTML = '<span class="sc-badge" aria-hidden="true">' + BOOK_SVG + '</span>' +
      '<span class="sc-text"><strong>قصص</strong><small>حكايات الأنبياء وحكايات من حياتنا</small></span>' +
      '<span class="sc-count">' + toAr(STORIES.length) + ' قصة</span>';
    var speed = nav.querySelector('[data-go="speed"]');
    if (speed) nav.insertBefore(b, speed); else nav.appendChild(b);
  }
  if (!document.getElementById('screen-stories')) {
    var sec = document.createElement('section');
    sec.className = 'screen';
    sec.id = 'screen-stories';
    sec.innerHTML =
      '<header class="topbar">' +
        '<button class="back" data-go="home" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
        '<button class="star-pill" data-go="stars" aria-label="نجومي"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.1l2.7 5.6 6.1.8-4.5 4.2 1.2 6-5.5-3-5.5 3 1.2-6L3.2 9.5l6.1-.8Z" fill="#FFC53D" stroke="#F0A81E" stroke-width="1.5" stroke-linejoin="round"/></svg><b class="star-count">' + starsNow() + '</b></button>' +
        '<h2>قصص</h2>' +
      '</header>' +
      '<div class="st-tabs"><button class="st-tab is-on" data-tab="prophet">قصص الأنبياء</button><button class="st-tab" data-tab="kid">حكايات أطفال</button></div>' +
      '<div class="st-list" id="st-list"></div>';
    document.getElementById('app').appendChild(sec);
  }
  if (!document.getElementById('screen-story')) {
    var rd = document.createElement('section');
    rd.className = 'screen';
    rd.id = 'screen-story';
    rd.innerHTML =
      '<header class="topbar">' +
        '<button class="back" id="st-back" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
        '<button class="star-pill" data-go="stars" aria-label="نجومي"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.1l2.7 5.6 6.1.8-4.5 4.2 1.2 6-5.5-3-5.5 3 1.2-6L3.2 9.5l6.1-.8Z" fill="#FFC53D" stroke="#F0A81E" stroke-width="1.5" stroke-linejoin="round"/></svg><b class="star-count">' + starsNow() + '</b></button>' +
        '<h2 id="st-title">قصة</h2>' +
      '</header>' +
      '<div class="progress"><div class="bar"><i id="st-bar"></i></div><span class="count" id="st-count"></span></div>' +
      '<div id="st-page"></div>';
    document.getElementById('app').appendChild(rd);
  }
}

function renderList() {
  var box = document.getElementById('st-list');
  if (!box) return;
  var tabs = document.querySelectorAll('.st-tab');
  for (var i = 0; i < tabs.length; i++) tabs[i].classList.toggle('is-on', tabs[i].getAttribute('data-tab') === tab);
  var list = STORIES.filter(function (x) { return x.kind === tab; });
  if (tab === 'prophet') list.sort(function (a, b) { return prophetRank(a.id) - prophetRank(b.id); });
  box.innerHTML = list.map(function (s) {
    return '<button class="st-card" data-story="' + s.id + '">' +
      thumbOf(s.id + '-1') +
      '<span class="st-ctext"><strong>' + esc(s.title) + '</strong><small>' + esc(s.sub) + '، ' + toAr(s.scenes.length) + ' مشاهد</small></span>' +
      (doneStories[s.id] ? '<span class="st-done">✓</span>' : '') +
      '</button>';
  }).join('');
}

function stopAudio() {
  try { if (audioEl) { audioEl.pause(); audioEl = null; } } catch (e) {}
  try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
}

function arabicVoice() {
  if (!('speechSynthesis' in window)) return null;
  var vs = window.speechSynthesis.getVoices() || [];
  var ar = vs.filter(function (v) { return /^ar/i.test(v.lang || ''); });
  if (!ar.length) return null;
  var eg = ar.filter(function (v) { return /(^|[-_])eg($|[-_])|egypt/i.test((v.lang || '') + ' ' + (v.name || '')); });
  return eg[0] || ar[0];
}

function speak(text, onend) {
  try {
    if (!('speechSynthesis' in window)) { toast('القراءة الصوتية مش متاحة على الجهاز ده'); return; }
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'ar-EG';
    var v = arabicVoice();
    if (v) u.voice = v;
    u.rate = 0.92; u.pitch = 1.02;
    if (onend) u.onend = onend;
    window.speechSynthesis.speak(u);
  } catch (e) { toast('القراءة الصوتية مش متاحة على الجهاز ده'); }
}

/* صوت القصص القديمة: ملف واحد لكل قصة + توقيت كل مشهد */
var AUDIO = {"adam":{"src":"vo/stories/adam.mp3","segs":[[0.0,11.3],[11.3,23.04],[23.04,34.56],[34.56,47.11],[47.11,62.98],[62.98,75.62]],"lesson":[75.62,87.07],"q":[87.07,93.02],"total":93.02},"nuh":{"src":"vo/stories/nuh.mp3","segs":[[0.0,13.75],[13.75,26.02],[26.02,40.78],[40.78,54.0],[54.0,70.58],[70.58,83.35]],"lesson":[83.35,95.3],"q":[95.3,101.42],"total":101.42},"ibrahim":{"src":"vo/stories/ibrahim.mp3","segs":[[0.0,10.2],[10.2,23.95],[23.95,40.06],[40.06,57.5],[57.5,73.78],[73.78,86.04],[86.04,102.65]],"lesson":[102.65,114.24],"q":[114.24,120.74],"total":120.74},"yusuf":{"src":"vo/stories/yusuf.mp3","segs":[[0.0,13.37],[13.37,24.26],[24.26,34.22],[34.22,45.72],[45.72,61.3],[61.3,79.13]],"lesson":[79.13,91.54],"q":[91.54,97.63],"total":97.63},"musa":{"src":"vo/stories/musa.mp3","segs":[[0.0,14.62],[14.62,27.6],[27.6,38.18],[38.18,55.22],[55.22,72.72],[72.72,91.73],[91.73,106.08]],"lesson":[106.08,118.13],"q":[118.13,123.86],"total":123.86},"yunus":{"src":"vo/stories/yunus.mp3","segs":[[0.0,12.26],[12.26,23.95],[23.95,34.73],[34.73,48.5],[48.5,58.27],[58.27,69.55]],"lesson":[69.55,80.09],"q":[80.09,85.34],"total":85.34},"sulaiman":{"src":"vo/stories/sulaiman.mp3","segs":[[0.0,11.35],[11.35,27.29],[27.29,43.49],[43.49,60.17],[60.17,70.13],[70.13,80.42]],"lesson":[80.42,90.89],"q":[90.89,96.24],"total":96.24},"muhammad":{"src":"vo/stories/muhammad.mp3","segs":[[0.0,15.58],[15.58,29.88],[29.88,41.11],[41.11,55.08],[55.08,72.89],[72.89,86.35]],"lesson":[86.35,96.5],"q":[96.5,103.58],"total":103.58},"haris":{"src":"vo/stories/haris.mp3","segs":[[0.0,14.5],[14.5,29.86],[29.86,47.04],[47.04,61.87],[61.87,72.1]],"lesson":[72.1,82.9],"q":[82.9,88.42],"total":88.42},"newkid":{"src":"vo/stories/newkid.mp3","segs":[[0.0,12.53],[12.53,24.82],[24.82,37.8],[37.8,51.82],[51.82,61.01]],"lesson":[61.01,72.43],"q":[72.43,79.22],"total":79.22},"window":{"src":"vo/stories/window.mp3","segs":[[0.0,13.15],[13.15,26.5],[26.5,42.41],[42.41,53.93],[53.93,64.3]],"lesson":[64.3,75.38],"q":[75.38,80.52],"total":80.52},"purse":{"src":"vo/stories/purse.mp3","segs":[[0.0,11.59],[11.59,24.36],[24.36,36.91],[36.91,51.62],[51.62,61.27]],"lesson":[61.27,73.54],"q":[73.54,79.08],"total":79.08},"seed":{"src":"vo/stories/seed.mp3","segs":[[0.0,11.21],[11.21,25.03],[25.03,37.27],[37.27,48.72],[48.72,61.97]],"lesson":[61.97,73.32],"q":[73.32,78.48],"total":78.48}};

/* صوت القصص الجديدة: ملف صغير لكل مشهد */
function clipSrc(s, i) { return 'vo/stories/' + s.id + '-' + (i + 1) + '.mp3'; }
function preloadClip(src) { try { var a = new Audio(); a.preload = 'auto'; a.src = src; } catch (e) {} }

var playToken = 0;
var playingNow = false;

function setAudioBtn(on) {
  playingNow = !!on;
  var btn = document.getElementById('st-audio-btn');
  if (!btn) return;
  var state = (on === true) ? true : !!(audioEl && !audioEl.paused);
  btn.classList.toggle('is-on', state);
  var span = btn.querySelector('span');
  if (span) span.textContent = state ? 'وقف' : 'اسمع';
}

function syncAudioBtn() { setAudioBtn(); }

function playElement(a, text, onend) {
  var my = ++playToken;
  var fell = false;
  function fallback() { if (!fell && my === playToken) { fell = true; speak(text, onend); } }
  a.addEventListener('error', fallback);
  a.addEventListener('play', syncAudioBtn);
  a.addEventListener('pause', syncAudioBtn);
  a.addEventListener('ended', function () {
    if (my !== playToken) return;
    syncAudioBtn();
    if (onend) { var f = onend; onend = null; f(); }
  });
  var p = a.play();
  if (p && p.catch) p.catch(fallback);
  setAudioBtn(true);
}

function playSeg(map, seg, text, onend) {
  stopAudio();
  if (!map || !seg) { speak(text, onend); return; }
  var a = new Audio();
  a.src = map.src; a.preload = 'auto';
  audioEl = a;
  a.addEventListener('loadedmetadata', function () { try { a.currentTime = seg[0] + 0.02; } catch (e) {} });
  a.addEventListener('timeupdate', function () {
    if (a.currentTime >= seg[1] - 0.05 && !a.ended) {
      try { a.pause(); } catch (e) {}
      if (onend) { var f = onend; onend = null; f(); }
    }
  });
  playElement(a, text, onend);
}

function playClip(src, text, onend) {
  stopAudio();
  var a = new Audio();
  a.src = src; a.preload = 'auto';
  audioEl = a;
  playElement(a, text, onend);
}

function readCurrent() {
  var s = cur.story; if (!s) return;
  var map = AUDIO[s.id];
  function advance() {
    if (!autoRead) return;
    if (cur.page < s.scenes.length) { cur.page += 1; renderPage(); }
  }
  if (cur.page < s.scenes.length) {
    if (map) { playSeg(map, map.segs[cur.page], s.scenes[cur.page].text, advance); return; }
    playClip(clipSrc(s, cur.page), s.scenes[cur.page].text, advance);
    if (cur.page + 1 < s.scenes.length) preloadClip(clipSrc(s, cur.page + 1));
    else preloadClip('vo/stories/' + s.id + '-l.mp3');
    return;
  }
  if (map) {
    playSeg(map, map.lesson, s.lesson, function () { playSeg(map, map.q, s.q.q); });
    return;
  }
  playClip('vo/stories/' + s.id + '-l.mp3', s.lesson, function () {
    playClip('vo/stories/' + s.id + '-q.mp3', s.q.q);
  });
}

function renderPage() {
  var host = document.getElementById('st-page');
  var s = cur.story; if (!host || !s) return;
  var total = s.scenes.length;
  var i = cur.page;
  var bar = document.getElementById('st-bar');
  var cnt = document.getElementById('st-count');
  var title = document.getElementById('st-title');
  if (title) title.textContent = s.title;
  var dots = '';
  for (var d = 0; d < total; d++) dots += '<i class="' + (d === i ? 'on' : '') + '"></i>';

  if (i < total) {
    var sc = s.scenes[i];
    if (bar) bar.style.width = Math.round(((i + 1) / total) * 100) + '%';
    if (cnt) cnt.textContent = 'مشهد ' + toAr(i + 1) + ' من ' + toAr(total);
    host.innerHTML = artOf(s.id + '-' + (i + 1)) +
      '<p class="st-text">' + esc(sc.text) + '</p>' +
      '<div class="st-dots">' + dots + '</div>' +
      '<div class="st-actions">' +
        '<button class="st-audio" id="st-audio-btn">' + SPK_SVG + '<span>اسمع</span></button>' +
        '<button class="next" id="st-next">' + (i + 1 === total ? 'العبرة' : 'التالي') + '</button>' +
      '</div>';
    window.scrollTo(0, 0);
    try { var nx = new Image(); nx.src = 'art/' + s.id + '-' + (i + 2) + '.webp'; } catch (e) {}
    var img = host.querySelector('.st-art img');
    var startedScene = false;
    function beginScene() {
      if (startedScene) return;
      startedScene = true;
      if (autoRead) readCurrent();
    }
    if (img) {
      img.addEventListener('load', function () { img.classList.add('is-ready'); }, { once: true });
      img.addEventListener('error', function () {}, { once: true });
    }
    if (cur.page === 0) {
      beginScene();
      setTimeout(function () { if (img) img.classList.add('is-ready'); }, 2500);
    } else if (img && !(img.complete && img.naturalWidth)) {
      setTimeout(function () { beginScene(); }, 1800);
    } else {
      beginScene();
    }
    return;
  }

  /* صفحة العبرة والسؤال */
  if (bar) bar.style.width = '100%';
  if (cnt) cnt.textContent = 'خلصت القصة';
  var opts = [s.q.right].concat(s.q.wrong);
  for (var k = opts.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var t = opts[k]; opts[k] = opts[j]; opts[j] = t; }
  host.innerHTML = artOf(s.id + '-' + total) +
    '<div class="card st-end">' +
      '<h3>العبرة</h3>' +
      '<p class="lesson">' + esc(s.lesson) + '</p>' +
      '<div class="question"><span class="label">سؤال</span><p>' + esc(s.q.q) + '</p></div>' +
      '<div class="options" id="st-opts">' + opts.map(function (o) {
        return '<button class="opt" data-ok="' + (o === s.q.right ? '1' : '0') + '">' + esc(o) + '</button>';
      }).join('') + '</div>' +
      '<div class="feedback" id="st-fb" hidden></div>' +
      '<div class="st-actions">' +
        '<button class="st-audio" id="st-audio-btn">' + SPK_SVG + '<span>اسمع</span></button>' +
        '<button class="next" data-go="stories" id="st-more">قصص تانية</button>' +
      '</div>' +
    '</div>';
  window.scrollTo(0, 0);
  if (autoRead) readCurrent();
}

function openStory(id) {
  var s = null;
  for (var i = 0; i < STORIES.length; i++) if (STORIES[i].id === id) s = STORIES[i];
  if (!s) return;
  cur = { story: s, page: 0, answered: false };
  autoRead = true;
  stopAudio();
  show('story');
  renderPage();
  if (!AUDIO[s.id]) preloadClip(clipSrc(s, 0));
}

function awardStory(s) {
  if (doneStories[s.id]) return false;
  doneStories[s.id] = true; saveDone();
  if (typeof prog !== 'undefined') { prog.stars += 1; if (typeof saveProg === 'function') saveProg(); }
  if (typeof refreshStars === 'function') refreshStars();
  if (typeof sfx !== 'undefined' && sfx.win) sfx.win();
  return true;
}

/* ---------- الأحداث ---------- */
document.addEventListener('click', function (ev) {
  var t = ev.target;
  var tabBtn = t.closest('.st-tab');
  if (tabBtn) { tab = tabBtn.getAttribute('data-tab'); if (sfx) sfx.tap(); renderList(); return; }

  var card = t.closest('[data-story]');
  if (card) { if (sfx) sfx.tap(); openStory(card.getAttribute('data-story')); return; }

  var goStories = t.closest('[data-go="stories"]');
  if (goStories) { setTimeout(function () { renderList(); }, 0); }

  var back = t.closest('#st-back');
  if (back) { stopAudio(); setAudioBtn(false); autoRead = false; if (sfx) sfx.tap(); show('stories'); renderList(); return; }

  var next = t.closest('#st-next');
  if (next) { stopAudio(); if (sfx) sfx.tap(); cur.page += 1; renderPage(); return; }

  var aud = t.closest('#st-audio-btn');
  if (aud) {
    if (audioEl && !audioEl.paused) { autoRead = false; stopAudio(); setAudioBtn(false); return; }
    autoRead = true; if (sfx) sfx.tap(); readCurrent(); return;
  }

  var opt = t.closest('#st-opts .opt');
  if (opt && !opt.disabled) {
    var all = document.querySelectorAll('#st-opts .opt');
    var right = opt.getAttribute('data-ok') === '1';
    for (var i = 0; i < all.length; i++) {
      all[i].disabled = true;
      if (all[i].getAttribute('data-ok') === '1') all[i].classList.add('is-correct');
    }
    if (!right) opt.classList.add('is-wrong');
    var fb = document.getElementById('st-fb');
    var gained = false;
    if (right) gained = awardStory(cur.story);
    if (fb) {
      fb.hidden = false;
      fb.innerHTML = '<div class="fb-text">' + (right ? 'جول! إجابة صح' : 'قربت… الإجابة الصح هي: ' + esc(cur.story.q.right)) + '</div>' +
        (gained ? '<div class="unlock-card"><span class="uc-label">مكافأة جديدة!</span><div class="uc-ico">' + STAR_SVG + '</div><strong>نجمة زيادة على القصة</strong></div>' : '');
    }
    if (right) { if (sfx) sfx.ok(); } else { if (sfx) sfx.no(); }
    return;
  }
});

window.addEventListener('beforeunload', stopAudio);

window.__stDebug = { readCurrent: readCurrent, audio: function () { return AUDIO; }, cur: function () { return cur; }, el: function () { return audioEl; } };

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', buildUI);
else buildUI();
if ('speechSynthesis' in window) {
  try { window.speechSynthesis.onvoiceschanged = function () {}; window.speechSynthesis.getVoices(); } catch (e) {}
}

})();
