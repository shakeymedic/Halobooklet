# EM Evidence HALO QRH (Adults): clinical wording fixes

26 December 2026 · draft for the owner's review · starting revision `b4f246f` · nothing committed, pushed or deployed

## Summary

- **Changed:** 19 findings (C02, C03, C05, C09, C11 to C16, C18, C20 to C27).
- **Not changed, owner's settled decision:** C01.
- **Not changed, not in the second check:** C04, C06, C07, C08, C10, C17, C19, C28. The second check covered only critical and high findings.
- **Not changed, source not verified:** none. I opened a source for every change below.
- **Files changed:** `Index.html` (wording only) and a new `test/clinical.test.mjs`. No image, email address, logo or branding was changed.
- **Checks:** the build works and all 29 tests pass (18 existing, 11 new). Nine of the new tests check changed wording, and all nine fail on the old text. The other two guard the settled decisions and page overflow.

## Please decide or check

1. **C11, lidocaine maximum.** Sources differ for plain lidocaine: the UK product licence says 200 mg, BTS says 250 mg. I used the lower figure, which also matches the 20 ml (200 mg) on the kit list. The BNF site is blocked from here, so please check it.
2. **C03, oxytocin.** The second check suggested giving oxytocin only if bleeding. I did not do that, because NICE recommends a preventive uterotonic after caesarean birth. NICE's choice there is carbetocin (NG235, 1.10.13), not oxytocin. I found no source that settles the drug or timing during arrest. Please agree this with obstetrics.
3. **C20, skull-base fracture.** The Defence guidance lists this as a contraindication to nasal packing. The card says "normally contraindicated — senior ENT/Max-Fax input", so packing stays possible as a last resort. "Normally" is my wording.
4. **C13, tension pneumothorax.** NICE NG39 covers major trauma. The card now leads with open thoracostomy and no longer mentions a needle. Decide whether you want a needle option for non-trauma patients.
5. **C26, diagram.** Panel 8 of `images/efona.png` still goes from railroading the tube to inflating the cuff. I corrected the caption under it. The picture itself needs redrawing.
6. **C27, stock.** The card now says 1.5 litres. Check that the cupboard holds that much before this goes live.
7. **C16, drainage limit.** This rests on European (ESC) guidance, which the card already cites. I did not find a UK figure.

## Changed

"Prepare" is page 1 of a card and "Action" is page 2. Only the words that changed are shown. "Certainty" is how sure I am that the new wording matches the source.

