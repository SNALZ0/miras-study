(function(){
  const deck=window.MIRAS_URINARY_FLASHCARDS||[];
  if(window.MIRAS_URINARY_FLASHCARDS_EXPANDED)return;

  // Give surgery cards distinct IDs; the original short prefix collided with Urology.
  try{
    const saved=new Set(JSON.parse(localStorage.getItem('mirasUrinaryMastered')||'[]'));
    deck.filter(card=>card.s==='Urologic Surgery').forEach(card=>{
      const match=String(card.id).match(/^uro(\d+)$/);
      if(!match)return;
      const previous=card.id,next=`urs${match[1]}`;
      if(saved.has(previous))saved.add(next);
      card.id=next;
    });
    localStorage.setItem('mirasUrinaryMastered',JSON.stringify([...saved]));
  }catch(e){
    deck.filter(card=>card.s==='Urologic Surgery').forEach(card=>{
      const match=String(card.id).match(/^uro(\d+)$/);
      if(match)card.id=`urs${match[1]}`;
    });
  }

  const subjectMap={
    'تشريح':'Anatomy',
    'فيسيولوجي':'Physiology',
    'باثولوجي':'Pathology',
    'بايوكمستري':'Biochemistry',
    'فارما':'Pharmacology',
    'مايكرو':'Microbiology',
    'كلنيكتل':'Clinical Medicine',
    'راديولوجي':'Radiology',
    'بدياترك':'Pediatrics',
    'يورولوجي':'Urology',
    'يوروسيرجري':'Urologic Surgery'
  };

  const supplements={
    'Biochemistry':[
      ['Which amino acid is the main substrate for renal ammoniagenesis?','Glutamine, metabolized mainly in proximal tubular cells.'],
      ['What two products are generated when renal tubular cells metabolize glutamine for acid excretion?','Ammonium (NH4+) for urinary excretion and bicarbonate returned to the blood.'],
      ['Why does urinary NH4+ excretion contribute to net acid excretion?','Excreting the generated NH4+ allows the accompanying newly generated bicarbonate to be added to the systemic circulation.'],
      ['How does metabolic acidosis affect renal ammoniagenesis?','It increases renal ammonia production and urinary ammonium excretion.'],
      ['Which organ can contribute to gluconeogenesis during prolonged fasting in addition to the liver?','The kidney, especially the renal cortex.'],
      ['Which renal cells are the main source of erythropoietin in adults?','Peritubular interstitial fibroblast-like cells, predominantly in the renal cortex.'],
      ['Where does the final activation step of vitamin D mainly occur in the kidney?','In proximal tubular cells, where 1-alpha-hydroxylase forms calcitriol.'],
      ['What is the enzymatic role of renin in the renin-angiotensin system?','Renin cleaves angiotensinogen to form angiotensin I.'],
      ['How is most creatinine formed in the body?','By spontaneous, nonenzymatic conversion of creatine and phosphocreatine, mainly in muscle.'],
      ['Why can cystatin C be used as an alternative marker of glomerular filtration?','It is produced by nucleated cells, freely filtered at the glomerulus, and largely taken up and catabolized by proximal tubules.'],
      ['What is the principal end product of purine breakdown in humans?','Uric acid.'],
      ['Which mineral commonly combines with oxalate in urinary calculi?','Calcium; calcium oxalate is a common stone composition.'],
      ['What transport defect causes cystinuria and cystine stone formation?','Impaired proximal tubular reabsorption of cystine and the dibasic amino acids ornithine, lysine, and arginine.']
    ],
    'Microbiology':[
      ['What organism causes most uncomplicated community-acquired urinary tract infections?','Uropathogenic Escherichia coli.'],
      ['How does Proteus mirabilis promote struvite stone formation?','Its urease splits urea, alkalinizing urine and favoring magnesium ammonium phosphate precipitation.'],
      ['Which gram-positive organism is a classic cause of cystitis in young sexually active women?','Staphylococcus saprophyticus.'],
      ['Which urinary pathogen is associated with healthcare exposure and indwelling catheters?','Pseudomonas aeruginosa.'],
      ['Which organism can cause urinary infection after instrumentation and is intrinsically resistant to many cephalosporins?','Enterococcus species.'],
      ['Which fungal genus is commonly found in urine in patients with urinary catheters or major antibiotic exposure?','Candida species.']
    ],
    'Radiology':[
      ['What is the usual first imaging test for a nonpregnant adult with acute flank pain and suspected ureteric stone?','CT of the abdomen and pelvis without intravenous contrast.'],
      ['What is the preferred initial imaging modality for suspected urinary stone disease during pregnancy?','Renal and bladder ultrasonography.'],
      ['What does renal ultrasonography show when urine backs up into the collecting system?','Dilation of the renal pelvis and calyces, consistent with hydronephrosis.'],
      ['Which CT urography phase is designed to opacify the collecting systems and ureters?','The excretory phase, obtained after intravenous contrast has entered the urine.'],
      ['What is the main purpose of the excretory phase in CT urography?','To assess the renal collecting systems, ureters, and urothelial lining for filling defects or other abnormalities.'],
      ['Which imaging study is tailored to evaluate the upper urinary tract in a patient with hematuria?','CT urography, when appropriate for the patient and clinical context.'],
      ['Which nuclear medicine study is commonly used to assess renal cortical scarring and differential cortical function?','A DMSA renal scan.'],
      ['Which diuretic renogram can assess drainage and split renal function in suspected obstruction?','A MAG3 renogram.'],
      ['Which fluoroscopic study demonstrates vesicoureteral reflux during bladder filling or voiding?','Voiding cystourethrography (VCUG).'],
      ['Which common stone types are usually visible on a plain abdominal radiograph?','Calcium-containing stones, including calcium oxalate stones.'],
      ['Which common stone type is usually radiolucent on a plain abdominal radiograph?','Uric acid stones.'],
      ['A branching calculus occupies much of the renal pelvis and calyces. What is its classic shape description?','A staghorn calculus; many are struvite stones.'],
      ['What CT feature strongly suggests a renal angiomyolipoma?','Macroscopic fat within the renal mass.'],
      ['What ultrasound features support a simple renal cyst?','Anechoic fluid, a thin smooth wall, and posterior acoustic enhancement.'],
      ['What system is used to classify cystic renal masses by imaging appearance and malignancy risk?','The Bosniak classification, applied to contrast-enhanced CT or MRI findings.'],
      ['Which contrast-enhanced CT phase best evaluates renal parenchymal enhancement and many solid renal masses?','The nephrographic phase.'],
      ['What can delayed CT images reveal after suspected collecting-system or ureteric injury?','Urinary contrast extravasation or a leak from the collecting system.'],
      ['What imaging study is performed first when urethral injury is suspected after pelvic trauma?','A retrograde urethrogram, before blind urethral catheterization.'],
      ['How can bedside ultrasound estimate urine left in the bladder after voiding?','Measure the postvoid residual bladder volume.'],
      ['What Doppler finding is used when evaluating possible renal artery stenosis?','Abnormally elevated flow velocity in the renal artery.'],
      ['Does hydronephrosis on imaging always prove ongoing mechanical obstruction?','No. It shows collecting-system dilation; clinical context and functional or follow-up imaging may be needed to establish obstruction.'],
      ['What ultrasound appearance can support a renal calculus?','An echogenic focus, often with posterior acoustic shadowing.'],
      ['What may a filling defect in the renal pelvis or ureter on CT urography represent?','A urothelial lesion, although clot and other causes can also produce a filling defect.'],
      ['Where is a horseshoe kidney commonly located compared with normally positioned kidneys?','Lower in the abdomen, often with malrotation, because ascent may be limited by the inferior mesenteric artery.'],
      ['Why is an unenhanced CT useful for suspected urinary calculi?','It detects and localizes most stones without relying on intravenous contrast.'],
      ['What does a retrograde urethrogram outline?','The urethral lumen and the site or extent of a suspected urethral disruption.']
    ],
    'Pediatrics':[
      ['What congenital outlet obstruction is a classic cause of lower urinary tract obstruction in boys?','Posterior urethral valves.'],
      ['What is the main purpose of renal and bladder ultrasound after a febrile urinary infection in a young child?','To look for structural abnormalities and findings that may affect risk or follow-up.'],
      ['Which study directly demonstrates vesicoureteral reflux in a child?','Voiding cystourethrography (VCUG).'],
      ['In grade I vesicoureteral reflux, how far does reflux extend?','Into the ureter only, without reaching the renal pelvis.'],
      ['Which renal malignancy is a classic solid abdominal mass in childhood?','Wilms tumor (nephroblastoma).'],
      ['What three findings define prune belly syndrome?','Deficient abdominal wall musculature, urinary tract dilation, and bilateral undescended testes.'],
      ['Where is the urethral opening located in hypospadias?','On the ventral surface of the penis, proximal to the tip.'],
      ['What operation is used to bring a persistently undescended testis into the scrotum?','Orchiopexy.'],
      ['What is the most common histologic cause of nephrotic syndrome in children?','Minimal change disease.'],
      ['A girl has continuous urinary dribbling despite normal voluntary voiding. What congenital anomaly should be considered?','An ectopic ureter that drains below the external sphincter.']
    ],
    'Urology':[
      ['Which prostate zone commonly enlarges in benign prostatic hyperplasia?','The transition zone around the proximal urethra.'],
      ['Which prostate zone is the most common site of prostate adenocarcinoma?','The peripheral zone.'],
      ['Why is suspected testicular torsion treated as a urologic emergency?','Testicular perfusion can be lost with prolonged spermatic-cord twisting, so urgent assessment and detorsion are needed.'],
      ['What is the most common histologic type of bladder cancer?','Urothelial carcinoma.'],
      ['What is the initial priority in acute urinary retention when urethral injury is not suspected?','Prompt bladder decompression, usually with urethral catheterization.']
    ],
    'Urologic Surgery':[
      ['What is the purpose of transurethral resection of a bladder tumor (TURBT)?','To remove visible bladder tumor for histologic diagnosis and initial staging.'],
      ['Which operation is commonly used for selected muscle-invasive bladder cancers?','Radical cystectomy with pelvic lymph-node dissection and urinary diversion.'],
      ['Which procedure is commonly used to remove a large or staghorn renal calculus through a small percutaneous tract?','Percutaneous nephrolithotomy (PCNL).'],
      ['Which endoscopic procedure can fragment and extract a ureteric stone using a laser?','Ureteroscopy with laser lithotripsy.'],
      ['What tissue is removed during transurethral resection of the prostate (TURP)?','Obstructing prostate tissue is resected from the prostatic urethra to improve urinary outflow.'],
      ['What electrolyte complication is classically associated with absorption of irrigation fluid during monopolar TURP?','Dilutional hyponatremia, historically called TUR syndrome.'],
      ['What is the aim of partial nephrectomy for a suitable localized renal mass?','Remove the tumor while preserving as much functioning renal parenchyma as possible.'],
      ['Why may a temporary ureteral stent be placed after ureteroscopy?','To maintain ureteral drainage while edema or healing temporarily narrows the lumen.'],
      ['What is the surgical correction for an undescended testis?','Orchiopexy, which mobilizes and fixes the testis in the scrotum.'],
      ['What is the urgent surgical treatment for Fournier gangrene?','Immediate operative debridement of necrotic tissue, alongside resuscitation and antimicrobial treatment.']
    ]
  };

  const bank=typeof BANK!=='undefined'?BANK:[];
  const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  Object.entries(subjectMap).forEach(([sourceSubject,subject])=>{
    const current=deck.filter(card=>card.s===subject).length;
    let needed=Math.max(0,96-current);
    const rows=bank.filter(item=>item&&item.s===sourceSubject&&item.en&&item.en.q&&item.en.right);
    rows.slice(0,needed).forEach((item,index)=>{
      const explanation=item.en.why?`\n\n${item.en.why}`:'';
      deck.push({id:`bank-${slug(subject)}-${index+1}`,s:subject,q:item.en.q,a:`${item.en.right}${explanation}`});
    });
    needed=Math.max(0,96-deck.filter(card=>card.s===subject).length);
    (supplements[subject]||[]).slice(0,needed).forEach(([q,a],index)=>{
      deck.push({id:`supp-${slug(subject)}-${index+1}`,s:subject,q,a});
    });
  });

  window.MIRAS_URINARY_FLASHCARDS=deck;
  window.MIRAS_URINARY_FLASHCARDS_EXPANDED=true;
})();

