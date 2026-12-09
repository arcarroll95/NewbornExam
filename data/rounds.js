// ROUNDS: the presentation walkthrough (Rounds tab). One row = one slide, in order.
// big = the one-line takeaway; points = 3-5 teaching lines; refs = rows shown as chips (f: finding, c: condition, b: nursery basic),
// which light their exam regions on the baby and open the full row when clicked. auto:"emergencies" builds the slide from every
// emergency finding in the tables. Numbers here must match the rows they summarize (checked Dec 8, 2026).
NB.add("rounds", [
{"id":"intro","title":"The newborn in 20 minutes","big":"Every finding is one of four things: normal, reassure, work up, or act now.",
 "points":["Walk the exam head to toe, the same order every time, so nothing is skipped.","Most of what you see in a newborn is benign. The skill is knowing the benign list cold, so the red flags stand out.","The baby on the left lights up for every slide: those are the regions where you would find it.","Click any chip to open its full row (mechanism, next step, look-alike); Back returns here."],
 "refs":["f:vitals-normal","f:molding","f:periodic-breathing","f:three-vessel","f:meconium-normal","f:reflexes-normal"]},

{"id":"first-day","title":"First day: what normal looks like","big":"Know the normal numbers and the first-day timeline; deviations are the workup triggers.",
 "points":["Vitals: HR 110-160, RR 30-60, axillary temp 36.5-37.5 C. Fever = rectal 38.0 C or higher, and in the first month that is a full sepsis workup.","Periodic breathing (pauses under 20 s, no color or heart-rate change) is normal; apnea is 20 s or more, or any pause with bradycardia or desaturation.","First void by 24 h and first meconium by 48 h; a delay points to obstruction (PUV, Hirschsprung, meconium ileus).","Weight loss up to about 7-10% is expected; back to birth weight by 10-14 days."],
 "refs":["f:vitals-normal","f:periodic-breathing","f:apnea","f:meconium-normal","f:no-meconium","f:no-void","b:weight-loss","b:output","f:three-vessel"]},

{"id":"reflexes","title":"Primitive reflexes","big":"Brainstem and spinal reflexes that the maturing cortex later suppresses: absent, asymmetric or persistent reflexes are the finding.",
 "points":["Absent or weak everywhere: a depressed or floppy baby (HIE, sedation, sepsis, neuromuscular disease).","Asymmetric: think of a local cause first. Moro or grasp missing on one side = brachial plexus palsy, broken clavicle or humerus, or (rarely) a hemispheric lesion.","Persisting past the usual age (for example Moro or ATNR after about 6 months): an early sign of cerebral palsy or motor delay.","Parachute is the opposite: a protective reaction that should appear around 6-9 months and stay for life."],
 "auto":"reflexes",
 "src":["sp-reflex","gp-parachute"],
 "refs":["f:reflexes-normal","f:asym-moro","f:erb-posture","f:clavicle-crepitus","f:hypotonia","f:encephalopathy"]},

{"id":"benign-skin","title":"Reassure: skin","big":"Benign rashes come and go in a well baby; vesicles, petechiae and early jaundice do not belong on this list.",
 "points":["Erythema toxicum (day 2-3, eosinophils) vs transient neonatal pustular melanosis (present at birth, neutrophils, leaves dark macules, more common in darker skin).","Milia, salmon patch (nevus simplex), dermal melanocytosis (document it so it is not mistaken for bruising), cutis marmorata, acrocyanosis.","Infantile hemangioma: absent or faint at birth, grows for months, then slowly involutes. Congenital hemangiomas are the exception: fully grown at birth; RICH shrinks fast in the first year, NICH never shrinks. Port-wine stain is present at birth and does not fade (V1 face: think Sturge-Weber).","Red flags on skin: vesicles (HSV until proven otherwise), petechiae, jaundice in the first 24 h, central cyanosis."],
 "src":["ch-hopkins","hsv-electrode"],
 "refs":["f:etn","f:tnpm","f:milia","f:nevus-simplex","f:dermal-melanocytosis","f:cutis-marmorata","f:hemangioma","f:port-wine","f:vesicles"]},

{"id":"benign-head","title":"Reassure: head, face and mouth","big":"Swellings sort by when they appear and whether they cross sutures.",
 "points":["Caput: soft, present at birth, crosses sutures, gone in days. Cephalohematoma: firm, appears over hours, stops at the suture, can add to jaundice.","Subgaleal hemorrhage is the dangerous one: fluctuant, crosses sutures, keeps growing, can cause shock (vacuum delivery). Watch the hematocrit and the belt line of swelling.","Molding, subconjunctival hemorrhage, Epstein pearls and Bohn nodules, tongue-tie without feeding trouble: reassure.","Preauricular pits and tags: check the hearing screen; natal teeth: remove if loose (aspiration)."],
 "refs":["f:caput","f:cephalohematoma-f","f:subgaleal-f","f:molding","f:subconj-hem","f:epstein","f:natal-teeth","f:preauricular","f:tongue-tie"]},

{"id":"benign-body","title":"Reassure: chest, belly, genitals, limbs","big":"Maternal hormones and in-utero position explain most of the body variants.",
 "points":["Maternal estrogen: breast buds with milky discharge, swollen labia, white discharge and a small vaginal bleed.","Soft transient murmur in the first days (the ductus closing); umbilical hernia (most close by 4-5 years); hydrocele (most resolve by 12-18 months).","Hip click without a clunk, flexible positional foot deformities, postaxial polydactyly, isolated syndactyly.","Simple sacral dimple: under 5 mm, within 2.5 cm of the anus, midline, base visible. Anything else gets a spinal ultrasound."],
 "tables":[
  {"title":"Low-back skin markers: what they point to","head":["Marker","Points to","Next"],"rows":[
   ["Simple dimple (all four rules met)","Nothing: a normal variant","Reassure, no imaging"],
   ["Deep or large dimple, high above the gluteal cleft, or off midline","Dermal sinus tract: a channel to the spinal canal (meningitis, CSF leak)","Spinal ultrasound; MRI and neurosurgery if a tract is seen"],
   ["Tuft of hair (\"faun tail\")","Split cord malformation (diastematomyelia) or tethered cord","Spinal ultrasound early, MRI"],
   ["Soft fatty lump over the low spine","Lipomyelomeningocele: fat attached to the cord, tethering it","Spinal ultrasound early, MRI"],
   ["Midline hemangioma, skin tag or tail, aplasia cutis","Tethered cord or another occult dysraphism","Spinal ultrasound early, MRI"],
   ["Two or more markers together","Highest risk of all","MRI"]]},
  {"title":"Feet: flexible (reassure) vs rigid (refer)","head":["Foot","What you see","Meaning"],"rows":[
   ["Metatarsus adductus","Forefoot curves in, heel normal, straightens with gentle pressure","Packaging; most resolve. Check the hips"],
   ["Calcaneovalgus","Foot folded up against the shin, flexible","Packaging; resolves with stretching"],
   ["Clubfoot (talipes equinovarus)","Rigid: heel turned in and pointed down, forefoot in, can't be corrected","Ponseti casting soon after birth; check spine and hips"],
   ["Congenital vertical talus","Rigid rocker-bottom sole","Look for trisomy 18 and neuromuscular disease; orthopedics"]]}],
 "src":["umb-aafp","umb-sr","dimple-rp","dysraphism-markers","hc-hernia2"],
 "refs":["f:breast-buds","f:female-estrogen","f:murmur-transient","f:umbilical-hernia","f:hydrocele-f","f:hip-click","f:positional-foot","f:polydactyly","f:simple-dimple","f:atypical-dimple","f:clubfoot-f","f:rocker-bottom"]},

{"id":"cyanosis","title":"Blue baby: heart or lungs?","big":"Central cyanosis that does not fix with oxygen in a comfortably breathing baby is a ductal-dependent heart lesion until proven otherwise: start prostaglandin E1.",
 "points":["Acrocyanosis (blue hands and feet, pink lips) is normal; central cyanosis (tongue, lips) never is.","Step 1 at the bedside: is this the lungs or the heart? Look at how hard the baby is working, give oxygen, get a blood gas and a chest x-ray, and compare right hand vs foot saturation.","Pulse-ox screen after 24 h fails if below 90% anywhere, or below 95% in both hand and foot, or a hand-foot gap above 3% on repeat: echo.","PGE1 keeps the ductus open; watch for apnea. Indomethacin, ibuprofen or acetaminophen do the opposite: they close a PDA.","Echo is the answer, but the first move (oxygen, PGE1, antibiotics) never waits for it."],
 "tables":[
  {"title":"Step 1: lungs or heart?","head":["Clue","Points to the lungs","Points to the heart"],"rows":[
   ["Work of breathing","Distressed: grunting, retractions, flaring","Fast but comfortable (\"happy tachypnea\")"],
   ["100% oxygen (hyperoxia test)","PaO2 climbs (often above 150 mmHg)","PaO2 barely moves (usually under 100 mmHg): blood is bypassing the lungs"],
   ["Blood gas CO2","High (the lungs are not ventilating)","Normal or low"],
   ["Chest x-ray","Lung pattern (fluid, ground glass, patchy, air leak)","Lungs fairly clear; heart size or shape or lung blood flow is off"],
   ["Right hand vs foot saturation","Hand higher than foot: PPHN (right-to-left flow across the ductus); also critical coarctation or HLHS","Foot higher than hand (reverse differential): TGA with high pulmonary pressure or an interrupted arch"],
   ["Exam","Crackles, asymmetric breath sounds","Murmur, weak femorals, big liver, gallop; but many critical lesions have no murmur at all"]]},
  {"title":"Step 2: the three ways heart disease shows up in a newborn","head":["Picture","When","Why","Lesions","First move"],"rows":[
   ["Blue but comfortable","Hours to days","Blood can't get to the lungs (right-sided obstruction) or the two circulations run in parallel","Tetralogy, pulmonary or tricuspid atresia, Ebstein; TGA; truncus, TAPVR","PGE1 if ductal-dependent; echo"],
   ["Gray, shocky, weak pulses, acidotic","Day 3 to 2 weeks, as the ductus closes","The body's blood flow depended on the ductus (left-sided obstruction)","HLHS, critical coarctation, interrupted arch, critical aortic stenosis","PGE1, support, echo; also treat as sepsis"],
   ["Sweaty, tachypneic, poor feeding and growth, big liver","2 to 8 weeks, as lung resistance falls","Large left-to-right shunt floods the lungs","VSD, AV canal (Down syndrome), PDA, truncus","Diuretics, echo, cardiology for repair"]]},
  {"title":"Step 3: x-ray and ECG clues to which side","head":["Clue","Think"],"rows":[
   ["Dark lungs (too little pulmonary blood flow)","Right-sided obstruction: tetralogy, pulmonary or tricuspid atresia, Ebstein"],
   ["Wet lungs (too much flow) and cyanotic","Mixing lesions: TGA, truncus, TAPVR"],
   ["Boot-shaped heart / egg on a string / snowman / wall-to-wall heart","Tetralogy / TGA / supracardiac TAPVR / Ebstein"],
   ["Small heart with white, congested lungs in a very blue baby","Obstructed TAPVR: looks like lung disease and PGE1 cannot relieve the obstruction; emergency surgery"],
   ["Left axis deviation in a cyanotic baby (newborns are normally right-axis)","Tricuspid atresia; a superior axis with a murmur suggests an AV canal defect"]]}],
 "star":"Looked up Dec 9: the 150 / 100 mmHg cutoffs match published tables; 100-150 is a gray zone, and severe PPHN or lung disease can also fail to rise. Echo has mostly replaced this test.",
 "src":["hyperoxia","utmb-cyan","wa-chd","tapvr-msd","tapvr-evelina"],
 "refs":["f:central-cyanosis","f:cchd-fail","f:weak-femorals","c:pphn","c:tga","c:hlhs","c:coarctation","c:tof","c:tapvr","c:ebstein"]},

{"id":"murmurs","title":"Murmurs: innocent vs worrying, by age","big":"Timing tells you a lot: shunt murmurs grow as lung pressure falls, while stenosis murmurs are there from day one.",
 "points":["Right after birth, lung resistance is still high, so VSD and PDA murmurs are often quiet; they appear over days to weeks.","A murmur present in the first hours is more likely a narrowed valve (aortic or pulmonic stenosis), tetralogy, or a leaking AV valve.","No murmur does not mean no heart disease: TGA and HLHS can be silent. That is why every baby gets a pulse-ox screen.","Red flags at any age: diastolic, holosystolic, loud (grade 3 or a thrill), harsh, a click, a single or fixed split S2, a gallop, weak femorals, cyanosis, poor feeding or growth."],
 "tables":[{"title":"Murmurs by age","head":["Age","Innocent (reassure)","Worrying (pulses, pulse ox, four-limb BP, ECG, echo)"],"rows":[
   ["First 1-2 days","Closing ductus: soft, brief, gone in a day or two","Murmur from birth: valve stenosis, tetralogy, AV valve leak. Any murmur with cyanosis, a failed screen or weak femorals"],
   ["Days to about 6 weeks","Peripheral pulmonic stenosis: soft systolic at the upper left sternal border, heard in both armpits and the back, gone by about 6 months","VSD (harsh holosystolic, lower left sternal border) appearing as lung pressure falls; PDA (continuous machinery murmur, preterm); heart failure signs"],
   ["Toddler to school age","Still's murmur (musical, vibratory, lower left sternal border, louder lying down); venous hum (continuous, at the neck, gone lying flat or turning the head)","Fixed split S2 (ASD), click (bicuspid aortic or pulmonic valve), diastolic murmur, louder standing (HCM)"]]}],
 "star":"Ages are typical windows, not cutoffs.",
 "src":["pps-mgh"],
 "refs":["f:murmur-transient","f:murmur-pathologic","f:single-s2","c:vsd","c:pda","c:avsd","c:tof"]},

{"id":"breathing","title":"Breathing trouble","big":"First decide where the problem is (nose and airway, lungs, or not the lungs at all), then match the lung causes to the story and the x-ray.",
 "points":["Grunting is the baby making its own PEEP: breathing out against a partly closed glottis to keep the alveoli open. It means lung disease.","Every distressed newborn gets: warmth, pre- and post-ductal saturations, glucose, a blood gas, a chest x-ray, and cultures with antibiotics if there is any infection risk.","CDH: scaphoid belly, bowel sounds in the chest, heart shifted. Do not bag-mask ventilate: intubate and decompress the stomach.","If the lungs look fine and oxygen doesn't help, go back to the heart slide."],
 "tables":[
  {"title":"Step 1: where is the problem?","head":["What you see","Level","Think"],"rows":[
   ["Stridor or noisy breathing; blue when quiet, pink when crying; small jaw","Nose and upper airway","Choanal atresia (can't pass a catheter), laryngomalacia, Pierre Robin (place prone), vocal cord paralysis"],
   ["Grunting, retractions, flaring, crackles","Lungs","TTN, RDS, meconium aspiration, pneumonia, pneumothorax, CDH, PPHN"],
   ["Fast but comfortable breathing","Not the lungs","Cyanotic heart disease, metabolic acidosis (sepsis, inborn error), hypoglycemia, anemia or polycythemia"],
   ["Apnea, weak effort, floppy","Brain or muscle","Prematurity, HIE, maternal opioids or magnesium, seizures, sepsis, SMA, myotonic dystrophy"]]},
  {"title":"Step 2: lung causes by story and x-ray","head":["Cause","Story","X-ray","What you do"],"rows":[
   ["TTN","Term or late preterm, cesarean without labor","Fluid in the fissures, streaky perihilar lines","Support; better in 24-72 h"],
   ["RDS","Preterm, infant of a diabetic mother","Ground glass, air bronchograms, low volumes","CPAP, surfactant; antenatal steroids prevent it"],
   ["Meconium aspiration","Post-term, meconium-stained fluid","Patchy infiltrates, hyperinflation, air leak","Support; watch for PPHN"],
   ["Pneumonia or sepsis","GBS-positive, chorioamnionitis, long rupture of membranes","Anything; can mimic RDS","Cultures, ampicillin plus gentamicin"],
   ["Pneumothorax","Sudden worsening, often after positive pressure","Air outside the lung; bright transillumination at the bedside","Needle if under tension, then chest tube"],
   ["CDH","Scaphoid belly, usually left side","Bowel loops and the NG tube in the chest","Intubate, no bag-mask, decompress the stomach"],
   ["PPHN","Post-term, meconium, sepsis, CDH; hand saturation higher than foot","Lungs often less sick than the baby looks","Oxygen, ventilation, inhaled nitric oxide, avoid acidosis"]]}],
 "refs":["f:resp-distress","c:ttn","c:rds","c:mas","c:cdh","f:bowel-sounds-chest","c:pneumothorax","c:pphn","f:no-nasal-airflow","c:choanal-atresia","c:pierre-robin","c:laryngomalacia"]},

{"id":"jaundice","title":"Jaundice","big":"Jaundice in the first 24 h is never physiologic, and direct (conjugated) hyperbilirubinemia at any age is never normal.",
 "points":["Physiologic jaundice peaks around day 3-5. Under 24 h: hemolysis until proven otherwise (blood type, direct Coombs, smear, reticulocytes; think G6PD).","Breastfeeding jaundice (first week, too little intake: fix the feeding) vs breast milk jaundice (after the first week, well baby, can last weeks).","Plot total bilirubin on the hour-specific nomogram to decide on phototherapy or exchange.","Prolonged jaundice, pale stools, dark urine: fractionated bilirubin; direct above 1.0 mg/dL is abnormal. Biliary atresia needs a Kasai before about 60 days.","Untreated severe hyperbilirubinemia: kernicterus (arching, high-pitched cry, later hearing loss and choreoathetosis)."],
 "tables":[{"title":"Breastfeeding jaundice vs breast milk jaundice","head":["","Breastfeeding jaundice (not enough milk)","Breast milk jaundice (the milk itself)"],"rows":[
   ["One-line hook","A feeding problem: the baby isn't getting enough","A well, thriving baby: something in the milk"],
   ["When","First week (day 2-5), overlapping physiologic jaundice","Starts after the first week (around day 5-7), peaks at about 2 weeks, can last 6-12 weeks"],
   ["Why","Low intake → few stools → bilirubin in the gut gets reabsorbed (enterohepatic circulation); can add dehydration","Factors in some mothers' milk increase bilirubin reabsorption from the gut; intake is normal"],
   ["The baby","Weight loss above 7-10%, few wet diapers, few or late yellow stools, sleepy at the breast","Gaining weight, plenty of diapers, looks well"],
   ["What you do","Fix the feeding: 8-12 feeds a day, lactation help, supplement if needed; treat bilirubin by the nomogram","Keep breastfeeding; usually nothing. If it lasts past 2 weeks, check a direct bilirubin (and thyroid, newborn screen) to rule out cholestasis"],
   ["Stop breastfeeding?","No","Usually no (a brief pause is rarely used and not needed for diagnosis)"]]}],
 "star":"Looked up Dec 9: StatPearls puts breast milk jaundice in the first or second week, lasting up to 8-12 weeks; CDC puts breastfeeding jaundice in the first week. NASPGHAN 2017: direct bilirubin above 1.0 mg/dL is abnormal.",
 "src":["sp-bmj","cdc-bfj","naspghan","niddk-ba"],
 "refs":["f:jaundice-early","f:jaundice-physio","f:jaundice-prolonged","c:isoimmune","c:bf-jaundice","c:biliary-atresia","c:kernicterus","b:bili-screen"]},

{"id":"gut","title":"Vomiting and the gut","big":"Bilious vomiting is malrotation with volvulus until proven otherwise: upper GI series now, surgery if confirmed.",
 "points":["Drooling, choking with the first feed, and a tube that coils in the chest: esophageal atresia with TEF (check for VACTERL).","Double bubble: duodenal atresia (Down syndrome). Failure to pass meconium: Hirschsprung (rectal biopsy) or meconium ileus (cystic fibrosis).","Preterm with feeding intolerance, distension and bloody stools: NEC (pneumatosis on x-ray), stop feeds, decompress, antibiotics.","Gastroschisis: right of the cord, no sac, usually isolated. Omphalocele: through the cord, sac, look for syndromes (trisomies, Beckwith-Wiedemann).","Projectile non-bilious vomiting at 2-6 weeks: pyloric stenosis (hypochloremic metabolic alkalosis)."],
 "refs":["f:bilious-vomit","c:malrotation","f:frothy-secretions","c:ea-tef","c:duodenal-atresia","c:hirschsprung","c:meconium-ileus","c:nec","c:gastroschisis","c:omphalocele","c:pyloric-stenosis"]},

{"id":"brain","title":"Brain: HIE, seizures, jitters, withdrawal","big":"A depressed, floppy baby after a hard birth is a 6-hour clock: therapeutic hypothermia.",
 "points":["HIE: at least 36 weeks with moderate or severe encephalopathy, cooled to 33.5 C for 72 h, started within 6 h of birth.","Jitteriness stops when you hold the limb and is triggered by stimulation; seizures don't stop with restraint and may have eye deviation, lip smacking or autonomic changes.","Seizure workup starts with glucose, calcium, sodium and infection; phenobarbital is first-line.","Opioid withdrawal (NOWS): Eat, Sleep, Console and nonpharmacologic care first; morphine or methadone only if that fails.","Erb palsy (C5-C6, waiter's tip, grasp intact) vs Klumpke (C8-T1, claw hand, can come with Horner)."],
 "refs":["f:encephalopathy","c:hie","f:seizures","f:jitteriness","f:withdrawal-signs","c:nas","c:erb","c:klumpke","c:ivh"]},

{"id":"eyes","title":"Eyes","big":"An absent or white red reflex is an urgent ophthalmology referral: cataract or retinoblastoma.",
 "points":["Red reflex in every newborn exam: white (leukocoria) or asymmetric needs ophthalmology now.","Conjunctivitis by timing: chemical in the first day, gonococcal day 2-5 (IV or IM ceftriaxone), chlamydial day 5-14 (oral erythromycin or azithromycin; watch for pyloric stenosis).","Big, cloudy cornea with tearing and light sensitivity: congenital glaucoma (surgery).","Tearing and crusting with a white eye: nasolacrimal duct obstruction; massage, most resolve by 1 year."],
 "tables":[
  {"title":"Red reflex workup","head":["What you see (ophthalmoscope, dim room, both eyes at once)","Next"],"rows":[
   ["Equal, bright red-orange in both eyes (can look paler or gray in darker-pigmented babies, but equal)","Normal"],
   ["Dark spot or dull patch in the reflex","Opacity in the front of the eye (cataract most often): ophthalmology urgently"],
   ["White (leukocoria) or yellow","Retinoblastoma until proven otherwise; also cataract, retinal detachment, persistent fetal vasculature, ROP, coloboma: ophthalmology the same week"],
   ["Absent, or clearly different between the eyes","Ophthalmology urgently (also unequal focusing or strabismus)"],
   ["Parent says the pupil looks white in flash photos","Take it seriously: same-week ophthalmology"]]},
  {"title":"Cataract vs retinoblastoma","head":["","Congenital cataract","Retinoblastoma"],"rows":[
   ["Where","The lens (front of the eye)","The retina (back of the eye)"],
   ["Reflex","Dull, dark spots, or absent; opacity often visible with a penlight","White pupil, sometimes only at certain angles; may present with a squint"],
   ["When","Usually present at birth","Usually found under age 2-3; bilateral cases younger"],
   ["Associated with","Rubella and other TORCH, galactosemia, trisomies, family history","RB1 mutation; bilateral or familial = germline (later risk of osteosarcoma and other cancers)"],
   ["Next","Ophthalmology urgently; a dense one-sided cataract needs surgery by about 6 weeks to prevent amblyopia; check TORCH, galactosemia","Exam under anesthesia, ultrasound or MRI (no CT: radiation), genetic testing, oncology"]]}],
 "star":"Looked up Dec 9: cataract surgery around 6 weeks if one-sided and 6-8 weeks if both (sources range 4-8 weeks). Retinoblastoma median age is about 18 months in the US, younger when both eyes are involved.",
 "src":["cataract-rev","rb-aafp","mp-rb"],
 "refs":["f:leukocoria","c:cataract","c:retinoblastoma","f:conjunctivitis","c:gc-conj","c:chlamydia-conj","f:big-cloudy-cornea","f:tearing"]},

{"id":"gu-hips","title":"Genitals, hips and spine","big":"Ambiguous genitalia is an emergency: think CAH and check electrolytes and 17-hydroxyprogesterone.",
 "points":["CAH (21-hydroxylase): virilized 46,XX girls at birth; salt-wasting boys look normal and crash at day 7-14 (low sodium, high potassium, shock).","Hypospadias: no circumcision (the foreskin may be needed for repair). Undescended testis: refer by 6 months, orchiopexy by about 18 months.","Firm, painless, discolored scrotal mass: neonatal torsion, urgent urology.","DDH: Ortolani (reduces, clunk) and Barlow (dislocates). Ultrasound at 6 weeks for breech or family history even with a normal exam; Pavlik harness.","Open neural tube defect: cover with sterile saline dressing, prone, neurosurgery. Folate prevents it."],
 "tables":[
  {"title":"CAH: which enzyme?","head":["Enzyme","How common","46,XX girls at birth","46,XY boys","Salt and blood pressure","Key lab"],"rows":[
   ["21-hydroxylase","About 95% of CAH","Virilized (ambiguous genitalia)","Normal genitals; salt-wasting crisis day 7-14","Salt wasting: low sodium, high potassium, low BP (in the salt-wasting form)","High 17-hydroxyprogesterone (newborn screen)"],
   ["11β-hydroxylase","About 5-8%","Virilized","Normal genitals","Hypertension, low potassium (11-deoxycorticosterone acts like aldosterone)","High 11-deoxycortisol"],
   ["17α-hydroxylase","Rare","Normal at birth; no puberty","Undervirilized (can look female)","Hypertension, low potassium","Low sex steroids and cortisol"],
   ["3β-HSD","Rare","Mildly virilized","Undervirilized","Salt wasting","High DHEA"]]},
  {"title":"Scrotal swelling in a newborn","head":["","Hydrocele","Inguinal hernia","Neonatal torsion","Scrotal hematoma"],"rows":[
   ["Feel","Soft, smooth, around the testis","Bulge from the groin that grows with crying and pushes back in; can't get above it","Firm, hard, painless testis; scrotum dark or bluish","Bruised, tender scrotum, often after breech birth"],
   ["Light test","Glows (transilluminates)","Usually does not glow (bowel can, so don't rely on it alone)","Does not glow","Does not glow"],
   ["Size changes during the day?","Communicating ones do","Yes","No","No"],
   ["Next","Observe; most resolve by 12-18 months. Repair if it changes size or persists","Surgery soon (incarceration risk is highest in young and preterm infants)","Urgent ultrasound with Doppler and urology; protect the other side","Ultrasound to rule out torsion"]]}],
 "star":"Looked up Dec 9: hydroceles can be watched to 12-18 months (AAP); 21-hydroxylase is about 95% of CAH (StatPearls), 11β-hydroxylase about 5-8% (MedlinePlus).",
 "src":["hc-hernia2","sp-cah","mp-11b","dimple-rp","dysraphism-markers"],
 "refs":["f:ambiguous","c:cah","f:hypospadias-f","f:undescended","f:scrotal-firm","f:hydrocele-f","f:inguinal-bulge","c:torsion","f:ortolani-barlow","c:ddh","f:open-ntd","c:ntd"]},

{"id":"infection","title":"Infection in the first month","big":"A febrile or ill-appearing neonate gets cultures and antibiotics before you know the answer.",
 "points":["Early-onset sepsis (first 72 h): GBS and E. coli; ampicillin plus gentamicin. GBS-positive mothers get penicillin at least 4 h before delivery.","Fever in the first month: blood, urine and CSF cultures, empiric antibiotics; add acyclovir if HSV is possible.","Neonatal HSV shows up day 5-21; most mothers have no known history. Skin, eye and mouth vs CNS vs disseminated: all get IV acyclovir.","TORCH sorting: periventricular calcifications = CMV; diffuse calcifications with hydrocephalus = toxo; cataracts, PDA and deafness = rubella; snuffles and rash on palms and soles = syphilis.","See the Practice tab's infectious disease deck for how this grows into febrile infant, otitis, strep and Kawasaki."],
 "refs":["f:fever","c:eos","b:gbs","b:eos-risk","c:hsv","c:cmv","c:toxo","c:rubella","c:syphilis","c:omphalitis"]},

{"id":"metabolic","title":"Glucose, mothers with diabetes, and the newborn screen","big":"Low glucose in a well at-risk baby: feed first, then recheck.",
 "points":["Screen at-risk babies in the first 24 h: infants of diabetic mothers, SGA, LGA, preterm. Feed early, dextrose gel for mild lows, IV dextrose if symptomatic or very low.","Infant of a diabetic mother: macrosomia, hypoglycemia (fetal hyperinsulinism), polycythemia, hypocalcemia, RDS, small left colon, septal hypertrophy.","SGA: asymmetric (head spared) = third-trimester placental insufficiency; symmetric = early insult (infection, genetic).","Newborn screen catches hypothyroidism, PKU, CAH, galactosemia and more; a sick baby who worsens with feeds suggests an inborn error."],
 "refs":["c:hypoglycemia","c:idm","c:fgr","f:sga","f:lga","c:polycythemia","c:hypothyroid","c:galactosemia","c:iem","b:nbs"]},

{"id":"syndromes","title":"Syndromes in 60 seconds","big":"One odd finding is often a variant; three together is a syndrome. Look for the pattern and the heart.",
 "points":["Trisomy 21: hypotonia, upslanting fissures, single crease, duodenal atresia, AV canal defect.","Trisomy 18: clenched hands with overlapping fingers, rocker-bottom feet. Trisomy 13: midline defects (cleft lip and palate, holoprosencephaly), polydactyly, scalp defects.","Turner: neck webbing, lymphedema of hands and feet, coarctation. DiGeorge: conotruncal heart defects, low calcium, thymic hypoplasia.","VACTERL and CHARGE are association patterns; Potter sequence (flat face, limb deformities) means no amniotic fluid, so the lungs are hypoplastic."],
 "pics":"all",
 "compare":[["vacterl","charge"],["t18","t13"],["t21","hypothyroid"],["turner","noonan"],["digeorge","charge"],["potter","arthrogryposis"],["bws","hypothyroid"],["fas","digeorge"]],
 "refs":["c:t21","c:t18","c:t13","c:turner","c:noonan","c:digeorge","c:vacterl","c:charge","c:potter","c:bws","c:fas"]},

{"id":"nursery","title":"Nursery basics before discharge","big":"Every baby: vitamin K, eye prophylaxis, hep B, and four screens before going home.",
 "points":["Vitamin K IM (prevents vitamin K deficiency bleeding), erythromycin eye ointment (gonococcal), hepatitis B vaccine (plus HBIG if the mother is positive).","Screens: metabolic newborn screen, hearing, pulse-ox for critical heart disease, bilirubin risk.","RSV protection: maternal vaccine in pregnancy or an infant monoclonal antibody in season.","Safe sleep on the back, car seat, and a follow-up visit within 48 h of an early discharge."],
 "refs":["b:vitk","b:eye-ppx","b:hepb","b:nbs","b:hearing-screen","b:cchd-screen","b:rsv","b:safe-sleep","b:follow-up"]},

{"id":"act-now","title":"The act-now list","big":"Every emergency finding in the tables, by exam region. If you remember one slide, remember this one.","auto":"emergencies",
 "points":["Each one needs action before the next routine step. Click any to see what to do first."],
 "refs":[]}
]);

NB.add("sources", [
{"id":"naspghan-chole","ref":"Fawaz R et al. Guideline for the evaluation of cholestatic jaundice in infants: joint recommendations of NASPGHAN and ESPGHAN. J Pediatr Gastroenterol Nutr 2017;64:154-168."}
]);
