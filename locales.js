'use strict';

// (A)-class Brazil-specific app: UI supports Portuguese (pt) + English (en) only.
// Unsupported primary browser languages fall back to English per webapp-kit/languages.md.
const messages = {
  "en": {
    "name": "English",
    "appTitle": "BR 13º Salário",
    "regionBadge": "BR Only",
    "language": "Language",
    "auto": "Automatic",
    "help": "Help & Rules",
    "close": "Close",
    "heroLabel": "Total net 13th salary",
    "effectiveDedBadge": "Total deductions: {pct}%",
    "statusExempt": "IRRF Exempt",
    "statusReduced": "Lei 15.270 Redutor",
    "statusStandard": "Standard IRRF",
    "firstLabel": "1st Instalment (by Nov 30)",
    "firstNote": "50% gross · No tax deductions",
    "secondLabel": "2nd Instalment (by Dec 20)",
    "secondNote": "50% − full INSS & IRRF",
    "salaryLabel": "Monthly gross salary (BRL)",
    "monthsLabel": "Months worked in year (1–12 avos)",
    "proratedNote": "Prorated gross ({m}/12 avos): {val}",
    "monthsRuleHint": "Each month with ≥ 15 days worked counts as 1/12.",
    "dependentsLabel": "IRRF dependents",
    "dependentsNote": "R$ 189.59/dep vs. R$ 607.20 simplified",
    "chartTitle": "13th Salary Split Breakdown",
    "legendFirst": "1st (Nov)",
    "legendSecond": "2nd (Dec)",
    "legendInss": "INSS",
    "legendIrrf": "IRRF",
    "bdGross": "Gross 13th ({m}/12)",
    "bdInss": "INSS (progressive)",
    "bdIrrf": "IRRF (exclusive)",
    "bdNet": "Total net",
    "bdEffRate": "Eff. {pct}%",
    "bdInssCeiling": "Capped at INSS ceiling",
    "bdIrrfSimplified": "Simplified R$ 607.20",
    "bdIrrfLegal": "Legal ded. {val}",
    "bdIrrfRedutor": "Redutor −{val}",
    "bdNetPct": "{pct}% of gross",
    "copySummary": "Copy summary",
    "reset": "Reset",
    "copied": "Summary copied to clipboard.",
    "copyFallback": "Copy failed. Please select and copy from screen.",
    "resetDone": "Inputs reset.",
    "undo": "Undo",
    "disclaimerShort": "Local estimate only (Brazil {year} INSS & IRRF tables). Not official tax, labor, or legal advice.",
    "reviewDueNotice": "Reference tables may need review (review due: {date}). Calculations remain open — verify official rates before payroll use.",
    "ruleHeading": "Tax Table Year",
    "rule2026": "2026 · INSS min R$ 1,621 + IRRF exempt ≤ R$ 5k (Lei 15.270)",
    "rule2025": "2025 · INSS min R$ 1,518 + IRRF May–Dec 2025",
    "ruleNote": "Per Lei nº 4.090/1962 & Lei nº 4.749/1965, the 1st instalment (due Nov 30) pays 50% of accrued 13th gross with zero tax deductions. The 2nd instalment (due Dec 20) settles full progressive INSS (Portaria MPS/MF nº 13/2026) and exclusive IRRF (Receita Federal / Lei nº 15.270/2025, comparing legal deductions vs. R$ 607.20 simplified discount).",
    "regionHeading": "Applicable Region & Disclaimer",
    "regionNotice": "Built strictly for Brazilian CLT 13º salário payroll rules (BR). All inputs and calculations run locally on your device with zero uploads. Official payroll may vary with variable pay averages, judicial alimony, or union rules — for estimation reference only, not formal tax or legal advice.",
    "pastTitle": "Version history",
    "pastCurrent": "Current version",
    "pastHint": "Open a fixed version in a new tab with separate settings, or download its HTML file. Your current app stays unchanged.",
    "openPast": "Open",
    "savePast": "Download",
    "pastAll": "Show all versions",
    "pastLoading": "Loading…",
    "pastEmpty": "No earlier versions available.",
    "pastUnavailable": "Connect to the internet and reopen version history to retry.",
    "installApple": "In Safari, tap Share → Add to Home Screen → Add.",
    "installAndroid": "In Chrome, open the ⋮ menu and choose Install or Add to Home screen. Follow the prompts.",
    "download": "Download offline HTML",
    "browserUpdates": "Your browser checks for updates when you open this page.",
    "updates": "To update this installed app, select “Check for updates and install”. The new version takes effect next time you open it.",
    "downloadHelp": "Save the current version as an offline HTML file. This does not update the installed app. Download again for a newer version.",
    "fixedVersion": "The HTML file never updates itself, even online. Download it again for a newer version.",
    "author": "TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.",
    "feedback": "Report issue / suggestion / wish",
    "moreApps": "More apps by TaiOne ↗",
    "moreAppsAria": "More apps by TaiOne (opens in a new tab)",
    "share": "Share",
    "shareCopied": "Link copied.",
    "shareFailed": "Unable to share or copy the link.",
    "checkUpdate": "Check for updates and install",
    "checking": "Checking…",
    "latest": "Already up to date.",
    "updated": "Update saved. It will apply next time you open the app.",
    "updateFailed": "Update failed. Try again when online.",
    "summaryTemplate": "BR 13º Salário ({year})\nGross: {salary}/mo · {months}/12 avos · {deps} dep.\n1st Instalment (Nov): {first}\n2nd Instalment (Dec): {second}\nTotal Net: {net} (INSS {inss} · IRRF {irrf})"
  },
  "pt": {
    "name": "Português (BR)",
    "appTitle": "13º Salário BR",
    "regionBadge": "Somente BR",
    "language": "Idioma",
    "auto": "Automático",
    "help": "Regras e Ajuda",
    "close": "Fechar",
    "heroLabel": "13º salário líquido total",
    "effectiveDedBadge": "Descontos totais: {pct}%",
    "statusExempt": "IRRF Isento",
    "statusReduced": "Redutor Lei 15.270",
    "statusStandard": "IRRF Padrão",
    "firstLabel": "1ª Parcela (até 30 Nov)",
    "firstNote": "50% do bruto · Sem descontos",
    "secondLabel": "2ª Parcela (até 20 Dez)",
    "secondNote": "50% − INSS e IRRF totais",
    "salaryLabel": "Salário bruto mensal (R$)",
    "monthsLabel": "Meses trabalhados no ano (1–12 avos)",
    "proratedNote": "Bruto proporcional ({m}/12 avos): {val}",
    "monthsRuleHint": "Cada mês com ≥ 15 dias trabalhados conta como 1/12.",
    "dependentsLabel": "Dependentes no IRRF",
    "dependentsNote": "R$ 189,59/dep. vs. R$ 607,20 simplificado",
    "chartTitle": "Divisão do 13º Salário",
    "legendFirst": "1ª (Nov)",
    "legendSecond": "2ª (Dez)",
    "legendInss": "INSS",
    "legendIrrf": "IRRF",
    "bdGross": "Bruto ({m}/12)",
    "bdInss": "INSS (progressivo)",
    "bdIrrf": "IRRF (exclusivo)",
    "bdNet": "Líquido total",
    "bdEffRate": "Alíq. ef. {pct}%",
    "bdInssCeiling": "Teto do INSS atingido",
    "bdIrrfSimplified": "Simplificado R$ 607,20",
    "bdIrrfLegal": "Dedução legal {val}",
    "bdIrrfRedutor": "Redutor −{val}",
    "bdNetPct": "{pct}% do bruto",
    "copySummary": "Copiar resumo",
    "reset": "Redefinir",
    "copied": "Resumo copiado para a área de transferência.",
    "copyFallback": "Falha ao copiar. Selecione e copie da tela.",
    "resetDone": "Valores redefinidos.",
    "undo": "Desfazer",
    "disclaimerShort": "Estimativa local (tabelas INSS e IRRF {year} do Brasil). Não constitui aconselhamento fiscal, trabalhista ou jurídico.",
    "reviewDueNotice": "As tabelas de referência podem precisar de revisão (prazo: {date}). O cálculo segue aberto — confira as alíquotas oficiais vigentes antes da folha.",
    "ruleHeading": "Ano das Tabelas",
    "rule2026": "2026 · INSS mín. R$ 1.621 + IRRF isento ≤ R$ 5 mil (Lei 15.270)",
    "rule2025": "2025 · INSS mín. R$ 1.518 + IRRF Mai–Dez 2025",
    "ruleNote": "Pelas Leis nº 4.090/1962 e nº 4.749/1965, a 1ª parcela (até 30/11) paga 50% do 13º bruto proporcional sem descontos. A 2ª parcela (até 20/12) desconta integralmente o INSS progressivo (Portaria MPS/MF nº 13/2026) e o IRRF exclusivo na fonte (Receita Federal / Lei nº 15.270/2025, aplicando automaticamente o maior benefício entre deduções legais e o desconto simplificado de R$ 607,20).",
    "regionHeading": "Região Aplicável e Aviso Legal",
    "regionNotice": "Desenvolvido exclusivamente para as regras da CLT no Brasil (BR). Todos os cálculos rodam localmente no seu dispositivo, sem envio de dados. O holerite real pode variar conforme médias de horas extras, comissões, pensão alimentícia ou acordos coletivos — uso apenas referencial.",
    "pastTitle": "Histórico de versões",
    "pastCurrent": "Versão atual",
    "pastHint": "Abra uma versão fixa em outra aba com configurações separadas ou baixe o arquivo HTML. A versão atual não muda.",
    "openPast": "Abrir",
    "savePast": "Baixar",
    "pastAll": "Ver todas as versões",
    "pastLoading": "Carregando…",
    "pastEmpty": "Não há versões anteriores disponíveis.",
    "pastUnavailable": "Confira a conexão e abra o histórico novamente.",
    "installApple": "No Safari, toque em Compartilhar → Adicionar à Tela de Início → Adicionar.",
    "installAndroid": "No Chrome, abra o menu ⋮, escolha Instalar ou Adicionar à tela inicial e siga as instruções.",
    "download": "Baixar HTML para uso offline",
    "browserUpdates": "O navegador procura atualizações ao abrir a página.",
    "updates": "Para atualizar o aplicativo instalado, toque em “Verificar e instalar atualizações”. A nova versão será usada na próxima abertura.",
    "downloadHelp": "Salva a versão atual como HTML offline. O download não atualiza o aplicativo instalado. Baixe o arquivo novamente após atualizar.",
    "fixedVersion": "O arquivo HTML não se atualiza sozinho, mesmo com internet. Baixe-o novamente para obter uma versão mais recente.",
    "author": "TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.",
    "feedback": "Relatar problema / sugestão / ideia",
    "moreApps": "Mais apps de TaiOne ↗",
    "moreAppsAria": "Mais apps de TaiOne (abre em uma nova aba)",
    "share": "Compartilhar",
    "shareCopied": "Link copiado.",
    "shareFailed": "Não foi possível compartilhar ou copiar o link.",
    "checkUpdate": "Verificar e instalar atualizações",
    "checking": "Verificando…",
    "latest": "Você já tem a versão mais recente.",
    "updated": "A nova versão será aplicada na próxima vez que abrir o app.",
    "updateFailed": "Falha ao atualizar. Confira a conexão e tente novamente.",
    "summaryTemplate": "13º Salário BR ({year})\nSalário bruto: {salary}/mês · {months}/12 avos · {deps} dep.\n1ª Parcela (Nov): {first}\n2ª Parcela (Dez): {second}\nLíquido Total: {net} (INSS {inss} · IRRF {irrf})"
  }
};

function matchLanguage(code) {
  if (!code) return null;
  const tag = String(code).trim().toLowerCase().replaceAll('_', '-');
  const [base] = tag.split('-');
  if (base === 'pt') return 'pt';
  if (base === 'en') return 'en';
  return null;
}

function detectLanguage(list, fallback) {
  const primary = Array.isArray(list) && list.length ? list[0] : fallback;
  return matchLanguage(primary) || 'en';
}


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _t = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _t.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _t.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { messages, matchLanguage, detectLanguage };
}
