# EM Evidence HALO QRH (Adults): clinical and functional review

| ID | Finding | Type | Severity | Confidence |
|---|---|---|---|---|
| C01 | Hysterotomy waits for a second CPR cycle | clinical | critical | high |
| C02 | Hysterotomy says to ignore bleeding | clinical | high | high |
| C03 | Post-hysterotomy medicines lack a bleeding indication and TXA rate | clinical | high | high |
| C04 | Breech: third-stage oxytocin appears after examination | clinical | medium | high |
| C05 | Thoracotomy selection changes at exactly 15 minutes | clinical | high | high |
| C06 | One external shock setting is given for every defibrillator | clinical | medium | high |
| C07 | Trauma blood choice is hard-coded to O negative | clinical | medium | high |
| C08 | Survival in one cohort reads as a universal stop rule | clinical | medium | high |
| C09 | Limb escharotomy triggers lose critical qualifiers | clinical | high | high |
| C10 | Brisk bleeding is treated as proof of excessive depth | clinical | medium | high |
| C11 | Lidocaine limits omit absolute ceilings and the Action card omits the drug name | clinical | high | high |
| C12 | Medical effusions are routed into a landmark trauma drain technique | clinical | high | high |
| C13 | Tension pneumothorax: needle and open decompression appear equivalent | clinical | high | high |
| C14 | No stop instruction after unsuccessful pleural aspiration | clinical | high | high |
| C15 | Pericardial access is confirmed only after dilation | clinical | critical | high |
| C16 | Pericardiocentesis uses the older 1 litre initial limit | clinical | high | high |
| C17 | Atropine repeats have no interval | clinical | medium | high |
| C18 | Emergency IO access appears only after repeated central-line attempts | clinical | high | high |
| C19 | Canthotomy aftercare prescribes an eye patch | clinical | medium | high |
| C20 | Posterior packing lacks a position check and mixes balloon devices | clinical | high | medium |
| C21 | Maxillofacial trauma TXA lacks a time window and rate | clinical | high | high |
| C22 | CT is presented as the next destination even in ongoing shock | clinical | high | high |
| C23 | LAST card says to use amiodarone for CPR without a rhythm check | clinical | high | high |
| C24 | LAST infusion timing is ambiguous and the stability endpoint is missing | clinical | high | high |
| C25 | CICO declaration is followed by another attempt and a timed pause | clinical | critical | high |
| C26 | eFONA encourages the hold-up sign and skips bougie removal | clinical | high | high |
| C27 | The minimum lipid rescue stock is half a litre short | clinical | high | high |
| C28 | Facial trauma instructions do not limit finger sweeps to visible debris | clinical | medium | medium |
| B01 | Switching tabs skips the opening emergency instructions | bug | high | high |
| B02 | The parasternal needle direction is clipped on narrow phones | bug | high | high |
| B03 | Search for maxfax returns the eye procedure only | bug | medium | high |
| B04 | Offline PDF download fails after a successful web install | bug | medium | high |
| B05 | Extensionless procedure links silently open Home offline | bug | medium | high |
| B06 | Diagram enlargement cannot be opened by keyboard and focus escapes | bug | medium | high |
| B07 | Back leaves the procedure instead of dismissing the enlarged diagram | bug | medium | medium |
| B08 | Printable booklet loses keyboard and state semantics on 92 checkboxes | bug | medium | high |
| B09 | Booklet print control overlaps Home and cannot invoke Android printing | bug | medium | high |

## Scope and priorities

26 December 2026 · Revision `511ec37` · Adult handbook v2.9. I reviewed all 12 Prepare/Action pairs, the guide, STOP 5 and the labels in all 11 procedure diagrams. The same master supplies the web and Android content. The 28-page PDF’s source fingerprint matched, and I spot-checked extracted PDF wording, including the hysterotomy, lidocaine, drainage, LAST and bougie instructions.

**First review C01, C15 and C25 with the clinical leads, and reproduce B01 before relying on Action in simulation.** The first three can delay rescue or direct an invasive step before position is confirmed. B01 can hide the instructions irrespective of their accuracy. Severity reflects potential consequences if followed, not observed patient harm. Confidence concerns the discrepancy or reproduction, not its frequency. This is a review, not clinical sign-off.

I prioritised [RCUK 2025 special circumstances](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/special-circumstances-guidelines) and [adult ALS](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/adult-advanced-life-support-guidelines), then applicable UK national and specialty guidance. Where UK material did not specify technique, I checked the named specialist references. I distinguish explicit conflicts from missing safeguards, competing recommendations and local choices. Clinical line numbers refer to the master, not generated HTML.

## Clinical findings

### C01. Hysterotomy waits for a second CPR cycle

**clinical · critical severity · high confidence** · `Index.html:743–745, 754`; see also `Index.html:555`

