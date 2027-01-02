'use strict';

const messages = {
  en: {
    title: 'AU Negative Gearing Tax Calculator (FY 2026–27)',
    skipToMain: 'Skip to calculator',
    appName: 'AU Negative Gearing 2026–27',
    appSub: 'Australia · ATO FY 2026–27 Resident Rates (15% / 30% / 37% / 45% + 2% Medicare)',
    langLabel: 'Language',
    offlineSave: 'Offline version',
    offlineTitle: 'Download standalone offline HTML file',
    about: 'About',
    close: 'Close',
    lawBadge: 'ATO FY 2026–27 (eff. 2026-07-01): 0% ($0–$18.2k) · 15% ($18.2k–$45k) · 30% ($45k–$135k) · 37% ($135k–$190k) · 45% (>$190k) + 2% Medicare',
    msSaving: 'Tax Impact',
    msNetRent: 'Net Rental',
    msAfterTax: 'After-Tax',
    inputsHeading: 'Income, Rent & Expenses (FY 2026–27)',
    resetBtn: 'Reset',
    presetMid: '$120k · -$15k Loss',
    presetHigh: '$180k · -$20k Loss',
    presetLow15: '$40k · 15% Bracket',
    presetPos: '$100k · +$10k Profit',
    lblIncome: 'Other Taxable Income (AUD/yr)',
    hintIncome: 'Annual salary and other assessable income before rental result (0–10,000,000 AUD, ungrouped).',
    lblRent: 'Annual Gross Rent (AUD/yr)',
    hintRent: 'Total annual rental income received from the investment property (0–5,000,000 AUD).',
    lblExpenses: 'Deductible Expenses (AUD/yr)',
    hintExpenses: 'Annual loan interest, council rates, insurance, management fees, and depreciation (0–5,000,000 AUD).',
    lblMedicare: 'Resident Medicare Levy (2%)',
    optMedYes: 'Yes (+2% Medicare Levy)',
    optMedNo: 'No (0% / Exempt)',
    hintMedicare: 'Australian residents generally pay a 2% Medicare Levy on taxable income (excludes low-income shade-in & MLS).',
    saveToggle: 'Save in this browser',
    clearSaved: 'Clear saved data',
    confirmClear: 'Confirm clear?',
    cancelBtn: 'Cancel',
    resultsHeading: 'FY 2026–27 Tax Impact Estimate',
    copyBtn: 'Copy',
    csvBtn: 'Export CSV',
    shareBtn: 'Share',
    printBtn: 'Print A4',
    kpiSaving: 'Annual Tax Saving / Refund',
    kpiExtraTax: 'Extra Annual Tax Payable',
    kpiNetRent: 'Pre-Tax Net Rental Result',
    kpiAfterTax: 'After-Tax Annual Cashflow',
    kpiTaxableAfter: 'Taxable Income With Property',
    breakdownHeading: 'ATO FY 2026–27 Tax Comparison Breakdown',
    rowStatus: 'Gearing Status',
    rowNetRent: 'Net Rental Result (Rent − Expenses)',
    rowTaxableBefore: 'Taxable Income (Before Property)',
    rowTaxableAfter: 'Taxable Income (With Property)',
    rowMarginal: 'Marginal Rate (Before → After)',
    rowIncomeTaxBefore: 'Income Tax Before Property',
    rowMedicareBefore: 'Medicare Levy Before (2%)',
    rowTotalTaxBefore: 'Total Tax Before Property',
    rowIncomeTaxAfter: 'Income Tax With Property',
    rowMedicareAfter: 'Medicare Levy With Property',
    rowTotalTaxAfter: 'Total Tax With Property',
    rowTaxSaving: 'Net Tax Saving / (−Extra Tax)',
    rowAfterTax: 'After-Tax Property Cashflow',
    valNegative: 'Negatively Geared (Rental Loss)',
    valPositive: 'Positively Geared (Rental Profit)',
    valNeutral: 'Tax Neutral ($0 Net Rental)',
    stNegative: 'Negatively geared: net rental loss offsets your other taxable income under ATO FY 2026–27 resident brackets.',
    stPositive: 'Positively geared: net rental profit is added to your taxable income, increasing total annual tax payable.',
    stNeutral: 'Tax neutral: gross rental income equals deductible expenses, producing $0.00 tax impact.',
    errInvalidInput: 'Check the highlighted input (ungrouped non-negative AUD amounts within valid range).',
    sourcesHeading: 'Official ATO Sources (FY 2026–27) & Scope Limits',
    caveatText: 'Offline indicative estimate based on ATO FY 2026–27 resident individual tax rates (effective 1 July 2026, including the enacted 15% lowest bracket from $18,201–$45,000) and ITAA 1997 rental loss deductions. Excludes Medicare Levy low-income shade-in, Medicare Levy Surcharge (MLS), LITO, HELP/HECS repayments, Div 293, non-resident rates, and CGT on disposal. Not official tax advice.',
    aboutBody: '100% local offline calculator for Australia ATO FY 2026–27 negative gearing property tax savings (15%/30%/37%/45% + optional 2% Medicare Levy). All inputs stay on your device.',
    fixedVersion: 'Standalone offline HTML snapshot (no automatic online updates).',
    manualCopyLabel: 'Clipboard blocked — select and copy the text below:',
    copied: 'Summary copied.',
    shared: 'Link copied.',
    copyFailed: 'Manual copy box opened.',
    csvDone: 'CSV exported.',
    undoNotice: 'Change applied. You can undo.',
    undoBtn: 'Undo',
    browserUpdates: 'Automatic online updates',
    checkUpdate: 'Check for updates',
    checking: 'Checking…',
    latest: 'Up to date',
    updated: 'Update ready',
    updateFailed: 'Update check failed',
    conflictNotice: 'Saved data was updated in another tab.',
    reloadLatest: 'Reload latest',
    overwriteSaved: 'Overwrite',
    corruptNotice: 'Corrupted local storage detected.',
    recoverDefaults: 'Recover',
    clearCorruptOnly: 'Clear storage only',
    resetInputsToo: 'Clear & reset inputs',
    clearFailedNotice: 'Unable to clear browser storage.',
    retryClear: 'Retry',
    shareApp: "Share this app"
  },
  'zh-TW': {
    title: '澳洲房產負扣稅試算 (FY 2026–27)',
    skipToMain: '跳至試算表',
    appName: '澳洲房產負扣稅 2026–27',
    appSub: '澳洲 ATO FY 2026–27 居民稅率（15%／30%／37%／45% + 2% Medicare Levy）',
    langLabel: '語言',
    offlineSave: '離線版本',
    offlineTitle: '下載可完全離線使用的單檔 HTML',
    about: '關於',
    close: '關閉',
    lawBadge: 'ATO FY 2026–27（2026-07-01 生效）：0% ($0–$18.2k) · 15% ($18.2k–$45k) · 30% ($45k–$135k) · 37% ($135k–$190k) · 45% (>$190k) + 2% Medicare',
    msSaving: '年度節稅',
    msNetRent: '淨租金損益',
    msAfterTax: '稅後現金流',
    inputsHeading: '所得、租金與可抵扣費用 (FY 2026–27)',
    resetBtn: '重設',
    presetMid: 'A$120k · 虧損 -$15k',
    presetHigh: 'A$180k · 虧損 -$20k',
    presetLow15: 'A$40k · 15% 級距',
    presetPos: 'A$100k · 正現金流 +$10k',
    lblIncome: '其他應稅所得（AUD／年）',
    hintIncome: '扣除房產損益前之年薪與其他應稅所得（0–10,000,000 AUD，勿加千分位逗號）。',
    lblRent: '全年毛租金收入（AUD／年）',
    hintRent: '投資房全年實際收取之租金總額（0–5,000,000 AUD）。',
    lblExpenses: '全年可抵扣費用（AUD／年）',
    hintExpenses: '房貸利息、市政費、保險、物業管理費與折舊總額（0–5,000,000 AUD）。',
    lblMedicare: '居民健保稅 Medicare Levy (2%)',
    optMedYes: '計入（+2% 健保稅）',
    optMedNo: '不計入（0%／豁免）',
    hintMedicare: '澳洲稅務居民一般須就應稅所得繳納 2% Medicare Levy（不含低收入遞減與 MLS 附加稅）。',
    saveToggle: '儲存在此瀏覽器',
    clearSaved: '清除已存資料',
    confirmClear: '確定清除？',
    cancelBtn: '取消',
    resultsHeading: 'FY 2026–27 負扣稅節稅試算結果',
    copyBtn: '複製摘要',
    csvBtn: '匯出 CSV',
    shareBtn: '分享連結',
    printBtn: '列印 A4',
    kpiSaving: '年度節稅／退稅額',
    kpiExtraTax: '年度增加應納稅額',
    kpiNetRent: '稅前淨租金損益',
    kpiAfterTax: '稅後年度現金流',
    kpiTaxableAfter: '計入房產後應稅所得',
    breakdownHeading: 'ATO FY 2026–27 稅額對照明細',
    rowStatus: '房產現金流狀態',
    rowNetRent: '淨租金損益（租金 − 可抵扣費用）',
    rowTaxableBefore: '原應稅所得（計入房產前）',
    rowTaxableAfter: '計入房產後應稅所得',
    rowMarginal: '邊際稅率（計入前 → 計入後）',
    rowIncomeTaxBefore: '原個人所得稅',
    rowMedicareBefore: '原 Medicare Levy (2%)',
    rowTotalTaxBefore: '計入房產前總稅額',
    rowIncomeTaxAfter: '計入房產後個人所得稅',
    rowMedicareAfter: '計入房產後 Medicare Levy',
    rowTotalTaxAfter: '計入房產後總稅額',
    rowTaxSaving: '淨節稅額／（負數為補稅）',
    rowAfterTax: '房產稅後年度現金流',
    valNegative: '負扣稅（租金淨虧損）',
    valPositive: '正現金流（租金淨利）',
    valNeutral: '收支平衡（淨租金 A$0）',
    stNegative: '負扣稅狀態：投資房淨虧損可依 ATO FY 2026–27 居民級距抵減其他應稅所得。',
    stPositive: '正現金流狀態：淨租金盈餘計入應稅所得，將增加年度應納稅額。',
    stNeutral: '收支平衡：毛租金與可抵扣費用相等，年度稅負影響為 A$0.00。',
    errInvalidInput: '請檢查標示欄位（請輸入有效範圍內、無千分位逗號之非負 AUD 金額）。',
    sourcesHeading: 'ATO 官方依據 (FY 2026–27) 與試算範圍說明',
    caveatText: '本工具為離線參考試算器，依據澳洲 ATO FY 2026–27 居民個人所得稅級距（2026-07-01 生效，最低課稅級距 $18,201–$45,000 正式降為 15%）及 ITAA 1997 房產負扣稅抵減規則編製。未計入低收入 Medicare 遞減、MLS 附加稅、LITO、HELP/HECS 學貸還款、Div 293、非居民稅率及出售資本利得稅（CGT）。非正式稅務建議。',
    aboutBody: '100% 本機離線運作的澳洲 FY 2026–27 房產負扣稅試算器（15%／30%／37%／45% + 選配 2% Medicare Levy）。所有資料均不離開您的裝置。',
    fixedVersion: '單檔離線版本（不含自動線上檢查更新）。',
    manualCopyLabel: '剪貼簿存取受限 — 請手動選取並複製下方文字：',
    copied: '已複製試算摘要。',
    shared: '已複製分享連結。',
    copyFailed: '已開啟手動複製視窗。',
    csvDone: '已匯出 CSV 檔案。',
    undoNotice: '已套用變更，可復原。',
    undoBtn: '復原',
    browserUpdates: '線上自動檢查更新',
    checkUpdate: '檢查更新',
    checking: '檢查中…',
    latest: '已是最新版',
    updated: '新版本已就緒',
    updateFailed: '檢查更新失敗',
    conflictNotice: '其他分頁已更新儲存資料。',
    reloadLatest: '重新載入',
    overwriteSaved: '覆蓋儲存',
    corruptNotice: '偵測到本機儲存資料損毀。',
    recoverDefaults: '復原處理',
    clearCorruptOnly: '僅清除儲存資料',
    resetInputsToo: '清除並重設欄位',
    clearFailedNotice: '無法清除瀏覽器儲存資料。',
    retryClear: '重試',
    shareApp: "分享這個 App"
  }
};

function matchLanguage(tag) {
  if (!tag || typeof tag !== 'string') return null;
  const norm = tag.trim().toLowerCase();
  if (norm === 'zh-tw' || norm === 'zh-hant' || norm.startsWith('zh-hant-') || norm === 'zh-hk') return 'zh-TW';
  if (norm === 'en' || norm.startsWith('en-')) return 'en';
  return null;
}

function detectLanguage(list) {
  if (Array.isArray(list)) {
    for (const item of list) {
      const m = matchLanguage(item);
      if (m) return m;
    }
  }
  return 'en';
}


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module === 'object' && module.exports) {
  module.exports = { messages, matchLanguage, detectLanguage };
}
