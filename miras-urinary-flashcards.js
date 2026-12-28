(function(){
  const cards=[];
  const add=(s,rows)=>rows.forEach((r,i)=>cards.push({id:s.replace(/[^a-z]/gi,'').toLowerCase().slice(0,3)+String(i+1).padStart(2,'0'),s,q:r[0],a:r[1]}));
  add('Anatomy',[
    ['What are the two main components of a nephron?','A renal corpuscle (glomerulus and Bowman capsule) and a renal tubule.'],
    ['Which embryologic structure forms the nephron tubules and glomeruli?','The metanephric mesenchyme (metanephric blastema).'],
    ['Which structures develop from the ureteric bud?','The collecting system: collecting ducts, calyces, renal pelvis, and ureter.'],
    ['What is the usual anterior-to-posterior order at the renal hilum?','Renal vein, renal artery, renal pelvis (V-A-P).'],
    ['What is the arterial branching sequence within the kidney?','Segmental → interlobar → arcuate → interlobular (cortical radiate) arteries.'],
    ['Where do arcuate arteries run?','Along the corticomedullary junction, at the base of the renal pyramids.'],
    ['What are the three common sites of ureteric narrowing?','The ureteropelvic junction, crossing of the iliac vessels/pelvic brim, and ureterovesical junction.'],
    ['Which poles usually fuse in a horseshoe kidney?','The lower poles; ascent is commonly limited by the inferior mesenteric artery.'],
    ['What is the usual location of the kidneys relative to the peritoneum?','They are retroperitoneal organs on the posterior abdominal wall.'],
    ['What is the route of urine from a renal papilla to the bladder?','Minor calyx → major calyx → renal pelvis → ureter → bladder.'],
    ['What forms the bladder trigone embryologically?','Incorporated mesonephric duct tissue, later covered by endodermal epithelium.'],
    ['What structures form the renal corpuscle?','The glomerular capillary tuft and the surrounding Bowman capsule.']
  ]);
  add('Physiology',[
    ['What does the glomerular filtration rate (GFR) measure?','The volume of plasma ultrafiltrate formed by all glomeruli per unit time.'],
    ['How is filtration fraction calculated?','Filtration fraction = GFR ÷ renal plasma flow.'],
    ['Why is inulin clearance used as a reference measure of GFR?','Inulin is freely filtered and is not reabsorbed or secreted by the tubules.'],
    ['Why can creatinine clearance slightly overestimate GFR?','A small amount of creatinine is secreted by renal tubules.'],
    ['What are the two major intrinsic mechanisms of renal autoregulation?','The afferent-arteriole myogenic response and tubuloglomerular feedback.'],
    ['What does the macula densa sense?','Tubular sodium chloride delivery in the distal nephron.'],
    ['How does angiotensin II help preserve filtration during reduced renal perfusion?','At physiologic levels, preferential efferent-arteriolar constriction helps support glomerular capillary pressure.'],
    ['Where does ADH increase water permeability, and through what channel?','In collecting-duct principal cells, by promoting insertion of aquaporin-2 channels.'],
    ['What are the main effects of aldosterone on principal cells?','Increase sodium reabsorption and potassium secretion in the distal nephron.'],
    ['Where is most filtered sodium and water reabsorbed?','In the proximal tubule, which reabsorbs a large, relatively constant fraction of the filtered load.'],
    ['Why is the thick ascending limb called a diluting segment?','It reabsorbs NaCl via NKCC2 but is largely impermeable to water.'],
    ['What is the function of the countercurrent multiplier?','It builds the medullary osmotic gradient that allows the kidney to concentrate urine.']
  ]);
  add('Pathology',[
    ['What defines chronic kidney disease (CKD) by duration?','A kidney abnormality of structure or function present for at least 3 months.'],
    ['What is the defining clinical pattern of nephrotic syndrome?','Heavy proteinuria with hypoalbuminemia, edema, and often hyperlipidemia/lipiduria.'],
    ['What is the typical pattern of nephritic syndrome?','Glomerular hematuria, often with red-cell casts, reduced GFR, hypertension, and variable proteinuria.'],
    ['What is a classic cause of nephrotic syndrome in children with diffuse foot-process effacement?','Minimal change disease.'],
    ['What is the characteristic biopsy pattern of focal segmental glomerulosclerosis (FSGS)?','Sclerosis affecting some glomeruli and only part of each affected glomerulus.'],
    ['When does IgA nephropathy classically cause visible hematuria?','During or soon after an upper respiratory infection.'],
    ['When does poststreptococcal glomerulonephritis usually follow infection?','After a latent interval, commonly about 1–3 weeks after streptococcal pharyngitis or skin infection.'],
    ['What urine sediment finding is classic for acute tubular injury/necrosis?','Coarse granular (“muddy brown”) casts and renal tubular epithelial cells.'],
    ['Which drug classes are classic triggers of acute interstitial nephritis?','Antibiotics, NSAIDs, and proton-pump inhibitors are common medication causes.'],
    ['What glomerular lesion is associated with advanced diabetic kidney disease?','Mesangial expansion, which may become nodular glomerulosclerosis (Kimmelstiel–Wilson lesions).'],
    ['What inherited disorder commonly causes bilateral enlarged kidneys with multiple cysts?','Autosomal dominant polycystic kidney disease.'],
    ['What is a common presentation of renal cell carcinoma?','A renal mass or hematuria; the classic triad is uncommon and usually indicates advanced disease.']
  ]);
  add('Biochemistry',[
    ['What are the two nitrogen sources incorporated into urea?','Ammonia and aspartate.'],
    ['What is the main role of renal ammoniagenesis during acidosis?','To excrete acid as ammonium and generate new bicarbonate for the blood.'],
    ['How does the proximal tubule reclaim most filtered bicarbonate?','Secreted H+ combines with filtered bicarbonate; carbonic anhydrase facilitates CO2 formation and intracellular bicarbonate regeneration.'],
    ['What is net acid excretion?','Urinary ammonium plus titratable acid minus urinary bicarbonate.'],
    ['Which urinary buffer is the main component of titratable acid?','Filtered phosphate, especially the HPO4²⁻/H2PO4⁻ pair.'],
    ['How does the kidney respond to chronic metabolic acidosis?','It increases ammonium excretion and net acid excretion while generating new bicarbonate.'],
    ['What is the main chemical component of most kidney stones?','Calcium oxalate is the most common stone type overall.'],
    ['What is a struvite stone made of, and what often promotes it?','Magnesium ammonium phosphate; urease-producing bacteria can alkalinize urine and promote formation.'],
    ['What is the key metabolic defect in cystinuria?','Impaired proximal tubular reabsorption of cystine and dibasic amino acids.'],
    ['Why can enteric hyperoxaluria increase calcium oxalate stone risk?','Fat malabsorption leaves more free oxalate available for intestinal absorption.'],
    ['What happens to urinary citrate in metabolic acidosis?','Citrate excretion tends to fall, reducing an inhibitor of calcium stone formation.'],
    ['How does carbonic anhydrase support bicarbonate reclamation?','It catalyzes reversible CO2 and water conversion to carbonic acid, facilitating proximal bicarbonate reabsorption.']
  ]);
  add('Pharmacology',[
    ['Where does furosemide act, and which transporter does it inhibit?','The thick ascending limb; it inhibits the Na⁺-K⁺-2Cl⁻ cotransporter (NKCC2).'],
    ['Which transporter is inhibited by thiazide diuretics?','The Na⁺-Cl⁻ cotransporter (NCC) in the distal convoluted tubule.'],
    ['How does amiloride act in the collecting duct?','It blocks epithelial sodium channels (ENaC) in principal cells.'],
    ['How does spironolactone reduce sodium reabsorption?','It antagonizes mineralocorticoid receptors, reducing aldosterone-dependent sodium reabsorption.'],
    ['Where does acetazolamide act in the nephron?','It inhibits carbonic anhydrase, mainly reducing proximal bicarbonate reabsorption.'],
    ['How does mannitol produce diuresis?','As a filtered osmole, it retains water in the tubular lumen.'],
    ['What is the renal hemodynamic effect of ACE inhibitors or ARBs relevant to GFR?','They reduce angiotensin-II-mediated efferent arteriolar constriction.'],
    ['How do SGLT2 inhibitors lower filtered glucose reabsorption?','They inhibit sodium-glucose cotransport in the early proximal tubule.'],
    ['Why can NSAIDs reduce renal perfusion in susceptible patients?','They inhibit prostaglandin synthesis, removing prostaglandin-mediated afferent vasodilation.'],
    ['Which electrolyte adverse effect is common with loop and thiazide diuretics?','Hypokalemia can occur due to increased distal sodium delivery and potassium secretion.'],
    ['Which electrolyte risk is shared by ACE inhibitors, ARBs, and potassium-sparing diuretics?','Hyperkalemia.'],
    ['What renal water-balance disorder can chronic lithium exposure cause?','Nephrogenic diabetes insipidus from impaired collecting-duct response to ADH.']
  ]);
  add('Microbiology',[
    ['What is the most common cause of uncomplicated community-acquired UTI?','Escherichia coli.'],
    ['How does Proteus promote struvite stone formation?','Its urease raises urine pH, favoring magnesium ammonium phosphate precipitation.'],
    ['Which organism is a classic cause of cystitis in young sexually active women besides E. coli?','Staphylococcus saprophyticus.'],
    ['Which organism is associated with catheter-associated and healthcare-associated UTI?','Pseudomonas aeruginosa is one important possible pathogen.'],
    ['What is the usual route by which bacteria reach the bladder in most UTIs?','Ascending spread through the urethra.'],
    ['What distinguishes pyelonephritis from cystitis clinically?','Pyelonephritis involves the kidney and may cause fever, flank pain, and systemic symptoms.'],
    ['What does a positive urine dipstick for nitrite suggest?','Nitrate-reducing bacteria may be present; a negative result does not rule out UTI.'],
    ['What is the role of urine culture in suspected UTI?','It identifies the organism and antimicrobial susceptibility when culture is clinically indicated.'],
    ['What is asymptomatic bacteriuria?','Significant bacterial growth in urine without symptoms attributable to UTI.'],
    ['Why should bacteriuria without urinary symptoms not automatically be called symptomatic UTI?','The diagnosis of UTI depends on compatible symptoms and clinical context, not culture alone.'],
    ['Which parasite is classically associated with chronic terminal hematuria in endemic regions?','Schistosoma haematobium.'],
    ['What bacterial property makes urease-producing pathogens relevant to urinary stones?','Urease generates ammonia and raises urine pH, supporting infection-stone formation.']
  ]);
  add('Clinical Medicine',[
    ['What are the three broad physiologic categories of acute kidney injury (AKI)?','Prerenal, intrinsic renal, and postrenal.'],
    ['What is the usual mechanism of prerenal AKI?','Reduced renal perfusion without primary structural damage at the outset.'],
    ['What does a red-cell cast most strongly suggest?','Glomerular bleeding, often from glomerulonephritis.'],
    ['What does a white-cell cast suggest in the right clinical setting?','Renal parenchymal inflammation, such as pyelonephritis or interstitial nephritis.'],
    ['What is the first-line bedside imaging test for suspected urinary obstruction?','Renal and bladder ultrasound is commonly used to look for hydronephrosis and retention.'],
    ['How does postrenal obstruction affect the urinary tract upstream?','It can cause urinary tract dilation and, if sustained or bilateral, reduce GFR.'],
    ['What is a renal tubular acidosis (RTA)?','A normal-anion-gap metabolic acidosis caused by impaired renal acid excretion or bicarbonate handling.'],
    ['What is the key defect in distal (type 1) RTA?','Impaired distal hydrogen-ion secretion, often with inappropriately high urine pH during systemic acidosis.'],
    ['What is the key defect in proximal (type 2) RTA?','Reduced proximal bicarbonate reabsorption, causing bicarbonate wasting.'],
    ['What is the key defect in type 4 RTA?','Impaired aldosterone effect or deficiency, commonly with hyperkalemia and reduced ammonium excretion.'],
    ['What pattern suggests nephrogenic diabetes insipidus?','Polyuria with impaired urine concentration despite ADH, due to renal resistance to its action.'],
    ['Which measures are paired in contemporary CKD assessment?','Estimated GFR and urine albumin measurement, commonly the urine albumin-to-creatinine ratio.']
  ]);
  add('Radiology',[
    ['What does hydronephrosis look like on ultrasound?','Dilation of the renal collecting system, often with anechoic branching spaces.'],
    ['Which imaging test is commonly used to detect an acute ureteral stone in a nonpregnant adult?','Noncontrast CT of the urinary tract is highly sensitive for stones.'],
    ['What is the main role of voiding cystourethrography (VCUG)?','To evaluate vesicoureteral reflux and the urethra during voiding.'],
    ['What is a common use of a DMSA renal scan in children?','Assessing renal cortical defects or scars after urinary infection.'],
    ['What does an excretory-phase CT urogram evaluate?','The kidneys and urothelial tract, including the collecting systems and ureters.'],
    ['What imaging feature raises concern for urinary obstruction?','Hydroureter or hydronephrosis, interpreted with symptoms and renal function.'],
    ['How can Doppler ultrasound help in suspected renal artery stenosis?','It can assess renal arterial flow and provide a noninvasive vascular evaluation.'],
    ['What is the usual initial imaging test for a palpable renal mass?','Ultrasound can characterize a mass initially; contrast-enhanced cross-sectional imaging may be needed for further evaluation.'],
    ['Why is ultrasound useful in pediatric urinary imaging?','It avoids ionizing radiation and can assess kidney size, anatomy, and collecting-system dilation.'],
    ['What does a plain abdominal KUB radiograph fail to show reliably?','Many radiolucent stones and detailed renal parenchymal findings.'],
    ['What does bilateral hydronephrosis suggest in a patient with poor urine output?','Possible lower urinary tract or bladder-outlet obstruction, among other causes.'],
    ['What imaging finding can suggest autosomal dominant polycystic kidney disease?','Multiple bilateral renal cysts, interpreted in clinical and family context.']
  ]);
  add('Pediatrics',[
    ['What is a common congenital cause of bladder-outlet obstruction in boys?','Posterior urethral valves.'],
    ['What is vesicoureteral reflux (VUR)?','Retrograde flow of urine from the bladder toward the ureter and kidney.'],
    ['What is the classic renal tumor of early childhood?','Wilms tumor (nephroblastoma).'],
    ['What fetal complication can follow bilateral renal agenesis?','Severe oligohydramnios and Potter sequence.'],
    ['What is a common cause of nephrotic syndrome in young children?','Minimal change disease.'],
    ['What kidney injury may follow Shiga-toxin-producing bacterial infection in a child?','Hemolytic uremic syndrome, with microangiopathic hemolytic anemia, thrombocytopenia, and AKI.'],
    ['What is a common presentation of pediatric febrile UTI?','Fever; infants may have nonspecific symptoms, so urine testing depends on age and clinical assessment.'],
    ['What congenital anomaly is a typical cause of prenatal hydronephrosis?','Ureteropelvic junction obstruction is a common cause.'],
    ['What is the usual initial imaging study for many pediatric urinary structural concerns?','Renal and bladder ultrasound.'],
    ['What is primary nocturnal enuresis?','Nighttime wetting in a child who has not had a sustained period of nighttime dryness.'],
    ['What is the classic triad associated with posterior urethral valves?','Bladder outlet obstruction, bilateral hydroureteronephrosis, and possible renal dysfunction.'],
    ['What is a major long-term concern after recurrent febrile UTIs in a child?','Renal scarring and possible later hypertension or impaired renal function.']
  ]);
  add('Urology',[
    ['What symptom cluster is typical of benign prostatic enlargement?','Lower urinary tract symptoms such as weak stream, hesitancy, frequency, urgency, and incomplete emptying.'],
    ['What is the most common histologic type of bladder cancer?','Urothelial carcinoma.'],
    ['What is the strongest common modifiable risk factor for bladder urothelial carcinoma?','Cigarette smoking.'],
    ['Why is PSA not a stand-alone diagnostic test for prostate cancer?','PSA can rise for benign and malignant reasons; diagnosis requires clinical evaluation and, when indicated, tissue sampling.'],
    ['What symptom is classically associated with renal cell carcinoma?','Hematuria; the classic flank pain, mass, and hematuria triad is uncommon.'],
    ['What does painless visible hematuria require?','Clinical evaluation to identify the source; it should not be dismissed based on absence of pain.'],
    ['What is the usual mechanism of acute urinary retention from BPH?','Bladder outlet obstruction from prostatic enlargement.'],
    ['What is a varicocele?','Dilated pampiniform plexus veins in the spermatic cord.'],
    ['What is the classic location of a urachal remnant-related bladder adenocarcinoma?','The bladder dome, near the urachal remnant.'],
    ['What does a staghorn calculus often suggest?','A large branching renal stone, sometimes associated with urease-producing infection.'],
    ['What is the difference between gross and microscopic hematuria?','Gross hematuria is visible to the eye; microscopic hematuria is detected on urine microscopy.'],
    ['Which symptom pattern favors ureteric colic?','Severe fluctuating flank pain that may radiate toward the groin, often with nausea or hematuria.']
  ]);
  add('Urologic Surgery',[
    ['Where is a transplanted kidney commonly placed?','In an iliac fossa, with vascular and ureteric anastomoses to pelvic structures.'],
    ['What is the purpose of a percutaneous nephrostomy?','To drain urine directly from the renal collecting system through the skin.'],
    ['What is the purpose of a ureteric stent?','To maintain internal drainage from kidney to bladder and help bypass or prevent obstruction.'],
    ['What does cystoscopy allow the urologist to inspect?','The urethra and bladder lumen using an endoscope.'],
    ['What is transurethral resection of the prostate (TURP) used to treat?','Benign prostatic obstruction by removing obstructing prostate tissue endoscopically.'],
    ['Which procedure is commonly used for a large renal stone burden?','Percutaneous nephrolithotomy may be used for large or complex renal stones.'],
    ['What is ureteroscopy used for?','Endoscopic evaluation and treatment of ureteric or selected renal stones.'],
    ['Why is a ureteric stent often placed after ureteroscopy?','To support drainage and reduce obstruction risk during healing when clinically indicated.'],
    ['What is the purpose of ureteric reimplantation?','To reposition the ureteral entry into the bladder, often to address reflux or distal ureteric problems.'],
    ['What is a radical nephrectomy?','Surgical removal of the kidney, usually with surrounding perinephric tissue; extent depends on indication.'],
    ['What is the goal of urinary diversion after cystectomy?','To provide a route for urine drainage when the native bladder has been removed or bypassed.'],
    ['What serious injury should be considered after difficult pelvic surgery with new hydronephrosis?','Ureteric injury or obstruction.']
  ]);
  window.MIRAS_URINARY_FLASHCARDS=cards;
})();

