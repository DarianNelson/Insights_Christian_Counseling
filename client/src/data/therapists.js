import LisaHeadshot from '../assets/images/Headshots/Lisa.png';
import EmilyHeadshot from '../assets/images/Headshots/Emily.png';
export const therapistsData = [

// This file defines the array `therapistsData`, which stores structured data for each therapist.
// It is imported by components like <TherapistsSection /> and <TherapistCard /> to dynamically generate content.

  {
    name: "Lisa Parsons, LCSW",
    slug: "lisa-parsons",
    credentials: "Licensed Clinical Social Worker",
    license: "MS License #9311",
    affiliation: "Member in good standing with the American Association of Christian Counselors",
    photo: LisaHeadshot, 
    psychologyTodayUrl: "https://www.psychologytoday.com/us/therapists/insights-christian-counseling-gulfport-ms/982404",
    contactFormUrl: "", 
    bio: [
      // Multiple paragraph bio for detailed therapist profile
      "My journey toward becoming a therapist began during a personal season of healing from heartbreak, when I discovered a calling from God to walk alongside others through their own challenges. I chose to nurture that calling by earning a Master’s degree in Social Work from Washburn University in Topeka, Kansas.",
      "My early professional experience included working in school social work, followed by a role in community mental health, where I served as both a crisis therapist and a psychotherapist. These experiences allowed me to develop a wide range of clinical skills while deepening my passion for helping others heal.",
      "In 2018, I began subcontracting with Safe Harbor Clinic in Long Beach, Mississippi. There, I refined my areas of focus and earned certifications in treating anxiety disorders, trauma, and providing telehealth services.",
      "In 2023, I opened my own private practice in Gulfport. As a faith-based therapist, I provide evidence-based care rooted in compassion and guided by spiritual values. I continue to pursue ongoing training in trauma and anxiety treatment, offering a safe, grace-filled space for clients to grow and heal."
    ],
    // Intro is a shorter version of the bio for the landing page
    intro: "Lisa is a faith-based therapist specializing in trauma and anxiety, Lisa combines clinical expertise with compassionate, values-driven care. She is passionate about walking alongside clients as they seek healing, peace, and renewed purpose through evidence-based care and spiritual support.",
    specialties: [ // Displayed in SpecialtyCard component
      "Anxiety", 
      "Depression", 
      "Grief & Loss", 
      "Break-up Recovery",
      "Divorce",
      "Trauma",
      "PTSD",
      "Domestic Abuse",
      "Obsessive Compulsive Disorder (OCD)", 
      "Building Boundaries",
      "Faith-Based Counseling",
    ],
    services: [ // Displayed in ServicesCard component
      "Mindfulness-Based Cognitive Therapy (MBCT)",
      "Acceptance and Commitment Therapy (ACT)",
      "Strengths-Based Therapy",
      "Trauma-Focused Therapy",
    ],
    fees: [ // Displayed in FeesInsuranceCard component
      "Standard Session: $200",
      "Sliding scale available for private pay clients",
    ],
    insurance: [ // Displayed in FeesInsuranceCard component
      "Medicare",
      "Tricare",
      "Aetna",
      "Cigna",
      "United Heathcare",
      "Blue Cross Blue Shield",
      "Humana",
      "Wellcare",
      "Ambetter",
      "UMR",
      "Vantage",
      "Molina",
      "Allwell",
      "SAS",
    ]
  },
  {
    name: "Emily Shaver, LPC",
    slug: "Emily-shaver",
    credentials: "Licensed Professional Counselor",
    license: "MS License #3514",
    // affiliation: "Member in good standing with the American Association of Christian Counselors",
    photo: EmilyHeadshot, 
    psychologyTodayUrl: "https://www.psychologytoday.com/us/therapists/emily-shaver-gulfport-ms/1871490",
    contactFormUrl: "", 
    bio: [
      // Multiple paragraph bio for detailed therapist profile
      "I first began considering a career in counseling while teaching piano lessons. Some of my students were navigating challenges that I cared deeply about but did not yet have the training or experience to address. Looking back, my path to becoming a therapist included several meaningful detours. At different points, I imagined becoming a young adult author, a film score composer, or a piano teacher. I still value literature, writing, and music, but over time I came to recognize counseling as the work I feel called to do. While completing my master’s degree in Clinical Mental Health Counseling, I worked on the administrative staff of a private practice and employee assistance program. That experience gave me an early look at both the practical side of running a successful practice and the joy of helping people. I earned my master’s degree in Clinical Mental Health Counseling in 2021.",
      "After graduation, I began my clinical career at AltaPointe Health Systems, a community mental health center in Mobile, Alabama, where I worked as a child and youth therapist. After relocating to the Gulfport, Mississippi area, I continued my work in community mental health with Pine Belt Mental Healthcare Resources.",
      "I am immensely grateful for the years I spent in community mental health. Working with a wide range of diagnoses, ages, and life circumstances helped shape me into the therapist I am today. Over the course of five years, I had the opportunity to work with children, adolescents, and adults through individual, family, couples, and group counseling. I also assisted with crisis walk-ins and supported clients during acute periods of distress.",
      "One principle continued to guide my work across every setting and diagnosis: if a client was willing to engage in the process, I was willing to meet them there and walk alongside them. My clinical experience has also allowed me to pursue specialized training and certification in depression, anxiety, trauma, and attachment-related concerns.",
      "I am excited to partner with Lisa Parsons to provide evidence-based Christian counseling to individuals and families throughout the Mississippi Gulf Coast. My hope is to help clients find wholeness, healing, and new life in Christ."
    ],
    // Intro is a shorter version of the bio for the landing page
    intro: "Emily is a Christian counselor passionate about helping people make sense of their emotions, heal from difficult experiences, and develop skills for healthy connections with others. She has a heart for working with clients affected by trauma and helping them navigate intense emotions, strengthen relationships, and feel more in control of their responses. Her goal is to understand each client's needs and determine how therapy can best support them, whether they're looking to better understand their reactions, feel steadier during conflict, change patterns in their relationships, or better manage mental health symptoms.",
    specialties: [ // Displayed in SpecialtyCard component
      "Anxiety", 
      "Depression", 
      "Trauma",
      "PTSD",
      "Building Boundaries",
      "Borderline Personality Disorder",
      "ADHD",
      "Faith-Based Counseling",
    ],
    services: [ // Displayed in ServicesCard component
      "Cognitive Behavioral Therapy (CBT)",
      "Dialectical Behavior Therapy (DBT)",
      "Trauma-Focused Cognitive Behavioral Therapy (TF-CBT)",
      "Trust Based Relational Interventions",
      "Seeking Safety",
    ],
    fees: [ // Displayed in FeesInsuranceCard component
      "Standard Session: $200",
      "Sliding scale available for private pay clients",
    ],
    insurance: [ // Displayed in FeesInsuranceCard component
      "Aetna",
      "Blue Cross Blue Shield",
      "Medicaid",
    ]
  }
];