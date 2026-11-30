// PregEnat — educational body-change content grouped into five pregnancy stages.
// This is general information, not a diagnosis. Symptoms vary between pregnancies.
// Have all content reviewed by a qualified maternity-care professional before release.

const bodyChangesData = [
  {
    "id": "first-trimester",
    "title": "Early pregnancy changes",
    "startWeek": 1,
    "endWeek": 12,
    "trimester": "First trimester",
    "summary": "Hormonal changes and early pregnancy development may bring noticeable changes. Some mothers have many symptoms, while others have few or none.",
    "bodyChanges": [
      {
        "name": "Nausea and vomiting",
        "description": "You may feel sick or vomit at any time of day, not only in the morning.",
        "whyItHappens": "Pregnancy-related hormonal changes can affect the digestive system.",
        "tips": [
          "Try small, frequent meals rather than large meals.",
          "Sip fluids regularly.",
          "Notice whether particular smells or foods trigger nausea."
        ]
      },
      {
        "name": "Breast tenderness",
        "description": "Your breasts may feel tender, fuller, or more sensitive.",
        "whyItHappens": "Hormonal changes prepare breast tissue for later milk production.",
        "tips": [
          "Consider a comfortable, supportive bra.",
          "Choose soft clothing if your breasts feel sensitive."
        ]
      },
      {
        "name": "Tiredness",
        "description": "You may feel unusually tired, even after ordinary activities.",
        "whyItHappens": "Your body is adapting to pregnancy and supporting early development.",
        "tips": [
          "Rest when you can.",
          "Keep a regular sleep routine.",
          "Ask for help with demanding tasks when needed."
        ]
      },
      {
        "name": "Frequent urination",
        "description": "You may need to urinate more often than usual.",
        "whyItHappens": "Hormonal changes and increased blood flow through the kidneys can increase urination.",
        "tips": [
          "Drink enough fluids during the day.",
          "Do not deliberately reduce fluids to avoid urinating.",
          "Contact a healthcare professional if urination is painful or accompanied by fever."
        ]
      },
      {
        "name": "Mood and smell changes",
        "description": "You may notice mood changes or become more sensitive to certain smells and tastes.",
        "whyItHappens": "Hormonal changes can affect mood, taste, and smell.",
        "tips": [
          "Take breaks and make time for rest.",
          "Talk with someone you trust if worries feel difficult to manage.",
          "Avoid known smell triggers where possible."
        ]
      }
    ],
    "generalCareTips": [
      "Attend antenatal care and discuss any medicines or supplements with a qualified healthcare professional.",
      "Eat a varied diet and drink fluids regularly.",
      "Avoid alcohol and smoking during pregnancy."
    ]
  },
  {
    "id": "early-second-trimester",
    "title": "Settling into the second trimester",
    "startWeek": 13,
    "endWeek": 20,
    "trimester": "Second trimester",
    "summary": "Some early symptoms may ease, while the growing uterus and changing circulation can bring new sensations. Experiences vary from person to person.",
    "bodyChanges": [
      {
        "name": "Growing abdomen",
        "description": "Your abdomen may begin to look more rounded as your uterus grows.",
        "whyItHappens": "The uterus expands as the pregnancy progresses.",
        "tips": [
          "Choose comfortable clothing that does not press tightly on your abdomen.",
          "Allow yourself time to adjust to changes in posture and movement."
        ]
      },
      {
        "name": "Round ligament discomfort",
        "description": "You may feel brief pulling or sharp aches along one or both sides of your lower abdomen, especially when changing position.",
        "whyItHappens": "The ligaments supporting the growing uterus stretch.",
        "tips": [
          "Change position slowly.",
          "Rest and avoid movements that repeatedly trigger discomfort.",
          "Seek medical advice for severe, persistent, or concerning pain."
        ]
      },
      {
        "name": "Changes in energy and nausea",
        "description": "Nausea may improve and energy may increase, although tiredness or nausea can continue.",
        "whyItHappens": "Pregnancy symptoms change as hormone levels and the body's demands change.",
        "tips": [
          "Keep resting when tired.",
          "Continue eating regular, balanced meals.",
          "Do not worry if symptoms do not follow the same pattern as someone else's."
        ]
      },
      {
        "name": "Skin and breast changes",
        "description": "You may notice skin darkening, spots, breast growth, or more visible veins.",
        "whyItHappens": "Hormonal changes and increased blood flow can affect the skin and breasts.",
        "tips": [
          "Use gentle skin care and sun protection.",
          "Wear a supportive, comfortable bra if needed.",
          "Mention new or worrying skin changes to your healthcare professional."
        ]
      },
      {
        "name": "Constipation or heartburn",
        "description": "Some mothers experience slower bowel movements, bloating, or a burning feeling after meals.",
        "whyItHappens": "Pregnancy hormones can slow digestion, and the growing uterus can add pressure.",
        "tips": [
          "Drink fluids and include fibre-rich foods.",
          "Try smaller meals.",
          "Ask a healthcare professional before using medicines or remedies."
        ]
      }
    ],
    "generalCareTips": [
      "Continue scheduled antenatal visits.",
      "Ask your healthcare professional which physical activities are appropriate for you.",
      "Seek advice about any symptom that is severe, persistent, or worrying."
    ]
  },
  {
    "id": "late-second-trimester",
    "title": "More noticeable pregnancy changes",
    "startWeek": 21,
    "endWeek": 27,
    "trimester": "Second trimester",
    "summary": "As the uterus and baby grow, changes in posture, digestion, skin, and movement may become more noticeable.",
    "bodyChanges": [
      {
        "name": "Back, hip, or pelvic discomfort",
        "description": "You may notice aches in your back, hips, pelvis, or sides of your abdomen.",
        "whyItHappens": "Your growing abdomen changes posture and places different demands on muscles and ligaments.",
        "tips": [
          "Use supportive footwear.",
          "Avoid lifting heavy objects where possible.",
          "Ask your healthcare professional about safe movement or physiotherapy options."
        ]
      },
      {
        "name": "Heartburn and indigestion",
        "description": "You may feel burning in your chest or upper abdomen, particularly after eating.",
        "whyItHappens": "Pregnancy hormones can relax the valve between the stomach and oesophagus, and the growing uterus can increase pressure.",
        "tips": [
          "Try smaller meals.",
          "Avoid lying down immediately after eating.",
          "Ask a healthcare professional before taking heartburn medicine."
        ]
      },
      {
        "name": "Leg cramps",
        "description": "Some mothers experience sudden muscle cramps, often in the legs at night.",
        "whyItHappens": "Leg cramps are common during pregnancy, although their exact cause is not always clear.",
        "tips": [
          "Try gentle calf and ankle movements.",
          "Stretch gently if a cramp occurs.",
          "Seek prompt medical advice for one-sided leg swelling, redness, warmth, or pain."
        ]
      },
      {
        "name": "Swelling and feeling warmer",
        "description": "Mild swelling in the feet or ankles and feeling warmer than usual can occur.",
        "whyItHappens": "The body retains more fluid and has increased blood flow during pregnancy.",
        "tips": [
          "Rest with your feet raised when comfortable.",
          "Avoid standing still for long periods.",
          "Tell a healthcare professional about sudden or marked swelling, especially with headache or vision changes."
        ]
      },
      {
        "name": "Feeling baby movements",
        "description": "You may become more aware of your baby's movements, although the timing and pattern vary.",
        "whyItHappens": "As the baby grows, movements may become easier to notice.",
        "tips": [
          "Become familiar with your baby's usual movement pattern.",
          "Contact your maternity care provider immediately if movements become reduced or change from the usual pattern; do not wait until the next day."
        ]
      }
    ],
    "generalCareTips": [
      "Keep attending antenatal care appointments.",
      "Discuss any new or persistent pain with a healthcare professional.",
      "Learn how to contact your maternity care provider promptly if your baby's movements change."
    ]
  },
  {
    "id": "early-third-trimester",
    "title": "Preparing for the final weeks",
    "startWeek": 28,
    "endWeek": 35,
    "trimester": "Third trimester",
    "summary": "The growing uterus can make sleep, movement, and digestion more challenging. Not every mother will experience all of these changes.",
    "bodyChanges": [
      {
        "name": "Shortness of breath with activity",
        "description": "You may become more breathless during everyday activities.",
        "whyItHappens": "The growing uterus can limit how much the diaphragm moves, and pregnancy increases the body's oxygen demands.",
        "tips": [
          "Pace activities and take breaks.",
          "Sit upright and rest if you become mildly breathless.",
          "Seek urgent medical help for sudden, severe, or breathless-at-rest symptoms, chest pain, or fainting."
        ]
      },
      {
        "name": "Sleep difficulty",
        "description": "Finding a comfortable sleeping position may become harder.",
        "whyItHappens": "A larger abdomen, baby movements, frequent urination, and physical discomfort can interrupt sleep.",
        "tips": [
          "Use pillows to support your abdomen and legs.",
          "Try going to bed and waking at consistent times.",
          "Ask your maternity professional about a comfortable and safe sleeping position."
        ]
      },
      {
        "name": "More back or pelvic pressure",
        "description": "You may feel increased pressure or discomfort around your lower back, hips, or pelvis.",
        "whyItHappens": "The uterus and baby are larger, changing posture and increasing pressure on surrounding structures.",
        "tips": [
          "Change positions regularly.",
          "Avoid activities that worsen pain.",
          "Discuss persistent or limiting pain with your healthcare professional."
        ]
      },
      {
        "name": "Braxton Hicks tightenings",
        "description": "Your abdomen may occasionally tighten and then relax. These practice contractions are often irregular and do not steadily become stronger.",
        "whyItHappens": "The uterine muscle can contract intermittently during pregnancy.",
        "tips": [
          "Pause and rest when they occur.",
          "Drink water if you may be dehydrated.",
          "Contact your maternity unit if tightenings become regular, painful, or occur before 37 weeks, or if you are unsure."
        ]
      },
      {
        "name": "Heartburn, constipation, or frequent urination",
        "description": "Digestive discomfort and the need to urinate often may continue or become more noticeable.",
        "whyItHappens": "Hormonal effects and pressure from the growing uterus can affect digestion and the bladder.",
        "tips": [
          "Try smaller meals and avoid lying down straight after eating.",
          "Include fibre-rich foods and drink fluids.",
          "Ask a healthcare professional for advice if symptoms are troublesome."
        ]
      }
    ],
    "generalCareTips": [
      "Discuss birth preparation and any questions with your maternity care team.",
      "Know your local plan for reaching a health facility at any time.",
      "Continue to pay attention to your baby's usual movement pattern."
    ]
  },
  {
    "id": "late-third-trimester",
    "title": "Getting close to birth",
    "startWeek": 36,
    "endWeek": 40,
    "trimester": "Third trimester",
    "summary": "Your body is approaching birth. You may notice increased pelvic pressure, irregular tightenings, and changes in sleep or mobility. These signs do not predict exactly when labour will begin.",
    "bodyChanges": [
      {
        "name": "Pelvic pressure and heavier feeling",
        "description": "You may feel more pressure in your pelvis or need to move more slowly.",
        "whyItHappens": "The baby and uterus are larger, and the baby's position may increase pressure in the pelvis.",
        "tips": [
          "Take breaks and move at a comfortable pace.",
          "Use support when changing position if needed.",
          "Contact your maternity care provider if pressure is accompanied by pain, bleeding, fluid leakage, or regular contractions."
        ]
      },
      {
        "name": "Braxton Hicks or early labour sensations",
        "description": "You may notice irregular abdominal tightenings. True labour contractions tend to become more regular, longer, stronger, and closer together.",
        "whyItHappens": "The uterus can have practice tightenings, while labour contractions help the cervix open.",
        "tips": [
          "Follow the labour guidance provided by your maternity care team.",
          "Contact your maternity unit if you think labour has started or are unsure.",
          "Seek urgent assessment for heavy bleeding, severe pain, or fluid leaking."
        ]
      },
      {
        "name": "Sleep and mobility changes",
        "description": "You may find it harder to sleep, bend, walk comfortably, or get into certain positions.",
        "whyItHappens": "The size and position of the uterus can affect comfort and movement.",
        "tips": [
          "Plan extra time for everyday activities.",
          "Use pillows and comfortable positions for rest.",
          "Ask for help with tasks that feel difficult or unsafe."
        ]
      },
      {
        "name": "Breast changes",
        "description": "Your breasts may feel fuller, and some mothers notice small amounts of yellowish first milk (colostrum).",
        "whyItHappens": "The breasts are preparing for feeding after birth.",
        "tips": [
          "Use a comfortable bra and breast pads if needed.",
          "Ask your maternity professional about breastfeeding preparation.",
          "Seek advice if you notice a painful, red, hot area or fever."
        ]
      },
      {
        "name": "Ongoing swelling or digestive discomfort",
        "description": "Mild ankle swelling, heartburn, constipation, and frequent urination may continue.",
        "whyItHappens": "Fluid changes, hormones, and pressure from the uterus can continue until birth.",
        "tips": [
          "Rest with your feet raised when comfortable.",
          "Eat smaller meals and drink fluids regularly.",
          "Get urgent medical advice for sudden swelling of the face or hands, severe headache, vision changes, or pain beneath the ribs."
        ]
      }
    ],
    "generalCareTips": [
      "Keep your birth and transport plan accessible.",
      "Know which facility or maternity service to contact day and night.",
      "Continue monitoring your baby's usual movement pattern and seek immediate advice if it changes or reduces."
    ]
  }
];

export default bodyChangesData;
