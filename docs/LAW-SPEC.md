# LAW-SPEC: Brazil 13th Salary (Décimo Terceiro Salário — Lei 4.090/1962) (`br-decimo-terceiro`)

## 1. Metadata & Effective Window
- **App Slug**: `br-decimo-terceiro`
- **Jurisdiction**: Brazil (BR — CLT / Receita Federal / Previdência Social)
- **Statute / Scheme**: Law No. 4,090/1962 & Law No. 4,749/1965 — Prorated 13th Salary (1/12 per Month >= 15 Days Worked), 1st Installment 50% Zero-Deduction (Nov 30), & 2nd Installment Balance Minus Full 2026 INSS & IRRF (Dec 20)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: BRL (R$); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Presidência da República (Planalto) | Lei nº 4.090/1962 e Lei nº 4.749/1965 (Gratificação de Natal / 13º Salário) | https://www.planalto.gov.br/ccivil_03/leis/l4090.htm |
| S2 | Ministério da Previdência Social / Receita Federal | Tabela Progressiva INSS 2026 (Portaria MPS/MF nº 13/2026) e IRRF 2026 (Lei nº 15.270/2025) | https://www.gov.br/receitafederal/pt-br |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `grossMonthlySalaryBrl` | number | `> 0` | `4000` | Employee's December gross monthly salary in BRL. |
| `monthsWorked` | integer | `1..12` | `12` | Qualifying months in calendar year (working `>= 15` days in a month counts as 1/12). |

### 3.2 Core Statutory Rules (2026, S1, S2)
1. **Gross 13th Salary**: `gross13th = round2(grossMonthlySalaryBrl * (monthsWorked / 12))`.
2. **1st Installment (Paid by Nov 30)**: **`50%`** of `gross13th` with **zero INSS and zero IRRF deductions** (`firstInstallment = round2(gross13th * 0.50)`).
3. **2nd Installment (Paid by Dec 20; Dec 18 in 2026)**: `secondInstallment = round2(gross13th - firstInstallment - inssOnTotal13th - irrfOnTotal13th)`, where INSS (2026 progressive 7.5%–14% up to R$8,475.55 cap) and IRRF (2026 Law 15,270/2025: exempt up to R$5,000) are calculated on the **entire** `gross13th` separately from December salary.

### 3.3 Exact Calculation Algorithm
```text
gross13th = round2(grossMonthlySalaryBrl * (monthsWorked / 12))
firstInstallment = round2(gross13th * 0.50)
inss13th = calcInss2026(gross13th)
irrf13th = calcIrrf2026(gross13th, inss13th) # 0 if gross13th <= 5000
secondInstallment = round2(gross13th - firstInstallment - inss13th - irrf13th)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (R$4,000, 12m -> Gross R$4,000, 1st R$2,000 zero tax, 2026 INSS R$368.60, IRRF R$0 -> 2nd R$1,631.40)**: `grossMonthlySalaryBrl=4000, monthsWorked=12, gross13th=4000, firstInstallment=2000, inss13th=368.6, irrf13th=0, secondInstallment=1631.4` (S1, S2).
2. **Case 2 (R$3,600, 6m -> Gross R$1,800, 1st R$900 zero tax)**: `grossMonthlySalaryBrl=3600, monthsWorked=6, gross13th=1800, firstInstallment=900` (S1).
3. **Case 3 (2026 Min Wage R$1,621, 12m -> Gross R$1,621, 1st R$810.50, INSS 7.5% = R$121.58, IRRF R$0 -> 2nd R$688.92)**: `grossMonthlySalaryBrl=1621, monthsWorked=12, gross13th=1621, firstInstallment=810.5, inss13th=121.58, irrf13th=0, secondInstallment=688.92` (S2).
4. **Case 4 (R$5,000 exact 2026 IRRF exempt ceiling, 12m -> 1st R$2,500, IRRF R$0)**: `grossMonthlySalaryBrl=5000, monthsWorked=12, gross13th=5000, firstInstallment=2500, irrf13th=0` (S2).
5. **Case 5 (R$10,000 > 2026 INSS cap R$8,475.55, 12m -> 1st R$5,000, INSS capped at R$988.09)**: `grossMonthlySalaryBrl=10000, monthsWorked=12, gross13th=10000, firstInstallment=5000, inss13th=988.09` (S2).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Brazil 13th salary (Lei 4.090/62) 1/12 proration, 50% tax-free 1st installment, and 2026 INSS/IRRF on 2nd installment across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T2-B3 | `verified-enacted-in-force` | Blind runtime audit of `calc.js` matched Portaria 13/2026 INSS, Lei 15.270/2025 IRRF, 50% tax-free 1st installment, and all 5 spot checks (corrected Case 1 spec typo R$368.43 -> R$368.60); upgraded to R0-VERIFIED. | S1, S2 |