| ID | Card | Old words | New words | Source and section | Certainty |
|---|---|---|---|---|---|
| C02 | Hysterotomy, Action 1 | Ignore bleeding; there is no cardiac output. | Bleeding is usually minimal in arrest: do not delay delivery for it. | [FPHC pregnancy consensus 2025](https://fphc.rcsed.ac.uk/media/3923/consensus-statement-pregnant-pt.pdf), recommendation 18: "likely to be minimal during cardiac arrest" | High |
| C02 | Hysterotomy, Action 4 | Pack uterus. Close abdomen… | Pack uterus. If bleeding (recheck after ROSC): compress uterus with two hands. Close abdomen… | [FPHC 2025](https://fphc.rcsed.ac.uk/media/3923/consensus-statement-pregnant-pt.pdf), recommendation 20: "compressing the uterus with two hands via the abdominal incision" | High |
| C03 | Hysterotomy, Action 4 | Oxytocin 5iu slow IV (never rapid bolus), Antibiotics, TXA 1g. | Oxytocin 5 units slow IV over at least 2 min (never rapid bolus), Antibiotics. If haemorrhage suspected: TXA 1g IV over 10 min. | TXA: [NICE NG235](https://www.nice.org.uk/guidance/ng235/chapter/Recommendations), 1.10.35, and [OAA Obstetric QRH 2024](https://www.oaa-anaes.ac.uk/downloads/oaa-qrh/june-2024-v1.2/final-obs-qrh-v.1.2.pdf), obstetric cardiac arrest: "1g if haemorrhage suspected". Oxytocin rate: OAA QRH, postpartum haemorrhage, Box B: "given over at least 2 min" | High for TXA; medium for oxytocin, as the rate comes from haemorrhage care |
| C05 | Thoracotomy, Prepare | ERC 2025: ≤15 min from loss of vital signs. | RCUK 2025: Expertise? Equipment? Environment? Elapsed time <15 min from loss of vital signs. | [RCUK 2025 traumatic arrest algorithm](https://www.resus.org.uk/sites/default/files/2025-10/Traumatic%20cardiac%20arrest%20algorithm%202025.pdf), thoracotomy box: "Elapsed time? < 15 min". "From loss of vital signs" was already on the card | High |
| C05 | Thoracotomy, Action | ≤15 min from loss of vital signs (ERC 2025); blunt <10 min. | <15 min from loss of vital signs, with expertise, equipment and environment (RCUK 2025); blunt <10 min. | As above. The blunt limit was not part of this finding and is unchanged | High |
| C09 | Escharotomy, Prepare | Absent Doppler flow or distal SpO₂ <95% (without systemic hypotension/hypoxia). Loss of pulses is late. | Weakening or absent Doppler flow, or distal SpO₂ <95% (without systemic hypotension/hypoxia). Act before pulses are lost. | [UK EMSB manual](https://www.britishburnassociation.org/wp-content/uploads/2024/07/2020-Manual-18th-Edition-for-printers-final.pdf), Chapter 7, Escharotomy: "before pulses are lost but when there is evidence of decreasing circulation" | High |
| C09 | Escharotomy, Action | Absent Doppler / distal SpO₂ <95%. | Weakening or absent Doppler / distal SpO₂ <95% (without systemic hypotension/hypoxia). | EMSB as above. [Northern Burn Care Network](https://www.northern-burncare-network.nhs.uk/ext/d/75668), Escharotomies, lists hypovolaemia and cold as confounders. The 95% figure and its qualifier are from the [MSD Manual](https://www.msdmanuals.com/professional/injuries-poisoning/how-to-do-skin-soft-tissue-and-minor-surgical-procedures/how-to-do-burn-escharotomy), Indications (not UK; already cited on the card) | High |
| C11 | Chest drain, Prepare | Max 3mg/kg plain (7mg/kg with adrenaline) — TOTAL across all procedures. | Max 3mg/kg plain, cap 200mg (7mg/kg with adrenaline, cap 500mg) — TOTAL across all procedures. | mg/kg: [BTS pleural procedures 2023](https://thorax.bmj.com/content/thoraxjnl/78/Suppl_3/s43.full.pdf), Local anaesthesia. Caps: [UK licence, plain 1%](https://www.medicines.org.uk/emc/product/6277/smpc), 4.2: "4.5 mg/kg (or 200 mg)"; [UK licence, with adrenaline](https://www.medicines.org.uk/emc/product/2397/smpc/print), 4.2: "is 500 mg" | High for 500 mg; medium for 200 mg, as sources differ |
| C11 | Chest drain, Action 2 | Give LA (max 3mg/kg plain, 7mg/kg with adrenaline — total dose). | Give lidocaine 1% (max 3mg/kg plain, cap 200mg; 7mg/kg with adrenaline, cap 500mg — total dose). | As above | As above |
| C12 | Chest drain, Prepare | Medical: Empyema, Massive Effusion. | Medical (empyema/effusion): NOT this landmark open technique. Ultrasound-guided, usually small-bore (<14F) drain with controlled drainage (BTS 2023). | [BTS 2023](https://thorax.bmj.com/content/thoraxjnl/78/Suppl_3/s43.full.pdf), Preprocedural imaging: "mandatory prior to pleural fluid procedures (except in emergency situations)"; summary, Intercostal drain insertion | High |
| C13 | Chest drain, Prepare | Decompress with needle/finger FIRST if arresting. | If unstable or severe respiratory compromise: open (finger) thoracostomy FIRST, then drain. Do not wait for imaging or arrest. Traumatic arrest: both sides. | [NICE NG39](https://www.nice.org.uk/guidance/NG39/chapter/Recommendations), 1.4.1 and 1.4.2: "open thoracostomy followed by a chest drain"; [RCUK 2025 algorithm](https://www.resus.org.uk/sites/default/files/2025-10/Traumatic%20cardiac%20arrest%20algorithm%202025.pdf): "Bilateral chest decompression (thoracostomies)" | High for trauma; medium for other causes |
| C13 | Chest drain, Action 1 | (nothing) | Tension + unstable or severe respiratory compromise: open (finger) thoracostomy NOW, then drain. Do not wait for imaging or arrest. | NICE NG39, 1.4.1 and 1.4.2 | As above |
| C13 | Chest drain, Action 3, Plan B | Decompress with Finger Thoracostomy if arresting. | Decompress with Finger Thoracostomy if unstable or arresting. | NICE NG39, 1.4.1 and 1.4.2 | As above |
| C14 | Chest drain, Prepare | Aspirate fluid/air to confirm depth. | Aspirate fluid/air to confirm depth. None? STOP and reassess site, depth and diagnosis. | [RCEMLearning chest drain](https://www.rcemlearning.co.uk/reference/chest-drain-insertion-in-adult-trauma/), Infiltrating Local Anaesthesia, Pitfall: "Stop if you cannot aspirate air, fluid or blood"; [BTS 2023](https://thorax.bmj.com/content/thoraxjnl/78/Suppl_3/s43.full.pdf), Intercostal drain insertion | High |
| C14 | Chest drain, Action 2 | (nothing) | Planned drain: Aspirate air/fluid/blood with the LA needle. None? STOP and reassess site, depth and diagnosis. | As above. "Planned drain" keeps this step from delaying emergency decompression | High |
| C15 | Pericardiocentesis, Action 3 | …remove needle, pass J-wire (from CVC kit), dilate, railroad catheter. / Confirm: 5ml agitated saline — bubbles in pericardial space. / Bloody tap = … confirm with agitated saline. | …remove needle. / STOP. Confirm BEFORE dilating: 5ml agitated saline — bubbles in pericardial space on echo. / Bloody tap = … do not dilate until confirmed. / Once confirmed: pass J-wire (from CVC kit), dilate, railroad catheter. | [Patient.info for UK clinicians](https://patient.info/doctor/cardiovascular-disease/needle-pericardiocentesis), The procedure: "Once pericardial space has been gained and confirmed, insert a soft-tipped guide wire"; [ESC technique article 2017](https://www.escardio.org/communities/councils/cardiology-practice/scientific-documents-and-publications/ejournal/volume-15/Pericardiocentesis-in-cardiac-tamponade-indications-and-practical-aspects/), echo-guided technique. ESC passes the wire before confirming; both confirm before dilating | High |
| C16 | Pericardiocentesis, Action 4 | not >1 L initially | usually <500ml initially | [ESC 2025 guideline](https://academic.oup.com/eurheartj/article/46/40/3952/8234483), section 6.3.2.1: "should not drain a large amount of pericardial fluid (usually <500 mL)" | High for ESC; no UK figure found |
| C18 | Subclavian, Prepare and Action | (nothing) | Peripheral IV failed? Consider IO access while the central line goes in. | [NICE NG39](https://www.nice.org.uk/guidance/NG39/chapter/Recommendations), 1.5.17: "consider intra‑osseous access while central access is being achieved" | High |
| C20 | Max-Fax, Prepare (Epistats) | Insert both sides along floor of nose — do NOT inflate yet. | Insert both along nasal floor past soft palate — do NOT inflate yet. | [NHS England major incident guidelines 2020](https://www.england.nhs.uk/wp-content/uploads/2018/12/B0128-clinical-guidelines-for-use-in-a-major-incident-v2-2020.pdf), SO/7: "until the tip passes the soft palate" | High |
| C20 | Max-Fax, Action 2 (Epistats) | Epistats in (not inflated) | Epistats in until tips pass soft palate (not inflated) | As above | High |
| C20 | Max-Fax, Prepare (Foleys) | Insert BOTH FOLEY CATHETERS (one each side) posterior. … Inflate posterior balloons with 10-15ml of SALINE. | Insert BOTH FOLEYS (one each side) until tips seen in pharynx. … Inflate balloons with 5-10ml of sterile WATER. | [RCEMLearning epistaxis](https://www.rcemlearning.co.uk/reference/epistaxis/), Failure of Anterior Nasal Packing: "until seen in the pharynx" and "5-10 ml water" ("sterile" is my addition) | High |
| C20 | Max-Fax, Action 2 (Foleys) | Insert Foleys BEFORE Rapid Rhinos. / Inflate Foley (Posterior) with 10-15ml of saline | Insert Foleys BEFORE Rapid Rhinos, until tips seen in pharynx. / Inflate Foley (Posterior) with 5-10ml of sterile water | As above | High |
| C20 | Max-Fax, Prepare (equipment) | Rapid Rhino Packs (7.5cm / 9cm). | Rapid Rhino Packs: 7.5cm anterior (9cm = posterior double balloon). | [UK Defence epistaxis guidance](https://cgo.mod.uk/clinical-guidelines-for-operations/treatment-guidelines/oral-and-maxillofacial-surgery/epistaxis/), Anterior and Posterior Packing | High |
| C20 | Max-Fax, Prepare and Action 2 | (nothing) | Suspected skull-base fracture: nasal packing is normally contraindicated — senior ENT/Max-Fax input. | UK Defence, as above: contraindications include "suspected base of skull fractures" | High for the warning; medium for "normally" |
| C21 | Max-Fax, Prepare | TXA 1g IV. | TXA 1g IV over 10 min, if <3h from injury. | [NICE NG39](https://www.nice.org.uk/guidance/NG39/chapter/Recommendations), 1.5.4 and 1.5.5; rate: [NHS England 2020](https://www.england.nhs.uk/wp-content/uploads/2018/12/B0128-clinical-guidelines-for-use-in-a-major-incident-v2-2020.pdf), massive transfusion: "give TXA 1g IV bolus over 10 mins" | High |
| C21 | Max-Fax, Action 3 | TXA 1g IV stat. | TXA 1g IV over 10 min, if <3h from injury and not already given. | As above; NHS England also asks "Has TXA bolus been given?" NICE allows later use if there is hyperfibrinolysis; I left that off the card | High |
| C22 | Max-Fax, Prepare | CT Head/Face. / Transfer Theatre/Interventional Radiology. | Unstable, not responding: Theatre/Interventional Radiology first, minimum imaging. / Responding or stable: CT Head/Face, then Theatre/Interventional Radiology. | [NICE NG39](https://www.nice.org.uk/guidance/NG39/chapter/Recommendations), 1.5.29, 1.5.31 and 1.5.37: "to the minimum needed to direct intervention" | High; medium for interventional radiology, which NICE names for other bleeding sites |
| C22 | Max-Fax, Action 3 | Transfer: CT Head/Face. Theatre/Interventional Radiology. | Transfer: same two branches as Prepare. | As above | As above |
| C23 | LAST, Action 1 | CPR: Avoid Lidocaine. Use Amiodarone. | CPR: Avoid Lidocaine. Amiodarone only for VF/pVT after 3 shocks. | [RCUK 2025 adult ALS](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/adult-advanced-life-support-guidelines), antiarrhythmic drugs: "in VF/pVT after a total of three shocks" | High |
| C24 | LAST, Action 2 | (nothing) | Then start the infusion IMMEDIATELY (step 3). | [Association of Anaesthetists QRH 3-10 (2023)](https://www.rightdecisions.scot.nhs.uk/media/4ehdblu5/aagbi-lat-2023.pdf), Box A: bolus and infusion are both under "Immediately" | High |
| C24 | LAST, Action 3 | Do not exceed 12 ml/kg cumulative | Continue until stable. Do not exceed 12 ml/kg cumulative | [RCUK 2025 special circumstances](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/special-circumstances-guidelines), Local anaesthetic systemic toxicity: "until the patient is stable" | High |
| C24 | LAST, Prepare | LIPID INFUSION: 15 ml/kg/hr … Max cumulative 12 ml/kg. | LIPID INFUSION: Start straight after the first bolus. 15 ml/kg/hr … Continue until stable. Max cumulative 12 ml/kg. | Both sources above | High |
| C25 | eFONA, Prepare | Declare "CAN'T INTUBATE, CAN'T OXYGENATE". / ONE final upper-airway oxygenation attempt if not done. Give neuromuscular blocking drug now. | ONE final facemask oxygenation attempt if not done, BEFORE declaring. Give neuromuscular blocking drug now. / If it fails, declare "CAN'T INTUBATE, CAN'T OXYGENATE" and go straight to eFONA. Continue 100% O2 to the upper airway. | [DAS 2025](https://www.sciencedirect.com/science/article/pii/S0007091225006932), end of Plan C: "immediately proceed to Plan D"; [DAS Plan D card](https://das.uk.com/wp-content/uploads/2025/12/DAS-Algorhitms-2025-A4-PLAN-D.jpg_rotated.pdf) for ongoing oxygen | High |
| C25 | eFONA, Action 2 | Pause for 5 seconds. Confirm landmarks. | Do not pause. Find the midline and cut. | DAS 2025, end of Plan C; Plan D steps 2 to 4 | High |
| C25 | How to use this guide, section 3 | (nothing) | Exception: once "can't intubate, can't oxygenate" is declared, go straight to eFONA without a pause. | DAS 2025, end of Plan C | High |
| C26 | eFONA, Prepare (bougie) | Advance 10 to 15cm. Feel for "clicks" or "hold up". | Align with trachea and advance gently 10 to 15cm. Do NOT push to "hold up" (risk of perforation). | [DAS 2025](https://www.sciencedirect.com/science/article/pii/S0007091225006932), bougie section: "risk of airway perforation and trauma and should be avoided"; Plan D step 13 | High |
| C26 | eFONA, Prepare (ventilate) | Inflate cuff. Connect BVM. Confirm ETCO2. | Remove BOUGIE. Inflate cuff. Connect BVM. Confirm waveform ETCO2. | DAS 2025, Plan D steps 17 and 18 | High |
| C26 | eFONA, Prepare (equipment) | BVM / EtCO2. | BVM / Waveform EtCO2 / Suction. | DAS 2025, Plan D, Equipment: "Suction is likely to be needed" | High |
| C26 | eFONA, Action 3 and 4 | Slide Bougie down blade into trachea. / Twist tube to pass membrane. Inflate cuff. / Confirm EtCO2 (Gold Standard) | Slide Bougie down blade into trachea, gently to 10–15cm. Do NOT push to "hold up". / Twist tube to pass membrane. Remove Bougie. Inflate cuff. / Confirm waveform EtCO2 (Gold Standard) | DAS 2025, Plan D steps 12 to 18 | High |
| C26 | eFONA, Action 3 | (nothing) | Unsuccessful? Extend incision, dissect more, smaller tube, change position/operator. | DAS 2025, After emergency front-of-neck airway; DAS Plan D card, "If unsuccessful, consider" | High |
| C26 | eFONA, diagram caption | DAS 2025 scalpel-bougie-tube, step by step | DAS 2025 scalpel-bougie-tube, step by step. Panel 8: remove the bougie BEFORE inflating the cuff. | DAS 2025, Plan D steps 17 and 18 | High |
| C27 | LAST, Prepare | Ensure minimum 1 Litre total stock of Intralipid is available. | Ensure minimum 1.5 Litres total stock of Intralipid is available. | [RCEM/NPIS antidote guideline, Appendix 1](https://rcem.ac.uk/wp-content/uploads/2023/08/RCEM_NPIS_Antidote_Guideline_2021_Appx_1_FINAL_V6.pdf), Intralipid 20% row: "1.5 litres" | High |

## Not changed

| ID | Finding | Why | Words still on screen |
|---|---|---|---|
| C01 | Hysterotomy timing | Not changed: owner's settled decision. The 5-second landmark check on this card is also unchanged; I found no source that addresses it. | DELIVER AS SOON AS POSSIBLE AFTER THE 2ND CPR CYCLE |
| C04 | Breech: oxytocin order | Not in the second check (medium) | Oxytocin listed after perineal inspection and paediatric review |
| C06 | One external shock energy | Not in the second check (medium) | 200J |
| C07 | O-negative blood for all | Not in the second check (medium) | O-negative blood. |
| C08 | Survival figures in the stop box | Not in the second check (medium) | none if tamponade + exsanguination coexist |
| C10 | Brisk bleeding and depth | Not in the second check (medium) | Brisk bleeding = too deep |
| C17 | Atropine repeat interval | Not in the second check (medium) | repeat to max 3mg |
| C19 | Eye patch after canthotomy | Not in the second check (medium) | Patch wording on both pages |
| C28 | Finger sweeps | Not in the second check (medium) | Sweep airway with gloved finger or Magill forceps |
| B01 to B09 | Website bugs | Not clinical wording; already dealt with in `perplexity-fixes.md` | Not applicable |

**Settled decisions checked:** the hysterotomy timing, the chest drain site ("5th ICS, just anterior to the Mid-Axillary Line") and "Do not give atropine" after heart transplant are all unchanged. Atropine appears only on the External Pacing card, which already carries the transplant warning. A new test protects all three.

## Before this goes live

- **PDF:** `pdf/HALO-QRH-Adults.pdf` still has the old wording. The "Update PDF" workflow rebuilds it when `Index.html` changes on `main`. Until then the website and PDF would disagree.
- **Version:** the title page still says Version 2.9 (Sep 2026), and its change list does not mention these edits. Update both if you accept them.
- **Printed copies:** any laminated or trolley copies need replacing.
- **Print layout:** no page overflows. On the printed eFONA and subclavian Action pages the diagrams are slightly smaller, to make room for the new lines.

## Not checked

- BNF and BNFc (blocked outside the UK), and TOXBASE.
- The Android app was not built or run.
- No clinician has reviewed this draft, and it has not been tried in simulation.

## Source check by Claude (26 Dec 2026)

I opened each source myself before keeping a change. Where I could not read the source from the cloud machine, I put the old wording back, as with the earlier HALO changes.

**Kept, source read and matching:** C02 (FPHC 2025: bleeding likely minimal in arrest; two-handed uterine compression; TXA and uterotonics if bleeding), C03 TXA part (NICE NG235 1.10.35: 1 g over 10 minutes), C05 (RCUK 2025 traumatic arrest algorithm: 4 Es, elapsed time under 15 min, bilateral decompression), C11 (lidocaine 1% licence: 4.5 mg/kg or 200 mg; with adrenaline licence: 500 mg), C13 (NICE NG39 1.3.4 to 1.4.1: decompress before imaging only if unstable or severe respiratory compromise; open thoracostomy instead of needle where expertise exists), C15 (ESC 2017 practical paper: agitated saline confirms position, then dilator), C18 (NICE NG39 1.5.17), C20 Epistat, Rapid Rhino and skull-base parts (NHS England 2020 SO/7; UK Defence epistaxis guidance), C21 (NICE NG39 1.5.4, 1.5.5), C22 (NICE NG39: imaging limited to the minimum needed), C23 (RCUK 2025 ALS), C24 (Association of Anaesthetists QRH 3-10; RCUK 2025: continue until stable), C27 (RCEM/NPIS antidote list: Intralipid 20% 1.5 litres).

**Put back to the old wording, source not readable from here:** C03 oxytocin "over at least 2 min" (OAA QRH blocked), C09 escharotomy wording (EMSB manual blocked), C12 medical drains and C14 "no aspirate, stop" (BTS 2023 and RCEMLearning blocked), C16 "usually <500ml" (ESC 2025 blocked), C20 Foley "tips seen in pharynx" and "5-10 ml water" (RCEMLearning blocked; NHS England says saline for the Epistat), C25 and C26 eFONA changes (DAS 2025 article and Plan D card blocked). These are worth reading in a browser: several (C12, C25, C26) look like real safety points.

Tests: 27 of 27 pass after trimming the new clinical tests to the kept changes.

## Update 26 December 2026 (evening): the eight items put back are now added

Claude read each blocked source in the owner's own Chrome and confirmed C03 (OAA QRH 2024 v1.2, PPH: "Oxytocin IV 5 iu ... given over at least 2 min"), C09 (EMSB 18th ed., Ch 7: "before pulses are lost but when there is evidence of decreasing circulation"), C12 (BTS 2023: ultrasound guidance mandatory before pleural fluid procedures except in emergencies; small-bore <14F suitable for most indications), C14 (RCEMLearning: "Stop if you cannot aspirate air, fluid or blood"; BTS 2023 summary), C16 (ESC 2025: "usually <500 mL"), C20 Foley (RCEMLearning epistaxis: "until seen in the pharynx", "5-10 ml water"; "sterile" dropped as it is not in the source), C25 and C26 (DAS 2025 text and Plan D card: immediately proceed to Plan D, continue 100% oxygen, advance bougie gently 10-15 cm, remove bougie then inflate cuff, waveform capnography, suction, if unsuccessful extend incision / more blunt dissection / smaller tube / change position or operator). Note: DAS's warning against the "hold-up" sign is in its general bougie section, not the eFONA steps.