“AFTER THE 2ND CPR CYCLE” sets a minimum wait, even for a team ready earlier or an arrest already in progress on arrival. [RCUK 2025, Cardiac arrest in pregnancy](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/special-circumstances-guidelines) says to prepare early and perform as soon as possible at the arrest site with a skilled team. [UK Defence, Resuscitative hysterotomy](https://cgo.mod.uk/clinical-guidelines-for-operations/resuscitation-guidelines/resuscitation-in-pregnancy/) explicitly explains why there is no evidence-based fixed start time.

**Suggested fix:** Remove the cycle gate. For an eligible ongoing arrest, prepare immediately and perform as soon as possible at the scene, continuing ALS and uterine displacement. Confirm landmarks and roles in parallel rather than adding a timed wait.

### C02. Hysterotomy says to ignore bleeding

**clinical · high severity · high confidence** · `Index.html:697–702, 718, 757, 785–791`

“Ignore bleeding; there is no cardiac output” is unsafe during effective CPR and at ROSC. The later instruction to pack and close does not prompt reassessment or uterine compression. [Faculty of Pre-Hospital Care, recommendations 18 and 20](https://fphc.rcsed.ac.uk/media/3923/consensus-statement-pregnant-pt.pdf) warns that bleeding can occur during CPR, advises monitoring for occult loss and recommends manual uterine compression for significant bleeding.

**Suggested fix:** Keep delivery moving; assign another team member to assess and control significant bleeding, especially after ROSC. Include uterine compression, counted packs, blood products and the obstetric haemorrhage pathway before temporary cover and theatre.

### C03. Post-hysterotomy medicines lack a bleeding indication and TXA rate

**clinical · high severity · high confidence** · `Index.html:788–790`

The single “Drugs” line reads as routine oxytocin, antibiotics and TXA 1 g after every delivery, with no route or duration for TXA. [FPHC recommendations 18 and 20](https://fphc.rcsed.ac.uk/media/3923/consensus-statement-pregnant-pt.pdf) place TXA and uterotonics in haemorrhage management. [NICE NG235, 1.10.35](https://www.nice.org.uk/guidance/ng235/chapter/Recommendations) specifies 1 g IV over 10 minutes for postpartum haemorrhage, not an unspecified bolus.

**Suggested fix:** Separate post-delivery and haemorrhage actions. For PPH, give the route and duration, check prior doses and follow the local obstetric protocol for repeat dosing and uterotonics. Spell out “units”. The 5-unit slow IV oxytocin amount is not itself the discrepancy ([OAA obstetric QRH, Major obstetric haemorrhage, Box B](https://www.oaa-anaes.ac.uk/downloads/oaa-qrh/june-2024-v1.2/final-obs-qrh-v.1.2.pdf)).

### C04. Breech: third-stage oxytocin appears after examination

**clinical · medium severity · high confidence** · `Index.html:935–940`

Action lists perineal inspection and paediatric review before 10 units IM oxytocin. For active management after vaginal birth, [NICE NG235, 1.10.11–12](https://www.nice.org.uk/guidance/ng235/chapter/Recommendations) places this dose immediately after birth, before cord clamping and cutting. The dose is correct; the order could delay it.

**Suggested fix:** Put the active-management instruction at birth, before the cord step, with neonatal assessment in parallel. Keep perineal inspection in aftercare.

### C05. Thoracotomy selection changes at exactly 15 minutes

**clinical · high severity · high confidence** · `Index.html:975–978, 1046`

Prepare gives both ≤15 and <15 minutes for penetrating injury; Action uses ≤15 and drops the explicit selection checks. The [RCUK 2025 adult traumatic arrest algorithm](https://www.resus.org.uk/sites/default/files/2025-10/Traumatic%20cardiac%20arrest%20algorithm%202025.pdf) asks about expertise, equipment, environment and elapsed time <15 minutes. The inclusive boundary is traceable to the [ERC 2025 full text, traumatic arrest](https://www.erc.edu/media/wwufbysp/gl2025-06-spec-circ-e.pdf), not a transcription of the UK algorithm.

**Suggested fix:** Use the same UK four checks on both cards, including the clock origin (loss of vital signs to starting thoracotomy). Identify any more restrictive local blunt-trauma pathway separately. Do not turn the threshold alone into an instruction to operate or stop.

### C06. One external shock setting is given for every defibrillator

**clinical · medium severity · high confidence** · `Index.html:1075–1080`

The no-internal-paddles branch says 200 J without identifying a device. [RCUK 2025 ALS, Energy levels](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/adult-advanced-life-support-guidelines) distinguishes pulsed biphasic first shocks (130–150 J) from other biphasic waveforms (at least 150 J) and specifies the highest setting if recommended settings are unknown. This is not a challenge to 200 J on a compatible device.

**Suggested fix:** Tie external shock energy to the actual defibrillator and UK ALS algorithm. Retain the separate internal-paddle pathway; do not apply external energies to it.

### C07. Trauma blood choice is hard-coded to O negative

**clinical · medium severity · high confidence** · `Index.html:973`

The initial instruction applies to everyone. [NHS Blood and Transplant, Group O red cells](https://hospital.blood.co.uk/patient-services/patient-blood-management/appropriate-use-of-blood-components/group-o-red-cells/) promotes emergency O D positive red cells for males over 18 to preserve O D negative stocks for patients who need them.

**Suggested fix:** Request emergency red cells under the local major haemorrhage protocol, not one group for all. Preserve exceptions, use group-specific blood when available and do not delay lifesaving transfusion.

### C08. Survival in one cohort reads as a universal stop rule

**clinical · medium severity · high confidence** · `Index.html:1094–1096`

“None if tamponade + exsanguination coexist” appears inside STOP CRITERIA. The [London prehospital thoracotomy study, Results](https://jamanetwork.com/journals/jamasurgery/fullarticle/2830622) observed 8/418 survivors with exsanguination and 0/72 with combined or other pathology. Those observations do not establish universal futility in the ED. [RCUK’s algorithm](https://www.resus.org.uk/sites/default/files/2025-10/Traumatic%20cardiac%20arrest%20algorithm%202025.pdf) calls for reassessment after reversible causes are addressed.

**Suggested fix:** Move the figures out of the stop box or explicitly label them as prehospital cohort outcomes, not exclusion criteria. Retain the team decision after treatment of reversible causes.

### C09. Limb escharotomy triggers lose critical qualifiers

**clinical · high severity · high confidence** · `Index.html:1126–1128, 1191–1193`

Action reduces the decision to absent Doppler flow or distal SpO₂ <95%. It drops Prepare’s exclusion of systemic hypotension/hypoxia and gives no earlier deterioration trigger. [Northern Burn Care Network adult guideline, Escharotomies](https://www.northern-burncare-network.nhs.uk/ext/d/75668) and the [UK EMSB manual, pp. 52–54](https://www.britishburnassociation.org/wp-content/uploads/2024/07/2020-Manual-18th-Edition-for-printers-final.pdf) advise acting on decreasing perfusion before pulses are lost. The [booklet’s MSD threshold source, Indications](https://www.msdmanuals.com/professional/injuries-poisoning/how-to-do-skin-soft-tissue-and-minor-surgical-procedures/how-to-do-burn-escharotomy) qualifies both tests.

**Suggested fix:** Use serial distal perfusion findings, including weakening Doppler signals, and prompt early burns review. Exclude systemic causes before interpreting these numbers; do not require absent pulses or use isolated systemic desaturation as a reason to cut.

### C10. Brisk bleeding is treated as proof of excessive depth

**clinical · medium severity · high confidence** · `Index.html:1155–1156, 1236–1237`

Both cards say “Brisk bleeding = too deep”. [Northern Burn Care Network, Escharotomies](https://www.northern-burncare-network.nhs.uk/ext/d/75668) notes that bleeding may increase during warming and resuscitation; the [UK EMSB manual, Escharotomy, Extremities](https://www.britishburnassociation.org/wp-content/uploads/2024/07/2020-Manual-18th-Edition-for-printers-final.pdf) warns that blood loss can be extreme. Bleeding alone cannot reliably identify the tissue plane.

**Suggested fix:** Keep the clear stop at subcutaneous fat, never through fascia. Treat brisk bleeding as a reason to control haemorrhage, inspect the plane and reassess release and perfusion, including after warming.

### C11. Lidocaine limits omit absolute ceilings and the Action card omits the drug name

**clinical · high severity · high confidence** · `Index.html:1279, 1348`

1% lidocaine 20 mL = 200 mg is correct. But “Give LA” with uncapped 3 or 7 mg/kg gives 300 or 700 mg at 100 kg. The [BTS clinical statement, Local anaesthesia](https://thorax.bmj.com/content/thoraxjnl/78/Suppl_3/s43.full.pdf) pairs these particular regimens with 250 mg plain and 500 mg with 1:200,000 adrenaline, acknowledging variation. The [UK 1% lidocaine with adrenaline SmPC, §4.2](https://www.medicines.org.uk/emc/product/2397/smpc/print) also caps at 500 mg. Some [plain products, §4.2](https://www.medicines.org.uk/emc/product/6277/smpc) have a lower ceiling.

**Suggested fix:** Name lidocaine and its formulation on both cards. State the lower of the weight-based amount and the approved local/product cap, subtract prior doses and give the corresponding volume. Do not imply the whole 20 mL is appropriate for everyone or transfer these limits to other agents.

### C12. Medical effusions are routed into a landmark trauma drain technique

**clinical · high severity · high confidence** · `Index.html:1269–1271, 1283, 1296–1316, 1328–1329`

Empyema and massive effusion appear alongside trauma, followed by a fixed fifth-space open approach without ultrasound or controlled drainage instructions. [BTS, Preprocedural imaging and Intercostal drain insertion](https://thorax.bmj.com/content/thoraxjnl/78/Suppl_3/s43.full.pdf) requires ultrasound in the procedural position for pleural fluid except emergencies, supports small-bore drains for most infections and requires a documented fluid drainage plan.

**Suggested fix:** Either restrict both cards to open trauma drainage or provide a separate ultrasound-guided fluid pathway with appropriate drain selection, drainage limits, monitoring and symptom stop instructions. Do not introduce an imaging delay for unstable tension pneumothorax.

### C13. Tension pneumothorax: needle and open decompression appear equivalent

**clinical · high severity · high confidence** · `Index.html:1271, 1334–1349, 1364–1367`

The only explicit urgent trigger is “if arresting” and the choice is “needle/finger”. For in-hospital trauma, [NICE NG39, 1.4.1–2](https://www.nice.org.uk/guidance/NG39/chapter/Recommendations) specifies decompression before imaging for haemodynamic instability or severe respiratory compromise and open thoracostomy followed by a drain. [RCUK traumatic arrest guidance](https://www.resus.org.uk/sites/default/files/2025-10/Traumatic%20cardiac%20arrest%20algorithm%202025.pdf) specifies bilateral thoracostomies in traumatic arrest.

**Suggested fix:** Put the unstable-patient branch before routine preparation. State the in-hospital technique and distinguish traumatic arrest from isolated suspected tension. Do not require progression to arrest.

### C14. No stop instruction after unsuccessful pleural aspiration

**clinical · high severity · high confidence** · `Index.html:1301–1305, 1346–1360`

Prepare says to aspirate to confirm depth but proceeds straight to incision; Action omits aspiration altogether. [RCEMLearning, Local anaesthesia, Pitfall](https://www.rcemlearning.co.uk/reference/chest-drain-insertion-in-adult-trauma/) says to stop and reconsider if air, fluid or blood cannot be aspirated.

**Suggested fix:** For planned insertion under local anaesthesia, require positive confirmation or stop and reassess side, site, depth and diagnosis before proceeding. Keep emergency decompression on its own pathway.

### C15. Pericardial access is confirmed only after dilation

**clinical · critical severity · high confidence** · `Index.html:1428–1435, 1490–1495`

The ordered list passes the wire, dilates and railroads the catheter before checking saline bubbles, even though the next line acknowledges possible myocardial puncture. Dilation could enlarge an intracardiac puncture. [UK clinician reference, The procedure](https://patient.info/doctor/cardiovascular-disease/needle-pericardiocentesis) and [ESC practical guide, Echo-guided technique](https://www.escardio.org/communities/councils/cardiology-practice/scientific-documents-and-publications/ejournal/volume-15/Pericardiocentesis-in-cardiac-tamponade-indications-and-practical-aspects/) place confirmation before dilation.

**Suggested fix:** Insert an explicit stop before dilation. Confirm pericardial rather than intracardiac position under echo, using the appropriate visualisation/contrast technique if uncertain, and verify wire location. Do not dilate an unconfirmed track, particularly with bloody return.

### C16. Pericardiocentesis uses the older 1 litre initial limit

**clinical · high severity · high confidence** · `Index.html:1501–1505, 1517`

The 1 litre limit is traceable to the [2017 ESC technique article, Pericardial decompression syndrome](https://www.escardio.org/communities/councils/cardiology-practice/scientific-documents-and-publications/ejournal/volume-15/Pericardiocentesis-in-cardiac-tamponade-indications-and-practical-aspects/). The newer [2025 ESC guideline, §6.3.2.1, p. 3993](https://academic.oup.com/eurheartj/article/46/40/3952/8234483) says to avoid large-volume drainage whenever possible, usually <500 mL, to reduce decompression syndrome. This is specialist European guidance cited by the tool, not a new NICE limit.

**Suggested fix:** Drain to relieve compromise and reassess frequently, usually keeping initial drainage below 500 mL when feasible, then stage the remainder under specialist monitoring. Do not make 500 mL a target or an absolute stop in persistent shock.

### C17. Atropine repeats have no interval

**clinical · medium severity · high confidence** · `Index.html:1539–1543`

The initial 500 micrograms IV and cumulative 3 mg are correct, but “repeat to max” lacks a clock. [RCUK 2025 ALS, Bradycardia](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/adult-advanced-life-support-guidelines) says to repeat if necessary every 3–5 minutes.

**Suggested fix:** Add “if needed every 3–5 min, total maximum 3 mg” beside the dose. Preserve the transplant and high-degree wide-QRS block exclusions; do not delay pacing while trying to reach the maximum.

### C18. Emergency IO access appears only after repeated central-line attempts

**clinical · high severity · high confidence** · `Index.html:1672–1674, 1714, 1770–1778`

In hypovolaemic shock the sequence allows 2–3 subclavian attempts before listing IO under failed access. For major trauma, [NICE NG39, 1.5.17](https://www.nice.org.uk/guidance/NG39/chapter/Recommendations) says to consider IO after failed peripheral access while central access is obtained. In cardiac arrest [RCUK 2025 ALS, Vascular access](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/adult-advanced-life-support-guidelines) supports IO if IV access cannot be rapidly achieved within two attempts.

**Suggested fix:** If no usable access, show the peripheral/IO decision before the central-line steps and allocate a parallel operator. Keep the site-specific attempt ceiling separate from the emergency access decision.

### C19. Canthotomy aftercare prescribes an eye patch

**clinical · medium severity · high confidence** · `Index.html:1832, 1838, 1915`

Both pages prescribe a patch. [RCEMLearning, Ocular Trauma, Pearls](https://www.rcemlearning.co.uk/reference/ocular-trauma/) advises a rigid protective shield rather than an eye patch. [MSD, Aftercare](https://www.msdmanuals.com/professional/eye-disorders/how-to-do-eye-procedures/how-to-do-lateral-canthotomy) discusses ointment and sterile coverage for impaired blinking, not a routine pressure patch. The term “patch” leaves pressure and access for reassessment unclear.

**Suggested fix:** Specify non-pressure protection and corneal lubrication as indicated, with urgent ophthalmology review and serial vision, pupil and pressure checks where safe. Avoid a pressure dressing.

### C20. Posterior packing lacks a position check and mixes balloon devices

**clinical · high severity · medium confidence** · `Index.html:1970–1972, 2001–2008, 2058–2060`

The Foley route says 10–15 mL saline without visualising the tip or specifying balloon capacity. [RCEMLearning, Failure of anterior nasal packing](https://www.rcemlearning.co.uk/reference/epistaxis/) describes pharyngeal visualisation and 5–10 mL water for rescue Foley packing. [NHS England major incident guidance, Maxillofacial, SO/7](https://www.england.nhs.uk/wp-content/uploads/2018/12/B0128-clinical-guidelines-for-use-in-a-major-incident-v2-2020.pdf) places the Epistat tip beyond the soft palate before inflation. The [UK Defence epistaxis guide](https://cgo.mod.uk/clinical-guidelines-for-operations/treatment-guidelines/oral-and-maxillofacial-surgery/epistaxis/) distinguishes the 9 cm posterior double balloon from the 7.5 cm anterior device. A [BMJ case report](https://casereports.bmj.com/content/2018/bcr-2018-225160) documents intracranial Foley inflation after facial trauma.

**Suggested fix:** Separate the trauma devices and require position confirmation before inflation. Flag suspected skull-base disruption and obtain experienced ENT/maxillofacial input; specify a locally approved catheter, medium and capacity rather than a generic 15 mL. Label the anterior pack separately. Do not extrapolate ordinary epistaxis guidance to ban all rescue packing in exsanguinating trauma.

### C21. Maxillofacial trauma TXA lacks a time window and rate

**clinical · high severity · high confidence** · `Index.html:1975, 2070`

“TXA 1g IV stat” does not check time since injury or prior treatment. [NICE NG39, 1.5.4–5](https://www.nice.org.uk/guidance/NG39/chapter/Recommendations) recommends early IV TXA for active or suspected active bleeding and advises against use more than 3 hours after injury unless there is evidence of hyperfibrinolysis. [NHS GGC major haemorrhage guidance](https://handbook.ggcmedicines.org.uk/guidelines/resuscitation-and-anaphylaxis/management-of-major-haemorrhage/) gives 1 g over 10 minutes then 1 g over 8 hours; the [UK SmPC, §4.8](https://www.medicines.org.uk/emc/product/3374/smpc) notes hypotension with rapid injection.

**Suggested fix:** Check injury time and prehospital TXA. State the exception, route and administration time, and link subsequent treatment to the local major haemorrhage protocol. “Stat” should mean start promptly, not rapid push.

### C22. CT is presented as the next destination even in ongoing shock

**clinical · high severity · high confidence** · `Index.html:1979–1982, 2070–2072`

The instructions put CT head/face before theatre or interventional radiology without a response-to-resuscitation check. [NICE NG39, 1.5.29, 1.5.31 and 1.5.37](https://www.nice.org.uk/guidance/NG39/chapter/Recommendations) limits imaging to what directs immediate intervention in unstable non-responders and reserves immediate CT for responders or haemodynamically normal patients.

**Suggested fix:** Branch on physiology: expedite haemorrhage control in non-responders, with only essential imaging; CT when stable or responding and appropriate.

### C23. LAST card says to use amiodarone for CPR without a rhythm check

**clinical · high severity · high confidence** · `Index.html:2164–2166, 2176–2179`

The card lists bradycardia, broad QRS and arrest, then says “CPR: Avoid Lidocaine. Use Amiodarone.” [RCUK 2025 ALS, Antiarrhythmic drugs](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/adult-advanced-life-support-guidelines) uses amiodarone for VF/pulseless VT after three shocks, not for PEA or asystole. [Association of Anaesthetists QRH 3-10](https://www.rightdecisions.scot.nhs.uk/media/4ehdblu5/aagbi-lat-2023.pdf) retains the standard CPR algorithm with specific LAST modifications.

**Suggested fix:** Specify the shockable-rhythm indication and shock count, or refer explicitly to the ALS shockable branch. Keep the reduced adrenaline dose, lipid treatment and avoidance of vasopressin prominent.

### C24. LAST infusion timing is ambiguous and the stability endpoint is missing

**clinical · high severity · high confidence** · `Index.html:2143–2144, 2185–2202`

Action lists repeat boluses at 5 and 10 minutes before it mentions starting the infusion. It gives the cumulative cap but not a stopping point for a patient who stabilises earlier. [Association QRH 3-10, Box A](https://www.rightdecisions.scot.nhs.uk/media/4ehdblu5/aagbi-lat-2023.pdf) places both initial bolus and infusion under “Immediately”. [RCUK 2025, Local anaesthetic systemic toxicity](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/special-circumstances-guidelines) specifies infusion until stable or 12 mL/kg maximum, and doubling at 5 minutes if no ROSC.

**Suggested fix:** Show the initial bolus followed immediately by the infusion, then timed reassessment and repeat doses. State when to stop and track total bolus plus infusion volume. Retain the 20% concentration and cumulative ceiling.

### C25. CICO declaration is followed by another attempt and a timed pause

**clinical · critical severity · high confidence** · `Index.html:555, 2238–2240, 2296–2317`

Prepare declares CICO before a final upper-airway attempt; Action mandates another five-second pause. [DAS 2025, end of Plan C and start of Plan D](https://www.sciencedirect.com/science/article/pii/S0007091225006932) puts the final optimised facemask attempt before CICO and directs immediate progression to eFONA once declared. Ongoing oxygen delivery is not a reason to wait.

**Suggested fix:** Put the last optimised facemask attempt in Plan C. On declaring CICO, proceed immediately, maintaining upper-airway oxygen delivery, full neuromuscular blockade and parallel role/landmark checks. Exempt time-critical rescue from the blanket pause.

### C26. eFONA encourages the hold-up sign and skips bougie removal

**clinical · high severity · high confidence** · `Index.html:2244–2252, 2274–2276, 2328–2341, 2346`

Prepare says to feel for “hold up”; both lists jump from railroading to cuff inflation without removing the bougie. [DAS 2025, Bougies and Plan D steps 12–19](https://www.sciencedirect.com/science/article/pii/S0007091225006932) warns against hold-up because of perforation risk and specifies gentle advancement to 10–15 cm, bougie removal and waveform capnography. The [DAS Plan D card](https://das.uk.com/wp-content/uploads/2025/12/DAS-Algorhitms-2025-A4-PLAN-D.jpg_rotated.pdf) also calls for suction and gives rescue options if unsuccessful.

**Suggested fix:** Delete the hold-up cue. Show gentle alignment and advancement, removal of the bougie before cuff inflation and ventilation, and waveform confirmation in both cards and the last diagram panel. Add suction to setup and the DAS failed-attempt options.

### C27. The minimum lipid rescue stock is half a litre short

**clinical · high severity · high confidence** · `Index.html:2111–2112, 2201`

The kit check says a minimum 1 litre total. [RCEM/NPIS, Category A, Intralipid 20%](https://rcem.ac.uk/wp-content/uploads/2023/08/RCEM_NPIS_Antidote_Guideline_List_2021_FINAL_V7.pdf) requires immediate ED availability and [Appendix 1, Stocking Guidance, Intralipid row](https://rcem.ac.uk/wp-content/uploads/2023/08/RCEM_NPIS_Antidote_Guideline_2021_Appx_1_FINAL_V6.pdf) recommends a minimum of 1.5 litres. A 90 kg patient could reach the [RCUK cumulative limit](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/special-circumstances-guidelines) at 1,080 mL, beyond a 1 litre supply. This is a discrepancy in the checklist, not a claim about actual hospital stocks.

**Suggested fix:** Specify 1.5 litres of 20% emulsion immediately available in the ED and agree the replenishment process with pharmacy. Label this as stock, not a target dose. Keep the separate patient-specific stop rule in C24.

### C28. Facial trauma instructions do not limit finger sweeps to visible debris

**clinical · medium severity · medium confidence** · `Index.html:1991, 2047`

“Sweep airway with gloved finger or Magill forceps” does not say the fragments must be seen. [RCUK 2025 first aid, Choking in adults](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/first-aid-guidelines) explicitly rules out blind finger sweeps. This is a wording risk, not a claim that the card explicitly instructs blind sweeping or that trained clinicians cannot remove visible fragments.

**Suggested fix:** Specify suction and removal of visible, accessible loose fragments under direct vision. Explicitly exclude blind sweeps.

## Functional and accessibility findings

### B01. Switching tabs skips the opening emergency instructions

**bug · high severity · high confidence** · `build/app.js:35–51`; `build/web.css:55`

At 320 × 568, scroll near the bottom of Prepare, then tap Action. On all 12 cards the new panel started above the viewport. On LAST, after scrolling Prepare to 2,100 px, Action opened at scrollY 1,495 with even the infusion heading 301 px above the viewport. The code measures the already sticky tab bar, so the calculation largely preserves the previous offset.

**Suggested fix:** Scroll to a non-sticky panel anchor with scroll-margin for both bars. Verify both directions from the middle and end of every card and move focus to the newly selected content as appropriate.

### B02. The parasternal needle direction is clipped on narrow phones

**bug · high severity · high confidence** · `Index.html:1484, 238`; `build/web.css:85–86`

The non-breaking spaces join the preceding word, “Parasternal:” and “perpendicular,” into one run. Range measurements put “endicular,” beyond the hidden section edge at 320 px, “ular,” at 360 and “ar,” at 375. No horizontal document scroll reveals it. No clipping of this word was measured at 390 or 412 px.

**Suggested fix:** Give each approach its own list item, replace non-breaking separators with ordinary spaces and allow wrapping. Check text bounds inside each clipping ancestor, not only the page width.

### B03. Search for maxfax returns the eye procedure only

**bug · medium severity · high confidence** · `build/app.js:16–29`; `build/build.mjs:70, 195`; `Index.html:1811, 1945`

Typing “maxfax” returned only Lateral Canthotomy. The intended title uses “Max-Fax”; an incidental unhyphenated mention wins. “cricothyroidotomy” returned nothing. “debrief” returned thoracotomy, while the STOP 5 link is hidden for every non-empty search.

**Suggested fix:** Normalise punctuation on both sides, add common procedure aliases, index STOP 5 and rank name/alias matches before body mentions. Add assertions for these three queries.

### B04. Offline PDF download fails after a successful web install

**bug · medium severity · high confidence** · `build/build.mjs:147–150, 299–313`; `build/sw.template.js:18–24`

The worker excludes the PDF. With a fresh installed cache, the local server disconnected and all 12 cards still available, fetching the PDF failed and the download was cancelled. A direct PDF navigation returned the home HTML with status 200 because navigation takes priority in the fallback. The bundled Android PDF is a different path.

**Suggested fix:** Cache the versioned PDF explicitly or offer a verified “save for offline” step. Do not return HTML for PDF requests. Show an honest unavailable state if no PDF is cached, and test both download and navigation with the origin unreachable.

### B05. Extensionless procedure links silently open Home offline

**bug · medium severity · high confidence** · `build/build.mjs:239–242, 309–313`; `build/sw.template.js:18–24`

With the local origin disconnected, /last.html#action opened the correct card but /last returned the home page with status 200. Only .html paths are preloaded and every uncached navigation falls back to Home. This tests the worker, not whether the live host rewrites links.

**Suggested fix:** Map known clean paths to their cached HTML equivalents. Give genuinely unknown paths a clear offline message rather than silently substituting Home.

### B06. Diagram enlargement cannot be opened by keyboard and focus escapes

**bug · medium severity · high confidence** · `build/app.js:72–95`; `Index.html:2346`

On eFONA the zoom trigger was a click-only image with tabIndex −1; focus() did not focus it. After a tap opened the viewer, Shift+Tab from Close reached the obscured page. Closing removes the focused button without restoring focus.

**Suggested fix:** Use an accessible button for each trigger and a modal dialog that contains focus, supports Escape and restores focus to its trigger. Supply an accessible text equivalent for diagram-only details.

### B07. Back leaves the procedure instead of dismissing the enlarged diagram

**bug · medium severity · medium confidence** · `build/app.js:75–94`; `android/app/src/main/java/org/emevidence/haloqrh/MainActivity.kt:74–77`

Open LAST, then eFONA, enlarge its diagram and go Back. Browser history returned to LAST with the viewer open at the time of navigation. The overlay adds no history entry. Android delegates Back to goBack() or finish() without checking the viewer. Browser behaviour was reproduced; the native consequence is inferred.

**Suggested fix:** Handle the viewer first through a dedicated history state and popstate handler or equivalent native integration. Test Back, Close and Escape, including entry directly to a procedure.

### B08. Printable booklet loses keyboard and state semantics on 92 checkboxes

**bug · medium severity · high confidence** · `Index.html:185–189, 2384–2390`; `build/build.mjs:274–280`

The interactive booklet contained 92 clickable checklist rows and zero checkbox roles. The rows are divs with click handlers only. In contrast, Space on the responsive eFONA checklist changed aria-checked to true.

**Suggested fix:** Use native labelled checkboxes with print styling, or share the accessible toggle logic from the responsive pages. Verify Tab, Space and announced state in booklet.html.

### B09. Booklet print control overlaps Home and cannot invoke Android printing

**bug · medium severity · high confidence** · `Index.html:41–54, 503`; `build/build.mjs:274–280`; `android/app/src/main/java/org/emevidence/haloqrh/MainActivity.kt:84–94, 140–153`

At 360 px the fixed Home link occupied x=20–214 and Print x=173–340, overlapping by 41 px. The button only calls window.print(). [Android WebView printing documentation](https://developer.android.com/training/printing/html-docs) explicitly excludes JavaScript-triggered printing. The native wrapper handles PDF URLs but the button is not a PDF link.

**Suggested fix:** Use a wrapping toolbar and, inside the app, route the control to the bundled PDF handler or a native print adapter. The overlap was measured; native printing was assessed statically.

## Checks performed

- **Tests and build (high confidence):** No test script in `package.json`, tracked test/spec files or Android test sources were found. `node --test` discovered 0 tests, not a passing regression suite. The existing dependencies ran `build/build.mjs` successfully and its pairing checks produced 12 procedures from 28 pages. I filtered contact addresses from generated HTML at write time and served the existing PDF directly rather than duplicating it. No app source was edited.
- **Browser and offline (high confidence for this environment):** Headless Chrome via the project's Playwright, mobile touch emulation at 320 and 360 × 568 CSS pixels, plus targeted width checks up to 412 px. Tested search, tab switching, direct Action URLs, keyboard interaction, image zoom, Back and booklet controls. For loopback HTTP I registered the generated worker manually because automatic registration requires HTTPS. With a fresh worker controlling the page and the local origin dropping connections, all 12 explicit `.html#action` routes loaded with their images; the printable booklet opened too. B04 and B05 are separate failed cases.
- **Calculations (high confidence):** No interactive clinical calculator or scoring system was found. For 70 kg the [RCUK lipid regimen](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/special-circumstances-guidelines) gives 105 mL initially, 1,050 mL/hour, 2,100 mL/hour if doubled and 840 mL cumulative maximum. The two approximate examples are rounded, not tenfold errors. For lidocaine, 1% is 10 mg/mL; 20 mL exceeds the card's own 3 mg/kg limit below about 66.7 kg. The checklist volume must not be read as a fixed dose.

### Further source checks by procedure

These are checks of the named points, not endorsements of entire cards. Confidence is high for the quoted numerical comparisons and moderate for how technique examples transfer between settings.

| Procedure | What I compared in addition to the findings |
|---|---|
| Hysterotomy and breech | Uterine displacement, access above the diaphragm, landmarks, cord handover and packing against [RCEMLearning, Trauma in Pregnancy](https://www.rcemlearning.co.uk/reference/trauma-in-pregnancy/) and [FPHC](https://fphc.rcsed.ac.uk/media/3923/consensus-statement-pregnant-pt.pdf). The >5 min buttocks-to-head and >3 min umbilicus-to-head triggers, fetal condition, positioning, avoidance of traction and head flexion were checked in [RCOG 20b, pp. e167–168](https://www.justmrcog.com/assets/guidelines/rcog-green-top/2017/management-of-breech-presentation-green-top-guideline-no-20b-march-2017.pdf). The 180° rotation and return are described in the [Worcestershire breech guideline](https://apps.worcsacute.nhs.uk/KeyDocumentPortal/Home/DownloadFile/2383). |
| Thoracotomy | Incision, wound control, aortic compression, internal massage at 80–100/min and internal shocks of 10–20 J up to 40 J were compared with the [2026 EMJ practice review](https://emergencymed.org.il/wp-content/uploads/2026/08/Emergency-thoracotomy-how-to-do-it-in-2026.pdf). The 45 s on/15 s off schedule is an example of intermittent occlusion in that review, not an RCUK dosing rule. |
| Escharotomy and chest drain | Compared release site, depth, vulnerable nerves, reassessment and burns referral with [LSEBN](https://www.lsebn.nhs.uk/_common/getdocument?id=391625) and the [Northern Burn Care Network](https://www.northern-burncare-network.nhs.uk/ext/d/75668). Checked trauma drain sizes, sterile insertion, seal, imaging and output >1,500 mL or >200 mL/hour for 2–4 hours against [BTS](https://thorax.bmj.com/content/thoraxjnl/78/Suppl_3/s43.full.pdf), its [2026 correction on pleurodesis](https://thorax.bmj.com/content/81/6/e2) and [RCEMLearning, Thoracic Trauma](https://www.rcemlearning.co.uk/reference/thoracic-trauma/). |
| Pericardiocentesis | Compared echo selection, surgical exceptions, bridge SBP around 90 mmHg, platelets <50 × 10⁹/L, 20–40% false negatives in haemorrhagic effusions, site angles, 5 mL contrast, 250–500 mL saline in hypovolaemic hypotension, 4–6 hourly aspiration and <25–30 mL/day removal against the [ESC technique article](https://www.escardio.org/communities/councils/cardiology-practice/scientific-documents-and-publications/ejournal/volume-15/Pericardiocentesis-in-cardiac-tamponade-indications-and-practical-aspects/) and [2025 update, §6.3.2.1](https://academic.oup.com/eurheartj/article/46/40/3952/8234483). |
| External pacing | Checked adverse features, pause >3 s, atropine exclusions, aminophylline 100–200 mg slow IV, isoprenaline 5 micrograms/min starting rate and adrenaline 2–10 micrograms/min against [RCUK ALS](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/adult-advanced-life-support-guidelines) and its [bradyarrhythmia algorithm](https://cgo.mod.uk/media/znjpkjnb/adult-bradyarrhythmia-2025-rcuk.pdf). The 60 mA start and 10 mA margin are in [QRH 2-6, Box D](https://www.rightdecisions.scot.nhs.uk/sjh-theatres-and-anaesthetics/anaesthetic-emergencies/2-6-bradycardia); the [UK Defence pacing guide](https://cgo.mod.uk/clinical-guidelines-for-operations/resuscitation-procedures/transcutaneous-pacing/) describes a typical adult target of 70 bpm, analgesia and mechanical capture. |
| Subclavian line | Compared ultrasound, wire confirmation and removal, tip location and inadvertent arterial cannulation against [Safe vascular access 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12519924/). The 10–20° tilt, 20–23 cm wire, approximate 15 cm right/16–17 cm left catheter depths, 2–3 attempts and 10 minutes of pressure are [landmark-specific examples](https://www.msdmanuals.com/professional/critical-care-medicine/how-to-do-central-vascular-procedures/how-to-do-infraclavicular-subclavian-vein-cannulation-landmark-guided), not validated lengths for every ultrasound puncture or short introducer. |
| Canthotomy and facial bleeding | Checked clinical urgency, globe exclusion, 12–15 minute warning, crush, incision, reassessment and superior release against [RCEMLearning, Sight for Sore Eyes](https://www.rcemlearning.co.uk/foamed/sight-for-sore-eyes/) and [UK Defence OCS guidance](https://cgo.mod.uk/clinical-guidelines-for-operations/treatment-guidelines/ophthalmology/orbital-compartment-syndrome). The 1–2 mL local infiltration and concentrations occur in [MSD](https://www.msdmanuals.com/professional/eye-disorders/how-to-do-eye-procedures/how-to-do-lateral-canthotomy). Checked the paired Epistat sequence, bite blocks, collar and 10/30 mL volumes against [RCEMLearning’s trauma article](https://www.rcemlearning.co.uk/foamed/floating-in-the-face-of-danger-maxfax-injuries-in-the-ed/), not the Foley regimen. |
| LAST and eFONA | Compared oxygenation, seizures, adrenaline ≤1 microgram/kg, 2–3 minute lipid bolus, repeat intervals, infusion rates, pancreatitis monitoring and prolonged resuscitation with [QRH 3-10](https://www.rightdecisions.scot.nhs.uk/media/4ehdblu5/aagbi-lat-2023.pdf) and [RCUK](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/special-circumstances-guidelines). RCUK ties hyperventilation to metabolic acidosis; the QRH does say to consider mild hyperventilation to avoid hypercarbia. For eFONA the [full DAS text, Plan D](https://www.sciencedirect.com/science/article/pii/S0007091225006932) supports “up to 8 cm” although the [DAS teaching card](https://das.uk.com/wp-content/uploads/2025/12/2025-CICO-Vertical-Incision-pdf.pdf) says 8–10 cm. I did not classify 8 cm itself as an error. |
| Guide and debrief | Compared the immediate team debrief, five-minute format and four prompts with the [UK STOP5 model](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7808839). The 16+ banner was treated as the booklet's scope, not a universal resuscitation transition rule; [RCUK paediatric guidance](https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/paediatric-basic-life-support-guidelines) gives separate advice on recognising an adult. |

## Areas not checked or not independently verified

- **Restricted sources:** The [BNF monograph](https://bnf.nice.org.uk/drugs/lidocaine-hydrochloride/) returned a UK access restriction. I did not verify subscriber-only TOXBASE, BNF/BNFc or inaccessible CKS text. Public UK product information and specialty guidance are not substitutes for checking the exact stocked preparation. No diabetes treatment algorithm was present for JBDS comparison.
- **Unresolved clinical details:** I could not substantiate every instruction as a current UK standard. Examples include a fixed peak airway pressure “>30” without units, “pull hard” for maxillary reduction, the exact 20 F cardiac wound Foley, routine bougie-assisted chest drainage, every blade/needle/suture size, the 14 G cannula/quad-lumen pericardial drain combination and the 24–72 hour estimate. I found [support for IOP >40 mmHg as a concerning sign](https://pmc.ncbi.nlm.nih.gov/articles/PMC7936795/) but did not establish a mandatory UK numeric cut-off. I did not independently validate all anatomical artwork, each intervention in every patient group or the complete management of a trapped aftercoming head.
- **Local arrangements:** No verification of 2222 call labels or restrictions, referral sites, transfer arrangements, trolley contents, cupboard locations, actual stocks, local protocols, exact device instructions or credentials of intended operators. I did not test QR scanning or contact any live app service.
- **Platform limits:** No native APK build or Android emulator/physical handset, TalkBack, iOS, screen-reader or full WCAG audit, real printer, lengthy offline/cache-upgrade test or production host checks. Browser emulation and Kotlin inspection do not establish native behaviour. PDF checks did not cover every printed glyph or page break. No clinical simulation or clinician sign-off was performed.
