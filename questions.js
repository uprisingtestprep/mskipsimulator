const QUESTIONS = [
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A 61-year-old with painful knee osteoarthritis wants a corticosteroid injection and says it will cure him. What is the best response?",
    "options": {
      "A": "Agree that repeating it monthly for one year should eliminate the underlying disease.",
      "B": "Decline the injection until a magnetic resonance imaging study shows active synovitis.",
      "C": "Explain that relief is usually temporary and pair the injection with exercise therapy.",
      "D": "Offer the injection as a replacement for strengthening, since loading will worsen cartilage."
    },
    "answer": "C",
    "explanation": "Corticosteroid gives short-term relief and works best as a bridge into exercise, so explaining its limits and pairing it with therapy is right. Monthly injections for a year exceed usual limits and do not reverse osteoarthritis. Magnetic resonance imaging is not required before injecting clinically typical osteoarthritis. Strengthening is core treatment and does not need to be replaced, because appropriate loading does not worsen the disease.",
    "id": 1
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A 47-year-old with fever has a hot, swollen, very painful native knee that appeared yesterday. What is the best next step?",
    "options": {
      "A": "Aspirate the knee before antibiotics and send cell count, Gram stain, culture and crystals.",
      "B": "Inject triamcinolone 40 mg now and reassess the knee in 1 week.",
      "C": "Start oral antibiotics by prescription and see whether the swelling settles over 3 days.",
      "D": "Order an outpatient magnetic resonance imaging study and postpone any sampling until it returns."
    },
    "answer": "A",
    "explanation": "A febrile patient with an acute hot joint may have septic arthritis, so prompt aspiration before antibiotics gives the diagnosis and guides treatment. Injecting triamcinolone into a possibly infected joint can worsen infection. Oral antibiotics prescribed without sampling blur the culture and undertreat a joint that may need washout. Waiting for outpatient magnetic resonance imaging delays care of a condition that can destroy cartilage within days.",
    "id": 2
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A 55-year-old on apixaban for atrial fibrillation requests a subacromial injection for impingement pain. What is the best plan?",
    "options": {
      "A": "Stop apixaban for 5 days and bridge with low molecular weight heparin before injecting.",
      "B": "Refuse the injection permanently because any anticoagulant is an absolute contraindication to needles.",
      "C": "Stop apixaban for 2 weeks, then resume it the morning after the procedure is done.",
      "D": "Continue apixaban, use a fine needle, apply pressure and review bleeding warning signs."
    },
    "answer": "D",
    "explanation": "Peripheral joint and bursa injections carry low bleeding risk, so current practice is usually to continue the anticoagulant, use a fine needle and apply pressure. Heparin bridging adds bleeding risk and is not needed for a direct oral anticoagulant. Anticoagulation is not an absolute contraindication to a superficial injection. A 2-week interruption exposes a patient with atrial fibrillation to avoidable stroke risk.",
    "id": 3
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A 64-year-old received a knee corticosteroid injection 4 days ago and now has worsening pain, warmth and fever. What should be done?",
    "options": {
      "A": "Reassure her that this timing is typical of a crystal flare and advise ice.",
      "B": "Evaluate her the same day and aspirate the joint before starting any antibiotic.",
      "C": "Prescribe an oral cephalosporin by telephone and schedule a visit in 1 week.",
      "D": "Repeat the corticosteroid injection at a higher dose to settle the inflammatory reaction."
    },
    "answer": "B",
    "explanation": "Escalating pain with fever more than 48 to 72 hours after injection is septic arthritis until proven otherwise, so same-day aspiration is required. A crystal flare starts within hours and settles within about 2 days. A telephone antibiotic prescription obscures culture results and delays drainage. A second steroid injection into a possibly infected joint is dangerous.",
    "id": 4
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A 69-year-old with knee osteoarthritis is scheduled for total knee replacement in 6 weeks and asks for a steroid injection. What is best?",
    "options": {
      "A": "Inject 80 mg so that the benefit lasts until the operation without repeating.",
      "B": "Inject 40 mg and tell him that timing before arthroplasty has no known relevance.",
      "C": "Inject 40 mg now and repeat the same dose 1 week before the surgery.",
      "D": "Advise against it because injection within about 3 months of surgery raises infection concern."
    },
    "answer": "D",
    "explanation": "Intra-articular corticosteroid within about 3 months before joint replacement has been associated with higher prosthetic joint infection rates, so other analgesic measures are preferred. A higher dose increases exposure in the very window of concern. Stating that timing is irrelevant contradicts that association. A second injection 1 week before surgery would be the most concerning timing of all.",
    "id": 5
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A clinician injecting a knee meets firm resistance after the needle is inserted, and the patient reports increased pain. What is the best action?",
    "options": {
      "A": "Press the plunger harder so the medication disperses through the dense tissue quickly.",
      "B": "Stop injecting and reposition the needle a few millimeters until flow is free.",
      "C": "Inject half the dose where the needle sits and the remainder after withdrawing.",
      "D": "Switch to a smaller syringe to generate higher pressure without moving the needle."
    },
    "answer": "B",
    "explanation": "Firm resistance suggests the tip is in tendon, ligament, fat or cartilage, so the needle should be repositioned before any drug is delivered. Pressing harder forces drug into the wrong tissue. Splitting the dose still places half of it outside the joint. A smaller syringe raises pressure and worsens the problem.",
    "id": 6
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A 36-year-old has shoulder pain; 8 minutes after a subacromial anesthetic and steroid injection the painful arc is nearly gone. What does this suggest?",
    "options": {
      "A": "The subacromial region is a likely pain source, although anesthetic spread limits certainty.",
      "B": "The rotator cuff is intact, so further imaging will not be needed later.",
      "C": "The steroid has already suppressed inflammation, which confirms that the underlying disease has now resolved.",
      "D": "The pain is referred from the cervical spine, since relief occurred within minutes."
    },
    "answer": "A",
    "explanation": "Early relief reflects the local anesthetic and supports the subacromial region as a pain source, though spread and placebo effects limit certainty. Pain relief does not show that the cuff is intact. Corticosteroid takes about 24 to 72 hours to act, so it has not resolved anything in 8 minutes. Cervical referred pain would not be expected to vanish after subacromial anesthetic.",
    "id": 7
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A 50-year-old with diabetes and a painful frozen shoulder asks what to expect after a corticosteroid injection. Which counseling point is most accurate?",
    "options": {
      "A": "Glucose is unaffected because the drug stays within the joint capsule after injection.",
      "B": "Glucose falls for a week, so insulin doses should be increased in advance.",
      "C": "Glucose may rise for several days, so monitor more often and follow a plan.",
      "D": "Glucose rises for 6 months, so injection is contraindicated in every person with diabetes."
    },
    "answer": "C",
    "explanation": "Injected corticosteroid is absorbed systemically and can raise glucose for several days, so extra monitoring with a written plan is appropriate. The drug does not remain confined to the joint. Steroids raise rather than lower glucose, and preemptive insulin escalation without readings risks hypoglycemia. A 6-month rise is not expected, and diabetes is a caution rather than an absolute contraindication.",
    "id": 8
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A 42-year-old with a tense knee effusion has fluid sampling planned for possible infection. Which anesthetic step is most appropriate?",
    "options": {
      "A": "Anesthetize skin and track only, and avoid instilling anesthetic before the sample is drawn.",
      "B": "Fill the joint with 10 mL of bupivacaine first, then aspirate after several minutes.",
      "C": "Instill corticosteroid with lidocaine first to make aspiration more comfortable for the patient.",
      "D": "Give oral antibiotics first so that the anesthetic cannot affect the culture result."
    },
    "answer": "A",
    "explanation": "Local anesthetics can inhibit bacterial growth and dilute the specimen, so only the skin and needle track are numbed before sampling. Filling the joint with bupivacaine dilutes cells and may impair culture. Corticosteroid must not enter a possibly infected joint and would alter the fluid. Antibiotics before aspiration are the main avoidable cause of a falsely negative culture.",
    "id": 9
  },
  {
    "domain": "foundations",
    "chapter": 1,
    "question": "A primary care clinician without ultrasound training has twice failed a landmark hip injection in a patient with obesity. What is best?",
    "options": {
      "A": "Try a third pass with a longer needle angled more medially toward the pulsation.",
      "B": "Inject the dose into the deep tissues near the hip and judge the response later.",
      "C": "Stop and refer for ultrasound or fluoroscopic guidance by a trained clinician.",
      "D": "Give the dose intramuscularly today and reassess the hip response in two weeks."
    },
    "answer": "C",
    "explanation": "The hip is deep and close to major vessels and nerves, so after failed passes the safe step is image-guided injection by a trained clinician. A third blind pass angled medially risks the femoral neurovascular bundle. Depositing drug near the joint does not treat or test the joint. Documenting an intramuscular dose as intra-articular is false and misleads later care.",
    "id": 10
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A 68-year-old reports right anterior knee pain; knee examination is normal but hip internal rotation reproduces it. What is next?",
    "options": {
      "A": "Inject the knee with triamcinolone and reassess the response after about 4 weeks.",
      "B": "Order knee magnetic resonance imaging to look for a meniscal tear first.",
      "C": "Obtain hip radiographs because hip disease commonly refers pain to the anterior knee.",
      "D": "Start a gabapentinoid for presumed neuropathic pain from the knee capsule and review again in 6 weeks."
    },
    "answer": "C",
    "explanation": "Hip pathology often refers to the knee, and reproduction with hip rotation in a normal knee makes hip radiographs the right next step. Injecting the knee treats the wrong structure. Knee magnetic resonance imaging in an older adult often shows incidental tears and does not address the hip. A gabapentinoid assumes a neuropathic cause that nothing in the findings supports.",
    "id": 11
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A 39-year-old on a ritonavir-boosted HIV regimen asks for a triamcinolone shoulder injection. What is the key concern?",
    "options": {
      "A": "Ritonavir inhibits steroid metabolism and can cause iatrogenic Cushing syndrome and adrenal suppression.",
      "B": "Ritonavir induces steroid metabolism so the injection will not provide any benefit.",
      "C": "Triamcinolone lowers ritonavir levels enough to cause rapid viral resistance within days.",
      "D": "The combination causes immediate anaphylaxis, so no corticosteroid can ever be given."
    },
    "answer": "A",
    "explanation": "Ritonavir and cobicistat are strong cytochrome P450 3A4 inhibitors that raise triamcinolone exposure and can produce Cushing syndrome and later adrenal suppression. They inhibit rather than induce metabolism. Triamcinolone does not meaningfully lower ritonavir levels in this way. The problem is pharmacokinetic rather than allergic, so it does not cause immediate anaphylaxis.",
    "id": 12
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "An 81-year-old with diabetes has a hot, painful knee, temperature 37.2 C and a normal white cell count. What is best?",
    "options": {
      "A": "Treat as presumed gout with an intra-articular corticosteroid because fever and leukocytosis are absent.",
      "B": "Reassure her that a normal white count and temperature make septic arthritis unlikely enough to discharge.",
      "C": "Order a serum urate and C-reactive protein, then inject the knee once the urate returns elevated.",
      "D": "Aspirate the knee for cell count, Gram stain, culture and crystals before treatment."
    },
    "answer": "D",
    "explanation": "Older adults with diabetes often lack fever and leukocytosis, so aspiration with full fluid analysis is needed before any treatment. Assuming gout and injecting steroid could worsen an infected joint. Normal blood counts do not exclude infection. A serum urate can be normal in gout or raised without gout, so it cannot justify injection.",
    "id": 13
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A 72-year-old has a knee effusion 2 years after total knee replacement, with new pain. What should the primary care clinician do?",
    "options": {
      "A": "Inject the prosthetic joint with triamcinolone 40 mg to reduce synovitis.",
      "B": "Refer to orthopedics for evaluation and aspiration rather than injecting the joint.",
      "C": "Prescribe an oral antibiotic for 2 weeks and repeat the examination afterward.",
      "D": "Aspirate in the office and use a native joint threshold of 50,000 cells."
    },
    "answer": "B",
    "explanation": "A painful prosthetic joint with effusion needs orthopedic evaluation for infection and loosening, and aspiration is usually arranged by that team. Steroid injection into a prosthesis risks introducing or masking infection. Empirical antibiotics obscure cultures. Native joint thresholds are far too high for a prosthesis, where counts above a few thousand raise concern.",
    "id": 14
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A 46-year-old with prior high-dose prednisone has new hip pain and normal radiographs. What is the best next test?",
    "options": {
      "A": "Magnetic resonance imaging of the hip to assess for early osteonecrosis.",
      "B": "Ultrasound-guided corticosteroid injection of the hip followed by review in 6 weeks.",
      "C": "Repeat radiographs in 1 year since normal films exclude important hip disease.",
      "D": "Bone density testing with dual-energy x-ray absorptiometry to explain the hip pain before anything else."
    },
    "answer": "A",
    "explanation": "Corticosteroid exposure is a major risk for osteonecrosis, and radiographs can be normal early, so magnetic resonance imaging is the right test. Injecting before diagnosis delays joint-preserving care and adds steroid. Waiting a year risks collapse. Bone density testing evaluates osteoporosis but does not detect osteonecrosis.",
    "id": 15
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A 31-year-old wants a steroid injection for lateral elbow pain of 3 weeks' duration before a tournament. What is the most accurate counsel?",
    "options": {
      "A": "Injection gives durable relief and prevents recurrence better than a progressive exercise program.",
      "B": "Injection is contraindicated in every patient with lateral elbow tendinopathy of any age.",
      "C": "Injection has no measurable effect at any time point, so it has no role in tendinopathy.",
      "D": "Early relief is likely, but 1-year results may be worse than waiting."
    },
    "answer": "D",
    "explanation": "Trials show that corticosteroid at the lateral epicondyle gives early relief but higher recurrence and worse outcomes at 1 year than a wait-and-see approach, so that trade-off should be explained. A lasting cure is not supported. It is not an absolute contraindication, although it is discouraged. There is a real short-term effect on pain.",
    "id": 16
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A 16-year-old limps with thigh pain for 3 weeks and walks with the leg externally rotated. What is the best step?",
    "options": {
      "A": "Inject the ipsilateral knee with a small dose of corticosteroid to relieve pain.",
      "B": "Obtain hip radiographs and keep the adolescent non-weight-bearing pending orthopedic review.",
      "C": "Start a strengthening program for the quadriceps and review the knee in 6 weeks.",
      "D": "Reassure the family that growing pains are common at this age and resolve."
    },
    "answer": "B",
    "explanation": "The age, referred pain and externally rotated gait suggest slipped capital femoral epiphysis, which needs radiographs, no weight bearing and urgent orthopedic care. Injecting the knee treats referred pain at the wrong joint. Strengthening with weight bearing may worsen the slip. Growing pains do not cause a limp or rotated gait.",
    "id": 17
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A 59-year-old with possible gout had a serum urate of 5.8 mg/dL during an acute knee flare. What conclusion is correct?",
    "options": {
      "A": "Gout is excluded, so corticosteroid injection can proceed without further testing.",
      "B": "Infection is the diagnosis because a normal urate level during a flare excludes crystal arthritis.",
      "C": "A normal urate does not exclude gout; aspirate for crystals and culture.",
      "D": "Urate-lowering therapy should be withheld permanently because the level is normal today."
    },
    "answer": "C",
    "explanation": "Serum urate can fall during an acute attack, so aspiration for crystals with culture is the way to diagnose and to exclude infection. A normal value does not exclude gout and does not justify injection without sampling. It says nothing about infection either way. Long-term urate decisions rest on the whole course, not on a single flare value.",
    "id": 18
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A 52-year-old with widespread tenderness, poor sleep and fatigue asks for injections into 6 tender sites. What is best?",
    "options": {
      "A": "Inject all 6 sites with corticosteroid at 1 visit to provide broad relief.",
      "B": "Explain that the pattern favors a pain processing disorder and build a broader plan.",
      "C": "Order magnetic resonance imaging of every painful region before deciding anything further.",
      "D": "Refer to orthopedics for staged surgery on each of the tender regions."
    },
    "answer": "B",
    "explanation": "Widespread tenderness with sleep disturbance and fatigue suggests centralized pain such as fibromyalgia, which responds poorly to local injections and needs exercise, sleep care and other measures. Injecting many sites adds steroid exposure with little expected gain. Imaging every region produces incidental findings. Surgery has no role for diffuse tenderness.",
    "id": 19
  },
  {
    "domain": "foundations",
    "chapter": 2,
    "question": "A woman who is 24 weeks pregnant has severe de Quervain tenosynovitis despite a thumb spica splint. What is most appropriate?",
    "options": {
      "A": "Recommend oral ibuprofen at full dose for the remaining weeks of pregnancy.",
      "B": "Defer all treatment until after delivery because injections are contraindicated in pregnancy.",
      "C": "Order computed tomography to confirm the diagnosis before any further treatment.",
      "D": "Offer an ultrasound-guided low-dose corticosteroid injection after discussing benefits and risks."
    },
    "answer": "D",
    "explanation": "A local, low-dose, ultrasound-guided injection limits systemic exposure and is a reasonable option in pregnancy when splinting fails. Regular oral NSAID therapy is avoided from about 20 weeks because of fetal kidney and ductus effects. Pregnancy does not forbid local injection. Computed tomography exposes the patient to radiation and is unnecessary for a clinical diagnosis.",
    "id": 20
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A 74-year-old with mild dementia understands a knee injection, explains the risks back and chooses it consistently. What is correct?",
    "options": {
      "A": "She cannot consent because any diagnosis of dementia removes legal decision-making capacity.",
      "B": "She has capacity for this decision and may give consent after adequate disclosure.",
      "C": "Her adult son must sign because people over 70 need a surrogate for procedures.",
      "D": "A court order is required before any procedure for a person with cognitive diagnosis."
    },
    "answer": "B",
    "explanation": "Capacity is specific to a decision, and a patient who understands, appreciates, reasons and states a consistent choice can consent. A dementia diagnosis alone does not remove capacity. Age alone does not require a surrogate. A court order is not needed when the patient is capable of the decision in question.",
    "id": 21
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A patient who speaks Cantonese attends with a 12-year-old grandchild offering to interpret consent for a wrist injection. What is best?",
    "options": {
      "A": "Accept the grandchild as interpreter because family members know the patient and build trust quickly.",
      "B": "Proceed with gestures and a signed English form since the procedure is minor.",
      "C": "Arrange a qualified medical interpreter before obtaining consent for the elective injection.",
      "D": "Ask the grandchild to interpret the form and have the patient sign it."
    },
    "answer": "C",
    "explanation": "Elective consent requires meaningful language access through a qualified interpreter, which protects understanding and the child. A child may omit or soften risk information and carries an inappropriate burden. Gestures and an English form do not produce informed consent. Having the child interpret the form has the same flaws as relying on the child for the discussion.",
    "id": 22
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "During a time-out, the schedule shows right shoulder but the patient and last note indicate the left. What is best?",
    "options": {
      "A": "Proceed on the right because the schedule is the official record of the visit.",
      "B": "Inject both shoulders so the correct one is certainly included today.",
      "C": "Ask the assistant to fix the order after the injection has been completed.",
      "D": "Pause, re-examine, review records and imaging, and confirm the correct side before drawing drug."
    },
    "answer": "D",
    "explanation": "A discrepancy at time-out must be resolved before anything proceeds, using the patient, examination, records and imaging. The schedule can be wrong and is not proof of laterality. Injecting both sides treats a structure without indication. Correcting the order afterward means the procedure was done on an unverified site.",
    "id": 23
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A clinic uses a 30 mL single-dose vial of saline for several patients to reduce waste. What is the correct advice?",
    "options": {
      "A": "Single-dose vials serve one patient, and leftovers must be discarded.",
      "B": "Reuse is safe when a new needle enters the vial each time it is used.",
      "C": "Reuse is safe if the vial is refrigerated between patients for up to 28 days.",
      "D": "Reuse is safe if the same clinician draws every dose from that vial."
    },
    "answer": "A",
    "explanation": "Single-dose vials lack adequate preservative and are intended for one patient, so remaining fluid is discarded. A new needle does not make a previously entered vial safe for others, since contamination has occurred. Refrigeration does not stop contamination. The identity of the clinician does not change the risk of transmitting infection.",
    "id": 24
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A clinician prepares skin with povidone-iodine and immediately inserts the needle while the solution is still wet. What is the best correction?",
    "options": {
      "A": "Wipe the wet solution off with a dry gauze so the landmarks are visible.",
      "B": "Allow the solution to dry fully, which takes about 2 minutes for povidone-iodine.",
      "C": "Blow gently on the skin to speed drying without contaminating the area.",
      "D": "Apply alcohol on top and insert at once while both solutions remain wet."
    },
    "answer": "B",
    "explanation": "Antiseptic effect depends on contact and drying time, and povidone-iodine needs about 2 minutes. Wiping removes the antiseptic and may recontaminate the skin. Blowing introduces mouth organisms. Adding alcohol and inserting wet tracks solution into tissue and does not restore the needed contact time.",
    "id": 25
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A nurse sustains a needlestick from a source patient with known HIV who is not on treatment. When should prophylaxis begin?",
    "options": {
      "A": "After the source viral load result returns, usually within several days.",
      "B": "Draw baseline bloods on the nurse and start only if the source viral load is high.",
      "C": "At the next scheduled occupational health visit within about 1 week.",
      "D": "As soon as possible, ideally within hours and no later than 72 hours."
    },
    "answer": "D",
    "explanation": "Postexposure prophylaxis works best when started within hours and is generally not recommended after 72 hours, so it should not wait for further results. Waiting for viral load loses the window. Waiting for the nurse to seroconvert defeats the purpose of prevention. A visit in a week is far too late.",
    "id": 26
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "Two minutes after a lidocaine and steroid injection, an adult develops hives, wheeze and hypotension. What is the first drug?",
    "options": {
      "A": "Intramuscular epinephrine 0.3 to 0.5 mg in the anterolateral thigh.",
      "B": "Intravenous diphenhydramine 50 mg with famotidine, followed by observation for one hour.",
      "C": "Intramuscular methylprednisolone 125 mg as the initial emergency treatment.",
      "D": "Nebulized albuterol alone with reassessment of blood pressure after 15 minutes."
    },
    "answer": "A",
    "explanation": "These signs indicate anaphylaxis, and epinephrine in the anterolateral thigh is the first and life-saving treatment. Antihistamines treat skin symptoms but not shock. Glucocorticoids act slowly and are adjuncts. Albuterol may ease wheeze but does not reverse hypotension or airway swelling.",
    "id": 27
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A patient asks to stop halfway through a trigger point injection series, with a needle in place. What should the clinician do?",
    "options": {
      "A": "Finish the planned dose quickly since consent was already signed earlier.",
      "B": "Stop, remove the needle safely, discuss concerns and document the decision.",
      "C": "Keep the needle in place while re-explaining the benefits, then continue if pain allows.",
      "D": "Pause briefly, finish only the current site, then discuss whether to continue the series."
    },
    "answer": "B",
    "explanation": "Consent can be withdrawn at any moment, and the needle should be removed safely with the decision recorded. A signed form does not override a current refusal. Pressure from a colleague undermines voluntary choice. Sedating someone to continue a refused procedure is unethical and unsafe.",
    "id": 28
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "A tense knee is being aspirated for suspected infection. Which specimen step most improves culture yield?",
    "options": {
      "A": "Leave the syringe at room temperature overnight and send it the next morning.",
      "B": "Send all fluid in a single EDTA tube for both counting and culture.",
      "C": "Inoculate some fluid into blood culture bottles and send promptly with Gram stain.",
      "D": "Add local anesthetic to the syringe so the fluid stays liquid during transport."
    },
    "answer": "C",
    "explanation": "Inoculating blood culture bottles in addition to sending fluid for Gram stain and culture raises the chance of recovering organisms. Delayed transport reduces viability and alters cells. EDTA is suitable for cell counts but not ideal for culture. Local anesthetic can inhibit bacterial growth and dilutes the specimen.",
    "id": 29
  },
  {
    "domain": "foundations",
    "chapter": 3,
    "question": "Two patients develop septic arthritis within a week after injections from the same office. What is the first priority?",
    "options": {
      "A": "Stop the practice, preserve vials and records and notify infection control.",
      "B": "Continue routine injections with extra attention to skin preparation while waiting for both cultures to finalize.",
      "C": "Discard the open antiseptic and gel, then resume procedures while cultures are pending.",
      "D": "Give every recent patient prophylactic oral antibiotics without evaluating them."
    },
    "answer": "A",
    "explanation": "A cluster suggests a shared source such as a contaminated vial or gel, so stopping the procedures, preserving materials and notifying infection control or public health is urgent. Continuing exposes further patients. Changing one product without investigating does not find the source. Untargeted antibiotics can mask infection and do not replace assessment of recent patients.",
    "id": 30
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "A 71-year-old on warfarin for a mechanical aortic valve, INR 2.6, has a painful knee effusion. What is best for aspiration?",
    "options": {
      "A": "Stop warfarin for 5 days and bridge with enoxaparin before any aspiration.",
      "B": "Give oral vitamin K, recheck the INR in 1 day and then aspirate the knee.",
      "C": "Continue warfarin, aspirate with a fine needle if possible and hold firm pressure.",
      "D": "Refuse aspiration permanently because a mechanical valve is an absolute contraindication."
    },
    "answer": "C",
    "explanation": "At a therapeutic INR a peripheral joint aspiration carries low bleeding risk, so warfarin is continued and pressure applied. Interruption with bridging exposes a mechanical valve patient to thrombosis and bleeding without need. Vitamin K reverses protection and risks valve thrombosis. A mechanical valve does not contraindicate a needle in the knee.",
    "id": 31
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "A 54-year-old with type 2 diabetes receives 40 mg of triamcinolone into a shoulder. What glucose advice is most accurate?",
    "options": {
      "A": "Expect no change in glucose, since the injected drug stays inside the joint capsule.",
      "B": "Monitor for several days, especially the first 48 hours, with a plan for high values.",
      "C": "Stop all diabetes medicines on the day of injection to prevent low readings.",
      "D": "Check glucose if symptoms of low sugar develop at any point during the following month."
    },
    "answer": "B",
    "explanation": "Absorbed steroid raises glucose mainly over the first days, so frequent checks with thresholds for action are appropriate. The drug does not stay confined to the joint. Stopping diabetes medicines would worsen hyperglycemia. Watching for low glucose over a month misses the expected rise.",
    "id": 32
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "A 48-year-old with severe hemophilia A has a tense swollen knee and requests aspiration. What must happen first?",
    "options": {
      "A": "Aspirate at once with an 18 gauge needle to relieve pressure and pain.",
      "B": "Give ibuprofen for 3 days and aspirate the knee if swelling has not resolved by then.",
      "C": "Apply heat for 1 hour, then inject corticosteroid through a fine needle.",
      "D": "Coordinate with the hemophilia center to correct hemostasis before any needle."
    },
    "answer": "D",
    "explanation": "Severe hemophilia requires factor replacement or another planned hemostatic agent before a joint is needled, coordinated with the treatment center. Aspirating first can cause further bleeding. Ibuprofen impairs platelets and is generally avoided. Heat increases bleeding, and steroid injection without correction carries the same risk.",
    "id": 33
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "A 57-year-old with rheumatoid arthritis on etanercept has one hot knee and temperature 37.8 C. What is best?",
    "options": {
      "A": "Aspirate and send fluid for cell count, Gram stain, culture and crystals before steroid.",
      "B": "Inject corticosteroid at once because this is most likely a simple rheumatoid flare.",
      "C": "Stop etanercept and give prednisone 20 mg daily without sampling the joint.",
      "D": "Start oral antibiotics at home and reassess the joint in about 10 days."
    },
    "answer": "A",
    "explanation": "Immunosuppression blunts signs of infection, so aspiration with full analysis must precede steroid. Assuming a flare and injecting could worsen septic arthritis. Stopping the biologic and giving oral steroid does not diagnose the joint. Outpatient antibiotics without cultures delay treatment and obscure the organism.",
    "id": 34
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "A patient with a prosthetic aortic valve asks whether antibiotics are needed before a shoulder injection through healthy skin. What is correct?",
    "options": {
      "A": "A single dose of amoxicillin 1 hour before each joint injection is advised.",
      "B": "No routine prophylaxis is needed for a clean injection through prepared skin.",
      "C": "A 7-day course of cephalexin should be started the day before the procedure.",
      "D": "Intravenous vancomycin is required because of the high risk of endocarditis."
    },
    "answer": "B",
    "explanation": "Endocarditis prophylaxis is not recommended for injection through properly prepared intact skin, even with a prosthetic valve. A dental-style single dose of amoxicillin and longer cephalexin or vancomycin courses add adverse effects and resistance without proven benefit for this procedure.",
    "id": 35
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "A woman 30 weeks pregnant has severe carpal tunnel symptoms despite night splints. Which approach is most suitable?",
    "options": {
      "A": "Ultrasound-guided low-dose methylprednisolone with lidocaine after a shared discussion.",
      "B": "High-dose oral dexamethasone for 2 weeks to reduce swelling around the median nerve quickly.",
      "C": "Regular oral naproxen until delivery, since it controls inflammatory pain well.",
      "D": "Fluoroscopy-guided injection to confirm that the needle sits beside the nerve."
    },
    "answer": "A",
    "explanation": "A local low dose under ultrasound limits fetal exposure and avoids radiation. Dexamethasone crosses the placenta readily and oral high-dose therapy is inappropriate for this purpose. Naproxen is avoided from about 20 weeks because of fetal kidney and ductal effects. Fluoroscopy adds unnecessary radiation when ultrasound can show the nerve.",
    "id": 36
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "A 63-year-old receiving chemotherapy has an absolute neutrophil count of 300 and wants an elective shoulder injection. What is best?",
    "options": {
      "A": "Inject now with a smaller dose because local corticosteroid carries little systemic effect on infection.",
      "B": "Inject now and prescribe 5 days of prophylactic antibiotics to cover the count.",
      "C": "Refer for arthroscopic washout to treat the shoulder pain without any needle.",
      "D": "Postpone until the neutrophil count recovers and use non-invasive pain measures meanwhile."
    },
    "answer": "D",
    "explanation": "Marked neutropenia raises infection risk, so elective injection is postponed with other pain relief in the interim. A smaller dose does not remove the risk. Antibiotic cover does not make an elective procedure safe in this state. Washout is an operation with greater risk and no indication here.",
    "id": 37
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "A patient receives knee corticosteroid and, 2 weeks later, reports blurred central vision in one eye. What should be done?",
    "options": {
      "A": "Reassure him that steroid-related vision changes usually resolve without any eye examination.",
      "B": "Repeat the injection at a lower dose because systemic effects have already passed.",
      "C": "Refer urgently to eye care, considering central serous chorioretinopathy or pressure rise.",
      "D": "Prescribe artificial tears and ask him to return if both eyes are affected."
    },
    "answer": "C",
    "explanation": "Corticosteroid is associated with central serous chorioretinopathy and raised intraocular pressure, so a new central vision change needs prompt eye assessment. Reassurance without examination can miss treatable disease. Repeat steroid may worsen it. Artificial tears do not address a retinal or pressure problem.",
    "id": 38
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "A patient on hemodialysis with a left forearm fistula needs a left wrist injection. What precaution is most relevant?",
    "options": {
      "A": "Apply a light tourniquet on the left arm above the fistula to reduce bleeding during injection.",
      "B": "Inject a higher steroid dose because uremia lowers its effect considerably.",
      "C": "Stop dialysis heparin for 2 weeks before injecting any joint in that arm.",
      "D": "Time it on a non-dialysis day, avoid compression of the fistula and check the thrill."
    },
    "answer": "D",
    "explanation": "Avoiding compression protects the access, scheduling away from dialysis heparin reduces oozing and checking the thrill confirms patency. A tourniquet on a fistula arm risks thrombosis. Stopping dialysis heparin for weeks is unsafe and unnecessary. There is no basis for raising the steroid dose because of uremia.",
    "id": 39
  },
  {
    "domain": "foundations",
    "chapter": 4,
    "question": "A 66-year-old on clopidogrel and aspirin after a stent 3 months ago wants a subacromial injection. What is correct?",
    "options": {
      "A": "Stop both antiplatelet drugs for 7 days so the injection can be done without bruising.",
      "B": "Stop clopidogrel alone for 5 days before the injection and resume it 2 days afterward.",
      "C": "Continue both antiplatelet drugs, use a fine needle and apply pressure.",
      "D": "Replace both drugs with enoxaparin for 1 week around the planned injection."
    },
    "answer": "C",
    "explanation": "Dual antiplatelet therapy early after a stent should not be interrupted for a low-risk peripheral injection. Stopping both or stopping clopidogrel risks stent thrombosis. Enoxaparin does not substitute for antiplatelet therapy in protecting a stent and adds bleeding risk.",
    "id": 40
  },
  {
    "domain": "injectates",
    "chapter": 5,
    "question": "A 60-year-old wants to know when a knee steroid injection will start to work. What is the best answer?",
    "options": {
      "A": "Relief from the steroid usually begins within 1 to 3 days after the injection.",
      "B": "The full steroid effect is present within 5 minutes of the injection.",
      "C": "No benefit can be judged for at least 6 months because tissue must heal.",
      "D": "The steroid works within 30 minutes by blocking sodium channels in nerves."
    },
    "answer": "A",
    "explanation": "Corticosteroid acts largely by changing gene expression, so benefit usually appears over 24 to 72 hours. Effects within minutes come from the local anesthetic. A 6-month wait does not fit its duration, which is usually weeks to a few months. Blocking sodium channels is the mechanism of local anesthetics rather than corticosteroids.",
    "id": 41
  },
  {
    "domain": "injectates",
    "chapter": 5,
    "question": "A patient on a ritonavir-boosted regimen receives triamcinolone and later has weight gain, striae and fatigue. What explains this?",
    "options": {
      "A": "Ritonavir lowers steroid levels, producing untreated inflammatory disease in the patient.",
      "B": "Ritonavir inhibits CYP3A4, raising steroid exposure and causing iatrogenic Cushing syndrome.",
      "C": "Triamcinolone induces ritonavir metabolism, causing viral rebound with constitutional symptoms.",
      "D": "The preservative in the vial causes a delayed allergy that mimics adrenal disease."
    },
    "answer": "B",
    "explanation": "Strong CYP3A4 inhibition markedly prolongs triamcinolone exposure and produces Cushing features and later adrenal suppression. Lower steroid levels would not cause striae and weight gain. Induction of ritonavir metabolism is not the mechanism. Preservative allergy causes rash or anaphylaxis rather than a Cushingoid picture.",
    "id": 42
  },
  {
    "domain": "injectates",
    "chapter": 5,
    "question": "A thin 34-year-old with darker skin needs a lateral epicondyle injection. Which counseling and technique choice is best?",
    "options": {
      "A": "Use a large dose of particulate steroid injected just under the skin.",
      "B": "Use any agent, since skin color and depth have no effect on complications.",
      "C": "Warn about depigmentation, inject deeply in a small volume and apply pressure.",
      "D": "Mix the steroid with epinephrine to prevent any change in pigmentation afterward."
    },
    "answer": "C",
    "explanation": "Superficial particulate steroid causes pale, atrophic patches that are more conspicuous on darker skin, so deep placement, small volume, pressure and clear consent reduce harm. A large superficial dose maximizes it. Depth and skin tone both matter for visibility. Epinephrine does not prevent steroid-related depigmentation.",
    "id": 43
  },
  {
    "domain": "injectates",
    "chapter": 5,
    "question": "A clinician is mixing methylprednisolone with lidocaine and sees white clumps. What is the best action?",
    "options": {
      "A": "Inject the mixture quickly before the particles become larger in the syringe.",
      "B": "Add more preserved lidocaine to dissolve the clumps before injecting them.",
      "C": "Warm the syringe in hot water and shake until the particles disappear from view.",
      "D": "Discard it and prepare a fresh mixture using preservative-free local anesthetic."
    },
    "answer": "D",
    "explanation": "Parabens and other preservatives can cause flocculation, so the clumped mixture is discarded and a preservative-free anesthetic used. Injecting clumps risks uneven delivery and a needle block. More preserved anesthetic worsens precipitation. Heating does not reverse the change and may degrade the drug.",
    "id": 44
  },
  {
    "domain": "injectates",
    "chapter": 5,
    "question": "A 55-year-old with knee osteoarthritis asks for a repeat injection 6 weeks after a 40 mg triamcinolone dose. What is best?",
    "options": {
      "A": "Reassess the diagnosis and other therapies, and generally wait at least 3 months.",
      "B": "Repeat immediately at double the dose because the first dose was too low.",
      "C": "Inject every 6 weeks indefinitely since cartilage is protected by regular steroid.",
      "D": "Give a short tapering course of oral prednisone so that the joint need not be entered."
    },
    "answer": "A",
    "explanation": "Short relief calls for reassessment and for other measures, with repeat injection generally not sooner than about 3 months. Doubling the dose immediately raises systemic exposure without good evidence of benefit. Regular steroid does not protect cartilage, and frequent dosing may harm it. A course of oral prednisone adds systemic exposure and is not a standard treatment for knee osteoarthritis.",
    "id": 45
  },
  {
    "domain": "injectates",
    "chapter": 5,
    "question": "A patient develops pain and warmth 6 hours after a knee steroid injection, without fever, improving by the next evening. What is likely?",
    "options": {
      "A": "Septic arthritis requiring immediate admission and arthroscopic washout without sampling.",
      "B": "A postinjection flare that is treated with ice and simple analgesics.",
      "C": "A deep vein thrombosis that needs immediate full anticoagulation today.",
      "D": "An acute tendon rupture that requires surgical repair within the week."
    },
    "answer": "B",
    "explanation": "Early onset with rapid resolution is the pattern of a postinjection flare. Septic arthritis usually appears later and progresses, and would be sampled before any washout. Deep vein thrombosis does not produce a joint-centered pattern resolving overnight. A tendon rupture causes loss of function, not transient warmth.",
    "id": 46
  },
  {
    "domain": "injectates",
    "chapter": 5,
    "question": "A 68-year-old with diabetes and poor control needs a large-joint injection. What is the most sensible dose adjustment?",
    "options": {
      "A": "Use 80 mg of methylprednisolone to make the effect last longer and avoid repeats.",
      "B": "Use a lower dose such as 20 mg and plan glucose monitoring afterward.",
      "C": "Use no anesthetic but a higher steroid dose to reduce injection volume.",
      "D": "Use dexamethasone 10 mg because it has no effect on blood glucose."
    },
    "answer": "B",
    "explanation": "A lower dose limits the systemic glucose effect while often giving similar pain relief, with monitoring for several days. A high dose increases the glucose rise. Omitting anesthetic does not reduce steroid effects. Dexamethasone raises glucose markedly relative to its milligram dose.",
    "id": 47
  },
  {
    "domain": "injectates",
    "chapter": 5,
    "question": "Which corticosteroid preparation is nonparticulate?",
    "options": {
      "A": "Triamcinolone acetonide suspension at a concentration of 40 mg per mL.",
      "B": "Methylprednisolone acetate suspension at a concentration of 80 mg per mL.",
      "C": "Dexamethasone sodium phosphate solution supplied at 4 or 10 mg per mL.",
      "D": "Triamcinolone hexacetonide suspension with very low water solubility in joints."
    },
    "answer": "C",
    "explanation": "Dexamethasone sodium phosphate is a clear, soluble solution without particles. Triamcinolone acetonide, methylprednisolone acetate and triamcinolone hexacetonide are all suspensions whose crystals dissolve slowly, which extends local action but adds embolic risk if injected into an artery and a higher chance of skin change when superficial.",
    "id": 48
  },
  {
    "domain": "injectates",
    "chapter": 5,
    "question": "A patient has fatigue, nausea and dizziness 3 weeks after several joint injections. What should be evaluated?",
    "options": {
      "A": "Iron deficiency, because steroid injections commonly cause intestinal blood loss.",
      "B": "Hyperthyroidism, because injected steroids routinely stimulate thyroid hormone release.",
      "C": "Adrenal insufficiency from HPA axis suppression, starting with a morning cortisol.",
      "D": "Hypercalcemia, because glucocorticoids raise calcium by increasing its absorption."
    },
    "answer": "C",
    "explanation": "Repeated injections can suppress the hypothalamic-pituitary-adrenal axis, and fatigue, nausea and dizziness warrant a morning cortisol and follow-up testing. Intestinal bleeding is not a usual result of joint injection. Steroids do not stimulate thyroid release. Glucocorticoids tend to lower calcium absorption rather than raise calcium.",
    "id": 49
  },
  {
    "domain": "injectates",
    "chapter": 5,
    "question": "For which site should corticosteroid not be injected into the substance of the structure?",
    "options": {
      "A": "The subacromial bursa in a person with impingement-type shoulder pain and no tear.",
      "B": "The tendon sheath of the first dorsal compartment at the radial styloid.",
      "C": "The knee joint cavity in a person with symptomatic osteoarthritis and effusion.",
      "D": "The Achilles tendon in a runner with pain 4 cm above the heel insertion."
    },
    "answer": "D",
    "explanation": "The Achilles tendon is load bearing and prone to rupture, so steroid is not injected into its substance. The subacromial bursa and knee joint are cavities that accept drug. The first dorsal compartment is a sheath where a small dose is commonly delivered, ideally under ultrasound, without entering the tendons.",
    "id": 50
  },
  {
    "domain": "injectates",
    "chapter": 6,
    "question": "How many milligrams of lidocaine are in 6 mL of a 1% solution?",
    "options": {
      "A": "There are 6 mg of lidocaine in the whole syringe at this strength.",
      "B": "There are 60 mg of lidocaine in the syringe at this strength.",
      "C": "There are 600 mg of lidocaine in the syringe at this strength.",
      "D": "There are 16 mg of lidocaine in the syringe at this strength."
    },
    "answer": "B",
    "explanation": "A 1% solution holds 10 mg per mL, so 6 mL contains 60 mg. Six milligrams would correspond to a 0.1% solution, and 600 mg to a 10% solution. Sixteen milligrams does not follow from any conversion of this volume and strength, and arithmetic errors of this kind can lead to overdose.",
    "id": 51
  },
  {
    "domain": "injectates",
    "chapter": 6,
    "question": "A 70 kg healthy adult needs plain lidocaine infiltration. Which maximum dose is commonly cited?",
    "options": {
      "A": "About 300 mg, using 4.5 mg per kg with that ceiling.",
      "B": "About 700 mg, using 10 mg per kg without any upper ceiling.",
      "C": "About 150 mg, using 2 mg per kg with a ceiling near 150 mg.",
      "D": "About 500 mg, which is the limit when epinephrine is not included."
    },
    "answer": "A",
    "explanation": "Plain lidocaine is commonly limited to 4.5 mg per kg up to about 300 mg, which for 70 kg is about 315 mg capped near 300. A 10 mg per kg limit is far too high. Two mg per kg is unnecessarily restrictive for a healthy adult. About 500 mg applies to lidocaine with epinephrine rather than plain solution.",
    "id": 52
  },
  {
    "domain": "injectates",
    "chapter": 6,
    "question": "During infiltration a patient reports a metallic taste and ringing in the ears. What is the first step?",
    "options": {
      "A": "Finish the planned volume quickly, since these brief symptoms usually pass without any harm.",
      "B": "Give an antihistamine and continue injecting at a slower rate than before.",
      "C": "Stop the injection, assess airway and circulation and prepare for systemic toxicity.",
      "D": "Reassure the patient that these sensations are typical of epinephrine alone."
    },
    "answer": "C",
    "explanation": "Metallic taste and tinnitus are early neurological signs of systemic toxicity, so injection stops immediately and the patient is assessed with help and lipid ready. Finishing the dose adds drug. An antihistamine treats allergy, which this picture does not suggest. Epinephrine causes palpitations and anxiety rather than these specific symptoms.",
    "id": 53
  },
  {
    "domain": "injectates",
    "chapter": 6,
    "question": "A 90 kg patient develops seizures and hypotension after bupivacaine infiltration. Which lipid regimen is correct?",
    "options": {
      "A": "A 10 mL bolus of 20% lipid, followed by observation without a continuing infusion.",
      "B": "A 100 mL bolus of 20% lipid over 2 to 3 minutes, then a continuing infusion.",
      "C": "A 500 mL bolus of 10% lipid pushed as quickly as the line allows.",
      "D": "A 1 mg per kg bolus of propofol followed by a propofol infusion."
    },
    "answer": "B",
    "explanation": "For patients 70 kg or more the recommended regimen is a 100 mL bolus of 20% lipid over 2 to 3 minutes followed by about 250 mL over 15 to 20 minutes. A 10 mL bolus is far too small. A huge 10% bolus is not the protocol. Propofol is not a substitute for lipid emulsion and depresses the heart.",
    "id": 54
  },
  {
    "domain": "injectates",
    "chapter": 6,
    "question": "Which resuscitation adjustment applies to cardiac arrest from local anesthetic toxicity?",
    "options": {
      "A": "Give epinephrine 1 mg every 3 minutes and lidocaine for arrhythmias.",
      "B": "Give vasopressin early and a calcium channel blocker for tachycardia.",
      "C": "Use small epinephrine doses of 1 microgram per kg or less and lipid.",
      "D": "Delay chest compressions until the lipid bolus and infusion have both been delivered."
    },
    "answer": "C",
    "explanation": "Guidance advises reduced epinephrine doses of 1 microgram per kg or less with early lipid. Standard 1 mg doses and lidocaine can worsen toxicity. Vasopressin and calcium channel blockers are avoided. Chest compressions must not be delayed, since circulation is needed to distribute lipid and perfuse organs.",
    "id": 55
  },
  {
    "domain": "injectates",
    "chapter": 6,
    "question": "Which anesthetic use into a joint has been linked to glenohumeral chondrolysis?",
    "options": {
      "A": "A single 4 mL lidocaine injection given with corticosteroid for bursitis.",
      "B": "A lidocaine wheal in the skin before a routine knee aspiration.",
      "C": "A topical cream applied to the skin before a child's procedure.",
      "D": "Continuous infusion of anesthetic into the joint through a pain pump."
    },
    "answer": "D",
    "explanation": "Postoperative pain pumps infusing anesthetic into the shoulder for days were associated with chondrolysis and drew an FDA warning. A single small intra-articular dose is common practice and is not known to cause this outcome. Skin wheals and topical creams do not reach cartilage in meaningful amounts.",
    "id": 56
  },
  {
    "domain": "injectates",
    "chapter": 6,
    "question": "A patient with a documented ester anesthetic allergy needs a knee injection. Which choice is reasonable?",
    "options": {
      "A": "Use a preservative-free amide after confirming the history.",
      "B": "Avoid every local anesthetic for life because all of them cross-react.",
      "C": "Use benzocaine spray since a different ester is unlikely to cross-react.",
      "D": "Use tetracaine, which is safe because it is metabolized in the liver."
    },
    "answer": "A",
    "explanation": "Amides do not cross-react with esters, so a preservative-free amide such as lidocaine is reasonable once the history is clear. Avoiding all anesthetics is unnecessary. Benzocaine and tetracaine are esters and share the metabolite that triggers ester allergy, so both are poor choices for this patient.",
    "id": 57
  },
  {
    "domain": "injectates",
    "chapter": 6,
    "question": "A patient has gray cyanosis after benzocaine spray, with oxygen saturation stuck near 85% on oxygen. What is likely?",
    "options": {
      "A": "Pulmonary embolism, which should be treated with anticoagulation after urgent imaging.",
      "B": "Anaphylaxis that requires an antihistamine and observation to correct the color.",
      "C": "Vasovagal syncope that resolves fully once the legs are raised.",
      "D": "Methemoglobinemia, treated with oxygen and intravenous methylene blue when the case is significant."
    },
    "answer": "D",
    "explanation": "Cyanosis unresponsive to oxygen with saturation near 85% after benzocaine suggests methemoglobinemia, treated by removing the agent, oxygen and methylene blue when significant after checking for G6PD deficiency. Embolism and anaphylaxis do not give this pattern after benzocaine, and antihistamine would not fix the color. Syncope does not cause persistent cyanosis.",
    "id": 58
  },
  {
    "domain": "injectates",
    "chapter": 6,
    "question": "A clinician plans 10 mL of 1% lidocaine plus 10 mL of 0.5% bupivacaine for a 55 kg woman. What is true?",
    "options": {
      "A": "The toxicities add, so the pair uses most of her limit.",
      "B": "The two drugs have separate limits, so each may be given to its maximum.",
      "C": "Mixing reduces total toxicity because the faster drug protects the heart.",
      "D": "Lidocaine is the sole concern, since bupivacaine is poorly absorbed from soft tissue."
    },
    "answer": "A",
    "explanation": "Toxicity is additive: 100 mg lidocaine is about 40% of her 248 mg limit and 50 mg bupivacaine about 36% of her 138 mg limit, so the total is near three quarters of the limit and other sources must be counted. Separate maxima do not apply together. Mixing gives no protection, and bupivacaine is absorbed systemically.",
    "id": 59
  },
  {
    "domain": "injectates",
    "chapter": 6,
    "question": "A 65-year-old reports 80% relief of hip pain for 6 hours after a bupivacaine hip injection. What does this suggest?",
    "options": {
      "A": "The hip joint is excluded as a pain source because relief was temporary.",
      "B": "The response proves that no lumbar spine disease can exist at all.",
      "C": "The hip joint is a likely pain source, since relief matched the drug's expected duration.",
      "D": "The relief is placebo, because local anesthetics wear off within several minutes."
    },
    "answer": "C",
    "explanation": "Large relief lasting about as long as bupivacaine acts supports the hip as a pain generator, although placebo and spread limit certainty. Temporary relief is exactly what an anesthetic should produce. It cannot exclude coexisting spine disease. Bupivacaine commonly acts for several hours rather than minutes.",
    "id": 60
  },
  {
    "domain": "injectates",
    "chapter": 7,
    "question": "A 66-year-old woman with moderate knee osteoarthritis asks how quickly a hyaluronic acid injection will work compared with her prior steroid shot; what do you tell her?",
    "options": {
      "A": "Onset is faster, with peak relief usually arriving within 48 hours of injection and fading by 1 month.",
      "B": "Onset matches corticosteroid, with most benefit appearing during the first 7 days.",
      "C": "Onset is slower, with the greatest average effect commonly appearing around 5 to 13 weeks.",
      "D": "Onset is delayed until cartilage regrows, which typically takes about 12 months."
    },
    "answer": "C",
    "explanation": "Hyaluronic acid acts more slowly than corticosteroid, and pooled data place its greatest effect at roughly 5 to 13 weeks. Peak relief within 48 hours and benefit concentrated in the first 7 days describe a corticosteroid pattern. Hyaluronic acid has not been shown to regrow cartilage, so waiting a year for regrowth is not a basis for judging the result.",
    "id": 61
  },
  {
    "domain": "injectates",
    "chapter": 7,
    "question": "A 58-year-old man had a cross-linked avian hylan course repeated; 36 hours later his knee is hot and tensely swollen, temperature 37.4 C. What is the best next step?",
    "options": {
      "A": "Aspirate the knee and send cell count, differential, Gram stain, culture and crystal analysis.",
      "B": "Prescribe an oral cephalosporin by telephone and reassess the knee after 1 week.",
      "C": "Aspirate to dryness, inject corticosteroid at once, and discard the fluid because timing proves sterility.",
      "D": "Apply ice, start an anti-inflammatory drug and review him at the 6-week visit."
    },
    "answer": "A",
    "explanation": "A sterile inflammatory flare and septic arthritis can be clinically identical, so fluid must be sampled first. Empiric oral antibiotics can obscure cultures and undertreat a joint infection. Corticosteroid before infection is reasonably excluded can worsen sepsis, and timing does not prove sterility. Ice, an anti-inflammatory drug and distant follow-up leaves a possible infection undiagnosed.",
    "id": 62
  },
  {
    "domain": "injectates",
    "chapter": 7,
    "question": "A 70-year-old on warfarin, INR 2.3, has symptomatic knee osteoarthritis and requests viscosupplementation; how should anticoagulation be handled?",
    "options": {
      "A": "Stop warfarin for 5 days, confirm that the INR is below 1.2, then inject and restart that evening.",
      "B": "Bridge with therapeutic low molecular weight heparin and inject on the following morning.",
      "C": "Decline the injection permanently because any anticoagulant contraindicates intra-articular therapy.",
      "D": "Continue warfarin and proceed, using careful technique and pressure after the needle is removed."
    },
    "answer": "D",
    "explanation": "Peripheral joint injection is a low-bleeding-risk procedure and is usually performed without interrupting anticoagulation when the level is in range. Holding warfarin for 5 days exposes the patient to thrombosis for little gain. Heparin bridging adds bleeding risk and complexity that this procedure does not warrant. Permanent refusal misstates the contraindications, which center on infection and hypersensitivity.",
    "id": 63
  },
  {
    "domain": "injectates",
    "chapter": 7,
    "question": "While preparing a knee for hyaluronic acid, the assistant reaches for a benzalkonium chloride swab; why should a different antiseptic be used?",
    "options": {
      "A": "Benzalkonium chloride chemically inactivates lidocaine in the tissue track and prevents effective anesthesia of the skin wheal.",
      "B": "Hyaluronan can precipitate in the presence of quaternary ammonium salts such as this agent.",
      "C": "Quaternary ammonium compounds routinely cause anaphylaxis in patients with avian protein allergy.",
      "D": "This antiseptic dissolves the syringe barrel and releases plasticizer into the joint space."
    },
    "answer": "B",
    "explanation": "Product labeling warns against quaternary ammonium skin disinfectants because hyaluronan may precipitate, so chlorhexidine or povidone iodine is used instead. The concern is not loss of lidocaine effect. No established routine cross-reaction links these antiseptics with avian protein anaphylaxis. Damage to a syringe barrel with plasticizer release is not the recognized problem.",
    "id": 64
  },
  {
    "domain": "injectates",
    "chapter": 7,
    "question": "A 61-year-old with knee osteoarthritis reports severe allergy to chicken protein and feathers, yet wants viscosupplementation; which choice is most appropriate?",
    "options": {
      "A": "Use an avian cross-linked product after premedicating with an oral antihistamine and observing him for 30 minutes.",
      "B": "Use an avian low molecular weight product because smaller chains carry no protein residue.",
      "C": "Give a test dose of avian product intradermally and inject the remainder the same day.",
      "D": "Select a product made by bacterial fermentation and document the allergy history you obtained."
    },
    "answer": "D",
    "explanation": "Fermentation-derived products avoid rooster comb proteins, which matters when the history is convincing, although bacterial protein hypersensitivity should also be asked about. Antihistamine premedication does not reliably prevent reactions. Lower molecular weight does not remove the avian source. Improvised intradermal testing with a viscous device is not a validated way to clear an allergy.",
    "id": 65
  },
  {
    "domain": "injectates",
    "chapter": 7,
    "question": "A 55-year-old asks whether hyaluronic acid is recommended for his hip osteoarthritis; which statement reflects the 2019 American College of Rheumatology guideline?",
    "options": {
      "A": "The guideline conditionally recommends it for hip disease after failure of exercise, oral analgesics and one corticosteroid injection.",
      "B": "The guideline strongly recommends against intra-articular hyaluronic acid for osteoarthritis of the hip.",
      "C": "The guideline conditionally recommends it for the hip when delivered under ultrasound guidance.",
      "D": "The guideline makes no statement about the hip and defers the decision to insurers."
    },
    "answer": "B",
    "explanation": "The 2019 guideline gives a strong recommendation against hyaluronic acid for hip osteoarthritis. It does not endorse the agent after analgesic failure, and image guidance does not convert the advice into a conditional recommendation for use. It does address the hip directly, so the claim that it is silent is incorrect.",
    "id": 66
  },
  {
    "domain": "injectates",
    "chapter": 7,
    "question": "During a landmark knee injection, the hyaluronic acid meets firm resistance and a small bulge forms near the entry site; what should you do?",
    "options": {
      "A": "Stop injecting, reposition the needle tip, and confirm intra-articular placement before continuing.",
      "B": "Increase plunger force steadily until the whole volume is delivered, then check the knee for swelling.",
      "C": "Change to a 30 gauge needle so the viscous gel passes through more easily.",
      "D": "Complete the injection and massage the bulge vigorously to drive gel into the joint."
    },
    "answer": "A",
    "explanation": "Resistance with a visible bulge indicates that the tip is extra-articular, so placement must be corrected, ideally with ultrasound. Forcing the plunger deposits more gel in soft tissue. A 30 gauge needle would make a viscous product harder to push and does nothing for position. Massage cannot reliably move misplaced gel into the joint.",
    "id": 67
  },
  {
    "domain": "injectates",
    "chapter": 7,
    "question": "A patient aspirated before planned viscosupplementation yields 20 mL of cloudy fluid, although she has no fever; what is the best course of action?",
    "options": {
      "A": "Inject the hyaluronic acid through the same needle because absence of fever excludes infection.",
      "B": "Discard the fluid and inject half the product dose to limit any inflammatory response.",
      "C": "Withhold the injection, send the fluid for analysis and culture, and plan according to results.",
      "D": "Mix a corticosteroid with the product and inject both, then culture if symptoms persist."
    },
    "answer": "C",
    "explanation": "Cloudy fluid suggests inflammation from crystals or infection and needs a diagnosis before anything is injected. Septic joints can occur without fever, so proceeding on that basis is unsafe. A reduced dose does not address the undiagnosed problem and discarding fluid loses the evidence. Steroid into a possibly infected joint can cause serious harm.",
    "id": 68
  },
  {
    "domain": "injectates",
    "chapter": 7,
    "question": "A 64-year-old had no improvement 3 months after a correctly placed hyaluronic acid course and asks for another now; what do you advise?",
    "options": {
      "A": "Do not repeat it now; reassess the diagnosis and discuss other treatments including surgical opinion.",
      "B": "Repeat the same product immediately because nonresponders usually improve after a second course.",
      "C": "Double the number of weekly injections so the cumulative dose reaches a therapeutic level.",
      "D": "Switch to another brand next week because product failure predicts success with a different one."
    },
    "answer": "A",
    "explanation": "A course that gave nothing by 3 months is not a good basis for repetition, and payers usually require documented benefit and at least 6 months between courses. Claims that nonresponders improve with immediate repetition, that doubling injections reaches a therapeutic threshold or that failure of one brand predicts success with another lack good evidence.",
    "id": 69
  },
  {
    "domain": "injectates",
    "chapter": 7,
    "question": "A 69-year-old scheduled for total knee arthroplasty in 5 weeks requests a hyaluronic acid injection into that knee; what is the best response?",
    "options": {
      "A": "Inject now because a gel without corticosteroid carries no preoperative consideration at all.",
      "B": "Inject a higher volume now so that lubrication persists until the day of surgery.",
      "C": "Defer the injection and contact the surgeon, since injections shortly before arthroplasty raise infection concern.",
      "D": "Inject now and repeat blood inflammatory markers the week before surgery."
    },
    "answer": "C",
    "explanation": "Surgeons commonly avoid any intra-articular injection for about 3 months before arthroplasty because of prosthetic infection concern. Data are strongest for corticosteroid, but a nonsteroid gel is not exempt from caution. A larger volume has no rationale and still breaches the interval. Concealing an injection from the surgical team is unsafe and dishonest.",
    "id": 70
  },
  {
    "domain": "injectates",
    "chapter": 8,
    "question": "A 49-year-old asks whether the FDA has approved platelet-rich plasma for his knee osteoarthritis; which statement is accurate?",
    "options": {
      "A": "The agency approved platelet-rich plasma as a drug for mild and moderate knee osteoarthritis.",
      "B": "Preparation devices are cleared mainly for bone graft use, so knee injection is off-label.",
      "C": "Autologous blood products fall outside federal jurisdiction, so no labeling, marketing or advertising limits apply to them.",
      "D": "Approval exists for knee injection when the preparation is leukocyte-poor, freshly spun and given under ultrasound guidance."
    },
    "answer": "B",
    "explanation": "Kit clearances generally concern preparing platelet concentrate to mix with bone graft, so intra-articular use is off-label. No drug approval exists for osteoarthritis. Using the patient's own blood does not remove federal jurisdiction or permit unproven claims. White cell content and freshness do not create an approved indication.",
    "id": 71
  },
  {
    "domain": "injectates",
    "chapter": 8,
    "question": "A 56-year-old with knee osteoarthritis asks what large blinded evidence shows for platelet-rich plasma versus saline; how do you answer?",
    "options": {
      "A": "A large trial showed measurable cartilage regrowth and large pain reduction at 12 months after three weekly injections.",
      "B": "A large trial proved leukocyte-rich preparations superior to saline through 5 years.",
      "C": "No randomized comparison with saline has ever been published for knee osteoarthritis.",
      "D": "A large trial found no significant difference in pain or cartilage volume at 12 months."
    },
    "answer": "D",
    "explanation": "A 288-patient saline-controlled trial of three weekly leukocyte-poor injections found no significant difference in pain or medial tibial cartilage volume at 12 months. It did not show regrowth. It did not test leukocyte-rich preparations to 5 years. Saline-controlled randomized work does exist, so the claim of none is false.",
    "id": 72
  },
  {
    "domain": "injectates",
    "chapter": 8,
    "question": "A 43-year-old with chronic lateral elbow pain receives platelet-rich plasma; how should local anesthetic be used during the procedure?",
    "options": {
      "A": "Anesthetize the skin and peritendinous tissue while keeping anesthetic out of the treated tendon.",
      "B": "Mix equal parts of bupivacaine with the platelet-rich plasma in one syringe to limit the post-injection flare.",
      "C": "Flood the tendon with 10 mL of lidocaine immediately before injecting the platelet product.",
      "D": "Inject platelet-rich plasma first and then follow with intratendinous corticosteroid for soreness."
    },
    "answer": "A",
    "explanation": "Local anesthetic can impair platelet function and cell viability in laboratory studies, so it is limited to the skin and surrounding tissue. Mixing bupivacaine into the product or flooding the tendon with lidocaine exposes platelets and tenocytes to it. Adding corticosteroid into tendon increases rupture risk and counters the goal.",
    "id": 73
  },
  {
    "domain": "injectates",
    "chapter": 8,
    "question": "A 61-year-old with a drug-eluting stent placed 4 months ago takes aspirin and a P2Y12 inhibitor and requests platelet-rich plasma; what is best?",
    "options": {
      "A": "Stop both antiplatelet drugs for 2 weeks so that platelet function recovers fully.",
      "B": "Stop the P2Y12 inhibitor, continue aspirin, and restart the inhibitor after the planned injection series ends.",
      "C": "Do not stop antiplatelet therapy; defer the elective injection or discuss with his cardiologist.",
      "D": "Replace both drugs with ibuprofen for 10 days to protect against thrombosis."
    },
    "answer": "C",
    "explanation": "Interrupting dual antiplatelet therapy early after a drug-eluting stent risks stent thrombosis, so elective biologic therapy waits or is coordinated. Stopping both or only the P2Y12 inhibitor creates the same danger. Ibuprofen does not substitute for antiplatelet therapy and also interferes with platelet function.",
    "id": 74
  },
  {
    "domain": "injectates",
    "chapter": 8,
    "question": "A clinic offers \"stem cell\" knee injections from umbilical cord tissue for osteoarthritis; a patient asks your opinion. What is the accurate response?",
    "options": {
      "A": "These products are not FDA approved for arthritis, and their content and safety are unverified.",
      "B": "These products are approved because cord tissue is donated, screened and minimally processed by the supplier.",
      "C": "These products are approved for arthritis when a licensed physician prepares and injects them under ultrasound guidance.",
      "D": "These products are considered autologous, so the usual tissue safety rules do not apply."
    },
    "answer": "A",
    "explanation": "Cord and amniotic products sold for joints have no approval for osteoarthritis, and serious infections have been reported with unapproved products. Donation and limited processing do not establish approval for a non-homologous joint use. Ultrasound guidance does not change legal status. Cord tissue comes from a donor and is not autologous.",
    "id": 75
  },
  {
    "domain": "injectates",
    "chapter": 8,
    "question": "A technician plans to run two patients' platelet samples in one centrifuge at the same visit; which safeguard matters most?",
    "options": {
      "A": "Pool both samples to create a larger volume with a higher platelet concentration.",
      "B": "Label the final injection syringes with 2 identifiers once all of the centrifugation steps have finished.",
      "C": "Use one shared transfer syringe for both samples if it is flushed with saline.",
      "D": "Label every tube and syringe with 2 identifiers and keep each patient's positions separate."
    },
    "answer": "D",
    "explanation": "Autologous blood given to the wrong person is a serious exposure, so identification at every step is essential. Pooling creates a direct cross-patient transfusion. Labeling only the last syringes leaves earlier containers unidentified. A shared syringe transfers blood between patients regardless of saline flushing.",
    "id": 76
  },
  {
    "domain": "injectates",
    "chapter": 8,
    "question": "A 35-year-old runner with midportion Achilles tendinopathy for 8 months asks for platelet-rich plasma instead of exercise; what is the best advice?",
    "options": {
      "A": "Platelet-rich plasma replaces exercise because tendons with chronic degeneration heal chiefly through injected growth factors.",
      "B": "Complete rest in a boot or cast for 3 months is preferred before any tendon loading is started.",
      "C": "Loading exercise is the core treatment, and trial data do not show added benefit from plasma.",
      "D": "A corticosteroid injected into the tendon substance is the better first choice for him."
    },
    "answer": "C",
    "explanation": "A randomized trial found plasma no better than saline when both groups performed eccentric loading, and loading remains central. Plasma does not substitute for mechanical stimulus. Prolonged casting weakens tendon and muscle. Intratendinous corticosteroid raises the risk of Achilles rupture.",
    "id": 77
  },
  {
    "domain": "injectates",
    "chapter": 8,
    "question": "A 47-year-old has severe elbow pain 3 days after tendon platelet-rich plasma, without fever, erythema or drainage; what is the best management?",
    "options": {
      "A": "Start intravenous antibiotics and arrange urgent surgical debridement of the tendon.",
      "B": "Reassure her that a flare is expected, use acetaminophen and ice, and give return precautions.",
      "C": "Inject a corticosteroid into the same tendon to terminate the reaction promptly.",
      "D": "Immobilize the elbow in a rigid cast for 8 weeks and stop all planned exercise."
    },
    "answer": "B",
    "explanation": "Increased pain for several days after tendon injection is common, and she has no signs of infection. Antibiotics and surgery are not indicated without infection. Corticosteroid into the tendon risks weakening it and blunts the intended response. Long casting causes stiffness and undermines rehabilitation.",
    "id": 78
  },
  {
    "domain": "injectates",
    "chapter": 8,
    "question": "A preparation contains 1,000,000 platelets per microliter in a 4 mL volume; approximately how many platelets will the injection deliver?",
    "options": {
      "A": "About 4 million platelets, because the listed concentration already describes the whole injected dose.",
      "B": "About 250 million platelets, obtained by dividing the concentration by the injected volume.",
      "C": "About 40 billion platelets, since each milliliter holds ten thousand microliters of plasma.",
      "D": "About 4 billion platelets, which equals the concentration multiplied by the injected volume."
    },
    "answer": "D",
    "explanation": "One milliliter holds 1,000 microliters, so 4 mL holds 4,000 microliters and 4,000 times 1,000,000 equals 4 billion. Counting one microliter ignores the volume. Dividing by volume has no physical meaning. A milliliter does not contain ten thousand microliters.",
    "id": 79
  },
  {
    "domain": "injectates",
    "chapter": 8,
    "question": "A 24-year-old athlete has a fresh full-thickness distal biceps tendon rupture and asks for platelet-rich plasma; what should happen next?",
    "options": {
      "A": "Give three weekly platelet-rich plasma injections and reassess strength after 6 months.",
      "B": "Refer promptly for surgical evaluation, since injection will not reattach a ruptured tendon.",
      "C": "Inject platelet-rich plasma at the tendon stump and immobilize the arm in extension.",
      "D": "Begin heavy eccentric curls immediately and add platelet-rich plasma if pain persists."
    },
    "answer": "B",
    "explanation": "Acute distal biceps rupture is time sensitive because retraction and scarring make late repair harder, so surgical referral comes first. A weekly plasma series delays that decision. Injecting the stump cannot restore attachment. Heavy eccentric loading of a ruptured tendon adds injury and achieves nothing.",
    "id": 80
  },
  {
    "domain": "injectates",
    "chapter": 9,
    "question": "A clinician needs 10 mL of 25% dextrose for knee prolotherapy using 50% dextrose and 1% lidocaine; which mixture is correct?",
    "options": {
      "A": "Mix 2.5 mL of 50% dextrose with 7.5 mL of 1% lidocaine in one labeled syringe before injecting.",
      "B": "Mix 7.5 mL of 50% dextrose with 2.5 mL of 1% lidocaine in one labeled syringe before injecting.",
      "C": "Mix 1 mL of 50% dextrose with 9 mL of 1% lidocaine in one syringe.",
      "D": "Mix 5 mL of 50% dextrose with 5 mL of 1% lidocaine in one labeled syringe."
    },
    "answer": "D",
    "explanation": "Five mL of 50% diluted to a total of 10 mL gives 25%. A 2.5 mL portion gives 12.5%, a 7.5 mL portion gives 37.5% and a 1 mL portion gives only 5%. Each alternative therefore misses the target concentration.",
    "id": 81
  },
  {
    "domain": "injectates",
    "chapter": 9,
    "question": "A patient with post-stroke spasticity is switching from onabotulinumtoxinA to abobotulinumtoxinA; which principle should guide dosing?",
    "options": {
      "A": "Units differ by product, so dose according to the new product's own labeling and response.",
      "B": "Use the same number of units, because every botulinum type A product has been standardized to equal potency.",
      "C": "Multiply the previous units by one half, the standard conversion factor approved for every switch between products.",
      "D": "Convert by milligram of protein, since units on labels refer to the same assay."
    },
    "answer": "A",
    "explanation": "Each manufacturer defines units with its own assay, so there is no universal conversion, and dosing must follow the specific product and the patient's response. Unit-for-unit substitution can cause serious error. A fixed one-half multiplier is not an approved general rule. Protein mass does not provide a validated basis for switching.",
    "id": 82
  },
  {
    "domain": "injectates",
    "chapter": 9,
    "question": "Five days after neck injections of botulinum toxin, a woman reports difficulty swallowing liquids and a hoarse voice; what is the best action?",
    "options": {
      "A": "Reassure her that swallowing changes are expected after neck injection and schedule review in 4 weeks.",
      "B": "Treat this as a likely allergic reaction with an oral antihistamine and advise sleeping with the head elevated.",
      "C": "Direct her to emergency evaluation now, because distant spread of toxin effect can impair breathing.",
      "D": "Repeat a small toxin dose on the opposite side to balance the weakness."
    },
    "answer": "C",
    "explanation": "Dysphagia and dysphonia after toxin can signal spread with airway and aspiration risk and need urgent assessment. Waiting weeks or treating as allergy delays care. An antihistamine does not reverse neuromuscular blockade. Additional toxin would worsen weakness.",
    "id": 83
  },
  {
    "domain": "injectates",
    "chapter": 9,
    "question": "A 58-year-old with myasthenia gravis requests botulinum toxin for lateral elbow pain; what is the best advice?",
    "options": {
      "A": "Proceed with a standard dose, since a carefully placed injection does not reach distant muscles.",
      "B": "Advise against it, since a neuromuscular junction disorder raises the risk of serious generalized weakness.",
      "C": "Proceed after stopping pyridostigmine for 1 week to improve the toxin's effect.",
      "D": "Proceed with twice the dose because antibodies in this disease block the toxin."
    },
    "answer": "B",
    "explanation": "Toxin impairs transmission at the junction already compromised in myasthenia, so off-label pain use is not justified. Distant effects are a recognized boxed warning. Stopping pyridostigmine could precipitate a crisis. Myasthenic antibodies target acetylcholine receptors and do not neutralize toxin.",
    "id": 84
  },
  {
    "domain": "injectates",
    "chapter": 9,
    "question": "A pianist with chronic lateral elbow pain asks about botulinum toxin; which adverse effect most deserves discussion?",
    "options": {
      "A": "Lasting loss of elbow flexion strength from chemical injury to the nearby distal biceps brachii tendon.",
      "B": "Immediate rupture of the radial collateral ligament from the drug itself.",
      "C": "Weakness of finger and wrist extension that can persist for several weeks and impair playing.",
      "D": "Numbness of the little finger from blockade of the ulnar sensory fibers."
    },
    "answer": "C",
    "explanation": "Toxin placed in the extensor mass can temporarily weaken finger and wrist extension, which matters greatly to a musician. It does not permanently destroy the biceps or rupture ligaments. It acts on acetylcholine release at motor junctions, so ulnar sensory numbness is not a typical effect.",
    "id": 85
  },
  {
    "domain": "injectates",
    "chapter": 9,
    "question": "A 62-year-old with knee osteoarthritis asks what the American College of Rheumatology 2019 guideline says about prolotherapy; how do you answer?",
    "options": {
      "A": "It conditionally recommends prolotherapy as first-line care, to be offered before exercise or weight management programs.",
      "B": "It conditionally recommends against prolotherapy for knee and hip osteoarthritis because evidence is limited.",
      "C": "It recommends prolotherapy chiefly when radiographs show end-stage bone-on-bone disease.",
      "D": "It states that prolotherapy regrows cartilage and recommends monthly maintenance injections."
    },
    "answer": "B",
    "explanation": "The guideline gives a conditional recommendation against prolotherapy for these joints, reflecting limited certainty. It does not place it ahead of exercise or weight care, does not reserve it for end-stage disease and does not claim cartilage regrowth.",
    "id": 86
  },
  {
    "domain": "injectates",
    "chapter": 9,
    "question": "During dextrose injections over the upper thoracic ligament attachments, which technique habit best prevents pneumothorax?",
    "options": {
      "A": "Advance the needle until resistance suddenly disappears, then aspirate and inject the full planned volume at that depth.",
      "B": "Use a longer needle so that the deeper tissues can be reached in one pass.",
      "C": "Ask the patient to inhale deeply while you inject each attachment point.",
      "D": "Touch bone with the needle tip at a known depth before depositing each small volume."
    },
    "answer": "D",
    "explanation": "Confirming bone contact keeps the tip on the lamina or rib and away from the pleura, ideally with image guidance. Loss of resistance may mean entry into the pleural space. A longer needle increases the danger. Deep inspiration raises lung volume toward the needle rather than protecting it.",
    "id": 87
  },
  {
    "domain": "injectates",
    "chapter": 9,
    "question": "A patient with diabetes and stage 3b kidney disease takes apixaban and asks for intra-articular ketorolac; which concern is most relevant?",
    "options": {
      "A": "Systemic absorption means the renal and bleeding cautions for this anti-inflammatory drug still apply here.",
      "B": "The joint capsule prevents meaningful systemic absorption, so kidney disease and anticoagulation do not affect the choice.",
      "C": "Ketorolac raises blood glucose far more than triamcinolone and is therefore contraindicated.",
      "D": "Ketorolac inactivates apixaban inside the joint and increases the risk of stroke."
    },
    "answer": "A",
    "explanation": "Injected ketorolac is absorbed, so kidney disease and anticoagulation remain relevant and may make it a poor choice. The capsule does not prevent absorption. Ketorolac does not produce steroid-like hyperglycemia. It does not inactivate apixaban.",
    "id": 88
  },
  {
    "domain": "injectates",
    "chapter": 9,
    "question": "An equinus ankle after traumatic brain injury receives botulinum toxin; when should the clinician expect to judge peak weakening?",
    "options": {
      "A": "Within 10 minutes of injection, since the toxin blocks nerve conduction at once.",
      "B": "About 6 months after injection, when nerve sprouting has reached its maximum and the muscle has remodeled.",
      "C": "About 2 to 6 weeks after injection, with onset often noticed within 3 to 10 days.",
      "D": "After about 1 year, when the muscle has fibrosed enough to show change."
    },
    "answer": "C",
    "explanation": "Toxin acts over days, reaching peak effect in a few weeks. It does not act within minutes like a local anesthetic. By 6 months the effect has usually worn off as terminals sprout and recover. It does not work by gradual fibrosis.",
    "id": 89
  },
  {
    "domain": "injectates",
    "chapter": 9,
    "question": "A stroke survivor received 400 units of onabotulinumtoxinA 6 weeks ago and requests more for a painful elbow; what is the best response?",
    "options": {
      "A": "Defer further toxin until at least 12 weeks have passed and reassess goals and doses then.",
      "B": "Give another 200 units now, because the dose ceiling applies separately to each limb and each indication.",
      "C": "Switch to a different brand today so that the cumulative 3-month dose limit restarts from zero.",
      "D": "Add rimabotulinumtoxinB at full dose immediately to strengthen the earlier injection."
    },
    "answer": "A",
    "explanation": "Repeat treatment is generally spaced at least 12 weeks and the 3-month total should not exceed about 400 units in adults. Limits are cumulative across limbs and indications. Changing brands does not reset toxin exposure, and adding a type B product risks dangerous cumulative weakness.",
    "id": 90
  },
  {
    "domain": "guidance",
    "chapter": 10,
    "question": "A clinician scans a 3 cm deep wrist target; which probe choice gives the best detail for guidance?",
    "options": {
      "A": "A high-frequency linear probe, since short wavelengths resolve shallow detail.",
      "B": "A low-frequency curvilinear probe, because longer wavelengths penetrate better and so sharpen shallow detail.",
      "C": "A phased array cardiac probe, because its small face fits the wrist and shows tendons best.",
      "D": "Any probe with maximum gain, because amplifying returning echoes replaces the need for higher frequency."
    },
    "answer": "A",
    "explanation": "High-frequency linear probes resolve small superficial structures well. Low-frequency curvilinear probes penetrate deeper but give coarser images. A cardiac phased array is designed for rib windows and deeper organs, not superficial tendons. Turning up gain brightens echoes and noise but cannot restore resolution lost to low frequency.",
    "id": 91
  },
  {
    "domain": "guidance",
    "chapter": 10,
    "question": "The supraspinatus insertion looks dark in one spot but brightens when the probe is rocked; what does this indicate?",
    "options": {
      "A": "A full-thickness rotator cuff tear that requires urgent referral for surgical repair.",
      "B": "Calcium deposition causing shadowing that disappears with gentle pressure on the skin.",
      "C": "Anisotropy, a change in echo strength caused by the angle between beam and fibers.",
      "D": "A bursal fluid collection that moves away from the field as the probe rocks."
    },
    "answer": "C",
    "explanation": "Tendon echoes drop when the beam is not perpendicular and return when angle is corrected, which defines anisotropy. A true full-thickness tear persists across angles. Calcium produces bright foci with shadows that do not vanish with angle. Fluid would be anechoic and compressible rather than brightening as fibers.",
    "id": 92
  },
  {
    "domain": "guidance",
    "chapter": 10,
    "question": "Before injecting near the femoral neck, how should the operator check the planned needle path for vessels?",
    "options": {
      "A": "Press firmly with the probe so that veins collapse out of the path, then inject along it.",
      "B": "Sweep the path with color or power Doppler using light probe pressure and a low velocity scale.",
      "C": "Raise the frequency to 18 MHz so that deep arteries become sharply outlined on grayscale.",
      "D": "Rely on grayscale alone, since large vessels near the hip appear reliably as bright round solid structures."
    },
    "answer": "B",
    "explanation": "Doppler with gentle pressure and appropriate settings shows flow along the path. Heavy compression can collapse veins and hide them, which is dangerous. Higher frequency would not penetrate to the hip and does not help identify flow. Vessels are anechoic on grayscale, not bright and solid.",
    "id": 93
  },
  {
    "domain": "guidance",
    "chapter": 10,
    "question": "A suprapatellar collection is black, compresses easily and lacks Doppler signal with bright tissue deep to it; what does this suggest?",
    "options": {
      "A": "Solid tumor, because bright tissue beneath a dark area proves increased cellular density.",
      "B": "Gas in the joint, because gas transmits sound and brightens the deeper tissue.",
      "C": "Mature bone, because a bone surface appears black and allows sound to pass through.",
      "D": "Simple fluid, with posterior enhancement supporting a liquid rather than solid structure."
    },
    "answer": "D",
    "explanation": "Anechoic, compressible, flow-free material with enhancement behind it is typical of simple fluid. Solid tumors usually show internal echoes and limited compression. Gas reflects strongly and causes shadowing and ring-down rather than enhancement. Bone is a bright surface with shadow beneath it.",
    "id": 94
  },
  {
    "domain": "guidance",
    "chapter": 10,
    "question": "While scanning a 48-year-old's wrist in short axis, which appearance best identifies the median nerve?",
    "options": {
      "A": "A honeycomb pattern of dark fascicles within a bright background that keeps its appearance on tilting.",
      "B": "A uniformly black circle that pulsates and cannot be compressed with the probe.",
      "C": "A tightly packed fibrillar stack that turns black with minimal tilting of the probe.",
      "D": "A bright curved line with a dense shadow extending deep below it."
    },
    "answer": "A",
    "explanation": "Nerves show a fascicular honeycomb pattern and are less anisotropic than tendons. A pulsating, noncompressible black circle is an artery. A fibrillar stack that darkens readily with tilt is a tendon. A bright line with shadow is bone.",
    "id": 95
  },
  {
    "domain": "guidance",
    "chapter": 10,
    "question": "A needle appears to lie within a small finger joint, but flow of test fluid is not seen; what is the most likely explanation?",
    "options": {
      "A": "The fluid has become invisible because liquids are too dense to appear on ultrasound.",
      "B": "The tip is intra-articular, but the small joint is too tight to show any distension.",
      "C": "Anisotropy of the capsule is hiding the injected fluid from the transducer.",
      "D": "Beam thickness placed a nearby needle in the image, so check the orthogonal plane."
    },
    "answer": "D",
    "explanation": "The finite elevational thickness of the beam can make an adjacent needle look intra-articular, so verification in a second plane and watching the fluid is needed. Fluid appears dark and can be seen distending a space. Finger joints have capsules. Saline does not create bright gas signals by default.",
    "id": 96
  },
  {
    "domain": "guidance",
    "chapter": 10,
    "question": "Which setup best reduces operator fatigue and improves needle visualization during a guided procedure?",
    "options": {
      "A": "Place the screen at your side on the same side as the needle and anchor your hand on the skin.",
      "B": "Place the screen across the patient in your line of sight and anchor your hand on the skin.",
      "C": "Hold the probe by the cable end with both arms unsupported and the table raised high.",
      "D": "Stand with the screen beside the patient's feet and keep the probe floating above the skin."
    },
    "answer": "B",
    "explanation": "A screen in the line of sight and an anchored probe hand reduce head movement and tremor. A screen behind forces repeated turning. Holding the cable end with unsupported arms removes fine control. A floating probe loses contact and image quality.",
    "id": 97
  },
  {
    "domain": "guidance",
    "chapter": 10,
    "question": "Following a guided knee injection where the needle entered through sterile technique, what probe care is required for a punctured field?",
    "options": {
      "A": "Wipe the probe once with a dry tissue, since the needle is kept clear of the transducer face.",
      "B": "Apply high-level disinfection to the probe alone and omit the sterile cover.",
      "C": "Use a sterile cover and gel, then clean and disinfect per local protocol.",
      "D": "Use the clinic's shared bottle of nonsterile gel on the field to save supplies."
    },
    "answer": "C",
    "explanation": "A procedure near a puncture calls for a sterile cover and sterile gel, with cleaning and disinfection afterward as infection control and manufacturer rules require. A dry wipe is inadequate. Harsh prolonged soaking damages probes and is not standard. Shared nonsterile gel has been linked to outbreaks.",
    "id": 98
  },
  {
    "domain": "guidance",
    "chapter": 10,
    "question": "A curvilinear probe is chosen for a hip injection in a large adult; what is the main trade involved?",
    "options": {
      "A": "Greater detail at depth, with a much narrower view than a linear probe provides.",
      "B": "Better Doppler of superficial tendons, with poor visualization of deep structures.",
      "C": "No difference in resolution, because frequency has no effect on image detail.",
      "D": "Greater penetration and wider view, with less fine detail than a high-frequency linear probe."
    },
    "answer": "D",
    "explanation": "Lower-frequency curved arrays penetrate further and show a broad sector, sacrificing resolution. They do not gain detail at depth relative to their own capability by narrowing the view. Superficial tendon work favors linear probes. Frequency directly affects resolution.",
    "id": 99
  },
  {
    "domain": "guidance",
    "chapter": 10,
    "question": "Ultrasound before a planned shoulder injection shows an irregular humeral cortex beneath a soft tissue mass with internal flow; what next?",
    "options": {
      "A": "Inject corticosteroid into the subacromial space to relieve pain and repeat the ultrasound in 6 months.",
      "B": "Do not inject; arrange further imaging and specialist evaluation of a possible tumor or infection.",
      "C": "Aspirate the mass in clinic with a large needle, send it for cytology and inject hyaluronic acid.",
      "D": "Proceed with the planned subacromial injection today, then order radiographs if pain persists after 6 weeks."
    },
    "answer": "B",
    "explanation": "An irregular cortex with a vascular mass is a red flag that needs diagnosis before any injection. Steroid may mask or worsen a serious process. Blind aspiration of a solid or neoplastic lesion risks seeding and bleeding. Proceeding while ignoring it delays care.",
    "id": 100
  },
  {
    "domain": "guidance",
    "chapter": 11,
    "question": "A clinician plans aspiration of a tense knee effusion that may contain fibrin clumps; which needle choice is most suitable?",
    "options": {
      "A": "A 30 gauge half-inch needle, which limits skin pain and still drains thick fluid.",
      "B": "A 27 gauge needle with a 1 mL syringe, which creates the strongest suction for thick, debris-laden fluid.",
      "C": "An 18 gauge needle of adequate length, which allows thick fluid and debris to pass.",
      "D": "A 25 gauge needle used with a 1 mL syringe to control the flow of fluid."
    },
    "answer": "C",
    "explanation": "A large bore such as 18 gauge lets viscous or debris-laden fluid flow. Very fine needles clog and aspirate slowly, and a tiny syringe gives limited volume and poor suction for a large effusion. A short needle may not even reach the joint in many adults.",
    "id": 101
  },
  {
    "domain": "guidance",
    "chapter": 11,
    "question": "A 50-year-old reports electric pain shooting into her thumb during a wrist injection; what is the best immediate action?",
    "options": {
      "A": "Inject the anesthetic quickly from the same position so that the nerve pain settles as soon as possible.",
      "B": "Stop advancing, withdraw the needle slightly and reassess position before injecting anything.",
      "C": "Ask her to tolerate the sensation while the full steroid volume is delivered.",
      "D": "Advance another few millimeters to pass beyond the sensitive structure."
    },
    "answer": "B",
    "explanation": "Electric pain suggests nerve contact, so the needle should be withdrawn and placement rechecked. Injecting quickly or continuing through the sensation can cause intraneural injection and lasting injury. Advancing further may transfix the nerve.",
    "id": 102
  },
  {
    "domain": "guidance",
    "chapter": 11,
    "question": "Which statement about in-plane ultrasound guidance is correct for a needle entering at the end of the probe?",
    "options": {
      "A": "The needle appears as a single bright dot, and that dot marks the tip wherever it is seen.",
      "B": "The needle cannot be seen because it runs parallel to the probe face.",
      "C": "The path is shorter than out-of-plane and requires no alignment of the hands.",
      "D": "The full shaft and tip can be followed when alignment with the thin beam is maintained."
    },
    "answer": "D",
    "explanation": "In-plane technique shows the whole needle if it stays within the beam, which demands precise alignment. A single dot is the out-of-plane appearance, and it may represent the shaft. A needle parallel to the probe face is usually seen best. The in-plane path is often longer, and hand control is essential.",
    "id": 103
  },
  {
    "domain": "guidance",
    "chapter": 11,
    "question": "While guiding out-of-plane into an acromioclavicular joint, a bright dot appears; what is the key caution?",
    "options": {
      "A": "The dot may be the shaft, so track its appearance and disappearance to locate the tip.",
      "B": "The dot proves the tip is in the joint, so inject without further adjustment.",
      "C": "The dot is a side lobe artifact that can be disregarded while the injection into the joint proceeds.",
      "D": "The dot means the probe must be rotated 90 degrees and held fixed before any further advance."
    },
    "answer": "A",
    "explanation": "Out-of-plane views show only a cross section, which may be anywhere along the shaft, so the operator walks the tip down and may use hydrolocation. A dot does not prove intra-articular placement. It is a real needle echo, not inevitably artifact, and the probe can still be adjusted.",
    "id": 104
  },
  {
    "domain": "guidance",
    "chapter": 11,
    "question": "An 80 kg adult needs skin and track anesthesia plus a subacromial injection; which is the usual maximum for plain lidocaine?",
    "options": {
      "A": "About 25 mg per kg, because injection into a joint prevents systemic absorption.",
      "B": "No fixed limit applies to plain lidocaine when it is injected slowly into soft tissue in small amounts.",
      "C": "About 4.5 mg per kg, not exceeding 300 mg, counted across all sites used.",
      "D": "About 0.5 mg per kg, with a single 40 mg ceiling for any adult."
    },
    "answer": "C",
    "explanation": "The commonly cited ceiling for plain lidocaine is about 4.5 mg per kg up to 300 mg, summed over sites. Intra-articular placement does not prevent absorption, and slow injection does not remove the limit. A 0.5 mg per kg ceiling is far below ordinary safe practice.",
    "id": 105
  },
  {
    "domain": "guidance",
    "chapter": 11,
    "question": "A 68-year-old with a body mass index of 43 needs a diagnostic hip injection; what approach is best?",
    "options": {
      "A": "Use ultrasound or fluoroscopic guidance, since the joint is deep and near the femoral vessels.",
      "B": "Use surface landmarks with a longer needle, since obesity tends to make bony landmarks more reliable.",
      "C": "Use a 1 inch needle from the lateral thigh without imaging to limit discomfort.",
      "D": "Use an injection into the subcutaneous fat over the greater trochanter instead."
    },
    "answer": "A",
    "explanation": "A deep joint near neurovascular structures needs image guidance, especially when a diagnostic response must be interpretable. Obesity obscures rather than improves landmarks. A 1 inch needle cannot reach the joint. Subcutaneous injection does not test the hip joint.",
    "id": 106
  },
  {
    "domain": "guidance",
    "chapter": 11,
    "question": "During knee injection, the clinician feels firm resistance and the patient reports sharp pain; what is most appropriate?",
    "options": {
      "A": "Apply more plunger pressure with a smaller syringe to overcome the resistance quickly.",
      "B": "Complete the injection and then massage the knee to move the drug inward.",
      "C": "Conclude that the tip is in the joint because pain proves capsular entry.",
      "D": "Reposition the needle before injecting, since the tip may be in tendon or other solid tissue."
    },
    "answer": "D",
    "explanation": "Firm resistance and pain suggest the tip is not in the free joint space and may be in tendon, ligament or bone. Smaller syringes raise pressure and tissue damage. Massage cannot fix misplaced injectate. Pain does not prove intra-articular position.",
    "id": 107
  },
  {
    "domain": "guidance",
    "chapter": 11,
    "question": "A clinician scans to mark a point, puts down the probe and injects; how should this be described?",
    "options": {
      "A": "Real-time guidance, because a scan made just before the injection counts as watching the needle advance.",
      "B": "Indirect guidance, which lacks real-time confirmation of needle tip position or spread.",
      "C": "Fluoroscopic guidance, since both methods use a mark on the skin surface.",
      "D": "A diagnostic scan that automatically proves correct placement of the drug."
    },
    "answer": "B",
    "explanation": "Marking then injecting is static or indirect guidance, which gives anatomy information but no confirmation of tip or spread. It is not real-time guidance and does not use radiation. A pre-injection scan cannot prove where drug later went.",
    "id": 108
  },
  {
    "domain": "guidance",
    "chapter": 11,
    "question": "A change in direction is needed deep in the tissue during a shoulder injection; what is the safest technique?",
    "options": {
      "A": "Lever the needle sideways at depth while keeping the tip in contact with tissue.",
      "B": "Withdraw the needle close to the skin and redirect along the new planned path.",
      "C": "Bend the shaft slightly with forceps and continue advancing toward the target.",
      "D": "Rotate the syringe rapidly while pushing harder to steer the tip through fascia."
    },
    "answer": "B",
    "explanation": "Withdrawing and redirecting avoids cutting tissue and reduces the risk of breakage. Levering a deep needle can injure structures and fracture it. Deliberately bending a needle weakens it. Twisting and forcing does not give controlled steering.",
    "id": 109
  },
  {
    "domain": "guidance",
    "chapter": 11,
    "question": "What is the main benefit of a large 30 mL syringe over a 3 mL syringe during aspiration?",
    "options": {
      "A": "It provides finer control of plunger pressure for injecting into a small finger joint.",
      "B": "It generates less suction, which keeps synovium off the bevel and so drains faster.",
      "C": "It reduces infection risk because a larger closed barrel keeps the aspirate from being exposed.",
      "D": "It gives more suction and capacity for draining a large effusion in one attachment."
    },
    "answer": "D",
    "explanation": "Larger syringes create more negative volume and hold more fluid. Fine control for small joints favors small syringes. A heavy syringe can actually pull the needle out of position. Syringe size does not determine sterility.",
    "id": 110
  },
  {
    "domain": "guidance",
    "chapter": 12,
    "question": "A 72-year-old with diabetes has a hot knee for 2 days; before antibiotics, which step is most important?",
    "options": {
      "A": "Start an oral antibiotic immediately for presumed cellulitis and arrange knee aspiration later in the week.",
      "B": "Order a serum uric acid level today and treat as gout with colchicine if it is elevated.",
      "C": "Obtain an MRI next week and withhold aspiration until the swelling has settled.",
      "D": "Aspirate the joint and send cell count, crystals, Gram stain and culture, with blood cultures."
    },
    "answer": "D",
    "explanation": "Sampling before antibiotics preserves the diagnosis in a suspected septic joint. Oral antibiotics first can sterilize the fluid and undertreat infection. Serum urate does not rule in or out gout during an attack and ignores infection. Waiting for imaging delays emergency care.",
    "id": 111
  },
  {
    "domain": "guidance",
    "chapter": 12,
    "question": "Synovial fluid from a swollen knee shows needle-shaped crystals that appear yellow when parallel to the compensator axis; what are they?",
    "options": {
      "A": "Calcium pyrophosphate crystals, which are weakly positively birefringent, rhomboid and linked to chondrocalcinosis.",
      "B": "Monosodium urate crystals, which are strongly negatively birefringent and cause gout.",
      "C": "Cholesterol crystals, which appear as large flat notched plates in long-standing chronic effusions.",
      "D": "Corticosteroid particles, which are irregular and follow a recent therapeutic injection."
    },
    "answer": "B",
    "explanation": "Needle-like, negatively birefringent crystals that are yellow parallel to the slow axis are urate. Pyrophosphate crystals are rhomboid and blue when parallel. Cholesterol appears as flat notched plates. Steroid particles are irregular and linked to a recent injection rather than this pattern.",
    "id": 112
  },
  {
    "domain": "guidance",
    "chapter": 12,
    "question": "A knee aspirate contains 35,000 white cells per microliter with 80% neutrophils in an immunosuppressed man; what follows?",
    "options": {
      "A": "Exclude infection since the count is below 50,000, and discharge with analgesics.",
      "B": "Diagnose an osteoarthritis flare because the fluid count is below the usual septic threshold.",
      "C": "Treat as possible septic arthritis with cultures, antibiotics and orthopedic consultation now.",
      "D": "Repeat the aspiration in 3 weeks and start no treatment until the count rises."
    },
    "answer": "C",
    "explanation": "Infection can occur with counts well below 50,000, particularly with immunosuppression, so clinical concern drives treatment. No cutoff excludes infection. Osteoarthritis typically yields under 2,000. Waiting weeks risks destruction of the joint.",
    "id": 113
  },
  {
    "domain": "guidance",
    "chapter": 12,
    "question": "Fluid from a knee after a fall is bloody with floating fat droplets; which interpretation is most appropriate?",
    "options": {
      "A": "An intra-articular fracture is likely, so obtain imaging to define it before further action.",
      "B": "The droplets are lipid from a chronic degenerative effusion, so routine follow-up is enough.",
      "C": "This is typical of gout, so start urate-lowering therapy without imaging.",
      "D": "It indicates septic arthritis caused by skin organisms carried into the joint by the aspirating needle."
    },
    "answer": "A",
    "explanation": "Lipohemarthrosis indicates marrow fat entering the joint through a fracture. Skin oil would not explain bloody fluid with droplets after trauma. Gout does not produce fatty blood. Needle-borne sepsis would not appear at the time of aspiration.",
    "id": 114
  },
  {
    "domain": "guidance",
    "chapter": 12,
    "question": "Which container choice should be avoided for crystal analysis because it can create misleading artifacts?",
    "options": {
      "A": "A plain sterile container, which preserves native fluid for crystal examination.",
      "B": "A sodium heparin tube, which many laboratories accept for cell counting.",
      "C": "A sterile syringe capped and sent promptly to the laboratory for immediate reading.",
      "D": "A lithium heparin tube, which can form material that mimics crystals on microscopy."
    },
    "answer": "D",
    "explanation": "Lithium heparin and powdered EDTA can introduce artifacts on polarized microscopy. A plain sterile container, sodium heparin and a promptly delivered capped syringe are accepted ways to preserve specimens.",
    "id": 115
  },
  {
    "domain": "guidance",
    "chapter": 12,
    "question": "A young adult has migratory arthralgia, tenosynovitis and pustules; synovial culture is negative. What test helps most?",
    "options": {
      "A": "Nucleic acid testing for gonorrhea from urogenital, rectal and throat sites.",
      "B": "Serum urate level and radiographs of the knee, because together they confirm gonococcal joint infection.",
      "C": "A second knee culture after 2 weeks without sampling other body sites.",
      "D": "Rheumatoid factor alone, because a positive value excludes infection."
    },
    "answer": "A",
    "explanation": "Disseminated gonococcal infection often has sterile joint fluid, and mucosal nucleic acid tests have high yield. Urate concerns gout. Delayed repeat joint culture misses mucosal sources. Rheumatoid factor does not exclude infection.",
    "id": 116
  },
  {
    "domain": "guidance",
    "chapter": 12,
    "question": "A patient with a knee arthroplasty presents with a warm, swollen knee; what is the best next step?",
    "options": {
      "A": "Aspirate in the office and regard the joint as sterile if the count is below 50,000 cells.",
      "B": "Inject a corticosteroid into the prosthetic joint and reassess in 6 weeks.",
      "C": "Coordinate aspiration with orthopedics, since infection thresholds differ for implanted joints.",
      "D": "Start a month of oral antibiotics empirically and defer any sampling."
    },
    "answer": "C",
    "explanation": "Prosthetic joint infection is diagnosed with lower thresholds and specialist handling, so coordination is needed. Using the native joint cutoff misses infections. Steroid into an implant is contraindicated here. Empiric antibiotics before sampling obscure the organism.",
    "id": 117
  },
  {
    "domain": "guidance",
    "chapter": 12,
    "question": "A gout patient with fever has urate crystals and 80,000 white cells in the joint fluid; which action is correct?",
    "options": {
      "A": "Treat as gout with colchicine, since urate crystals make infection in that joint very unlikely.",
      "B": "Discharge with colchicine and close the case if the initial Gram stain shows no organisms.",
      "C": "Inject a corticosteroid now because crystals confirm a sterile inflammatory joint.",
      "D": "Admit and treat for possible coexisting infection while awaiting culture results."
    },
    "answer": "D",
    "explanation": "Gout and septic arthritis can coexist, and fever with a high count demands treatment until cultures are reported. Crystals do not exclude bacteria. A negative Gram stain has limited sensitivity. Corticosteroid into an infected joint can cause major harm.",
    "id": 118
  },
  {
    "domain": "guidance",
    "chapter": 12,
    "question": "A 40-year-old has calcium pyrophosphate disease in the knee; which additional testing is most appropriate?",
    "options": {
      "A": "Evaluate calcium, magnesium, iron studies and parathyroid function for a secondary cause.",
      "B": "Order serum urate, since pyrophosphate disease and gout share one underlying cause.",
      "C": "Obtain no further testing, since this crystal arthritis in younger adults is usually a primary disorder.",
      "D": "Order an HLA-B27 test and spine radiographs, which confirm calcium pyrophosphate deposition disease."
    },
    "answer": "A",
    "explanation": "Early onset disease raises concern for hemochromatosis, hyperparathyroidism and magnesium or phosphate disorders, which are evaluated with these tests. Urate does not test those causes. Young onset warrants a search rather than assuming primary disease. HLA-B27 relates to spondyloarthritis.",
    "id": 119
  },
  {
    "domain": "guidance",
    "chapter": 12,
    "question": "A clinician obtains only a few drops from a joint where infection is possible; how should the sample be used?",
    "options": {
      "A": "Use all of it for synovial glucose and protein, which reliably separate joint infection from acute gout.",
      "B": "Send it for culture first, then crystal examination and cell count if fluid remains.",
      "C": "Discard the sample because too little fluid cannot yield any useful result.",
      "D": "Use it for serum protein testing and repeat aspiration after the fever resolves."
    },
    "answer": "B",
    "explanation": "Culture answers the urgent question when infection is possible, and even a drop can serve crystals. Synovial glucose is not reliable for this distinction. Small samples are valuable and should not be discarded. Waiting for fever to resolve delays diagnosis.",
    "id": 120
  },
  {
    "domain": "upper_extremity",
    "chapter": 13,
    "question": "A 66-year-old with gradual shoulder pain has painful, equal loss of active and passive external rotation and radiographs showing glenohumeral narrowing; which structure is the main pain source?",
    "options": {
      "A": "Subacromial bursa overlying an intact and normally gliding rotator cuff",
      "B": "Acromioclavicular joint with isolated degeneration of the distal clavicle",
      "C": "Glenohumeral joint with osteoarthritis causing loss of passive rotation",
      "D": "Long head of the biceps tendon within the bicipital groove"
    },
    "answer": "C",
    "explanation": "Equal active and passive loss of external rotation with joint space narrowing identifies the glenohumeral joint. Subacromial bursitis and cuff disease typically preserve passive motion. Acromioclavicular degeneration causes focal pain at the top of the shoulder with cross-body adduction and does not block external rotation. Biceps tendinopathy causes anterior groove tenderness without a global capsular restriction.",
    "id": 121
  },
  {
    "domain": "upper_extremity",
    "chapter": 13,
    "question": "During ultrasound-guided posterior glenohumeral injection, color Doppler shows pulsation just medial to the glenoid rim; which structures travel there and must be avoided?",
    "options": {
      "A": "Suprascapular nerve and vessels passing through the spinoglenoid notch",
      "B": "Axillary artery and brachial plexus cords passing medial to the coracoid",
      "C": "Ascending branch of the anterior circumflex artery beside the bicipital groove",
      "D": "Thoracoacromial artery and cephalic vein within the deltopectoral groove"
    },
    "answer": "A",
    "explanation": "The suprascapular nerve and accompanying vessels lie in the spinoglenoid notch, medial to the posterior glenoid, so the needle stays lateral to it. The axillary artery and plexus are anterior and medial to the coracoid. The ascending circumflex branch runs beside the bicipital groove anteriorly. The thoracoacromial artery and cephalic vein are anterior structures, not posterior ones.",
    "id": 122
  },
  {
    "domain": "upper_extremity",
    "chapter": 13,
    "question": "A 72-year-old scheduled for reverse shoulder arthroplasty in 5 weeks asks for a corticosteroid injection to manage pain until surgery; what is the best response?",
    "options": {
      "A": "Inject 80 mg triamcinolone now so that relief lasts until the operation",
      "B": "Inject into the subacromial space, which carries no surgical infection concern",
      "C": "Inject half the usual dose today and keep the planned surgery date",
      "D": "Decline for now, contact the surgeon, and offer non-injection pain measures"
    },
    "answer": "D",
    "explanation": "Corticosteroid shortly before arthroplasty is associated with higher prosthetic joint infection risk, and many surgeons require about 3 months, so discussion and other analgesia are appropriate. A large dose increases the concern. Subacromial injection still places steroid in the operative field, which often communicates with the joint. A reduced dose does not remove the risk, and concealing it endangers the patient.",
    "id": 123
  },
  {
    "domain": "upper_extremity",
    "chapter": 13,
    "question": "A 45-year-old with focal pain at the top of the shoulder and positive cross-body adduction needs a diagnostic acromioclavicular injection; which volume plan is most appropriate?",
    "options": {
      "A": "Total of 6 mL to distend the capsule and surrounding soft tissues",
      "B": "Total of 0.5 mL to 1 mL, stopping when resistance to flow rises",
      "C": "Total of 4 mL to reach both the joint and the subacromial space",
      "D": "Total of 10 mL of dilute anesthetic injected under firm pressure"
    },
    "answer": "B",
    "explanation": "The acromioclavicular joint holds only about 1 mL to 2 mL, so a small volume with attention to resistance is appropriate and keeps the test specific. Volumes of 4 mL, 6 mL or 10 mL overfill and rupture the capsule, spread anesthetic into neighboring tissues and destroy the diagnostic value, while forceful pressure adds pain and leaks drug into subcutaneous fat.",
    "id": 124
  },
  {
    "domain": "upper_extremity",
    "chapter": 13,
    "question": "A 58-year-old taking apixaban for atrial fibrillation requests a glenohumeral injection for osteoarthritis; renal function is normal and there is no bleeding history; what should you do?",
    "options": {
      "A": "Proceed without stopping apixaban, using a fine needle and firm pressure",
      "B": "Hold apixaban for 5 days and bridge with therapeutic low-molecular-weight heparin",
      "C": "Hold apixaban for 48 hours and recheck coagulation times before injecting",
      "D": "Refer for injection under anesthesia after stopping apixaban for 1 week"
    },
    "answer": "A",
    "explanation": "Peripheral joint injection is a low-bleeding-risk procedure and anticoagulants are usually continued, so proceeding with careful technique is appropriate. Stopping and bridging adds bleeding and thrombotic risk without benefit. Routine coagulation tests do not guide apixaban management for this procedure. Referral for anesthesia with a week-long interruption exposes the patient to stroke for a minor procedure.",
    "id": 125
  },
  {
    "domain": "upper_extremity",
    "chapter": 13,
    "question": "A 51-year-old with diabetes has a hot shoulder, temperature 38.6 degrees Celsius and pain with any motion; what is the best next step?",
    "options": {
      "A": "Inject triamcinolone and lidocaine today and reassess in 1 week",
      "B": "Start oral antibiotics and schedule physical therapy for the following week",
      "C": "Obtain urgent image-guided aspiration with culture and involve orthopedics",
      "D": "Order outpatient MRI and prescribe an NSAID while awaiting the results"
    },
    "answer": "C",
    "explanation": "Fever with a painful, immobile shoulder in a person with diabetes suggests septic arthritis, which requires prompt aspiration before antibiotics when stable and surgical involvement. Corticosteroid would worsen infection. Oral antibiotics without fluid obscure the diagnosis and are inadequate for a septic joint. Waiting for outpatient imaging with an NSAID delays treatment while cartilage is destroyed.",
    "id": 126
  },
  {
    "domain": "upper_extremity",
    "chapter": 13,
    "question": "During landmark anterior glenohumeral injection, you want to protect the brachial plexus and axillary vessels; where should the needle stay relative to the coracoid process?",
    "options": {
      "A": "Medial to the coracoid and directed toward the axillary fold below",
      "B": "Lateral to the coracoid and directed posteriorly toward the joint line",
      "C": "Superior to the clavicle and directed downward behind the coracoid",
      "D": "Medial and deep to the coracoid with a slight inferior angle"
    },
    "answer": "B",
    "explanation": "Entry just lateral to the coracoid with a posterior direction reaches the joint while staying away from the neurovascular bundle. Paths medial or deep to the coracoid lead toward the plexus and axillary vessels, whether angled toward the axillary fold or inferiorly. An approach from above the clavicle risks the plexus and the lung apex.",
    "id": 127
  },
  {
    "domain": "upper_extremity",
    "chapter": 13,
    "question": "A 74-year-old former weightlifter has a soft swelling above the acromioclavicular joint that refills after aspiration, with weak external rotation and elevation; what is the most likely explanation?",
    "options": {
      "A": "Isolated gouty tophus limited to the acromioclavicular joint capsule",
      "B": "Benign lipoma of the deltoid with incidental weakness from disuse",
      "C": "Subcutaneous fat necrosis following a previous corticosteroid injection",
      "D": "Glenohumeral fluid tracking upward through a large rotator cuff tear"
    },
    "answer": "D",
    "explanation": "A refilling cyst over the joint with cuff weakness suggests a geyser phenomenon, where joint fluid escapes through a massive cuff tear and the acromioclavicular capsule, so cuff evaluation and referral are needed. A tophus is firm and does not explain weakness. A lipoma does not yield fluid that refills. Fat necrosis produces a depression or firm nodule rather than a refilling fluid collection.",
    "id": 128
  },
  {
    "domain": "upper_extremity",
    "chapter": 13,
    "question": "After a glenohumeral injection with 40 mg triamcinolone, a patient with type 2 diabetes asks what to expect; which counseling is most accurate?",
    "options": {
      "A": "Glucose is unlikely to change because the drug largely stays inside the joint",
      "B": "Glucose typically falls for several days, so reduce insulin doses beforehand",
      "C": "Glucose may rise for about 24 to 72 hours, so check it more often",
      "D": "Glucose tends to rise after about 2 weeks, so testing can wait until follow-up"
    },
    "answer": "C",
    "explanation": "Systemic absorption of injected corticosteroid commonly raises glucose for one to three days, occasionally longer, so more frequent checks and an agreed plan are sensible. The drug is not confined to the joint. It raises rather than lowers glucose, so preemptive insulin reduction is dangerous. The effect begins within hours, not after two weeks.",
    "id": 129
  },
  {
    "domain": "upper_extremity",
    "chapter": 14,
    "question": "A 47-year-old roofer fell onto an outstretched hand 10 days ago and now cannot actively elevate the arm, although passive motion is full; what is best?",
    "options": {
      "A": "Give a subacromial corticosteroid injection and reassess in 3 months",
      "B": "Obtain radiographs and cuff imaging and refer promptly for surgical evaluation",
      "C": "Immobilize in a sling for 6 weeks before ordering any further studies",
      "D": "Start a home strengthening program and schedule follow-up in 4 months"
    },
    "answer": "B",
    "explanation": "Traumatic loss of active elevation with preserved passive motion suggests an acute full-thickness tear, where early imaging and surgical review protect repair options. Corticosteroid can impair tendon healing and delays care. Prolonged sling use risks stiffness and allows retraction. A home program with distant follow-up lets the tendon retract and the muscle degenerate before anyone looks.",
    "id": 130
  },
  {
    "domain": "upper_extremity",
    "chapter": 14,
    "question": "A 56-year-old with lateral arm pain cannot abduct past 80 degrees; 8 minutes after subacromial lidocaine, abduction reaches 160 degrees with normal strength; what does this suggest?",
    "options": {
      "A": "A massive retracted rotator cuff tear with loss of the force couple",
      "B": "Adhesive capsulitis with global contracture of the glenohumeral capsule",
      "C": "A C5 radiculopathy causing true neurogenic weakness of shoulder abduction",
      "D": "Pain inhibition from subacromial disease with a functionally intact cuff"
    },
    "answer": "D",
    "explanation": "Restoration of motion and strength after anesthetic indicates that pain, not structural failure, limited the arm. A massive tear would leave weakness despite analgesia. Adhesive capsulitis restricts passive motion and would not resolve with bursal anesthetic. A cervical root lesion produces weakness that local anesthetic in the shoulder cannot reverse.",
    "id": 131
  },
  {
    "domain": "upper_extremity",
    "chapter": 14,
    "question": "During ultrasound-guided bursal injection, the first 0.5 mL makes the supraspinatus swell and darken, and resistance is high; what should you do?",
    "options": {
      "A": "Withdraw the tip into the bursal plane and confirm free spread before injecting",
      "B": "Continue slowly, since intratendinous delivery places the drug where disease is",
      "C": "Switch to a larger needle and increase plunger pressure to overcome resistance",
      "D": "Add more corticosteroid to the syringe to treat the tendon at the same visit"
    },
    "answer": "A",
    "explanation": "Swelling and resistance show an intratendinous tip, so it must be repositioned between the peribursal fat lines and flow confirmed. Injecting corticosteroid into tendon weakens collagen and risks rupture. A larger needle and more pressure increase tendon injury. Raising the steroid dose compounds the harm and does nothing to correct the position.",
    "id": 132
  },
  {
    "domain": "upper_extremity",
    "chapter": 14,
    "question": "A 61-year-old with type 2 diabetes and cuff tendinopathy needs a subacromial injection to begin therapy; which dosing choice is most reasonable?",
    "options": {
      "A": "Use 80 mg methylprednisolone so that one injection covers a full year",
      "B": "Use 40 mg triamcinolone and repeat every 4 weeks until pain resolves",
      "C": "Use 20 mg triamcinolone with lidocaine and give a glucose monitoring plan",
      "D": "Inject corticosteroid directly into the tendon to lower systemic absorption"
    },
    "answer": "C",
    "explanation": "Lower doses generally perform similarly to higher ones and reduce glycemic effect, so 20 mg with monitoring is sensible. A very large dose does not last a year and raises glucose more. Monthly repetition endangers the tendon. Intratendinous corticosteroid damages collagen and is not a way to reduce systemic exposure safely.",
    "id": 133
  },
  {
    "domain": "upper_extremity",
    "chapter": 14,
    "question": "A patient asks how subacromial corticosteroid compares with exercise for rotator cuff related pain over the coming year; which statement is most accurate?",
    "options": {
      "A": "Injection gives lasting relief beyond 12 months and makes exercise unnecessary",
      "B": "Injection has no measurable short-term effect compared with anesthetic alone",
      "C": "Exercise should be delayed for 3 months after injection to protect tendons",
      "D": "Injection helps mainly in the short term, while exercise gives more durable benefit"
    },
    "answer": "D",
    "explanation": "Corticosteroid improves pain for weeks with benefit fading by several months, whereas structured exercise has the more durable support. Claiming lasting relief overstates the evidence. Saying there is no short-term effect understates it. Delaying exercise for months wastes the pain-free window that the injection was meant to open.",
    "id": 134
  },
  {
    "domain": "upper_extremity",
    "chapter": 14,
    "question": "During a suprascapular nerve block in the supraspinous fossa, which complication should the operator specifically guard against by keeping the needle tip visible?",
    "options": {
      "A": "Axillary nerve palsy from needle entry into the quadrilateral space",
      "B": "Pneumothorax from advancing toward the pleura near the suprascapular notch",
      "C": "Radial nerve injury from anesthetic tracking down the spiral groove",
      "D": "Carotid puncture from passing anteriorly through the sternocleidomastoid muscle"
    },
    "answer": "B",
    "explanation": "The pleura lies near the path to the notch, so visualizing the tip and targeting the fossa floor guards against pneumothorax. The quadrilateral space is far inferior and lateral. The spiral groove is in the mid-arm, well away from the block. The carotid sheath is in the neck and is not on a route through the supraspinous fossa.",
    "id": 135
  },
  {
    "domain": "upper_extremity",
    "chapter": 14,
    "question": "An ultrasound of the supraspinatus shows a dark patch at the insertion that disappears when the probe is rocked to be perpendicular to fibers; what is it?",
    "options": {
      "A": "Anisotropy, an artifact caused by the angle of the beam to tendon fibers",
      "B": "A full-thickness tear filled with fluid communicating with the bursa",
      "C": "A calcific deposit casting posterior acoustic shadow within the tendon",
      "D": "An intratendinous abscess that needs urgent aspiration and antibiotic therapy"
    },
    "answer": "A",
    "explanation": "A dark area that vanishes with probe angle is anisotropy. A true tear persists despite rocking and may fill with fluid. Calcium appears bright, often with shadowing, rather than as a disappearing dark patch. An abscess would not resolve with probe angle and would come with clinical signs of infection.",
    "id": 136
  },
  {
    "domain": "upper_extremity",
    "chapter": 14,
    "question": "A 70-year-old on warfarin with a stable therapeutic INR requests a subacromial injection for painful tendinopathy; which plan is most appropriate?",
    "options": {
      "A": "Stop warfarin for 5 days and give vitamin K the morning of injection",
      "B": "Bridge with therapeutic enoxaparin while warfarin is held for 1 week",
      "C": "Proceed on warfarin with a small-gauge needle, pressure and bruising advice",
      "D": "Decline all shoulder injections for any patient receiving anticoagulant therapy"
    },
    "answer": "C",
    "explanation": "Subacromial injection carries low bleeding risk, and continuing a therapeutic anticoagulant with careful technique is appropriate. Holding warfarin and giving vitamin K creates thrombotic risk and complicates reanticoagulation. Bridging adds bleeding without benefit. A blanket refusal denies reasonable care to patients whose risk from the needle is small.",
    "id": 137
  },
  {
    "domain": "upper_extremity",
    "chapter": 14,
    "question": "Two subacromial injections in 6 months each gave only 2 weeks of relief in a 53-year-old with persistent weakness; what is the best next step?",
    "options": {
      "A": "Give a third injection now using double the previous corticosteroid dose",
      "B": "Schedule monthly injections to maintain relief through the working season",
      "C": "Reassure that brief relief is expected and discharge with no further plan",
      "D": "Reassess the diagnosis, obtain cuff imaging and refer to orthopedics"
    },
    "answer": "D",
    "explanation": "Short relief with persistent weakness suggests a structural tear or another diagnosis, so imaging and specialist review are needed. A double-dose third injection and a monthly schedule raise the risk of tendon damage and rarely help after two failures. Discharge with reassurance misses a potentially repairable lesion and leaves function declining.",
    "id": 138
  },
  {
    "domain": "upper_extremity",
    "chapter": 15,
    "question": "A 68-year-old felt a pop while lifting a bag and now has a painless bulge in the lower arm with preserved function; what is the best approach?",
    "options": {
      "A": "Arrange emergency surgical repair of the long head within 24 hours",
      "B": "Inject corticosteroid into the bicipital groove to shrink the bulge",
      "C": "Immobilize the elbow and shoulder in a cast for 8 weeks to allow the retracted tendon to heal",
      "D": "Explain proximal rupture, manage without surgery and restore strength with exercise"
    },
    "answer": "D",
    "explanation": "Rupture of the long head in an older adult with preserved function is usually treated without surgery because the short head maintains most strength. Emergency repair is not indicated. Corticosteroid does nothing for a ruptured, retracted tendon and adds risk. A long cast produces elbow and shoulder stiffness and does not reattach the tendon.",
    "id": 139
  },
  {
    "domain": "upper_extremity",
    "chapter": 15,
    "question": "During a biceps sheath injection, color Doppler shows a small artery alongside the groove; which vessel should the needle path avoid?",
    "options": {
      "A": "Suprascapular artery running through the spinoglenoid notch behind the shoulder",
      "B": "Ascending branch of the anterior circumflex humeral artery beside the groove",
      "C": "Posterior circumflex humeral artery travelling through the quadrilateral space",
      "D": "Deep brachial artery passing with the radial nerve in the spiral groove"
    },
    "answer": "B",
    "explanation": "The ascending branch of the anterior circumflex humeral artery commonly runs beside the bicipital groove, so it is identified with Doppler and avoided. The suprascapular artery is posterior. The posterior circumflex humeral artery is in the quadrilateral space behind and below. The deep brachial artery lies far distal in the arm.",
    "id": 140
  },
  {
    "domain": "upper_extremity",
    "chapter": 15,
    "question": "A 44-year-old has sudden severe shoulder pain without fever, and radiographs show a faint, fluffy supraspinatus calcification; which phase is most likely?",
    "options": {
      "A": "Precalcific change of tendon into fibrocartilage with no visible mineral deposit",
      "B": "Formative phase with firm chalky material and little active cellular response",
      "C": "Resorptive phase with soft material, inflammation and intense acute pain",
      "D": "Postcalcific remodeling with a mature scar and complete disappearance of symptoms"
    },
    "answer": "C",
    "explanation": "A faint, poorly defined deposit with abrupt severe pain fits resorption, when the material softens and the body is clearing it. The precalcific phase has no visible deposit. The formative phase typically shows a dense, sharp deposit with milder symptoms. Postcalcific remodeling follows clearance and is usually associated with improving, not acute, pain.",
    "id": 141
  },
  {
    "domain": "upper_extremity",
    "chapter": 15,
    "question": "A 52-year-old with an acutely painful calcific shoulder wants relief today and prefers no lavage; which plan is most appropriate?",
    "options": {
      "A": "Subacromial corticosteroid with anesthetic, analgesia, brief sling and early gentle motion",
      "B": "Strict sling immobilization for 6 weeks and no exercise until pain has resolved",
      "C": "Shockwave therapy at high energy today, without any medication for pain",
      "D": "Long-term oral opioids with repeat radiographs every week until calcium disappears"
    },
    "answer": "A",
    "explanation": "A bursal injection with simple analgesia and early motion often settles an acute attack, which tends to improve as the deposit resorbs. Prolonged immobilization invites frozen shoulder. Emergency open surgery is unnecessary for calcium. Long-term opioids and weekly films add harm and cost without changing the course.",
    "id": 142
  },
  {
    "domain": "upper_extremity",
    "chapter": 15,
    "question": "A 49-year-old with 10 months of symptoms asks whether barbotage will cure her; what is the most accurate answer?",
    "options": {
      "A": "It removes the deposit completely in most patients and so predicts full relief",
      "B": "It may help selected patients, but sham-controlled evidence shows uncertain added benefit",
      "C": "It helps mainly hard, dense deposits, where most of the material can be aspirated",
      "D": "It is contraindicated whenever calcium is visible on plain radiographs"
    },
    "answer": "B",
    "explanation": "A recent sham-controlled trial questioned the added benefit of lavage, so it should be offered with honest uncertainty. Claiming near-universal cure overstates the evidence. The procedure is performed with ultrasound guidance, not blindly. Visible calcium is the reason to consider it rather than a contraindication.",
    "id": 143
  },
  {
    "domain": "upper_extremity",
    "chapter": 15,
    "question": "While performing barbotage, thick yellow purulent fluid returns instead of chalky material; what is the correct next action?",
    "options": {
      "A": "Continue lavage until clear and finish with the planned corticosteroid injection",
      "B": "Inject a larger corticosteroid dose to control the unexpected inflammation",
      "C": "Flush the cavity with antibiotic solution, finish the planned lavage and arrange a routine review in two weeks",
      "D": "Stop, withhold corticosteroid, send fluid for culture and arrange urgent evaluation"
    },
    "answer": "D",
    "explanation": "Purulent fluid suggests infection, so the procedure stops, no steroid is given, samples go for Gram stain and culture and urgent care is arranged. Continuing and injecting steroid could spread and mask infection. Increasing the dose is dangerous. Local antibiotic flushing without diagnosis or follow-up is inadequate treatment for a possible septic bursa or joint.",
    "id": 144
  },
  {
    "domain": "upper_extremity",
    "chapter": 15,
    "question": "A sheath injection is planned, but ultrasound shows an empty bicipital groove and the tendon lying medially over the lesser tuberosity; what does this suggest?",
    "options": {
      "A": "Biceps instability, often with a subscapularis tear, warranting surgical evaluation",
      "B": "Normal anatomic variation that needs no examination of the rotator cuff",
      "C": "Calcific tendinopathy in the resorptive phase with migration of crystals into the bone of the tuberosity",
      "D": "Adhesive capsulitis with contraction of the axillary recess of the capsule"
    },
    "answer": "A",
    "explanation": "Medial displacement of the tendon implies failure of the stabilizing sling, commonly with subscapularis injury, so assessment and surgical advice are appropriate. It is not a harmless variant. Calcific disease produces bright deposits within a tendon rather than an empty groove. Adhesive capsulitis causes capsular stiffness and does not displace the biceps.",
    "id": 145
  },
  {
    "domain": "upper_extremity",
    "chapter": 15,
    "question": "After barbotage a patient has worsening pain on day 5, temperature 38.4 degrees Celsius and a warm shoulder; what should happen next?",
    "options": {
      "A": "Reassure that rising pain is the expected course after lavage and continue scheduled ice and acetaminophen",
      "B": "Schedule shockwave therapy to break up any remaining calcium fragments",
      "C": "Examine urgently, obtain blood tests and aspirate under ultrasound for culture",
      "D": "Give a second bursal corticosteroid injection and recheck in 2 weeks"
    },
    "answer": "C",
    "explanation": "Fever with escalating pain after the first few days suggests septic bursitis or arthritis, which needs urgent assessment and aspiration. Expected post-lavage soreness should be improving by then and does not cause fever. Shockwave therapy and another steroid injection would delay diagnosis, and steroid would worsen infection.",
    "id": 146
  },
  {
    "domain": "upper_extremity",
    "chapter": 15,
    "question": "For a biceps sheath injection under ultrasound, which finding confirms correct needle placement before the full dose is given?",
    "options": {
      "A": "Gradual swelling and darkening of the tendon fibers as the test volume enters",
      "B": "A ring of anechoic fluid spreading around an unchanged tendon within the sheath",
      "C": "A pocket of fluid collecting within the deltoid muscle just superficial to the transverse humeral ligament",
      "D": "Firm resistance on the plunger while the tip touches the bright tendon surface"
    },
    "answer": "B",
    "explanation": "Correct sheath placement produces free spread around the tendon without changing its shape. Tendon swelling means intratendinous injection. Fluid in the deltoid shows the tip is too superficial. High resistance with the tip on the tendon suggests it is against or within fibers and needs repositioning before any corticosteroid is given.",
    "id": 147
  },
  {
    "domain": "upper_extremity",
    "chapter": 16,
    "question": "A 55-year-old with diabetes has 3 months of night pain and passive external rotation of 20 degrees; radiographs are normal; what is the best next step?",
    "options": {
      "A": "Offer a guided intra-articular corticosteroid injection with gentle exercise",
      "B": "Order urgent arthroscopic capsular release now, before capsular stiffness becomes fully established",
      "C": "Immobilize the arm in a sling for 4 weeks to settle the inflamed capsule",
      "D": "Inject the subacromial space monthly until external rotation returns to normal"
    },
    "answer": "A",
    "explanation": "Early intra-articular corticosteroid with gentle exercise gives the best-supported short-term benefit in painful-stage capsulitis, with glucose planning. Surgery is premature at 3 months. Immobilization accelerates stiffness. Repeated subacromial injections treat the wrong compartment and add cumulative corticosteroid exposure without addressing the capsule.",
    "id": 148
  },
  {
    "domain": "upper_extremity",
    "chapter": 16,
    "question": "A 50-year-old presents after a seizure with a painful shoulder that will not externally rotate; an anteroposterior film looks nearly normal; what should be done next?",
    "options": {
      "A": "Diagnose adhesive capsulitis and begin a graded stretching program at home",
      "B": "Perform hydrodilatation the same day to restore external rotation of the joint",
      "C": "Obtain an axillary view to exclude a locked posterior shoulder dislocation",
      "D": "Inject the glenohumeral joint and review range of motion again in 6 weeks"
    },
    "answer": "C",
    "explanation": "Seizure with blocked external rotation raises posterior dislocation, which an axillary view reveals even when the frontal film appears normal. Calling it frozen shoulder and stretching or distending it would injure a dislocated joint. Injection does not reduce a dislocation and delays reduction, which becomes harder with time.",
    "id": 149
  },
  {
    "domain": "upper_extremity",
    "chapter": 16,
    "question": "Which examination finding best distinguishes adhesive capsulitis from rotator cuff tendinopathy in a patient with a painful shoulder?",
    "options": {
      "A": "Pain reproduced during active abduction between 70 and 120 degrees of elevation",
      "B": "Loss of passive rotation that matches the active loss",
      "C": "Tenderness on palpation of the greater tuberosity of the humerus laterally",
      "D": "A positive Hawkins-Kennedy maneuver with the shoulder flexed to 90 degrees"
    },
    "answer": "B",
    "explanation": "Capsular contracture restricts passive as well as active motion, particularly external rotation. A painful arc, greater tuberosity tenderness and a Hawkins-Kennedy sign are features of subacromial and cuff disease, where passive range is usually preserved, and they can occur in many painful shoulders without showing that the capsule is contracted.",
    "id": 150
  },
  {
    "domain": "upper_extremity",
    "chapter": 16,
    "question": "A patient with frozen shoulder asks how long recovery usually takes; which counseling is most accurate?",
    "options": {
      "A": "Most people regain full motion within 3 months once pain has been treated",
      "B": "Recovery requires surgery because the capsule does not loosen on its own",
      "C": "Pain and motion recover together, usually within 6 months, with no residual limits",
      "D": "Improvement is gradual, often over 1 to 3 years, and may be incomplete"
    },
    "answer": "D",
    "explanation": "The natural history spans many months to a few years, and some people retain mild restriction or pain. One injection does not restore motion within weeks for nearly everyone. Most recover substantially without surgery. Permanent unchanged symptoms without release is not the usual course, and early surgery is rarely needed.",
    "id": 151
  },
  {
    "domain": "upper_extremity",
    "chapter": 16,
    "question": "After 9 months of exercise and two guided injections, a 57-year-old remains severely stiff and asks about surgery; which statement fits current evidence?",
    "options": {
      "A": "Arthroscopic release is clearly superior to the alternatives and should be offered ahead of all other choices",
      "B": "Manipulation has no role and has been abandoned in all surgical practice",
      "C": "Manipulation, release and physiotherapy with injection give broadly similar outcomes",
      "D": "Further corticosteroid injections every month will avoid the need for referral"
    },
    "answer": "C",
    "explanation": "A large randomized trial found no clinically superior option among manipulation, arthroscopic release and structured physiotherapy with injection, so choice can follow preference and risk. Release is not clearly superior. Manipulation remains in use. Monthly corticosteroid adds harm without evidence that it prevents the need for specialist review.",
    "id": 152
  },
  {
    "domain": "upper_extremity",
    "chapter": 16,
    "question": "During hydrodilatation, a patient develops severe pain and resistance rises steeply at 18 mL; what is the most appropriate response?",
    "options": {
      "A": "Stop injecting, check comfort, and begin gentle motion afterward",
      "B": "Force the remaining 22 mL in quickly so that the capsule ruptures under pressure and releases",
      "C": "Switch to concentrated bupivacaine and continue at the same rate of delivery",
      "D": "Add more corticosteroid and continue until fluid fills the subacromial space"
    },
    "answer": "A",
    "explanation": "The volume tolerated varies, deliberate rupture is not required and stopping at a painful plateau is safe. Forcing fluid causes severe pain and soft tissue injury. Concentrated bupivacaine adds toxicity risk. Extra corticosteroid with continued distension toward the subacromial space increases harm and does not improve the capsule.",
    "id": 153
  },
  {
    "domain": "upper_extremity",
    "chapter": 16,
    "question": "Which patient is least appropriate for hydrodilatation today?",
    "options": {
      "A": "A 49-year-old with stiffness for 7 months despite therapy and one guided injection",
      "B": "A 61-year-old with painful restriction and normal radiographs after 5 months",
      "C": "A 52-year-old with diabetes, stable control and persisting loss of external rotation",
      "D": "A 58-year-old with fever, warm swollen shoulder and marked pain with rotation"
    },
    "answer": "D",
    "explanation": "Fever with a warm, swollen, painful shoulder suggests infection, which needs aspiration and treatment rather than distension with corticosteroid. The other patients have persistent restriction after conservative care or suitable clinical features, and diabetes with stable control is not a barrier when glucose is monitored.",
    "id": 154
  },
  {
    "domain": "upper_extremity",
    "chapter": 16,
    "question": "A 47-year-old with a first episode of frozen shoulder has not had glucose testing in years; which additional step is most useful?",
    "options": {
      "A": "Obtain a serum uric acid level as the main screen for the cause",
      "B": "Check hemoglobin A1c or fasting glucose to look for undiagnosed diabetes",
      "C": "Order rheumatoid factor and antinuclear antibody testing in every case",
      "D": "Obtain whole-body bone scintigraphy to screen for occult bone disease"
    },
    "answer": "B",
    "explanation": "Diabetes is strongly associated with frozen shoulder and is often undiagnosed, so glucose testing is useful. Uric acid does not identify the cause of capsular contracture. Autoimmune serology without features of inflammatory disease yields false positives. Bone scintigraphy is not a routine screen and adds radiation without a specific indication.",
    "id": 155
  },
  {
    "domain": "upper_extremity",
    "chapter": 16,
    "question": "A patient in the painful stage reports exercise pain that lasts into the following day; what advice is best?",
    "options": {
      "A": "Lower intensity so pain settles within hours and keep moving",
      "B": "Push harder into the stiffness to tear the adhesions before they mature",
      "C": "Stop all shoulder movement until the pain has disappeared for 1 month",
      "D": "Wear a sling and resume stretching after 6 weeks"
    },
    "answer": "A",
    "explanation": "Exercise in the painful stage should be gentle, with pain that subsides promptly, so reducing intensity while continuing movement is sensible. Forcing into stiffness inflames the capsule. Stopping movement or wearing a sling for weeks deepens contracture and prolongs recovery of both motion and function.",
    "id": 156
  },
  {
    "domain": "upper_extremity",
    "chapter": 17,
    "question": "A 46-year-old carpenter with 2 months of lateral elbow tendinopathy asks for a corticosteroid injection; which counseling is most accurate?",
    "options": {
      "A": "Injection gives a durable cure with lower recurrence rates than a supervised exercise program at 1 year",
      "B": "Injection gives little early relief but lowers the recurrence rate at 1 year",
      "C": "Injection helps early but often worsens outcomes at 6 to 12 months",
      "D": "Injection is required because the condition does not resolve without it"
    },
    "answer": "C",
    "explanation": "Trials show short-term relief followed by higher recurrence and poorer results at 6 to 12 months than waiting or physiotherapy. A durable cure with less recurrence is the reverse of the evidence. Short-term benefit is well documented, so saying there is none is wrong. Most cases improve within 1 to 2 years without any injection.",
    "id": 157
  },
  {
    "domain": "upper_extremity",
    "chapter": 17,
    "question": "You plan to aspirate an elbow with a suspected effusion; which entry site is safest and most commonly used?",
    "options": {
      "A": "Anterior antecubital fossa lateral to the biceps with the elbow fully extended",
      "B": "Posteromedial groove just behind the medial epicondyle with the elbow flexed",
      "C": "Directly through the common flexor origin on the medial side of the joint",
      "D": "Lateral soft spot of the flexed elbow between its bony points"
    },
    "answer": "D",
    "explanation": "The lateral soft spot triangle gives direct access to the joint away from major nerves. The antecubital fossa holds the median and radial nerve branches and brachial artery. The posteromedial groove houses the ulnar nerve. A path through the medial flexor origin risks the ulnar nerve and does not reach the joint well.",
    "id": 158
  },
  {
    "domain": "upper_extremity",
    "chapter": 17,
    "question": "A 58-year-old with diabetes has a warm, red, tender swelling over the olecranon with full elbow motion and temperature 38.1 degrees Celsius; what is the best next step?",
    "options": {
      "A": "Aspirate the bursa for culture, cell count and crystals before starting antibiotics",
      "B": "Inject 40 mg of triamcinolone into the bursa to control the inflammation",
      "C": "Apply a compression sleeve and arrange routine follow-up in 4 weeks",
      "D": "Start a graded eccentric strengthening program for the triceps tendon"
    },
    "answer": "A",
    "explanation": "Warmth, redness and fever suggest septic bursitis, so fluid should be sampled before antibiotics in a stable patient, then treatment started. Corticosteroid would worsen infection. Compression with distant review delays care in a patient with diabetes. Tendon loading does not address a probable infected bursa.",
    "id": 159
  },
  {
    "domain": "upper_extremity",
    "chapter": 17,
    "question": "Bursal fluid from a swollen elbow shows a white cell count of 3,500 per microliter; which statement is correct?",
    "options": {
      "A": "This count excludes infection because it is far below joint thresholds",
      "B": "Infection remains possible, as bursal counts run low",
      "C": "The count proves gout and no culture or crystal analysis is required",
      "D": "Any bursal count above zero confirms bacterial infection needing admission"
    },
    "answer": "B",
    "explanation": "Septic bursitis frequently has lower counts than septic arthritis, so culture and clinical features decide. Using joint thresholds to exclude infection misses cases. A count alone cannot diagnose gout, which needs crystal identification. Some cells are present in benign bursae, so a nonzero count does not by itself confirm infection.",
    "id": 160
  },
  {
    "domain": "upper_extremity",
    "chapter": 17,
    "question": "During ultrasound planning for a medial epicondyle injection, the ulnar nerve is seen sliding forward over the epicondyle with flexion; what should you do?",
    "options": {
      "A": "Extend the needle path behind the epicondyle after anesthetizing the skin",
      "B": "Fully flex the elbow to hold the nerve firmly in front of the target",
      "C": "Use a larger needle so that the nerve is pushed out of the way",
      "D": "Keep the nerve behind, stay anterior and watch it"
    },
    "answer": "D",
    "explanation": "A subluxating ulnar nerve should be kept back by positioning less flexed, with the needle kept in view and away from it. Anesthetic does not protect a nerve from needle trauma or injection. Full flexion brings the nerve forward into the path. A larger needle increases the harm if the nerve is struck.",
    "id": 161
  },
  {
    "domain": "upper_extremity",
    "chapter": 17,
    "question": "A 39-year-old reports deep lateral forearm ache 4 cm below the epicondyle with normal radiographs, worse with resisted supination; which diagnosis should be considered?",
    "options": {
      "A": "Cubital tunnel syndrome from compression of the ulnar nerve at the elbow",
      "B": "Olecranon bursitis with effusion tracking along the extensor compartment",
      "C": "Radial tunnel irritation of the posterior interosseous nerve",
      "D": "Median nerve entrapment at the carpal tunnel causing referred forearm pain"
    },
    "answer": "C",
    "explanation": "Deep pain a few centimeters distal to the lateral epicondyle with painful resisted supination fits radial tunnel syndrome. Cubital tunnel syndrome causes medial symptoms and little finger numbness. Olecranon bursitis swells posteriorly. Carpal tunnel syndrome produces hand numbness in the median distribution rather than focal lateral forearm pain.",
    "id": 162
  },
  {
    "domain": "upper_extremity",
    "chapter": 17,
    "question": "A 63-year-old on warfarin with an uninfected, mildly symptomatic olecranon bursa asks about treatment; which plan is best?",
    "options": {
      "A": "Stop warfarin, then inject high-dose corticosteroid into the bursa today",
      "B": "Pad the elbow, compress it, avoid leaning and review",
      "C": "Refer immediately for surgical removal of the bursa before any trial",
      "D": "Aspirate daily for 2 weeks and keep the elbow in a rigid cast"
    },
    "answer": "B",
    "explanation": "Most aseptic bursae settle with protection and compression, without needle or corticosteroid. Interrupting warfarin for a benign bursa adds thrombotic risk, and steroid adds infection and atrophy risk. Early bursectomy is premature. Daily aspiration increases infection risk, and casting stiffens the elbow.",
    "id": 163
  },
  {
    "domain": "upper_extremity",
    "chapter": 17,
    "question": "A 2-year-old stops using his arm after being lifted by the hand, holding it slightly flexed and pronated; what is the appropriate action?",
    "options": {
      "A": "Reduce the elbow by hyperpronation or supination-flexion after assessment",
      "B": "Inject the elbow joint with corticosteroid to relieve the child's pain",
      "C": "Aspirate the joint immediately to remove the blood causing the block",
      "D": "Apply a sling and review in 1 week without attempting any reduction"
    },
    "answer": "A",
    "explanation": "The history and posture are typical of radial head subluxation, reduced by hyperpronation or by supination with flexion once fracture is judged unlikely. Corticosteroid and aspiration are not indicated in a toddler with this injury. A long cast without reduction leaves the problem uncorrected and immobilizes the arm needlessly.",
    "id": 164
  },
  {
    "domain": "upper_extremity",
    "chapter": 17,
    "question": "After a fall, a 34-year-old has lateral elbow pain, limited extension and a visible posterior fat pad on the lateral radiograph; what does this suggest?",
    "options": {
      "A": "Chronic lateral tendinopathy that calls for a corticosteroid injection today",
      "B": "Septic arthritis of the elbow that requires immediate surgical washout",
      "C": "Gouty tophus within the olecranon bursa causing secondary joint stiffness",
      "D": "Effusion from a likely occult radial head fracture"
    },
    "answer": "D",
    "explanation": "A raised posterior fat pad after trauma indicates effusion, usually blood from an occult fracture, commonly of the radial head in adults. Tendinopathy does not lift the fat pad. Septic arthritis would follow infective features rather than a fall. A tophus in the bursa lies outside the joint and would not raise the pad.",
    "id": 165
  },
  {
    "domain": "upper_extremity",
    "chapter": 18,
    "question": "A 32-year-old who is 3 months postpartum has radial wrist pain when lifting her baby, with tenderness over the radial styloid; which tendons are involved?",
    "options": {
      "A": "Extensor carpi radialis longus and extensor carpi radialis brevis tendons",
      "B": "Extensor pollicis longus and extensor indicis proprius tendons at Lister tubercle",
      "C": "Flexor carpi radialis and flexor pollicis longus tendons at the wrist crease",
      "D": "Abductor pollicis longus and extensor pollicis brevis in the first compartment"
    },
    "answer": "D",
    "explanation": "De Quervain tenosynovitis affects the abductor pollicis longus and extensor pollicis brevis in the first dorsal compartment. The radial wrist extensors form the second compartment and are involved where intersection syndrome arises more proximally. The extensor pollicis longus and extensor indicis occupy the third and fourth compartments near Lister tubercle. The flexor carpi radialis and flexor pollicis longus lie palmar and do not produce styloid tenderness with this history.",
    "id": 166
  },
  {
    "domain": "upper_extremity",
    "chapter": 18,
    "question": "A 52-year-old with wrist osteoarthritis is scheduled for a landmark-guided radiocarpal injection; which entry point and needle direction are most appropriate?",
    "options": {
      "A": "Snuffbox floor beside the radial artery, directing the needle straight toward the ulna",
      "B": "About 1 cm distal to Lister tubercle, angled roughly 10 degrees proximally",
      "C": "Over the pisiform on the palmar side, angled 45 degrees toward the thumb base",
      "D": "Directly on Lister tubercle, angled distally until the needle contacts the scaphoid"
    },
    "answer": "B",
    "explanation": "The soft spot distal to Lister tubercle between the extensor pollicis longus and common digital extensors, with slight proximal angulation to match palmar tilt, is the standard entry. The snuffbox floor contains the radial artery. A palmar pisiform approach endangers the ulnar nerve and artery and reaches only the pisotriquetral joint. Entering on the tubercle strikes bone and risks the extensor pollicis longus, and distal angulation runs against the articular slope.",
    "id": 167
  },
  {
    "domain": "upper_extremity",
    "chapter": 18,
    "question": "A 41-year-old had no relief from a landmark injection for de Quervain disease, although tenderness is unchanged; what anatomic feature most likely explains failure?",
    "options": {
      "A": "A persistent median artery running through the first extensor compartment near the styloid",
      "B": "A communication between the first compartment and the radiocarpal joint draining the drug",
      "C": "A septum creating a separate extensor pollicis brevis tunnel that received no drug",
      "D": "A duplicated extensor pollicis longus tendon occupying the first compartment beside the abductor"
    },
    "answer": "C",
    "explanation": "A septum dividing the first compartment is common in this condition and leaves the extensor pollicis brevis subcompartment untreated after a single blind pass. A persistent median artery is a carpal tunnel variant and lies palmar. The compartment sheath does not normally communicate with the radiocarpal joint. The extensor pollicis longus belongs to the third compartment, while multiple slips of the abductor pollicis longus are the usual tendon variation here.",
    "id": 168
  },
  {
    "domain": "upper_extremity",
    "chapter": 18,
    "question": "A 29-year-old fell on an outstretched hand 2 weeks ago, has snuffbox tenderness and normal initial radiographs, and requests an injection; what is the best next step?",
    "options": {
      "A": "Thumb spica immobilization with repeat radiographs or advanced imaging of the scaphoid",
      "B": "First dorsal compartment corticosteroid injection with a splint for comfort over 2 weeks",
      "C": "Radiocarpal corticosteroid injection followed by early range-of-motion exercises and reassessment in 6 weeks",
      "D": "Oral NSAID therapy with unrestricted activity and clinical review if pain persists at 3 months"
    },
    "answer": "A",
    "explanation": "Snuffbox tenderness after a fall means a scaphoid fracture remains possible despite normal early films, so immobilization and repeat or cross-sectional imaging protect against nonunion. A compartment injection treats a tendon problem that the history does not support. A joint injection could mask the fracture and encourage loading. Unrestricted activity with a 3-month review allows displacement and delayed union to go unrecognized.",
    "id": 169
  },
  {
    "domain": "upper_extremity",
    "chapter": 18,
    "question": "A 76-year-old has an acutely hot swollen wrist with temperature 38.4 degrees Celsius; aspiration yields only 2 drops; what should be done with the fluid first?",
    "options": {
      "A": "Send it for glucose and protein measurement to separate inflammatory from infectious causes",
      "B": "Prioritize Gram stain and culture, then examine any remaining material for crystals",
      "C": "Discard it as inadequate and give empiric intra-articular corticosteroid for presumed pseudogout",
      "D": "Send it for uric acid concentration and rheumatoid factor before any antibiotic decision"
    },
    "answer": "B",
    "explanation": "With fever and tiny volume, Gram stain and culture take precedence because missing infection is the most dangerous error, and a single remaining drop can still be checked for crystals. Synovial glucose and protein add little. Injecting corticosteroid into a possibly septic joint is hazardous, and a few drops are still useful. Synovial uric acid and rheumatoid factor do not diagnose infection or crystal disease.",
    "id": 170
  },
  {
    "domain": "upper_extremity",
    "chapter": 18,
    "question": "During first compartment injection, a 45-year-old suddenly reports a sharp electric sensation shooting into the dorsal thumb; what is the best immediate action?",
    "options": {
      "A": "Continue injecting slowly, since the lidocaine will abolish the sensation within seconds",
      "B": "Advance the needle 5 mm deeper to pass through the structure and complete injection",
      "C": "Aspirate forcefully to confirm the needle is within the sheath before delivering drug",
      "D": "Stop, withdraw the needle and redirect away from the superficial radial nerve branch"
    },
    "answer": "D",
    "explanation": "Electric pain indicates contact with a superficial radial nerve branch, so the needle is withdrawn and redirected before any drug is given. Injecting through symptoms risks intraneural injection, and anesthetic would hide the warning. Advancing deeper can transfix the nerve or enter tendon or bone. Forceful aspiration does not confirm sheath placement and does nothing to move the tip away from the nerve.",
    "id": 171
  },
  {
    "domain": "upper_extremity",
    "chapter": 18,
    "question": "A 38-year-old has pain and squeaking crepitus on the dorsoradial forearm about 6 cm proximal to the wrist after rowing; which diagnosis is most likely?",
    "options": {
      "A": "Intersection syndrome where first compartment muscles cross the radial wrist extensors",
      "B": "de Quervain tenosynovitis at the fibrous first compartment tunnel over the radial styloid",
      "C": "Superficial radial nerve entrapment producing burning dysesthesia over the back of the thumb",
      "D": "Thumb carpometacarpal osteoarthritis producing pain on axial grinding at the metacarpal base"
    },
    "answer": "A",
    "explanation": "Crepitus and swelling several centimeters proximal to Lister tubercle after repetitive wrist motion is characteristic of intersection syndrome. De Quervain disease is tender at the radial styloid rather than the mid-distal forearm. Nerve entrapment causes burning and numbness without squeaking crepitus. Thumb base osteoarthritis localizes distal to the snuffbox and is provoked by the grind test, not by rowing in the forearm.",
    "id": 172
  },
  {
    "domain": "upper_extremity",
    "chapter": 18,
    "question": "A 50-year-old wants a painful volar radial wrist ganglion drained; the mass is pulsing under the finger; which approach is safest?",
    "options": {
      "A": "Aspirate by palpation with an 18 gauge needle entering at the point of maximal prominence",
      "B": "Inject triamcinolone 40 mg into the mass without aspiration to shrink the cyst wall",
      "C": "Perform ultrasound with Doppler to define the radial artery and any vascular lesion first",
      "D": "Refer for open excision at the next routine visit without arranging any imaging first"
    },
    "answer": "C",
    "explanation": "A volar radial mass may wrap the radial artery or may itself be an aneurysm, so Doppler ultrasound must come before any needle. Aspiration by feel risks arterial injury. Injecting corticosteroid without knowing the nature of a pulsatile mass could deliver drug into an artery. Booking excision without imaging leaves a possible aneurysm undefined and delays its recognition.",
    "id": 173
  },
  {
    "domain": "upper_extremity",
    "chapter": 18,
    "question": "A 60-year-old with type 2 diabetes receives triamcinolone 20 mg into the wrist; which counseling statement about glucose is most accurate?",
    "options": {
      "A": "A local wrist injection does not change blood glucose, so routine monitoring can continue",
      "B": "Glucose may rise for several days, so check more often and follow an action plan",
      "C": "Glucose falls during the first 48 hours, so reduce the evening insulin dose by half",
      "D": "Glucose rises after about 2 weeks, when the depot preparation begins to be absorbed"
    },
    "answer": "B",
    "explanation": "Some intra-articular corticosteroid is absorbed systemically and can raise glucose for several days, so more frequent checks with a clear threshold for action are appropriate. Even small joint doses can have a systemic effect. Corticosteroids cause hyperglycemia rather than low glucose, so halving insulin would be harmful. Absorption begins within hours, not after 2 weeks.",
    "id": 174
  },
  {
    "domain": "upper_extremity",
    "chapter": 19,
    "question": "A 47-year-old typist has nocturnal tingling in the thumb through ring fingers; which area of sensation is expected to remain normal?",
    "options": {
      "A": "Palmar tip of the index finger supplied by the digital branches of the median nerve",
      "B": "Palmar tip of the middle finger supplied by the digital branches of the median nerve",
      "C": "Radial half of the ring fingertip supplied by the common palmar digital median branch",
      "D": "Skin over the thenar eminence supplied by the palmar cutaneous branch of the median nerve"
    },
    "answer": "D",
    "explanation": "The palmar cutaneous branch leaves the median nerve proximal to the wrist and travels superficial to the flexor retinaculum, so thenar skin is spared in carpal tunnel syndrome. The index and middle fingertips and the radial half of the ring finger are supplied by branches that pass through the tunnel and are the typical sites of numbness and tingling.",
    "id": 175
  },
  {
    "domain": "upper_extremity",
    "chapter": 19,
    "question": "A 58-year-old has constant numbness, thenar atrophy and weak thumb abduction from carpal tunnel syndrome; what is the best recommendation?",
    "options": {
      "A": "Corticosteroid injection into the carpal tunnel with repeat injections every 3 months as needed",
      "B": "Referral for carpal tunnel release, with nerve testing to document severity beforehand",
      "C": "Night splinting for 6 months followed by reassessment of strength and sensation",
      "D": "Platelet-rich plasma injection around the median nerve with therapy for thenar strengthening"
    },
    "answer": "B",
    "explanation": "Constant numbness with thenar atrophy signals advanced compression, and release is needed to protect remaining function, with electrodiagnostic documentation of severity. Repeated injection masks symptoms while axonal loss progresses. Six months of splinting delays decompression too long. Platelet-rich plasma lacks evidence of durable benefit and cannot substitute for surgery in a weak, wasted hand.",
    "id": 176
  },
  {
    "domain": "upper_extremity",
    "chapter": 19,
    "question": "During landmark carpal tunnel injection, a patient reports sharp electric pain into the middle finger; what should the clinician do?",
    "options": {
      "A": "Inject slowly, because the local anesthetic will relieve the discomfort within a few seconds",
      "B": "Advance the needle farther to pass beyond the nerve before delivering the corticosteroid",
      "C": "Stop without injecting, withdraw a few millimeters and redirect more toward the ulnar side",
      "D": "Keep the needle in place and ask the patient to flex and extend the fingers repeatedly"
    },
    "answer": "C",
    "explanation": "Radiating electric pain means the needle has contacted or entered the median nerve, so no drug should be given until the tip is moved away. Injecting through symptoms risks intraneural injection and permanent damage. Advancing further can transfix the nerve. Moving the fingers with the needle in place tests for tendon placement and could lacerate the nerve or tendons.",
    "id": 177
  },
  {
    "domain": "upper_extremity",
    "chapter": 19,
    "question": "A 34-year-old at 32 weeks of pregnancy has bilateral nocturnal median paresthesia with normal strength; which initial management is most appropriate?",
    "options": {
      "A": "Neutral wrist splints at night with counseling that symptoms often improve after delivery",
      "B": "Bilateral carpal tunnel release before delivery to prevent permanent injury to both nerves",
      "C": "Oral high-dose corticosteroid course for 2 weeks with blood pressure and glucose checks",
      "D": "Bilateral corticosteroid injections at the first visit before any trial of conservative measures"
    },
    "answer": "A",
    "explanation": "Pregnancy-related carpal tunnel syndrome with normal strength usually responds to night splinting and often resolves after birth. Surgery before delivery is rarely needed without weakness or severe loss. A systemic corticosteroid course exposes mother and fetus to more drug than a local measure. Immediate bilateral injections skip the simplest effective step, although a low-dose injection can follow if splints fail.",
    "id": 178
  },
  {
    "domain": "upper_extremity",
    "chapter": 19,
    "question": "A 63-year-old has numbness over the little finger and the ulnar dorsum of the hand with weak finger abduction; where is the lesion?",
    "options": {
      "A": "Ulnar nerve within the Guyon canal between the pisiform and hook of the hamate",
      "B": "Deep motor branch of the ulnar nerve beside the hook of hamate in the palm",
      "C": "Median nerve within the carpal tunnel beneath the transverse carpal ligament",
      "D": "Ulnar nerve proximal to the wrist, most often at the cubital tunnel"
    },
    "answer": "D",
    "explanation": "Numbness on the ulnar dorsum implicates the dorsal ulnar cutaneous branch, which arises proximal to the wrist, so the lesion lies above it, commonly at the elbow. A Guyon canal lesion spares the dorsal sensory branch. A deep motor branch lesion causes weakness without numbness. Median compression affects the radial digits and thenar muscles.",
    "id": 179
  },
  {
    "domain": "upper_extremity",
    "chapter": 19,
    "question": "A 39-year-old cyclist has ring and little finger tingling after long rides, with normal strength and dorsal hand sensation; what is the best initial step?",
    "options": {
      "A": "Corticosteroid injection into the Guyon canal before the next training block",
      "B": "Padded gloves, handlebar adjustment and frequent hand position changes with follow-up",
      "C": "Surgical decompression of the cubital tunnel with anterior transposition of the nerve",
      "D": "Nerve conduction studies and elbow MRI before making any change to riding habits"
    },
    "answer": "B",
    "explanation": "Short-history handlebar compression at the wrist with intact strength and dorsal sensation usually resolves with pressure relief. An early canal injection adds nerve and vessel risk with little evidence. Cubital tunnel surgery targets the wrong level, since dorsal sensation is normal. Testing and elbow imaging first delay the simple pressure relief that usually resolves this wrist level problem.",
    "id": 180
  },
  {
    "domain": "upper_extremity",
    "chapter": 19,
    "question": "A 55-year-old carpenter has a cold, pale ring finger and a pulsatile hypothenar lump after years of striking with his palm; which step is indicated?",
    "options": {
      "A": "Ultrasound-guided corticosteroid injection around the lump to reduce nerve compression",
      "B": "Needle aspiration of the lump with an 18 gauge needle to decompress a presumed ganglion",
      "C": "Urgent vascular imaging and referral for suspected ulnar artery injury at the wrist",
      "D": "Ulnar nerve block with lidocaine followed by 2 weeks of night splinting of the wrist"
    },
    "answer": "C",
    "explanation": "A pulsatile hypothenar mass with digital ischemia suggests hypothenar hammer syndrome, so vascular imaging and referral come first. Corticosteroid injection near a damaged artery treats nothing and risks bleeding. Aspirating a pulsatile mass can cause major hemorrhage. A nerve block with splinting ignores ischemia and could hide worsening symptoms.",
    "id": 181
  },
  {
    "domain": "upper_extremity",
    "chapter": 19,
    "question": "A 50-year-old has ultrasound-guided hydrodissection of the median nerve; the nerve begins to enlarge as fluid flows; what is the correct response?",
    "options": {
      "A": "Stop injecting immediately and reposition the needle tip outside the nerve under direct view",
      "B": "Continue at a slower rate until the full planned volume has been delivered around the nerve",
      "C": "Increase the injection pressure to overcome the resistance and complete separation of the nerve",
      "D": "Switch to an out-of-plane view and complete the injection without moving the needle"
    },
    "answer": "A",
    "explanation": "Nerve swelling during injection indicates intraneural spread, so injection stops and the tip is moved until fluid tracks around the nerve. Slowing the rate still places drug inside the fascicles. Raising pressure increases fascicular damage. Changing the view without moving the needle leaves the tip in the nerve and shows less of the needle than before.",
    "id": 182
  },
  {
    "domain": "upper_extremity",
    "chapter": 19,
    "question": "A 44-year-old with mild carpal tunnel syndrome asks whether a corticosteroid injection will cure it; which answer reflects current guidance?",
    "options": {
      "A": "A single injection usually gives permanent relief when performed with ultrasound guidance",
      "B": "Injection gives no symptom relief, so splinting or surgery are the sensible choices",
      "C": "Three injections 1 month apart produce results equal to surgical release at 2 years",
      "D": "Injection often eases symptoms for a time but does not provide lasting improvement"
    },
    "answer": "D",
    "explanation": "Current orthopaedic guidance describes short-term symptom relief without long-term improvement from corticosteroid injection. Ultrasound guidance improves accuracy but does not turn an injection into a cure. Saying there is no relief ignores the well-documented short-term benefit. A series of injections has not been shown to match surgical release, which is the durable option.",
    "id": 183
  },
  {
    "domain": "upper_extremity",
    "chapter": 20,
    "question": "A 60-year-old with a locking ring finger needs passive extension of the finger each morning; what is the grade and usual first treatment?",
    "options": {
      "A": "Grade 1, observation alone with reassurance that catching usually resolves within 2 weeks",
      "B": "Grade 4, immediate open release because passive correction indicates a fixed contracture",
      "C": "Grade 3, corticosteroid injection into the flexor sheath with splinting and reassessment",
      "D": "Grade 2, oral antibiotics for flexor sheath inflammation and a volar cast for 6 weeks"
    },
    "answer": "C",
    "explanation": "Locking that requires passive extension is grade 3, and a sheath injection is a reasonable first treatment with surgery if it fails. Grade 1 describes pain with a history of catching but no demonstrable locking. Grade 4 means the finger cannot be passively straightened. Grade 2 is catching the patient can overcome actively, and antibiotics and casting have no role in mechanical triggering.",
    "id": 184
  },
  {
    "domain": "upper_extremity",
    "chapter": 20,
    "question": "During trigger finger injection, the syringe swings when the patient gently bends the fingertip; what should the clinician do?",
    "options": {
      "A": "Withdraw slightly until resistance eases and movement stops, then inject into the sheath",
      "B": "Inject firmly, because movement confirms the tip lies beneath the pulley within the sheath",
      "C": "Advance the needle to bone and deliver the corticosteroid beneath the volar plate",
      "D": "Remove the needle and reinsert at the side of the digit along the neurovascular bundle"
    },
    "answer": "A",
    "explanation": "A syringe that moves with the tendon means the tip is within tendon substance, so a small withdrawal places it in the sheath where fluid flows freely. Injecting against resistance into tendon risks rupture. Advancing to bone places drug deep to the tendons and toward the joint. A lateral approach endangers the digital nerve and artery.",
    "id": 185
  },
  {
    "domain": "upper_extremity",
    "chapter": 20,
    "question": "A 45-year-old has fusiform swelling, a flexed posture and severe pain with passive extension of a finger after a puncture; what is indicated?",
    "options": {
      "A": "Corticosteroid sheath injection with ultrasound guidance and hand elevation at home",
      "B": "Night splinting of the metacarpophalangeal joint and an oral NSAID for 2 weeks",
      "C": "Aspiration of the proximal interphalangeal joint and crystal analysis under polarized light",
      "D": "Urgent hand surgery consultation with intravenous antibiotics for flexor sheath infection"
    },
    "answer": "D",
    "explanation": "These are the Kanavel signs of pyogenic flexor tenosynovitis, which is a surgical emergency treated with intravenous antibiotics and often drainage. A corticosteroid injection would worsen infection. Splinting and an anti-inflammatory drug treat mechanical triggering, not infection. Joint aspiration targets the wrong compartment and delays the care the sheath needs.",
    "id": 186
  },
  {
    "domain": "upper_extremity",
    "chapter": 20,
    "question": "A 66-year-old woman has thumb base osteoarthritis with pain while opening jars; which intervention has strong guideline support as first-line care?",
    "options": {
      "A": "Intra-articular hyaluronic acid injection repeated weekly for 3 consecutive weeks",
      "B": "A thumb carpometacarpal orthosis with joint protection education and hand therapy",
      "C": "Platelet-rich plasma injection into the first carpometacarpal joint as initial therapy",
      "D": "Trapeziectomy with ligament reconstruction before any trial of conservative measures"
    },
    "answer": "B",
    "explanation": "Current rheumatology guidance strongly recommends a thumb carpometacarpal orthosis, supported by education and therapy. Hyaluronic acid for this joint is conditionally recommended against. Platelet-rich plasma is investigational for thumb base disease. Surgery is offered when conservative treatment fails over months, so operating first skips effective, low-risk options.",
    "id": 187
  },
  {
    "domain": "upper_extremity",
    "chapter": 20,
    "question": "Which statement about approaching the first carpometacarpal joint for injection is most important for safety?",
    "options": {
      "A": "The ulnar artery crosses the dorsum of the joint and must be compressed first",
      "B": "The median nerve lies over the dorsal capsule, so a palmar approach is preferred",
      "C": "The radial artery crosses the snuffbox nearby and should be identified and avoided",
      "D": "The flexor pollicis longus lies on the dorsal surface and is the structure at risk"
    },
    "answer": "C",
    "explanation": "The radial artery passes across the floor of the anatomical snuffbox just proximal and dorsal to the joint, so entry is planned to avoid it, often with Doppler. The ulnar artery lies on the other side of the wrist. The median nerve is palmar, not dorsal to this joint. The flexor pollicis longus is a palmar structure.",
    "id": 188
  },
  {
    "domain": "upper_extremity",
    "chapter": 20,
    "question": "A 2-year-old has a thumb held flexed at the interphalangeal joint with a palpable nodule at its base and no pain; what is appropriate?",
    "options": {
      "A": "Observation with gentle stretching and referral for release if it persists as the child grows",
      "B": "Corticosteroid injection into the flexor sheath with repeat injection at 4 weeks if needed",
      "C": "Percutaneous needle release of the pulley within the next month to prevent fixed contracture",
      "D": "Radiographs and blood tests for juvenile inflammatory arthritis before choosing any treatment"
    },
    "answer": "A",
    "explanation": "Pediatric trigger thumb often improves with observation and stretching, and surgical release is reserved for persistence. Injection is not standard in young children. Early percutaneous release risks the crossing digital nerve and is not needed for a painless thumb. A typical nodule with no swelling or pain does not call for an arthritis workup.",
    "id": 189
  },
  {
    "domain": "upper_extremity",
    "chapter": 20,
    "question": "A 72-year-old with rheumatoid arthritis needs a painful swollen second metacarpophalangeal joint injected; which approach and dose are appropriate?",
    "options": {
      "A": "Palmar midline approach with triamcinolone 40 mg in 2 mL of lidocaine",
      "B": "Direct dorsal midline through the extensor tendon with triamcinolone 30 mg in 2 mL",
      "C": "Lateral approach along the palmar digital nerve with methylprednisolone 80 mg undiluted",
      "D": "Dorsolateral approach beside the extensor tendon with triamcinolone about 5 to 10 mg"
    },
    "answer": "D",
    "explanation": "A dorsolateral entry beside the extensor mechanism reaches the capsule while sparing tendon and neurovascular bundles, and a small dose in under 0.5 mL suits a small joint. A palmar approach passes through flexor tendons and near nerves. Piercing the tendon risks injury. The large doses and volumes listed for the other routes would distend the joint and harm soft tissue.",
    "id": 190
  },
  {
    "domain": "upper_extremity",
    "chapter": 20,
    "question": "A 63-year-old with poorly controlled diabetes has grade 3 triggering of 3 digits; which counseling is most appropriate?",
    "options": {
      "A": "Injection works equally well in diabetes, so inject all 3 digits and review in 1 year",
      "B": "Response is lower in diabetes and glucose may rise, so discuss surgery and staged treatment",
      "C": "Corticosteroid is contraindicated in diabetes, so no treatment is available until glucose normalizes",
      "D": "Antibiotics should be given first, since triggering in diabetes usually reflects hidden infection"
    },
    "answer": "B",
    "explanation": "Diabetes predicts a weaker response and more recurrence, and several injections can raise glucose, so staged care and early surgical discussion are sensible. Saying response is equal misleads the patient. Diabetes is a caution rather than a contraindication, and splinting or surgery remain options. Mechanical triggering is not an infection and needs no antibiotic.",
    "id": 191
  },
  {
    "domain": "upper_extremity",
    "chapter": 20,
    "question": "A 55-year-old reports loss of active fingertip flexion after a third trigger finger injection; what is the best next step?",
    "options": {
      "A": "Reassure that transient anesthetic weakness is expected and review at 6 weeks",
      "B": "Repeat the injection with a larger dose to reduce the remaining inflammation at the pulley",
      "C": "Begin intensive passive stretching of the digit twice daily for the next month",
      "D": "Refer urgently to a hand surgeon for suspected flexor tendon rupture"
    },
    "answer": "D",
    "explanation": "Sudden loss of fingertip flexion after repeated injections suggests rupture of the flexor digitorum profundus, which needs prompt surgical assessment because delay makes repair harder. Lidocaine effects wear off within hours, not days. Further corticosteroid can weaken tendon more. Passive stretching cannot restore a divided tendon and may delay diagnosis.",
    "id": 192
  },
  {
    "domain": "lower_extremity",
    "chapter": 21,
    "question": "A 64-year-old with groin pain and limited internal rotation asks for a hip injection in the office; which approach is most appropriate?",
    "options": {
      "A": "Palpation-guided anterior injection just lateral to the femoral pulse using a 1.5 inch needle",
      "B": "Palpation-guided lateral injection above the greater trochanter with a 22 gauge needle",
      "C": "Ultrasound or fluoroscopic guidance to place the needle into the joint under direct imaging",
      "D": "Posterior approach through the buttock at the point of maximum tenderness without imaging"
    },
    "answer": "C",
    "explanation": "The hip is deep and near major vessels and nerves, so image guidance is the standard. Palpation-guided anterior entry beside the pulse risks the femoral nerve and branches and often misses the joint. A blind lateral attempt is unreliable when imaging is available. A posterior approach without imaging endangers the sciatic nerve and cannot confirm intra-articular placement.",
    "id": 193
  },
  {
    "domain": "lower_extremity",
    "chapter": 21,
    "question": "A 69-year-old is scheduled for total hip replacement in 6 weeks and asks for a corticosteroid injection; what is the best response?",
    "options": {
      "A": "Defer injection, since injection shortly before arthroplasty raises the risk of joint infection",
      "B": "Inject triamcinolone 80 mg now to allow comfortable walking until the day of surgery",
      "C": "Inject hyaluronic acid weekly until surgery because it carries no infection risk to the joint",
      "D": "Proceed with injection and give oral antibiotics for 1 week to remove any infection risk"
    },
    "answer": "A",
    "explanation": "Injection within about 3 months before hip arthroplasty is associated with prosthetic joint infection, so it is deferred and the surgeon consulted about pain control. A large dose adds risk. Any needle into the joint can introduce organisms, including with hyaluronic acid, which is also not advised for hips. Prophylactic antibiotics have no established role in removing that risk.",
    "id": 194
  },
  {
    "domain": "lower_extremity",
    "chapter": 21,
    "question": "After an ultrasound-guided hip injection with ropivacaine, a 72-year-old cannot fully straighten the knee when standing; what is the most likely explanation?",
    "options": {
      "A": "Acute septic arthritis of the hip developing within minutes of the injection",
      "B": "Temporary femoral nerve block from local anesthetic spreading forward",
      "C": "Obturator artery thrombosis producing ischemia of the quadriceps muscle group",
      "D": "Lumbar disk herniation precipitated by lying supine during the procedure"
    },
    "answer": "B",
    "explanation": "Anesthetic tracking to the femoral nerve weakens knee extension for a few hours and creates a fall risk, so the patient waits and is assisted. Septic arthritis takes days and causes pain and fever. Obturator vessels do not supply the quadriceps. A new disk herniation is unlikely with painless weakness that follows anesthetic injection in front of the joint.",
    "id": 195
  },
  {
    "domain": "lower_extremity",
    "chapter": 21,
    "question": "A 58-year-old has both lumbar stenosis and hip osteoarthritis; a surgeon asks which drives the groin pain; what is the best test?",
    "options": {
      "A": "Lumbar MRI with contrast to measure the severity of the stenosis at every level",
      "B": "Hip radiographs repeated after 6 months to compare progression of joint space loss",
      "C": "Oral corticosteroid taper with reassessment of pain at the end of 2 weeks",
      "D": "Image-guided intra-articular anesthetic injection with a timed pain and activity diary"
    },
    "answer": "D",
    "explanation": "Anesthetizing the joint under imaging and tracking the usual pain during provocative activities directly tests the hip as a source. More spine imaging shows anatomy without showing which structure hurts. Waiting for radiographic change delays the decision and still says nothing about pain origin. A systemic taper affects both sources and therefore cannot separate them.",
    "id": 196
  },
  {
    "domain": "lower_extremity",
    "chapter": 21,
    "question": "A 45-year-old with no known arthritis has 4 weeks of groin pain with a normal radiograph and long-term corticosteroid use; what is next?",
    "options": {
      "A": "Intra-articular hyaluronic acid injection under ultrasound to protect the articular cartilage",
      "B": "MRI of the hips to look for avascular necrosis before any intra-articular injection",
      "C": "Intra-articular triamcinolone 40 mg as a trial for presumed early osteoarthritis",
      "D": "Reassurance with a home exercise sheet and review if pain persists for 6 months"
    },
    "answer": "B",
    "explanation": "Long-term corticosteroid exposure with groin pain and a normal film raises avascular necrosis, which MRI detects early, and injection should wait. Hyaluronic acid treats nothing that has been established and is not advised for the hip. Triamcinolone could worsen a compromised femoral head. A 6-month wait risks collapse that early treatment might prevent.",
    "id": 197
  },
  {
    "domain": "lower_extremity",
    "chapter": 21,
    "question": "A 6-year-old refuses to bear weight, has temperature 39.0 degrees Celsius, sedimentation rate 55 mm per hour and white cells 15,000; what is indicated?",
    "options": {
      "A": "Home rest with ibuprofen for presumed transient synovitis and review in 1 week",
      "B": "Ultrasound-guided corticosteroid injection to reduce inflammation in the irritable hip",
      "C": "Urgent orthopedic evaluation with image-guided hip aspiration and blood cultures",
      "D": "Radiographs in 2 weeks to look for Legg-Calvé-Perthes disease before further action"
    },
    "answer": "C",
    "explanation": "Fever, non-weight-bearing, raised sedimentation rate and leukocytosis meet the Kocher criteria, so septic arthritis is likely and aspiration with cultures is urgent. Home care suits a well child with low-risk features. Corticosteroid into a possibly infected joint is dangerous. Waiting 2 weeks for a late radiographic disorder ignores an acute septic picture that can destroy cartilage.",
    "id": 198
  },
  {
    "domain": "lower_extremity",
    "chapter": 21,
    "question": "During in-plane hip injection, the first 1 mL of fluid forms a bubble within muscle above the capsule; what should be done?",
    "options": {
      "A": "Advance the tip through the capsule toward the head-neck junction and test again",
      "B": "Inject the full dose, since corticosteroid will diffuse into the joint through the capsule",
      "C": "Withdraw the needle and repeat the procedure by palpation without the ultrasound machine",
      "D": "Increase the plunger pressure to force fluid across the capsule into the joint recess"
    },
    "answer": "A",
    "explanation": "A collection above the capsule means the tip is extra-articular, so it is advanced through the capsule under view and position is confirmed by a lifting capsule. Delivering the dose outside the joint gives little benefit and leaves muscle deposition. Palpation is less accurate than imaging. Raising pressure does not move the needle and may tear tissue.",
    "id": 199
  },
  {
    "domain": "lower_extremity",
    "chapter": 21,
    "question": "A 70-year-old on apixaban for atrial fibrillation needs a hip injection; which plan is generally recommended?",
    "options": {
      "A": "Stop apixaban 5 days beforehand and bridge with therapeutic enoxaparin until the next day",
      "B": "Refuse the injection while anticoagulated, because deep joint needling is contraindicated",
      "C": "Reverse anticoagulation with andexanet immediately before placing the spinal needle",
      "D": "Continue apixaban, use ultrasound with Doppler to avoid vessels and apply firm pressure"
    },
    "answer": "D",
    "explanation": "Peripheral joint injection is regarded as low bleeding risk, so anticoagulation is usually continued with careful imaging and pressure. Stopping and bridging exposes the patient to stroke and bleeding without need. Refusal withholds a reasonable treatment. Reversal agents are reserved for serious hemorrhage and carry their own thrombotic risk, not for routine procedures.",
    "id": 200
  },
  {
    "domain": "lower_extremity",
    "chapter": 21,
    "question": "A patient with hip osteoarthritis asks about platelet-rich plasma and hyaluronic acid; which answer reflects current guidelines?",
    "options": {
      "A": "Both are strongly recommended as first-line treatment before any exercise program",
      "B": "Guidelines advise against both for routine use in hip osteoarthritis",
      "C": "Hyaluronic acid is strongly recommended, while platelet-rich plasma remains unaddressed",
      "D": "Platelet-rich plasma is recommended for all patients under 60 with hip disease"
    },
    "answer": "B",
    "explanation": "Rheumatology and orthopaedic guidelines advise against routine hyaluronic acid for the hip, and rheumatology guidance advises against platelet-rich plasma for hip and knee disease. Neither is first-line, and exercise remains the foundation. Hyaluronic acid is not strongly recommended for hips. No age cutoff supports routine platelet-rich plasma for hip arthritis.",
    "id": 201
  },
  {
    "domain": "lower_extremity",
    "chapter": 22,
    "question": "A 53-year-old woman has lateral hip pain, trochanteric tenderness and painless full internal rotation; which structure is most often responsible?",
    "options": {
      "A": "Articular cartilage of the femoral head and acetabulum affected by early hip osteoarthritis",
      "B": "Gluteus medius and minimus tendons at their insertions on the trochanter",
      "C": "Iliopsoas tendon crossing the anterior pelvic brim near the eminence",
      "D": "Acetabular labrum torn at the anterosuperior margin from impingement"
    },
    "answer": "B",
    "explanation": "Greater trochanteric pain syndrome is most often gluteal tendinopathy, sometimes with bursal fluid, and painless rotation argues against joint disease. Cartilage disease usually restricts and hurts with internal rotation. The iliopsoas causes anterior groin pain on flexion. A labral tear gives groin pain and mechanical symptoms rather than tenderness over the lateral trochanter.",
    "id": 202
  },
  {
    "domain": "lower_extremity",
    "chapter": 22,
    "question": "A 49-year-old runner with gluteal tendinopathy asks what is most likely to give durable improvement; which answer is best?",
    "options": {
      "A": "Corticosteroid injections into the trochanteric region repeated each month for the next 6 months",
      "B": "Complete rest from walking and running with stretching across the body daily",
      "C": "Progressive strengthening with education about positions that compress the tendon",
      "D": "Surgical bursectomy as the initial approach to prevent recurrence of pain"
    },
    "answer": "C",
    "explanation": "Education and progressive exercise gave better patient-rated improvement than injection or waiting in trial data, so loading is the core treatment. Monthly injections risk tendon damage and skin change. Total rest weakens the tendon and cross-body stretching compresses it over the trochanter. Surgery is reserved for persistent disability after prolonged conservative care.",
    "id": 203
  },
  {
    "domain": "lower_extremity",
    "chapter": 22,
    "question": "During a landmark trochanteric injection, the needle meets bone and resistance to injection is very high; what should be done?",
    "options": {
      "A": "Increase plunger pressure to force the drug into the periosteal tissue",
      "B": "Withdraw 2 to 3 millimeters and check that flow is free before injecting",
      "C": "Redirect the needle posteriorly and much deeper to deposit the drug near the sciatic notch",
      "D": "Advance farther with rotation until the tip penetrates the bony cortex"
    },
    "answer": "B",
    "explanation": "High resistance at bone suggests the tip is against periosteum or within tendon, so a slight withdrawal restores a free-flowing plane. Forcing drug damages tissue and hurts. Heading posteriorly and deeper risks the sciatic nerve. Penetrating cortex serves no purpose and could injure bone while still delivering nothing to the bursa.",
    "id": 204
  },
  {
    "domain": "lower_extremity",
    "chapter": 22,
    "question": "A 70-year-old on warfarin has sudden severe groin pain, hip held flexed and weak knee extension after coughing; what is most likely?",
    "options": {
      "A": "Iliopsoas hematoma compressing the femoral nerve, needing urgent imaging and assessment",
      "B": "Greater trochanteric pain syndrome flare from lying on the affected side overnight",
      "C": "Proximal hamstring avulsion from the ischial tuberosity during the coughing spell",
      "D": "Meralgia paresthetica from a tight waistband pressing on the lateral cutaneous nerve"
    },
    "answer": "A",
    "explanation": "Sudden pain, flexed posture and femoral weakness in an anticoagulated patient indicate iliopsoas bleeding, which is an emergency. A trochanteric flare hurts laterally without weakness. Hamstring avulsion causes posterior thigh pain after forceful contraction and does not weaken extension. Meralgia paresthetica gives burning numbness without weakness or a flexed hip.",
    "id": 205
  },
  {
    "domain": "lower_extremity",
    "chapter": 22,
    "question": "A 61-year-old has groin pain on lifting the leg 9 months after hip replacement, with normal inflammatory markers; which injection approach is correct?",
    "options": {
      "A": "Blind anterior injection medial to the femoral pulse with triamcinolone 40 mg",
      "B": "Palpation-guided injection into the tendon substance of the psoas at the lesser trochanter",
      "C": "Intra-articular injection of the replaced hip with triamcinolone and lidocaine in clinic",
      "D": "Ultrasound-guided peritendinous iliopsoas injection, approaching lateral to medial"
    },
    "answer": "D",
    "explanation": "Suspected iliopsoas impingement after replacement is tested and treated with an image-guided peritendinous injection from the lateral side, away from vessels and nerve. A blind medial approach lies over the femoral vessels. Intratendinous injection risks rupture. A replaced joint should not be injected in the office because of infection risk.",
    "id": 206
  },
  {
    "domain": "lower_extremity",
    "chapter": 22,
    "question": "A 26-year-old sprinter feels a pop in the upper posterior thigh with marked bruising and weak knee flexion; what is the best next step?",
    "options": {
      "A": "Ultrasound-guided corticosteroid injection at the ischial tuberosity and early sprinting",
      "B": "MRI to assess avulsion and retraction, with prompt orthopedic referral",
      "C": "Night splinting of the knee in full flexion and review in 3 months",
      "D": "Oral corticosteroid taper followed by deep tissue massage of the hamstring origin"
    },
    "answer": "B",
    "explanation": "A pop with bruising and weakness suggests proximal hamstring avulsion, and retraction of multiple tendons may need early repair, so MRI and referral come first. Injection could mask and worsen the injury. A knee splint in flexion for months leaves the diagnosis unmade. Oral corticosteroid and massage do not restore a detached tendon.",
    "id": 207
  },
  {
    "domain": "lower_extremity",
    "chapter": 22,
    "question": "For an ultrasound-guided ischial bursa injection, which needle direction best protects the sciatic nerve?",
    "options": {
      "A": "In plane from lateral to medial, crossing the nerve on the way to the tuberosity",
      "B": "Out of plane from distal, without first locating the nerve on the screen",
      "C": "In plane from medial to lateral, keeping the tip short of the nerve",
      "D": "Perpendicular by palpation at the point of maximal tenderness on the buttock"
    },
    "answer": "C",
    "explanation": "The sciatic nerve runs lateral to the hamstring origin, so a medial to lateral in-plane approach keeps the needle from crossing it. A lateral start passes over or through the nerve. An out-of-plane pass without finding the nerve hides the tip. A blind perpendicular needle cannot show depth or nerve position in this deep region.",
    "id": 208
  },
  {
    "domain": "lower_extremity",
    "chapter": 22,
    "question": "A 57-year-old has a positive single-leg stance test and a new marked Trendelenburg limp after 4 trochanteric injections; what is most likely?",
    "options": {
      "A": "Femoral nerve block persisting from the lidocaine used at the last visit",
      "B": "Lumbar canal stenosis producing intermittent claudication on walking",
      "C": "Iliopsoas bursitis producing anterior groin pain with active flexion",
      "D": "Tear of the gluteus medius tendon that warrants imaging and referral"
    },
    "answer": "D",
    "explanation": "New abductor weakness with a limp after repeated injections points to a gluteus medius tear, which imaging can confirm. Lidocaine effects end within hours and would not weaken abductors. Stenosis causes bilateral leg symptoms with walking rather than a unilateral abductor sign. Iliopsoas problems hurt in front with flexion and do not cause a Trendelenburg drop.",
    "id": 209
  },
  {
    "domain": "lower_extremity",
    "chapter": 22,
    "question": "After an iliopsoas injection with ropivacaine, which check is most important before the patient leaves?",
    "options": {
      "A": "Quadriceps strength and ability to stand safely, since femoral nerve spread can weaken it",
      "B": "Ankle dorsiflexion strength and foot sensation, since spread commonly reaches the sciatic nerve",
      "C": "Sensation over the anterolateral thigh, since numbness there is the main predictor of falls",
      "D": "Hip adduction strength, since spread to the obturator nerve is the usual cause of falls"
    },
    "answer": "A",
    "explanation": "Anesthetic near the iliopsoas can reach the femoral nerve and weaken knee extension, so strength and safe standing are checked before discharge. The sciatic nerve lies behind the hip, away from this anterior path. Lateral femoral cutaneous numbness does not weaken the leg. Obturator spread is not the usual concern at this site.",
    "id": 210
  },
  {
    "domain": "lower_extremity",
    "chapter": 23,
    "question": "A 68-year-old with knee osteoarthritis, taking apixaban for atrial fibrillation, requests a corticosteroid injection today. What is best?",
    "options": {
      "A": "Hold apixaban for 48 hours, inject, then restart it after the knee has been rechecked next week.",
      "B": "Bridge with enoxaparin, then inject once the apixaban effect has cleared.",
      "C": "Proceed with the injection while continuing apixaban, using standard pressure and aftercare.",
      "D": "Check an anti-factor Xa level and inject only if it is undetectable."
    },
    "answer": "C",
    "explanation": "Knee injection is a low bleeding risk peripheral joint procedure, so the anticoagulant is usually continued and local pressure suffices. Holding apixaban for 48 hours exposes the patient to stroke risk for little gain. Bridging with enoxaparin adds bleeding risk and has no role for a direct oral anticoagulant here. An anti-factor Xa level is not a required test before a routine joint injection.",
    "id": 211
  },
  {
    "domain": "lower_extremity",
    "chapter": 23,
    "question": "A 59-year-old man has a hot swollen knee for 1 day and a temperature of 38.4 C. What comes first?",
    "options": {
      "A": "Aspirate the knee for cell count, Gram stain, culture and crystals before antibiotics.",
      "B": "Inject triamcinolone 40 mg and arrange a follow-up visit in 1 week.",
      "C": "Start oral cephalexin now, rest the knee and reassess the effusion after 3 days of antibiotic therapy.",
      "D": "Obtain a serum urate level and treat as gout if it is elevated."
    },
    "answer": "A",
    "explanation": "A febrile monoarthritis must be sampled before antibiotics so that an organism can be identified, and the fluid also tests for crystals. Injecting triamcinolone into a possibly infected joint can worsen infection and mask it. Oral cephalexin is inadequate treatment for septic arthritis and sterilizes cultures. A serum urate level may be normal or high in either condition and cannot exclude infection.",
    "id": 212
  },
  {
    "domain": "lower_extremity",
    "chapter": 23,
    "question": "A clinician plans a landmark-guided knee injection in a supine patient with the knee nearly extended. Which entry point is preferred?",
    "options": {
      "A": "Midline through the quadriceps tendon, about 4 cm proximal to the upper pole of the patella.",
      "B": "Directly through the patellar tendon, midway between the patella and tibial tubercle.",
      "C": "Posterior midline in the popliteal fossa, directed forward toward the femoral notch.",
      "D": "About 1 cm above and 1 cm lateral to the superolateral corner of the patella."
    },
    "answer": "D",
    "explanation": "The superolateral point gives reliable access to the suprapatellar recess and patellofemoral space in the extended knee. A midline pass through the quadriceps tendon injures tendon and risks intratendinous steroid. Passing through the patellar tendon risks tendon damage and rupture. A posterior popliteal approach endangers the popliteal artery, vein and tibial nerve and is not used for routine injection.",
    "id": 213
  },
  {
    "domain": "lower_extremity",
    "chapter": 23,
    "question": "After a ski injury, aspiration of a tense knee yields blood with floating fat droplets. Radiographs look normal. What is the best next step?",
    "options": {
      "A": "Reassure the patient that fat droplets reflect passage through the fat pad.",
      "B": "Protect weight bearing and obtain cross-sectional imaging for an occult intra-articular fracture.",
      "C": "Inject corticosteroid for comfort and begin early quadriceps loading exercises.",
      "D": "Send the fluid for urate crystals and treat empirically for acute gout."
    },
    "answer": "B",
    "explanation": "Lipohemarthrosis indicates marrow fat in the joint and therefore an intra-articular fracture, often of the tibial plateau, which can be hidden on plain films. Attributing the droplets to the fat pad risks a missed fracture and displacement. Corticosteroid and early loading are inappropriate with a possible fracture. Gout does not explain traumatic hemarthrosis with fat.",
    "id": 214
  },
  {
    "domain": "lower_extremity",
    "chapter": 23,
    "question": "A patient with a knee replacement 14 months ago has pain, swelling and a synovial count of 6,000 white cells with 85 percent neutrophils. How should this be read?",
    "options": {
      "A": "Noninflammatory fluid, consistent with mechanical irritation of the implant.",
      "B": "Inflammatory but sterile effusion, because an infected joint should exceed 50,000 white cells per microliter.",
      "C": "Concerning for prosthetic joint infection, needing prompt orthopedic evaluation and cultures.",
      "D": "Expected healing response, so repeat aspiration only if fever develops later."
    },
    "answer": "C",
    "explanation": "Prosthetic joints are infected at much lower cell counts than native joints, and this count with a high neutrophil fraction is worrisome. Calling it noninflammatory is wrong because it exceeds 2,000. Applying the 50,000 native joint figure to an implant misses infection. A healing response 14 months after surgery should not produce this fluid, and waiting for fever delays treatment.",
    "id": 215
  },
  {
    "domain": "lower_extremity",
    "chapter": 23,
    "question": "A 62-year-old scheduled for total knee arthroplasty in 6 weeks asks for a corticosteroid injection for a flare. What is the best advice?",
    "options": {
      "A": "Give the usual dose, since timing does not influence surgical outcomes.",
      "B": "Give half the usual dose, which removes any added risk at surgery.",
      "C": "Substitute a hyaluronic acid injection, which carries no infection concern when given before arthroplasty.",
      "D": "Defer intra-articular injection and use other analgesic measures until after surgery."
    },
    "answer": "D",
    "explanation": "Injection within about 3 months before arthroplasty is associated with more prosthetic joint infection, so other pain measures are preferred. Timing does matter, so giving the usual dose is unsafe. A half dose has not been shown to remove the risk. Hyaluronic acid still breaches the joint and is not an accepted way around the interval before surgery.",
    "id": 216
  },
  {
    "domain": "lower_extremity",
    "chapter": 23,
    "question": "During ultrasound-guided knee injection, injected fluid forms a growing bleb within the prefemoral fat and does not spread. What should the clinician do?",
    "options": {
      "A": "Stop, reposition the needle tip into the recess and repeat a small test volume.",
      "B": "Inject the remaining dose quickly so that the rising pressure opens a path through the joint capsule.",
      "C": "Finish the injection, since drug placed in fat diffuses fully into the joint.",
      "D": "Withdraw completely and tell the patient that the knee cannot be injected."
    },
    "answer": "A",
    "explanation": "A bleb in fat shows the tip is outside the synovial space, so it should be repositioned under vision and confirmed with a test volume. Forcing the dose causes pain and delivers drug to the wrong tissue. Diffusion from fat into the joint is unreliable. Abandoning the procedure is unnecessary because a small adjustment usually succeeds.",
    "id": 217
  },
  {
    "domain": "lower_extremity",
    "chapter": 23,
    "question": "A patient asks for knee corticosteroid injections every 6 weeks, each giving 2 weeks of relief. What is the best response?",
    "options": {
      "A": "Agree to a 6-week schedule, alternating between two different corticosteroid preparations.",
      "B": "Reassess the diagnosis and overall plan, since brief relief does not justify shorter intervals.",
      "C": "Double the corticosteroid dose at every visit until the relief lasts for longer than 3 months.",
      "D": "Switch to a series of stem cell injections, which are approved for osteoarthritis."
    },
    "answer": "B",
    "explanation": "Short-lived benefit should trigger review of the pain source, rehabilitation and surgical options, and injections are generally spaced at least 3 months apart. Alternating preparations does not reduce cumulative exposure. Dose escalation adds systemic and local toxicity without proven benefit. Stem cell injections marketed for osteoarthritis are generally not approved by the Food and Drug Administration.",
    "id": 218
  },
  {
    "domain": "lower_extremity",
    "chapter": 23,
    "question": "A patient calls 3 days after knee injection with increasing pain, swelling, redness and fever. What is the best instruction?",
    "options": {
      "A": "Apply ice and rest, since a steroid flare commonly begins on the third day.",
      "B": "Take a leftover oral antibiotic and call again if symptoms persist next week.",
      "C": "Increase the anti-inflammatory dose, rest the leg and book the next routine clinic appointment for reassessment.",
      "D": "Come in the same day for examination and joint aspiration before any antibiotic."
    },
    "answer": "D",
    "explanation": "Symptoms that build after 48 hours with fever suggest septic arthritis, which requires same-day sampling and treatment. A postinjection flare starts within the first day and settles, so ice alone is unsafe. Leftover antibiotics undertreat infection and obscure cultures. A higher anti-inflammatory dose with routine follow-up allows cartilage destruction to continue.",
    "id": 219
  },
  {
    "domain": "lower_extremity",
    "chapter": 24,
    "question": "A 64-year-old with knee osteoarthritis has tenderness 5 cm below the medial joint line. Which structure is most likely injected?",
    "options": {
      "A": "The deep infrapatellar bursa beneath the distal end of the patellar tendon.",
      "B": "The plane between the pes anserine tendons and the tibial medial collateral ligament.",
      "C": "The substance of the semitendinosus tendon where it inserts on the anteromedial surface of the tibia.",
      "D": "The intra-articular space of the medial tibiofemoral compartment near the meniscus."
    },
    "answer": "B",
    "explanation": "Pain at this site corresponds to the pes anserine region, and the injectate belongs in the plane between the tendons and the ligament over the tibia. The deep infrapatellar bursa lies anteriorly under the patellar tendon. Injecting into a tendon risks weakening or rupture. An intra-articular injection does not reach this extra-articular tissue and would not explain the point tenderness.",
    "id": 220
  },
  {
    "domain": "lower_extremity",
    "chapter": 24,
    "question": "A carpet layer has a red, warm prepatellar swelling with fever and an abrasion nearby. What is the best next step?",
    "options": {
      "A": "Inject triamcinolone into the bursa and apply a compressive wrap for comfort.",
      "B": "Start topical diclofenac and advise padding when kneeling during the next month.",
      "C": "Arrange magnetic resonance imaging of the whole knee before attempting any aspiration of the swelling.",
      "D": "Aspirate through intact lateral skin, send fluid for culture, then start antibiotics."
    },
    "answer": "D",
    "explanation": "Fever, warmth and a skin break make septic bursitis likely, so sampling through unaffected skin followed by antibiotics is correct. Injecting triamcinolone into a possibly infected bursa worsens infection. Topical diclofenac and padding do not treat bacteria. Magnetic resonance imaging delays sampling and treatment and is not needed for a superficial fluctuant collection.",
    "id": 221
  },
  {
    "domain": "lower_extremity",
    "chapter": 24,
    "question": "A volleyball player has 4 months of pain at the lower patella and a thickened hypoechoic tendon. What is the best initial treatment?",
    "options": {
      "A": "A progressive tendon loading program with isometric, then heavy slow resistance exercise.",
      "B": "An ultrasound-guided corticosteroid injection into the thickened proximal tendon.",
      "C": "Complete rest in a knee immobilizer for 8 weeks before any strengthening.",
      "D": "Urgent surgical debridement of the degenerate portion of the patellar tendon."
    },
    "answer": "A",
    "explanation": "Patellar tendinopathy responds best to graded loading over at least 12 weeks. Corticosteroid into the tendon risks rupture and worse long-term results. Prolonged immobilization deconditions tendon and quadriceps. Surgery is reserved for failure of a sustained rehabilitation program and is not an initial step.",
    "id": 222
  },
  {
    "domain": "lower_extremity",
    "chapter": 24,
    "question": "A 58-year-old develops sudden calf swelling and pain. He has a known popliteal cyst. What is most appropriate?",
    "options": {
      "A": "Aspirate the calf collection immediately with a large-bore needle in clinic.",
      "B": "Begin therapeutic anticoagulation on the strength of the swelling and reassess the calf clinically next week.",
      "C": "Obtain duplex ultrasound to evaluate for deep vein thrombosis and cyst rupture.",
      "D": "Reassure him that the cyst has ruptured and recommend compression and elevation."
    },
    "answer": "C",
    "explanation": "A ruptured cyst mimics deep vein thrombosis and the two can coexist, so duplex ultrasound must decide. Blind aspiration of the calf is hazardous and unhelpful. Anticoagulating without a diagnosis can cause serious bleeding and compartment syndrome if the problem is cyst rupture. Reassurance without imaging risks a missed thrombosis.",
    "id": 223
  },
  {
    "domain": "lower_extremity",
    "chapter": 24,
    "question": "During ultrasound-guided aspiration of a popliteal cyst, which approach best protects the neurovascular bundle?",
    "options": {
      "A": "An in-plane approach from the lateral side, passing anterior to the tibial nerve.",
      "B": "A blind midline puncture in the popliteal crease with the patient standing.",
      "C": "An anterior approach through the patellar tendon and across the joint.",
      "D": "An in-plane approach from the medial side, with vessels mapped by Doppler."
    },
    "answer": "D",
    "explanation": "The popliteal vessels and tibial nerve lie lateral to the usual cyst, so a medial in-plane path with Doppler mapping keeps the needle away from them. A lateral approach crosses toward the bundle. A blind midline puncture risks vessel and nerve injury. An anterior route through the patellar tendon cannot safely reach a posterior cyst.",
    "id": 224
  },
  {
    "domain": "lower_extremity",
    "chapter": 24,
    "question": "A runner has lateral knee pain reproduced by pressure on the femoral epicondyle near 30 degrees of flexion. Which plan is best first?",
    "options": {
      "A": "Inject corticosteroid into the substance of the iliotibial band at the epicondyle.",
      "B": "Reduce running load, strengthen hip abductors and return gradually as symptoms allow.",
      "C": "Refer for surgical release of the iliotibial band before further running.",
      "D": "Obtain magnetic resonance arthrography to evaluate the anterior cruciate ligament."
    },
    "answer": "B",
    "explanation": "The findings indicate iliotibial band syndrome, which usually resolves with load modification and hip strengthening. Injection belongs deep to the band, not within it, and is not the first step. Surgical release is reserved for long-standing failure of conservative care. Arthrography of the cruciate ligament does not match the presentation.",
    "id": 225
  },
  {
    "domain": "lower_extremity",
    "chapter": 24,
    "question": "A 40-year-old heard a pop and cannot perform a straight leg raise. The patella sits high. What is the diagnosis and action?",
    "options": {
      "A": "Quadriceps tendon rupture, managed with a hinged brace and early loading.",
      "B": "Prepatellar bursitis, managed with aspiration and a compressive elastic dressing.",
      "C": "Patellar tendon rupture, requiring urgent orthopedic referral for likely repair.",
      "D": "Anterior cruciate ligament rupture, managed with a brace and physical therapy."
    },
    "answer": "C",
    "explanation": "A high-riding patella with loss of active extension indicates that the patellar tendon has torn and no longer holds the patella down, which needs prompt repair. A quadriceps rupture would let the patella sit low. Bursitis does not abolish extension. An iliotibial band injury does not disrupt the extensor mechanism.",
    "id": 226
  },
  {
    "domain": "lower_extremity",
    "chapter": 24,
    "question": "A patient with diabetes and darkly pigmented skin is offered a superficial pes anserine corticosteroid injection. Which risk should be specifically discussed?",
    "options": {
      "A": "Local skin lightening and fat thinning, along with a temporary rise in glucose.",
      "B": "Permanent loss of knee flexion from capsular contraction after the injection.",
      "C": "Injury to the popliteal artery, which lies just deep to the pes anserine insertion.",
      "D": "Delayed tendon calcification that usually needs surgical removal of the pes tendons."
    },
    "answer": "A",
    "explanation": "Superficial corticosteroid commonly risks hypopigmentation and subcutaneous atrophy, more visible on darker skin, and can raise glucose for several days. Capsular contraction does not follow a pes injection. The popliteal artery lies posteriorly and deep, far from this site. Local anesthetics do not release crystals that provoke gout.",
    "id": 227
  },
  {
    "domain": "lower_extremity",
    "chapter": 24,
    "question": "Before genicular nerve radiofrequency ablation for osteoarthritis, which step is usually performed?",
    "options": {
      "A": "A diagnostic block of the common fibular nerve at the neck of the fibula.",
      "B": "An intra-articular corticosteroid injection with at least 1 year of relief.",
      "C": "A diagnostic genicular nerve block showing at least 50 percent pain relief.",
      "D": "A diagnostic block of the inferolateral genicular branch with motor testing."
    },
    "answer": "C",
    "explanation": "A diagnostic block of the superomedial, superolateral and inferomedial branches with substantial relief is the usual selection step. Blocking the common fibular nerve would cause foot weakness and is not a test. Prior corticosteroid response lasting a year is not required. The inferolateral branch is usually spared because it runs near the fibular nerve.",
    "id": 228
  },
  {
    "domain": "lower_extremity",
    "chapter": 25,
    "question": "A clinician performs a landmark tibiotalar injection through the anteromedial portal. Which entry point is correct?",
    "options": {
      "A": "Just lateral to the extensor hallucis longus tendon, directly over the palpable dorsalis pedis arterial pulse.",
      "B": "Directly through the tibialis anterior tendon at the level of the joint line.",
      "C": "Behind the medial malleolus, between the tibialis posterior tendon and the artery.",
      "D": "In the soft depression just medial to the tibialis anterior tendon at the joint line."
    },
    "answer": "D",
    "explanation": "The anteromedial portal lies medial to the tibialis anterior and avoids the major vessel and nerve. Entering lateral to the extensor hallucis longus over the pulse endangers the dorsalis pedis artery and deep fibular nerve. Passing through a tendon risks injury and intratendinous steroid. The space behind the medial malleolus contains the tibial neurovascular bundle and is not an ankle joint portal.",
    "id": 229
  },
  {
    "domain": "lower_extremity",
    "chapter": 25,
    "question": "A 31-year-old sprained her ankle and could not take 4 steps after injury or in clinic. What is indicated?",
    "options": {
      "A": "A corticosteroid injection into the ankle to speed return to sport.",
      "B": "Radiographs of the ankle according to the Ottawa ankle rules criteria.",
      "C": "Magnetic resonance imaging of the ankle and hindfoot before any plain radiograph is ordered or reviewed.",
      "D": "A brace and home exercises without imaging until 6 weeks have passed."
    },
    "answer": "B",
    "explanation": "Inability to bear weight for 4 steps meets the Ottawa criteria, so radiographs are needed. Injecting an undiagnosed acute injury could mask fracture and harm healing. Magnetic resonance imaging is not the first study for acute trauma. Bracing without imaging risks a missed fracture when the decision rule is positive.",
    "id": 230
  },
  {
    "domain": "lower_extremity",
    "chapter": 25,
    "question": "A patient with posterior tibial tendon dysfunction and a flattening arch asks for a corticosteroid injection. What is best?",
    "options": {
      "A": "Inject triamcinolone directly into the tendon where it is thickest.",
      "B": "Inject the tendon sheath with corticosteroid once every month until the pain has fully resolved.",
      "C": "Avoid corticosteroid there and use bracing, therapy and referral if it progresses.",
      "D": "Perform percutaneous tenotomy of the tendon in the office today."
    },
    "answer": "C",
    "explanation": "This tendon is prone to rupture and progressive deformity, so corticosteroid is generally avoided in favor of support and specialist care. Intratendinous triamcinolone increases rupture risk. Monthly sheath injections accumulate that risk. Office tenotomy of a failing support tendon would accelerate collapse of the arch.",
    "id": 231
  },
  {
    "domain": "lower_extremity",
    "chapter": 25,
    "question": "A surgeon asks you to determine whether hindfoot pain arises from the subtalar joint. Which technique is most informative?",
    "options": {
      "A": "An image-guided, low-volume anesthetic injection of the posterior facet with pain scoring.",
      "B": "A large-volume injection of 10 mL of anesthetic and steroid into the sinus tarsi placed by palpation alone.",
      "C": "A landmark injection of the tibiotalar joint followed by rest for 2 weeks.",
      "D": "Empiric oral prednisone for 10 days with a symptom diary afterward."
    },
    "answer": "A",
    "explanation": "A small guided injection into the posterior facet with before and after provocation is the most specific test available. A large blind volume leaks into neighboring structures and confounds the result. Testing the tibiotalar joint answers a different question. Systemic prednisone treats many sites and cannot localize pain.",
    "id": 232
  },
  {
    "domain": "lower_extremity",
    "chapter": 25,
    "question": "A man with diabetic neuropathy has a warm, swollen midfoot and ankle, intact skin and little pain. What is the most likely priority?",
    "options": {
      "A": "Inject corticosteroid into the ankle for presumed inflammatory osteoarthritis.",
      "B": "Offload the foot and refer urgently to evaluate for acute Charcot neuroarthropathy.",
      "C": "Begin a high-load calf strengthening program to improve ankle stability.",
      "D": "Prescribe compression stockings and reassess the swelling in 3 months."
    },
    "answer": "B",
    "explanation": "Warmth and swelling in a neuropathic foot with intact skin suggest acute Charcot disease, which needs immediate offloading, though infection must also be considered. Injecting steroid could worsen infection or bone destruction. Loading exercises accelerate collapse. Waiting 3 months allows irreversible deformity.",
    "id": 233
  },
  {
    "domain": "lower_extremity",
    "chapter": 25,
    "question": "During a fibular tendon sheath injection the plunger meets firm resistance. What should you do?",
    "options": {
      "A": "Apply more pressure so that the fluid is delivered before the patient moves.",
      "B": "Switch to a larger syringe for better mechanical advantage and inject a greater total volume of anesthetic solution.",
      "C": "Continue slowly, since resistance confirms that the tip is inside the sheath.",
      "D": "Withdraw slightly until injectate flows freely around the tendon on ultrasound."
    },
    "answer": "D",
    "explanation": "Resistance suggests the needle is within tendon, so it should be pulled back until flow is free and visible in the sheath. More pressure risks intratendinous injection and rupture. A larger syringe or volume does not correct the position. Resistance does not confirm sheath placement; free flow around the tendon does.",
    "id": 234
  },
  {
    "domain": "lower_extremity",
    "chapter": 25,
    "question": "A 26-year-old has lateral ankle pain 10 weeks after an inversion sprain despite rehabilitation. What is the best next step?",
    "options": {
      "A": "Obtain magnetic resonance imaging to look for osteochondral, tendon or syndesmotic injury.",
      "B": "Give a corticosteroid injection into the anterior talofibular ligament.",
      "C": "Continue the same home exercise program unchanged for another 6 months before any further assessment of the ankle.",
      "D": "Start urate-lowering therapy for presumed gout of the lateral ankle."
    },
    "answer": "A",
    "explanation": "Persistent pain after adequate rehabilitation warrants a search for talar dome lesions, tendon tears, syndesmotic injury or occult fracture, which magnetic resonance imaging shows well. Ligament corticosteroid can impair healing. Continuing unchanged delays diagnosis. Gout is unlikely in a young person with a mechanical injury pattern.",
    "id": 235
  },
  {
    "domain": "lower_extremity",
    "chapter": 25,
    "question": "A patient asks whether hyaluronic acid is approved for his ankle osteoarthritis. What is accurate?",
    "options": {
      "A": "It is approved for all weight-bearing joints after failed corticosteroid therapy.",
      "B": "It is approved for the ankle but restricted to patients older than 65 years.",
      "C": "It is approved for knee osteoarthritis; ankle use is off-label with limited evidence.",
      "D": "It is approved for the ankle only when radiographs show end-stage joint space loss."
    },
    "answer": "C",
    "explanation": "United States approval for these products is for knee osteoarthritis, so ankle use is off-label and the supporting studies are small. There is no blanket approval for all weight-bearing joints. No ankle age restriction exists because there is no ankle approval. The product does not reliably cause infection, although any injection carries a small risk.",
    "id": 236
  },
  {
    "domain": "lower_extremity",
    "chapter": 25,
    "question": "A patient has burning numbness in the sole and a positive Tinel sign behind the medial malleolus. What should ultrasound assess?",
    "options": {
      "A": "The fibular tendons for a split tear causing referred plantar numbness.",
      "B": "The tibial nerve for a compressing cyst, varicosity or other mass lesion.",
      "C": "The anterior tibiotalar recess for effusion compressing the plantar nerves.",
      "D": "The Achilles insertion for calcification and bursal fluid that could be irritating the sural nerve from behind."
    },
    "answer": "B",
    "explanation": "Plantar burning with a Tinel sign at the tarsal tunnel points to tibial nerve compression, and ultrasound can show a ganglion, veins or accessory muscle. Fibular tendon tears cause lateral pain, not plantar numbness. An anterior effusion does not compress plantar nerves. Sural irritation would cause lateral foot symptoms rather than sole symptoms.",
    "id": 237
  },
  {
    "domain": "lower_extremity",
    "chapter": 26,
    "question": "A 46-year-old has 3 months of heel pain on first morning steps and focal medial calcaneal tubercle tenderness. What is best first?",
    "options": {
      "A": "Calf and fascia stretching, loading exercises, supportive footwear and heel cushioning.",
      "B": "An immediate corticosteroid injection into the thickest part of the plantar fascia.",
      "C": "Surgical release of the entire plantar fascia through an open incision, followed by 6 weeks of rest.",
      "D": "Six weeks of strict non-weight bearing in a cast before any exercise."
    },
    "answer": "A",
    "explanation": "Plantar fasciopathy usually responds to load management, stretching, strengthening and footwear. Early injection into the substance of the fascia risks rupture and has only short benefit. Complete surgical release destabilizes the arch and is reserved for long failed cases, typically as partial release. Cast immobilization deconditions tissue and is not first-line care.",
    "id": 238
  },
  {
    "domain": "lower_extremity",
    "chapter": 26,
    "question": "A clinician injects the plantar heel under ultrasound. Where should the drug be deposited?",
    "options": {
      "A": "Into the subcutaneous heel fat pad directly beneath the point of greatest tenderness on the calcaneus.",
      "B": "Within the body of the fascia, as one large bolus at its calcaneal origin.",
      "C": "Along the deep surface of the fascial origin, using a small volume from medial side.",
      "D": "Inside the subtalar joint, because heel pain refers from that compartment."
    },
    "answer": "C",
    "explanation": "A small medial approach injection deep to the origin targets the diseased area while protecting the fat pad and fascia. Fat pad deposition causes lasting atrophy. A large bolus within the fascia risks rupture. The subtalar joint is a different structure and is not the source of classic first-step heel pain.",
    "id": 239
  },
  {
    "domain": "lower_extremity",
    "chapter": 26,
    "question": "One week after a plantar fascia corticosteroid injection, a patient felt a pop while running and now has arch bruising. What is most likely?",
    "options": {
      "A": "A calcaneal stress fracture caused by the local anesthetic injected near bone.",
      "B": "Rupture of the plantar fascia, which needs imaging, protection and referral.",
      "C": "A steroid flare that will resolve within 24 hours without any change.",
      "D": "A Morton neuroma irritated by a recent change in arch height and by altered forefoot loading during running."
    },
    "answer": "B",
    "explanation": "A sudden pop with arch bruising after injection suggests fascia rupture, which needs ultrasound confirmation, a protective boot and specialist follow-up. Local anesthetic does not fracture bone. A flare starts within a day and does not produce a pop or bruising. A neuroma causes forefoot burning rather than sudden arch injury.",
    "id": 240
  },
  {
    "domain": "lower_extremity",
    "chapter": 26,
    "question": "A 55-year-old has burning between the third and fourth toes and a painful click on metatarsal squeeze. What is the diagnosis?",
    "options": {
      "A": "A stress fracture of the fifth metatarsal at its proximal metaphysis.",
      "B": "Plantar plate rupture of the first metatarsophalangeal joint capsule.",
      "C": "Calcaneal apophysitis with referred pain into the forefoot and toes.",
      "D": "Morton neuroma of the common plantar digital nerve in the third space."
    },
    "answer": "D",
    "explanation": "Burning into adjacent toes with a Mulder click is typical of a Morton neuroma in the third web space. A fifth metatarsal fracture causes lateral bone tenderness. A plantar plate injury produces joint swelling and instability rather than a nerve click. Calcaneal apophysitis occurs in growing children and affects the heel.",
    "id": 241
  },
  {
    "domain": "lower_extremity",
    "chapter": 26,
    "question": "When injecting a Morton neuroma, which approach is generally preferred and why?",
    "options": {
      "A": "A dorsal approach, which is less painful and spares the plantar fat pad.",
      "B": "A plantar approach through the sole, which is nearly painless because the weight-bearing skin has few nerve endings.",
      "C": "A medial approach through the first metatarsophalangeal joint into the space.",
      "D": "A posterior approach behind the medial malleolus toward the tibial nerve."
    },
    "answer": "A",
    "explanation": "Entering from the top of the foot is better tolerated and avoids injecting the weight-bearing fat pad. The sole is richly innervated, so plantar puncture is often painful. A route through the first joint cannot reach the third web space. An injection behind the malleolus blocks the whole nerve and does not treat a focal neuroma.",
    "id": 242
  },
  {
    "domain": "lower_extremity",
    "chapter": 26,
    "question": "A patient with chronic kidney disease has acute first metatarsophalangeal gout confirmed by crystals. Infection is unlikely. Which option is reasonable?",
    "options": {
      "A": "High-dose indomethacin for 2 weeks with daily monitoring of symptoms only.",
      "B": "An intra-articular corticosteroid with a small volume into the joint.",
      "C": "Start allopurinol at a high dose and withhold any anti-inflammatory therapy.",
      "D": "Oral colchicine at full dose without any adjustment for kidney function."
    },
    "answer": "B",
    "explanation": "A local corticosteroid treats a single joint with minimal systemic exposure, which suits kidney disease. High-dose indomethacin can cause acute kidney injury. High-dose allopurinol alone does not treat the flare and raises hypersensitivity risk. Full-dose colchicine without adjustment risks serious toxicity when clearance is reduced.",
    "id": 243
  },
  {
    "domain": "lower_extremity",
    "chapter": 26,
    "question": "A woman has swelling under the second metatarsophalangeal joint and dorsal drawer instability of the toe. What is best?",
    "options": {
      "A": "Give one corticosteroid injection into the joint and allow unrestricted running.",
      "B": "Neurectomy of the third web space nerve to relieve forefoot pressure.",
      "C": "A walking program in flexible minimalist footwear to strengthen the toe.",
      "D": "Protect with taping, a metatarsal pad and stiff sole, and refer if it progresses."
    },
    "answer": "D",
    "explanation": "Instability suggests a plantar plate tear, so support and offloading are appropriate. Repeated steroid weakens the plate and capsule and can cause dislocation. Neurectomy treats a neuroma, not joint instability. Flexible minimal shoes increase forefoot load on an injured plate.",
    "id": 244
  },
  {
    "domain": "lower_extremity",
    "chapter": 26,
    "question": "A 10-year-old soccer player has posterior heel pain that worsens with activity and tenderness at the calcaneal growth center. What is appropriate?",
    "options": {
      "A": "An ultrasound-guided corticosteroid injection into the calcaneal apophysis.",
      "B": "A short leg cast and no weight bearing until the growth center fuses.",
      "C": "Heel cups, calf stretching and activity modification without any injection.",
      "D": "A 6-week course of broad-spectrum antibiotics for presumed bone infection."
    },
    "answer": "C",
    "explanation": "This is calcaneal apophysitis, a self-limiting traction condition managed with cushioning, stretching and load control. Corticosteroid injection near a growth center is not used. Surgery is not indicated for this benign problem. Antibiotics are reserved for evidence of infection, which the typical activity-related picture does not show.",
    "id": 245
  },
  {
    "domain": "lower_extremity",
    "chapter": 26,
    "question": "A patient has had 3 heel corticosteroid injections and persistent pain with thinned fat pad. What is the best next step?",
    "options": {
      "A": "Reassess the diagnosis and choose nonsteroid options rather than a fourth injection.",
      "B": "Give a fourth injection with double dose to overcome the previous weak response.",
      "C": "Give a fourth injection from a plantar approach to reach the fascia more directly.",
      "D": "Refer now for complete surgical release of the plantar fascia."
    },
    "answer": "A",
    "explanation": "After several injections with atrophy, further steroid raises rupture and atrophy risk, so the diagnosis and nonsteroid options such as shockwave therapy or surgical opinion should be reviewed. Doubling the dose adds harm. Steroid into fat worsens atrophy rather than restoring it. Barefoot walking on hard floors increases heel pain and load.",
    "id": 246
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 27,
    "question": "A 36-year-old has a tender taut band in the upper trapezius that reproduces her temporal headache. Which is the best finding for diagnosis?",
    "options": {
      "A": "A high erythrocyte sedimentation rate showing inflammation within the muscle.",
      "B": "An abnormal radiograph showing loss of the normal cervical spine curve.",
      "C": "Reproduction of her familiar pain by pressure on a spot within a taut band.",
      "D": "Magnetic resonance imaging showing a focal bright signal in the trapezius."
    },
    "answer": "C",
    "explanation": "Myofascial pain is a clinical diagnosis based on a tender spot in a taut band that reproduces the usual pain, with other causes excluded. A raised sedimentation rate points toward inflammatory disease. Loss of cervical curve is nonspecific and common. Magnetic resonance imaging does not diagnose trigger points and is not needed here.",
    "id": 247
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 27,
    "question": "A 71-year-old has 2 months of shoulder and hip girdle aching, 1 hour of morning stiffness and a sedimentation rate of 58. What is most appropriate?",
    "options": {
      "A": "Weekly trigger point injections with lidocaine into the most tender deltoid and gluteal muscle points.",
      "B": "Dry needling of the trapezius followed by a home stretching program.",
      "C": "A trial of cyclobenzaprine at bedtime for presumed myofascial pain.",
      "D": "Evaluate for polymyalgia rheumatica and ask about giant cell arteritis symptoms."
    },
    "answer": "D",
    "explanation": "Age over 50, girdle stiffness and a high sedimentation rate suggest polymyalgia rheumatica, and headache, jaw claudication and visual symptoms must be sought. Weekly injections and dry needling treat the wrong process and delay therapy. A sedating muscle relaxant is hazardous in older adults and does not treat inflammatory disease.",
    "id": 248
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 27,
    "question": "Which technique best reduces pneumothorax risk when needling the upper trapezius in a thin patient?",
    "options": {
      "A": "Lift the muscle with a pincer grasp and direct the needle away from the chest.",
      "B": "Insert a 3-inch needle perpendicular to the skin while the patient inhales deeply.",
      "C": "Press firmly downward on the muscle and advance straight toward the ribs.",
      "D": "Needle the muscle with the patient standing and leaning slightly forward."
    },
    "answer": "A",
    "explanation": "Lifting the muscle away from the thorax and angling the needle within the fold keeps the tip clear of the pleura. A long perpendicular needle during a deep breath maximizes the chance of entering the lung. Pressing down thins the tissue over the pleura. A standing patient may faint or move, and posture does not protect the lung.",
    "id": 249
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 27,
    "question": "A thin man develops pleuritic pain and breathlessness an hour after rhomboid injection. What is the best next step?",
    "options": {
      "A": "Reassure him that soreness from needling often causes some discomfort on breathing for a day or two.",
      "B": "Assess vital signs, oxygenation and obtain chest ultrasound or radiography now.",
      "C": "Prescribe ibuprofen and book a routine review visit in 3 to 5 days.",
      "D": "Repeat the injection with more lidocaine to relieve the chest wall spasm."
    },
    "answer": "B",
    "explanation": "Pleuritic pain with breathlessness after chest wall needling is pneumothorax until excluded, and needs immediate assessment and imaging. Reassurance or delayed follow-up risks progression to tension physiology. Further injection could worsen the injury and adds anesthetic exposure without addressing the cause.",
    "id": 250
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 27,
    "question": "Which statement best describes how dry needling compares with lidocaine injection for trigger points?",
    "options": {
      "A": "Dry needling is ineffective unless a small dose of corticosteroid is added.",
      "B": "Lidocaine injection produces permanent relief that dry needling cannot provide.",
      "C": "Dry needling is preferred when the skin over the site is infected, because nothing is injected.",
      "D": "Pain relief is often similar, and anesthetic may lessen soreness after treatment."
    },
    "answer": "D",
    "explanation": "Trials generally show comparable relief, suggesting that mechanical stimulation matters, while local anesthetic may reduce post-procedure soreness. Corticosteroid is not needed to make needling work and adds risk. Lidocaine does not give permanent relief. Any needle through infected skin is contraindicated, whether or not fluid is injected.",
    "id": 251
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 27,
    "question": "A 60 kg woman is to receive plain 1% lidocaine for several muscles. What is her approximate maximum dose?",
    "options": {
      "A": "270 mg, which equals about 27 mL of 1% lidocaine solution.",
      "B": "600 mg, which equals about 60 mL of 1% lidocaine solution.",
      "C": "420 mg, which equals about 42 mL of 1% lidocaine solution.",
      "D": "90 mg, which equals about 9 mL of 1% lidocaine solution."
    },
    "answer": "A",
    "explanation": "The usual plain lidocaine limit is about 4.5 mg/kg, which for 60 kg is 270 mg, or 27 mL of a 10 mg/mL solution. The 600 mg figure doubles the safe amount. The 420 mg figure reflects the higher limit used with epinephrine. A 90 mg ceiling is far below the usual limit and would unnecessarily restrict treatment.",
    "id": 252
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 27,
    "question": "During piriformis needling, a patient reports sudden electric pain shooting down the leg. What should the clinician do?",
    "options": {
      "A": "Continue injecting so that the anesthetic numbs the irritated nerve quickly.",
      "B": "Advance the needle deeper until the shooting sensation stops on its own.",
      "C": "Stop, withdraw and reposition the needle before injecting any solution.",
      "D": "Inject corticosteroid at that point to treat the suspected nerve irritation."
    },
    "answer": "C",
    "explanation": "Electric radiating pain suggests the needle is touching the sciatic nerve, so injection must stop and the tip be moved. Injecting into a nerve can cause lasting injury. Advancing deeper worsens penetration. Corticosteroid placed into nerve tissue adds chemical injury and is never a remedy for needle contact.",
    "id": 253
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 27,
    "question": "A patient has had brief relief from 3 injection sessions, with new foot numbness and a reduced ankle reflex. What is best?",
    "options": {
      "A": "Schedule weekly injections for 2 more months to break the pain cycle.",
      "B": "Reassess for lumbar radiculopathy before any further trigger point procedure.",
      "C": "Switch to botulinum toxin, which is approved for chronic myofascial pain.",
      "D": "Add triamcinolone to each injection to lengthen the duration of relief."
    },
    "answer": "B",
    "explanation": "New sensory and reflex changes indicate possible nerve root compression, so the diagnosis must be revisited. More injections delay evaluation. Botulinum toxin is not approved for myofascial pain. Adding triamcinolone has not been shown to improve results and does not address a neurologic deficit.",
    "id": 254
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 27,
    "question": "A clinician injects trigger points in the trapezius, levator scapulae and rhomboid on one side. How should this be coded?",
    "options": {
      "A": "CPT 20552, because injections were limited to one side of the body.",
      "B": "CPT 20560, because local anesthetic was delivered through fine needles.",
      "C": "CPT 20552 billed 3 times, once for each separate muscle injected.",
      "D": "CPT 20553, because 3 or more muscles were injected at this encounter."
    },
    "answer": "D",
    "explanation": "Coding for trigger point injection is based on the number of muscles, and 3 or more is 20553. Side of body does not change the count. Code 20560 is for needle insertion without injection. Billing the 1 to 2 muscle code repeatedly is incorrect because the muscle count is captured in a single code.",
    "id": 255
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 28,
    "question": "A 68-year-old woman with osteoporosis on long-term prednisone has new sacral pain after a minor misstep, with painful sacroiliac tests and normal radiographs. What is the best next step?",
    "options": {
      "A": "Ultrasound-guided sacroiliac joint injection with triamcinolone and bupivacaine, followed by a structured pain diary review",
      "B": "A second set of plain radiographs in 6 months if the pain has persisted",
      "C": "Magnetic resonance imaging or computed tomography to evaluate for a sacral insufficiency fracture",
      "D": "Referral for lumbar medial branch blocks to evaluate facet joints as the source"
    },
    "answer": "C",
    "explanation": "Osteoporosis, corticosteroid use and minor trauma make a sacral insufficiency fracture likely, and radiographs often miss it, so cross-sectional imaging is needed. Injecting the sacroiliac joint would mask a fracture and add steroid to fragile bone. Waiting months for repeat films delays offloading and bone treatment. Medial branch blocks address lumbar facet pain, which does not explain acute sacral pain with this history.",
    "id": 256
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 28,
    "question": "A 41-year-old runner has 4 months of unilateral pain just below the posterior superior iliac spine. Which finding best supports the sacroiliac joint as the source?",
    "options": {
      "A": "Three or more sacroiliac provocation maneuvers reproduce the familiar posterior pain",
      "B": "A lumbar magnetic resonance study shows a small central disc bulge with mild facet arthropathy at L4-L5",
      "C": "A single positive flexion, abduction and external rotation test that reproduces anterior groin pain",
      "D": "Pain radiating below the knee with a diminished ankle reflex on the same side"
    },
    "answer": "A",
    "explanation": "Combining provocation tests, with 3 or more positive, meaningfully raises the likelihood of sacroiliac pain. A small disc bulge is common in people without symptoms and does not locate the pain. Groin pain with the flexion, abduction and external rotation maneuver suggests the hip. Pain below the knee with reflex loss indicates radiculopathy from an S1 root problem.",
    "id": 257
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 28,
    "question": "During ultrasound-guided sacroiliac injection, the clinician sees a gap in the sacral surface medial to the expected joint line. What does this most likely represent?",
    "options": {
      "A": "The greater sciatic notch carrying the sciatic nerve and the superior gluteal vessels",
      "B": "The synovial portion of the sacroiliac joint, which is the preferred needle target",
      "C": "A stress fracture through the sacral ala that requires urgent cross-sectional imaging",
      "D": "A posterior sacral foramen carrying a sacral nerve, which the needle should not enter"
    },
    "answer": "D",
    "explanation": "Posterior sacral foramina appear as breaks in the bright sacral contour medial to the joint and transmit nerves, so they must be distinguished from the joint. The sciatic notch lies inferior and lateral, below the ilium. The synovial joint is the cleft between sacrum and ilium, not a gap within the sacrum. A fracture is possible in the right setting, but a regular opening in this position is normal anatomy.",
    "id": 258
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 28,
    "question": "A 57-year-old man with 3 months of axial back pain asks about radiofrequency neurotomy for suspected lumbar facet pain. What should happen first?",
    "options": {
      "A": "Intra-articular steroid injections into the lumbar facet joints at three levels on both sides",
      "B": "Diagnostic medial branch blocks with small volumes and a predefined threshold for relief",
      "C": "A transforaminal epidural injection with dexamethasone at the most degenerated level",
      "D": "Lumbar radiofrequency directly, guided by the facet arthropathy seen on his imaging"
    },
    "answer": "B",
    "explanation": "Selection for neurotomy rests on relief after medial branch blocks because examination and imaging cannot confirm facet pain. Injecting all facet joints adds steroid without clear diagnostic value and has weak support. Transforaminal injection targets radicular pain, which he does not describe. Proceeding from imaging alone is unreliable, since arthropathy is common in pain-free adults.",
    "id": 259
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 28,
    "question": "A 49-year-old woman with cervical radiculopathy is scheduled for a cervical transforaminal epidural injection. Which corticosteroid choice is most appropriate?",
    "options": {
      "A": "Triamcinolone acetonide suspension, because its larger particles keep the drug at the inflamed nerve root longer",
      "B": "Methylprednisolone acetate suspension, because a depot formulation lowers the dose needed for relief",
      "C": "Betamethasone acetate and phosphate suspension, because combining two salts extends the anti-inflammatory effect",
      "D": "Dexamethasone sodium phosphate, because it is nonparticulate and less likely to occlude arteries"
    },
    "answer": "D",
    "explanation": "Nonparticulate dexamethasone is advised for cervical transforaminal injection because particulate steroid entering a radiculomedullary or vertebral artery can cause spinal cord or brain infarction. Triamcinolone, methylprednisolone and the betamethasone suspension all contain particles or aggregates, so longer local residence or depot action does not offset the embolic risk.",
    "id": 260
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 28,
    "question": "A 33-year-old who injects drugs has fever, severe right buttock pain and cannot bear weight. Magnetic resonance imaging shows sacroiliac fluid. What is the best next step?",
    "options": {
      "A": "Obtain blood cultures and arrange image-guided joint aspiration, with antibiotics guided by severity",
      "B": "Inject triamcinolone into the joint under ultrasound and reassess symptoms after one week",
      "C": "Prescribe a nonsteroidal anti-inflammatory drug and physical therapy for inflammatory sacroiliitis",
      "D": "Order HLA-B27 testing and refer to rheumatology before obtaining any further studies"
    },
    "answer": "A",
    "explanation": "Fever, injection drug use and sacroiliac fluid indicate septic sacroiliitis until proven otherwise, so cultures and sampling come first and a septic patient receives antibiotics without delay. Steroid injection into an infected joint worsens the infection. Treating as inflammatory disease or waiting for HLA-B27 testing delays therapy for a potentially destructive infection.",
    "id": 261
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 28,
    "question": "A 74-year-old on apixaban for atrial fibrillation needs a sacroiliac joint injection for confirmed mechanical pain. How should the anticoagulant be managed?",
    "options": {
      "A": "Stop apixaban for 7 days and bridge with therapeutic enoxaparin until the morning of injection",
      "B": "Stop apixaban for 3 days because spine-region procedures carry a high bleeding risk",
      "C": "Continue apixaban in usual circumstances, since this is classified as a low bleeding risk procedure",
      "D": "Switch to warfarin 2 weeks beforehand so the effect can be measured with a blood test"
    },
    "answer": "C",
    "explanation": "Sacroiliac joint injection is treated as low risk, similar to peripheral joint injection, so anticoagulation usually continues after checking kidney function and other bleeding factors. A week of interruption with bridging adds both bleeding and complexity. Not every procedure near the spine is high risk, and unnecessary interruption raises stroke risk. Switching drugs adds instability without benefit.",
    "id": 262
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 28,
    "question": "A 38-year-old woman at 30 weeks of pregnancy has posterior pelvic pain with positive sacroiliac tests and no red flags. What is the best initial management?",
    "options": {
      "A": "Fluoroscopic sacroiliac injection with contrast to confirm intra-articular needle position",
      "B": "Education, a pelvic support belt and supervised exercise",
      "C": "Computed tomography of the pelvis to exclude a stress reaction before any treatment",
      "D": "A daily nonsteroidal anti-inflammatory drug through delivery, with limited activity and bed rest"
    },
    "answer": "B",
    "explanation": "Pelvic girdle pain in pregnancy is first treated with education, support and exercise. Fluoroscopy and computed tomography expose the fetus to radiation and are not justified without red flags. Nonsteroidal anti-inflammatory drugs are avoided from about 20 weeks because of fetal kidney effects and later ductal closure, and bed rest worsens deconditioning.",
    "id": 263
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 28,
    "question": "A 62-year-old has 2 days of back pain with new urinary retention and numbness of the perineum, and requests an epidural injection. What is the best disposition?",
    "options": {
      "A": "Emergency transfer for urgent magnetic resonance imaging and spine surgical evaluation",
      "B": "Outpatient image-guided epidural steroid injection within 1 week, after anticoagulant review and written consent",
      "C": "Oral corticosteroid taper with a return visit in 2 weeks to repeat the neurologic examination",
      "D": "Bladder catheter placement in clinic, then routine referral to physical therapy and urology"
    },
    "answer": "A",
    "explanation": "Urinary retention with saddle anesthesia suggests cauda equina syndrome, which needs immediate imaging and decompression when confirmed. An epidural injection could worsen compression and delays surgery. A steroid taper and delayed reassessment risk permanent deficits. Catheterization with routine referrals treats the bladder while missing the compressive emergency.",
    "id": 264
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 29,
    "question": "A 60 kg woman needs a field block with plain lidocaine. What is the approximate maximum dose, using commonly cited limits?",
    "options": {
      "A": "120 mg, which equals 12 mL of a 1 percent solution in this patient",
      "B": "270 mg, which equals 27 mL of a 1 percent solution in this patient",
      "C": "420 mg, which equals 42 mL of a 1 percent solution in this patient",
      "D": "500 mg, which equals 50 mL of a 1 percent solution in this patient"
    },
    "answer": "B",
    "explanation": "The plain lidocaine ceiling is about 4.5 mg/kg, or 270 mg for 60 kg, and 1 percent solution holds 10 mg/mL. A 120 mg figure corresponds to 2 mg/kg and is unnecessarily low as a maximum. A 420 mg figure reflects 7 mg/kg, which applies when epinephrine is added. A 500 mg figure is the absolute cap with epinephrine, not the weight-based limit for plain drug.",
    "id": 265
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 29,
    "question": "Minutes after a nerve block, a 70 kg man reports a metallic taste and tinnitus, then has a seizure and wide-complex rhythm. Which treatment is most important alongside airway support?",
    "options": {
      "A": "Intravenous lidocaine bolus to suppress the ventricular rhythm before further drug therapy",
      "B": "Intravenous vasopressin followed by a calcium channel blocker to control blood pressure and ventricular rate",
      "C": "Large doses of propofol to stop the seizure and deliver a lipid load together, then repeat",
      "D": "Intravenous 20 percent lipid emulsion bolus followed by an infusion, with benzodiazepine for seizure"
    },
    "answer": "D",
    "explanation": "Early 20 percent lipid emulsion with benzodiazepine seizure control and airway support is the core treatment for local anesthetic systemic toxicity. Lidocaine adds more local anesthetic. Vasopressin and calcium channel blockers are specifically avoided. Propofol has a low lipid content and can worsen cardiac depression, so it does not substitute for emulsion.",
    "id": 266
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 29,
    "question": "A clinician performs an ultrasound-guided suprascapular block in the supraspinous fossa. Which technique point best reduces pneumothorax risk?",
    "options": {
      "A": "Aim the needle in plane at the floor of the fossa, keeping the tip visible",
      "B": "Direct the needle anteriorly through the suprascapular notch below the transverse ligament",
      "C": "Use a short-axis out-of-plane approach without identifying the floor of the fossa",
      "D": "Inject a 20 mL volume so the solution reaches the nerve from a distance"
    },
    "answer": "A",
    "explanation": "Keeping the tip visible and aiming at the bony floor of the fossa keeps the needle away from the pleura. Passing through the notch brings the tip closer to the lung. An out-of-plane approach without bony identification loses tip control. A large volume increases toxicity and does not protect the pleura.",
    "id": 267
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 29,
    "question": "A 52-year-old with obesity has burning anterolateral thigh pain, normal strength and reflexes, and symptoms worse with a tool belt. What is the best next step?",
    "options": {
      "A": "Lumbar fusion referral after magnetic resonance imaging shows age-related disc changes",
      "B": "Femoral nerve block at the inguinal crease with a long-acting anesthetic",
      "C": "Remove the compressing belt, address weight and glucose and reassess before any injection",
      "D": "Quadriceps electromyography followed by intravenous corticosteroid therapy for femoral neuritis"
    },
    "answer": "C",
    "explanation": "Sensory symptoms with normal strength and reflexes fit meralgia paresthetica, which often improves once compression and contributors are addressed. Fusion for incidental imaging changes is inappropriate. The femoral nerve supplies motor function and is not the source. Femoral neuritis would cause weakness or reflex change, and intravenous steroid has no role here.",
    "id": 268
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 29,
    "question": "Which genicular nerve is usually not targeted, because of the risk to a nearby motor nerve?",
    "options": {
      "A": "Inferolateral genicular, because it lies close to the common peroneal nerve near the fibular head",
      "B": "Superolateral genicular, because it lies close to the femoral artery and saphenous nerve within the adductor canal",
      "C": "Superomedial genicular, because it lies close to the obturator nerve within the joint capsule",
      "D": "Inferomedial genicular, because it lies close to the tibial nerve behind the medial meniscus"
    },
    "answer": "A",
    "explanation": "The inferolateral branch runs near the common peroneal nerve, and injury can cause foot drop, so it is usually spared. The superolateral branch lies on the distal femur, away from the adductor canal. The superomedial branch is a routine target and does not sit beside the obturator trunk. The inferomedial branch lies on the medial tibia beneath the collateral ligament, not by the tibial nerve.",
    "id": 269
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 29,
    "question": "During carpal hydrodissection with 5 percent dextrose, the patient describes sharp electric pain and the nerve enlarges on screen. What should the clinician do?",
    "options": {
      "A": "Continue slowly, since nerve swelling shows that the fluid is separating adhesions inside the sheath",
      "B": "Stop injecting and reposition the needle outside the nerve before any further fluid is given",
      "C": "Add 2 percent lidocaine through the same needle to reduce discomfort and complete the volume",
      "D": "Increase injection pressure briefly so that the tip clears the tissue and flow improves"
    },
    "answer": "B",
    "explanation": "Electric pain with nerve swelling indicates intraneural injection, so injection stops and the needle is withdrawn outside the epineurium. Continuing or increasing pressure damages fascicles. Adding more concentrated anesthetic hides the warning signal and may worsen injury without moving the tip.",
    "id": 270
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 29,
    "question": "A 72-year-old has thenar wasting, constant numbness and severe slowing on median nerve conduction studies. She asks for hydrodissection. What is the best advice?",
    "options": {
      "A": "Perform hydrodissection monthly for 6 months, then repeat nerve conduction studies if symptoms persist",
      "B": "Inject a large dose of corticosteroid into the carpal tunnel and continue night splinting",
      "C": "Start a course of nerve gliding exercises and reassess in 12 months with a symptom score",
      "D": "Refer for surgical carpal tunnel release, because severe findings risk permanent loss with delay"
    },
    "answer": "D",
    "explanation": "Wasting, constant sensory loss and severe conduction slowing are indications for decompression. Repeated hydrodissection, corticosteroid and splinting or exercise alone postpone definitive treatment while axonal damage progresses, and a 12-month reassessment is far too late.",
    "id": 271
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 29,
    "question": "A 66-year-old with diabetes receives an ankle block before a forefoot procedure. Which discharge instruction matters most?",
    "options": {
      "A": "Walk barefoot at home so that returning sensation can be noticed early",
      "B": "Resume driving immediately, because an ankle block affects sensation but not ankle strength",
      "C": "Protect the numb foot from heat and pressure, and avoid driving until sensation returns",
      "D": "Soak the foot in warm water for 30 minutes to assess returning feeling"
    },
    "answer": "C",
    "explanation": "A numb foot cannot detect burns or pressure, and loss of control makes driving unsafe. Walking barefoot invites unnoticed injury, and a warm soak invites thermal injury, especially with preexisting neuropathy. Driving immediately is unsafe because motor branches and proprioception can be affected.",
    "id": 272
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 29,
    "question": "A 24-year-old with a closed forearm fracture and increasing pain requests a long-acting nerve block before observation overnight. What is the main concern?",
    "options": {
      "A": "The block could mask pain from developing compartment syndrome and delay urgent fasciotomy",
      "B": "The block could cause permanent growth disturbance by affecting the distal radial physis",
      "C": "The block could prevent fracture healing by interrupting blood flow to the callus",
      "D": "The block could cause systemic opioid withdrawal when the anesthetic effect wears off"
    },
    "answer": "A",
    "explanation": "Escalating pain after forearm fracture is an early sign of compartment syndrome, which a dense long-acting block can hide. Local anesthetic around a nerve does not disturb growth plates or stop callus formation. Local anesthetics are not opioids, so withdrawal does not occur.",
    "id": 273
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 30,
    "question": "A 46-year-old has 3 weeks of lateral elbow pain after painting a house and asks for percutaneous tenotomy. What is the best next step?",
    "options": {
      "A": "Schedule needle tenotomy with platelet-rich plasma within 1 week to prevent chronic degeneration",
      "B": "Perform ultrasonic tenotomy under local anesthesia after confirming a hypoechoic tendon",
      "C": "Recommend load modification and a progressive strengthening program with planned reassessment",
      "D": "Inject corticosteroid into the tendon origin and repeat monthly until pain resolves"
    },
    "answer": "C",
    "explanation": "Symptoms of 3 weeks call for load management and progressive exercise, since most cases improve without procedures. Early needle or ultrasonic tenotomy exposes the patient to cost and risk before conservative care has had a chance. Repeated intratendinous corticosteroid weakens collagen, raises rupture risk and is linked with worse longer-term results.",
    "id": 274
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 30,
    "question": "During needle tenotomy of the common extensor tendon, which deeper structure should be protected to avoid elbow instability?",
    "options": {
      "A": "Ulnar collateral ligament on the medial side of the elbow, deep to the flexor origin",
      "B": "Lateral ulnar collateral ligament, which lies deep to the common extensor origin",
      "C": "Median nerve, which crosses the lateral epicondyle beneath the extensor mass",
      "D": "Distal biceps tendon where it inserts on the radial tuberosity anteriorly"
    },
    "answer": "B",
    "explanation": "Injury to the lateral ulnar collateral ligament can cause posterolateral rotatory instability, so needle passes stay within abnormal tendon. The ulnar collateral ligament is medial and not in this field. The median nerve runs anteromedially, not over the lateral epicondyle. The distal biceps insertion is anterior and deep in the forearm.",
    "id": 275
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 30,
    "question": "A 70-year-old with a cardiac implantable defibrillator is scheduled for genicular radiofrequency ablation. What is the most important additional step?",
    "options": {
      "A": "Place the grounding pad on the upper chest beside the generator to shorten the current path",
      "B": "Cancel the procedure, since any implanted cardiac device rules out radiofrequency energy",
      "C": "Place a magnet over the device during lesioning without contacting the device team",
      "D": "Coordinate with the device team for a plan covering interference and monitoring before the procedure"
    },
    "answer": "D",
    "explanation": "Radiofrequency current can interfere with defibrillator sensing, so a plan with the device clinic, including monitoring and possible reprogramming, is required. A pad near the generator directs current across the device. An implant is a precaution rather than an absolute bar. An unsupervised magnet can disable therapy and is unsafe.",
    "id": 276
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 30,
    "question": "A patient asks why pain can return months after conventional radiofrequency ablation of the genicular nerves. Which explanation is correct?",
    "options": {
      "A": "The treated nerve segment can regenerate over time, so relief is temporary and treatment may be repeated",
      "B": "The heated cartilage slowly repairs itself and grows new pain fibers within the damaged joint surface",
      "C": "The lesion only blocks conduction chemically, and the block wears off like a local anesthetic",
      "D": "The procedure changes knee alignment, and pain returns when alignment reverts to baseline"
    },
    "answer": "A",
    "explanation": "Thermal lesions coagulate a segment of nerve, and axons can regrow, so relief commonly lasts months and may be repeated. The procedure does not treat or regrow cartilage. No electrode or drug is left behind. Ablation leaves alignment unchanged.",
    "id": 277
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 30,
    "question": "A 58-year-old with cold urticaria asks about cryoneurolysis before knee arthroplasty. What is the best advice?",
    "options": {
      "A": "Proceed with cryoneurolysis after oral antihistamine, because cold reactions are limited to the skin",
      "B": "Proceed with a shorter freezing cycle and a warming blanket, which removes the risk of systemic cold reactions",
      "C": "Avoid cryoneurolysis and discuss other analgesic options, since cold disorders are contraindications",
      "D": "Choose a motor nerve target instead, because motor fibers tolerate freezing more safely"
    },
    "answer": "C",
    "explanation": "Cold urticaria, cryoglobulinemia and related disorders are contraindications because cold exposure can provoke severe reactions. Antihistamines and shorter cycles do not reliably prevent them. Freezing a motor nerve would cause weakness and does not address the hazard.",
    "id": 278
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 30,
    "question": "A 62-year-old asks about an umbilical cord product a local clinic advertises for knee arthritis. Which statement is most accurate?",
    "options": {
      "A": "It is approved by the Food and Drug Administration for knee osteoarthritis when injected by a physician",
      "B": "It contains living stem cells proven to regrow cartilage in large randomized controlled trials",
      "C": "It is safe by definition because donated birth tissue cannot transmit infection",
      "D": "It is not approved for this use, evidence is lacking and serious infections have been reported"
    },
    "answer": "D",
    "explanation": "Umbilical cord and similar products are not approved for osteoarthritis, evidence of benefit is inadequate and the agency has warned of serious infections from unapproved products. Approval for knee arthritis does not exist. Cartilage regrowth has not been proven, and donated tissue can be contaminated.",
    "id": 279
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 30,
    "question": "A 55-year-old requests ultrasound-guided release for persistent thumb triggering. Which anatomic feature raises particular concern at the thumb?",
    "options": {
      "A": "The ulnar artery and nerve cross obliquely over the A1 pulley at the metacarpophalangeal crease",
      "B": "The radial digital nerve crosses obliquely near the A1 pulley and is at risk",
      "C": "The flexor digitorum superficialis splits around the A1 pulley of the thumb",
      "D": "The median motor branch runs within the lumen of the flexor sheath"
    },
    "answer": "B",
    "explanation": "The radial digital nerve of the thumb crosses obliquely close to the A1 pulley, so percutaneous release there carries added risk and open release is often preferred. The ulnar artery is on the other side of the wrist. The thumb has a single long flexor and no superficialis tendon. The recurrent motor branch does not lie inside the flexor sheath.",
    "id": 280
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 30,
    "question": "Which tendon procedure plan best reflects current practice after needle tenotomy of the patellar tendon?",
    "options": {
      "A": "Relative rest briefly, then a graded loading program, avoiding NSAIDs early where safe",
      "B": "Full immobilization in a long leg cast for 8 weeks, followed by unrestricted sport",
      "C": "Immediate return to jumping sport with a patellar strap, and NSAIDs scheduled around the clock for 2 weeks",
      "D": "A second tenotomy at 2 weeks regardless of symptoms, to complete the healing response"
    },
    "answer": "A",
    "explanation": "Brief protection followed by progressive loading supports tendon remodeling, and many protocols limit early NSAID use. Long casting causes deconditioning and stiffness. Immediate jumping risks reinjury, and scheduled NSAIDs run against the usual protocol. A routine repeat procedure at 2 weeks has no rationale before healing can be judged.",
    "id": 281
  },
  {
    "domain": "spine_nerve_advanced",
    "chapter": 30,
    "question": "A trial reports that a new injection lowered pain by 0.6 points on a 10-point scale compared with placebo. How should this be interpreted?",
    "options": {
      "A": "It proves the injection should replace exercise for all patients with this condition",
      "B": "It shows no difference, because pain scales cannot measure change below 3 points",
      "C": "It may be statistically significant but is likely too small to matter to most individual patients",
      "D": "It confirms durable benefit, since placebo-controlled trials are designed to measure long-term effects well"
    },
    "answer": "C",
    "explanation": "A difference near 0.6 is below the roughly 2 point change usually considered clinically meaningful for chronic pain, even if statistically significant. It does not justify replacing exercise. Pain scales can detect smaller changes at group level. Placebo control does not by itself establish durability.",
    "id": 282
  },
  {
    "domain": "safety_practice",
    "chapter": 31,
    "question": "Ten minutes after a shoulder injection, a 34-year-old develops hives, hoarseness and blood pressure of 78/44 mm Hg. What is the first drug to give?",
    "options": {
      "A": "Intravenous diphenhydramine 50 mg and famotidine 20 mg, followed by reassessment of airway and blood pressure",
      "B": "Intravenous methylprednisolone 125 mg, repeated if wheeze or hypotension continues",
      "C": "Nebulized albuterol with oxygen, followed by a second dose after 10 minutes",
      "D": "Intramuscular epinephrine 0.5 mg (1 mg/mL) into the anterolateral thigh, repeated as needed"
    },
    "answer": "D",
    "explanation": "Epinephrine is the first-line treatment for anaphylaxis and acts on airway, vessels and mast cells. Antihistamines treat only skin symptoms and corticosteroids act slowly. Albuterol helps bronchospasm but does not treat shock or upper airway swelling.",
    "id": 283
  },
  {
    "domain": "safety_practice",
    "chapter": 31,
    "question": "A 22-year-old turns pale and collapses briefly during a knee injection. Pulse is 46 and regular, and she regains awareness within seconds. What is the best immediate action?",
    "options": {
      "A": "Keep her supine with legs raised, monitor her and delay standing",
      "B": "Give intramuscular epinephrine 0.3 mg and arrange emergency transfer for observation",
      "C": "Seat her upright with her head between her knees while completing the injection",
      "D": "Administer intravenous benzodiazepine for the brief jerking movements she had"
    },
    "answer": "A",
    "explanation": "A slow pulse, pallor and rapid recovery are typical of vasovagal syncope, managed by positioning and monitoring. Epinephrine is for anaphylaxis, which would bring tachycardia, hives or airway signs. Sitting up risks another faint, and the procedure should stop. Brief jerks with syncope are not a seizure requiring medication.",
    "id": 284
  },
  {
    "domain": "safety_practice",
    "chapter": 31,
    "question": "Three days after a knee injection, a 67-year-old has worsening pain, warmth and effusion with temperature 38.3 C. He is stable. What is the best next step?",
    "options": {
      "A": "Start oral cephalexin by telephone, ice the knee and review in 1 week",
      "B": "Recommend ice and naproxen for a presumed steroid flare and follow up in several days",
      "C": "Aspirate the knee for cell count, Gram stain, culture and crystals before starting antibiotics",
      "D": "Inject a second corticosteroid dose to control the inflammation and reassess tomorrow"
    },
    "answer": "C",
    "explanation": "Progressive symptoms with fever 3 days after injection suggest septic arthritis, so fluid should be sampled before antibiotics in a stable patient, followed by urgent orthopedic care. Antibiotics by phone obscure cultures and delay drainage. A flare begins within hours and improves. Further steroid worsens infection.",
    "id": 285
  },
  {
    "domain": "safety_practice",
    "chapter": 31,
    "question": "After trigger point injections over the upper trapezius, a thin 30-year-old develops sharp chest pain and breathlessness with reduced breath sounds. Vital signs are stable. What is the best next step?",
    "options": {
      "A": "Reassure her that post-injection muscle soreness is expected, and ask her to return tomorrow if it persists",
      "B": "Assess oxygen saturation and obtain chest ultrasound or radiograph for possible pneumothorax",
      "C": "Give intramuscular epinephrine for suspected allergy to the local anesthetic used",
      "D": "Order a D-dimer test and start anticoagulation before further evaluation of her chest"
    },
    "answer": "B",
    "explanation": "Pleuritic pain and reduced breath sounds after needling near the chest wall suggest pneumothorax, which needs imaging and monitoring. Dismissing it as soreness risks progression. Nothing suggests allergy. Anticoagulating without diagnosis is unsafe and does not address the likely injury.",
    "id": 286
  },
  {
    "domain": "safety_practice",
    "chapter": 31,
    "question": "A 55-year-old taking ritonavir-boosted antiretroviral therapy asks for a triamcinolone knee injection. Which concern is most relevant?",
    "options": {
      "A": "Ritonavir speeds triamcinolone clearance, so a doubled dose is needed for effect",
      "B": "The combination causes immediate anaphylaxis through a shared preservative",
      "C": "Triamcinolone lowers ritonavir levels enough to cause viral rebound within 1 day",
      "D": "Ritonavir inhibits steroid metabolism, risking Cushing syndrome and adrenal suppression"
    },
    "answer": "D",
    "explanation": "Strong CYP3A4 inhibitors raise and prolong triamcinolone exposure, causing Cushing syndrome and later adrenal insufficiency, so alternatives are considered. The drug is not inactivated, and dose increase would worsen harm. There is no shared preservative reaction, and a single injection does not cause rapid viral rebound.",
    "id": 287
  },
  {
    "domain": "safety_practice",
    "chapter": 31,
    "question": "A nurse sustains a deep needlestick from a source patient with untreated HIV. What is the most appropriate timing for postexposure prophylaxis?",
    "options": {
      "A": "Start after the nurse's 6-week antibody test confirms that transmission has occurred",
      "B": "Start within 7 days, after full source genotype results have been reported",
      "C": "Start as soon as possible, ideally within hours and no later than 72 hours",
      "D": "Start only if the nurse develops fever, rash or lymph node swelling in 4 weeks"
    },
    "answer": "C",
    "explanation": "Prophylaxis works best very early and is not advised after 72 hours, and it continues for 28 days. Waiting for antibody results, genotype or symptoms misses the window entirely.",
    "id": 288
  },
  {
    "domain": "safety_practice",
    "chapter": 31,
    "question": "A 60 kg patient develops tinnitus, confusion and hypotension after large-volume local anesthetic infiltration. What lipid emulsion dose is given first?",
    "options": {
      "A": "20 percent lipid emulsion 1.5 mL/kg over 2 to 3 minutes, then 0.25 mL/kg/min infusion",
      "B": "10 percent lipid emulsion 0.1 mL/kg over 30 minutes, with no further infusion needed",
      "C": "20 percent lipid emulsion 0.25 mL/kg bolus, then 1.5 mL/kg/min infusion",
      "D": "Propofol 2 mg/kg bolus repeated to supply lipid while also treating the agitation"
    },
    "answer": "A",
    "explanation": "The standard regimen for patients of under 70 kg is a 1.5 mL/kg bolus of 20 percent emulsion with a 0.25 mL/kg/min infusion, within an upper limit near 12 mL/kg. Swapping the bolus and infusion rates gives a tiny bolus and a massive infusion, a huge bolus repeated every minute overdoses lipid and propofol is a cardiac depressant with little lipid.",
    "id": 289
  },
  {
    "domain": "safety_practice",
    "chapter": 31,
    "question": "A patient on anticoagulation has severe forearm pain out of proportion, tense swelling and pain with passive finger stretch after a procedure. Pulses are present. What is the best step?",
    "options": {
      "A": "Elevate the arm well above the heart, apply ice and arrange review in the clinic the next morning",
      "B": "Obtain immediate surgical evaluation for compartment syndrome despite the palpable pulses",
      "C": "Reassure the patient, since palpable pulses rule out compartment syndrome in the forearm",
      "D": "Inject local anesthetic near the median nerve to control pain before discharge"
    },
    "answer": "B",
    "explanation": "Pain out of proportion and pain on passive stretch indicate compartment syndrome, which occurs with pulses still present and needs urgent fasciotomy assessment. Delayed review risks muscle and nerve death. A block would hide the warning signs.",
    "id": 290
  },
  {
    "domain": "safety_practice",
    "chapter": 31,
    "question": "A 72-year-old has sudden calf pain, a felt pop and weak plantarflexion 2 weeks after a steroid injection near the Achilles tendon. What is most appropriate?",
    "options": {
      "A": "Repeat a low-dose corticosteroid injection under ultrasound to reduce inflammation around the painful tendon",
      "B": "Begin vigorous eccentric heel drops today to stimulate tendon healing",
      "C": "Attribute the symptoms to a benign flare and recheck in 6 weeks",
      "D": "Examine with a calf squeeze test, protect the ankle and refer promptly to orthopedics"
    },
    "answer": "D",
    "explanation": "A pop with weak plantarflexion suggests rupture, so examination with the Thompson calf squeeze test, protection in plantarflexion and prompt referral are needed. More steroid further weakens tissue. Loading a rupture causes harm, and a flare does not produce a pop with loss of function.",
    "id": 291
  },
  {
    "domain": "safety_practice",
    "chapter": 32,
    "question": "A 52-year-old with lateral elbow tendinopathy had a steroid injection that relieved pain. He asks to return to heavy lifting tomorrow. What is the best advice?",
    "options": {
      "A": "Delay maximal loading for about 1 to 2 weeks and progress a graded strengthening program",
      "B": "Resume heavy lifting tomorrow, since relief after the steroid shows that the tendon has now healed",
      "C": "Immobilize the elbow in a cast for 6 weeks to protect the injection site",
      "D": "Stop all arm use for 3 months, then return directly to previous loads"
    },
    "answer": "A",
    "explanation": "Relief reflects reduced pain, not restored tendon capacity, so maximal loading waits briefly and strengthening progresses. Immediate heavy lifting risks rupture or recurrence. A cast causes stiffness and weakness, and prolonged rest followed by full load leaves the tendon unprepared.",
    "id": 292
  },
  {
    "domain": "safety_practice",
    "chapter": 32,
    "question": "A 63-year-old calls about knee soreness 5 days after an injection. Which statement indicates that she needs same-day evaluation?",
    "options": {
      "A": "She has mild soreness at the needle site that improves with ice, rest and acetaminophen",
      "B": "Her blood glucose is slightly higher than usual without vomiting or ketones",
      "C": "She has a small bruise around the puncture that has not enlarged since yesterday",
      "D": "Her pain and swelling have steadily worsened since day 3 and she now feels feverish"
    },
    "answer": "D",
    "explanation": "Worsening pain and swelling after the early period with fever suggest infection and need same-day assessment and aspiration. Mild soreness, a small stable bruise and a modest glucose rise without other symptoms are expected and can be monitored with advice.",
    "id": 293
  },
  {
    "domain": "safety_practice",
    "chapter": 32,
    "question": "A clinician performs a knee injection with ultrasound guidance, saving images and writing a report. Which coding approach is most appropriate?",
    "options": {
      "A": "Report 20610 together with 76942, since ultrasound is a separate imaging service",
      "B": "Report 20611 alone for the guided major joint injection, without adding the guidance code 76942",
      "C": "Report 20553 because the knee injection involved 3 or more structures on scanning",
      "D": "Report 20605 with modifier 25, since ultrasound makes the joint intermediate"
    },
    "answer": "B",
    "explanation": "Code 20611 covers major joint injection with ultrasound guidance and permanent recording, so 76942 is not added. Code 20610 is for the procedure without ultrasound. Code 20553 describes trigger points. The knee is a major joint, not intermediate, so 20605 is wrong, and no separate visit supports modifier 25.",
    "id": 294
  },
  {
    "domain": "safety_practice",
    "chapter": 32,
    "question": "A 70-year-old has had 3 knee corticosteroid injections in 9 months with 2 weeks of relief each. She asks for another today. What is the best approach?",
    "options": {
      "A": "Give the injection and schedule further injections automatically every 6 weeks to maintain relief",
      "B": "Double the triamcinolone dose so that relief lasts longer before she needs more",
      "C": "Reassess the diagnosis, review therapy and weight, and discuss other options including surgery",
      "D": "Change to a weekly injection series to build a cumulative anti-inflammatory effect"
    },
    "answer": "C",
    "explanation": "Repeated brief relief calls for reassessment and alternatives, since frequent injections carry cartilage and systemic concerns. Automatic scheduling and weekly series add exposure without evidence. Doubling the dose raises harm without reliably extending benefit.",
    "id": 295
  },
  {
    "domain": "safety_practice",
    "chapter": 32,
    "question": "Which procedure note entry is most important for interpreting a failed injection later?",
    "options": {
      "A": "The pre-injection pain score alone, without the technique or the drug used",
      "B": "A statement that the patient tolerated the procedure well, without further details",
      "C": "A copy of the previous injection note with only the date and visit number updated for today",
      "D": "The approach, needle, guidance, drug and volume, and the immediate anesthetic response"
    },
    "answer": "D",
    "explanation": "Technique details and the immediate response show whether the target was reached and whether the diagnosis fits. A pain score alone omits the technique and drug. A generic tolerance statement gives no diagnostic value, and copying forward an old note risks carrying errors.",
    "id": 296
  },
  {
    "domain": "safety_practice",
    "chapter": 32,
    "question": "A 40-year-old competitive cyclist who is subject to anti-doping testing needs a bursa injection with a glucocorticoid. What is the best step first?",
    "options": {
      "A": "Inject today and report it only if a urine test later returns an abnormal finding",
      "B": "Check the current World Anti-Doping Agency rules and whether a therapeutic use exemption is required",
      "C": "Assume all glucocorticoid injections are permitted because they are not anabolic agents",
      "D": "Inject into the bursa rather than a joint, since local injections need no anti-doping review"
    },
    "answer": "B",
    "explanation": "Glucocorticoid injections are restricted in competition, so current rules and any therapeutic use exemption must be checked beforehand. Waiting for a positive test is too late. Non-anabolic status does not make them permitted, and a local or bursal route still needs anti-doping review.",
    "id": 297
  },
  {
    "domain": "safety_practice",
    "chapter": 32,
    "question": "A medical assistant opens a multidose lidocaine vial today. Which practice is safest?",
    "options": {
      "A": "Keep it at the bedside, wipe the stopper and use a fresh needle each time",
      "B": "Use it until empty regardless of date, provided the fluid remains clear",
      "C": "Label the opening date, store away from the treatment area and use a new needle and syringe",
      "D": "Keep it on the procedure tray and enter it with a new needle but the same syringe"
    },
    "answer": "C",
    "explanation": "Multidose vials need a dated label, storage away from the patient area, and a sterile new needle and syringe for every entry. Reusing a syringe risks contamination, indefinite use exceeds beyond-use limits and a dry wipe does not disinfect.",
    "id": 298
  },
  {
    "domain": "safety_practice",
    "chapter": 32,
    "question": "After an ultrasound-guided hip injection, what should be done with the probe?",
    "options": {
      "A": "Wipe off the gel with a clean towel and reuse if no blood is seen",
      "B": "Clean and disinfect it according to policy and manufacturer guidance before the next patient",
      "C": "Wipe the probe with an alcohol pad only, since a sterile cover was used",
      "D": "Reuse the same sterile probe cover for the next patient to avoid handling the probe directly"
    },
    "answer": "B",
    "explanation": "Probes are cleaned and disinfected after each patient using approved methods, with higher-level processing after blood or nonintact skin contact. Wiping with an alcohol pad alone is not adequate reprocessing. Unapproved soaking can damage the probe, and a cover is single use.",
    "id": 299
  },
  {
    "domain": "safety_practice",
    "chapter": 32,
    "question": "A planned injection visit includes the patient raising a new, unrelated complaint that needs separate evaluation and treatment. How is this usually reported?",
    "options": {
      "A": "An evaluation and management visit with modifier 25, documented separately from the procedure",
      "B": "The procedure code reported twice, so that the extra time spent on the new complaint is captured",
      "C": "A procedure code with modifier 50, which indicates that two problems were addressed",
      "D": "The drug code with increased units to reflect the additional decision making"
    },
    "answer": "A",
    "explanation": "A significant, separately identifiable visit is reported with modifier 25 when documented distinctly. Duplicating the procedure code bills a service not done. Modifier 50 indicates a bilateral procedure, and increasing drug units misstates the drug given.",
    "id": 300
  }
];
