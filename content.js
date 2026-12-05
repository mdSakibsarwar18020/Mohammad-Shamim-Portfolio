// All text on the site lives in this file. Edit here; no build step needed.
window.PORTFOLIO = {
  name: "Mohammad Shamim",
  title: "Structural Engineer",
  credentials: "B.Sc. in Civil Engineering, AUST · AMIEB",
  location: "Dhaka, Bangladesh",
  photo: "assets/portrait.jpg",
  cv: "assets/Mohammad-Shamim-CV.pdf",
  statement:
    "I design the structural systems of residential buildings, from duplex houses to ten-storey apartment blocks. My work covers analysis and design in ETABS and SAFE to BNBC 2020 and ACI 318, followed by the detailing and site supervision that see a design through to construction.",
  current: { role: "Structural Engineer", org: "Bridge View Real Estate Ltd." },

  contact: {
    email: "shamim.mohammad.ce@gmail.com",
    phone: "+880 1950 732032",
    phoneHref: "+8801950732032",
    linkedin: "" // add the full LinkedIn URL here to show a LinkedIn link
  },

  // kind: "arc" = architectural render, "st" = structural model, "plan" = plan view from the model
  projects: [
    { title: "Principal Rebeka Tower", storeys: "G+M+8", area: "5 katha", location: "Jolshiri Abashon, Dhaka", type: "multi",
      images: [["principal-rebeka-tower/1.jpg","arc"],["principal-rebeka-tower/2.jpg","st"]] },
    { title: "Principal Insaf Manzil", storeys: "G+M+8", area: "5 katha", location: "Jolshiri Abashon, Dhaka", type: "multi",
      images: [["principal-insaf-manzil/1.jpg","arc"],["principal-insaf-manzil/2.jpg","st"]] },
    { title: "Bulbul Principal Villa", storeys: "G+M+8", area: "5 katha", location: "Jolshiri Abashon, Dhaka", type: "multi",
      images: [["bulbul-principal-villa/1.jpg","arc"],["bulbul-principal-villa/2.jpg","st"]] },
    { title: "Razzaq Villa", storeys: "G+M+8", area: "5 katha", location: "Jolshiri Abashon, Dhaka", type: "multi",
      images: [["razzaq-villa/1.jpg","st"]] },
    { title: "Principal Garden", storeys: "G+9", area: "11.2 katha", location: "Demra, Dhaka", type: "multi",
      images: [["principal-garden/1.jpg","arc"],["principal-garden/2.jpg","st"]] },
    { title: "Bridge View Krisnochura", storeys: "G+7", area: "3 katha", location: "Uttara 3rd Phase, Dhaka", type: "multi",
      images: [["bridge-view-krisnochura/1.jpg","arc"],["bridge-view-krisnochura/2.jpg","st"]] },
    { title: "Sneha Sheesh", storeys: "B+G+9", area: "5 katha", location: "Aftabnagar, Dhaka", type: "multi",
      images: [["sneha-sheesh/1.jpg","arc"],["sneha-sheesh/2.jpg","st"]] },
    { title: "Zameni Palace", storeys: "G+8", area: "6 katha", location: "Aftabnagar, Dhaka", type: "multi",
      images: [["zameni-palace/1.jpg","arc"],["zameni-palace/2.jpg","st"]] },
    { title: "Morning Glory", storeys: "G+8", area: "6 katha", location: "Aftabnagar, Dhaka", type: "multi",
      images: [["morning-glory/1.jpg","arc"],["morning-glory/2.jpg","st"],["morning-glory/3.jpg","st"]] },
    { title: "Al Hazra", storeys: "G+8", area: "5 katha", location: "Aftabnagar, Dhaka", type: "multi",
      images: [["al-hazra/1.jpg","arc"],["al-hazra/2.jpg","st"],["al-hazra/3.jpg","st"],["al-hazra/4.jpg","st"],["al-hazra/5.jpg","plan"]] },
    { title: "Ochin Pakhi", storeys: "G+9", area: "5 katha", location: "Bashundhara R/A, Dhaka", type: "multi",
      images: [["ochin-pakhi/1.jpg","arc"],["ochin-pakhi/2.jpg","st"],["ochin-pakhi/3.jpg","st"],["ochin-pakhi/4.jpg","st"]] },
    { title: "Ruqayah Villa", storeys: "G+8", area: "5 katha", location: "Bashundhara R/A, Dhaka", type: "multi",
      images: [["ruqayah-villa/1.jpg","arc"],["ruqayah-villa/2.jpg","st"]] },
    { title: "MK Palace", storeys: "G+8", area: "9.76 katha", location: "West Dhanmondi, Dhaka", type: "multi",
      images: [["mk-palace/1.jpg","arc"],["mk-palace/2.jpg","st"],["mk-palace/3.jpg","plan"]] },
    { title: "Mizan Tower", storeys: "G+9", area: "4 katha", location: "Nandipara, Khilgaon, Dhaka", type: "multi",
      images: [["mizan-tower/1.jpg","arc"],["mizan-tower/2.jpg","st"],["mizan-tower/3.jpg","st"],["mizan-tower/4.jpg","st"]] },
    { title: "Al Mabani Builders", storeys: "G+9", area: "6.63 katha", location: "Washpur, Keraniganj, Dhaka", type: "multi",
      images: [["al-mabani/1.jpg","arc"],["al-mabani/2.jpg","st"]] },
    { title: "Malaysian Garden", storeys: "Duplex", area: "7.5 katha", location: "Johor Bahru, Malaysia", type: "low",
      images: [["malaysian-garden/1.jpg","arc"],["malaysian-garden/2.jpg","st"],["malaysian-garden/3.jpg","plan"]] },
    { title: "Malaysian Duplex", storeys: "Duplex", area: "3.25 katha", location: "Johor Bahru, Malaysia", type: "low",
      images: [["malaysian-duplex/1.jpg","arc"],["malaysian-duplex/2.jpg","st"],["malaysian-duplex/3.jpg","plan"]] },
    { title: "Bikrampur Residence", storeys: "G+2", area: "1.5 katha", location: "Nawabganj, Bikrampur", type: "low",
      images: [["bikrampur/1.jpg","arc"],["bikrampur/2.jpg","arc"],["bikrampur/3.jpg","st"]] }
  ],

  experience: [
    { role: "Structural Engineer", org: "Bridge View Real Estate Ltd.", period: "Jan 2026 – Present", place: "Dhaka",
      points: [
        "Structural analysis and design of residential and commercial buildings in line with the applicable codes and standards.",
        "Supervision of on-site construction, including inspections, coordination of site teams and reporting to senior management.",
        "Review of survey reports and drawings to estimate material quantities and project cost.",
        "Selection of cost-effective structural solutions and efficient use of resources."
      ] },
    { role: "Structural Engineer", org: "Principal Development Limited", period: "Jul 2024 – Dec 2025", place: "Dhaka",
      points: ["Structural design of multi-storey residential buildings in ETABS and SAFE to BNBC 2020 and ACI 318, including the Jolshiri Abashon and Principal Garden projects."] },
    { role: "Structural Engineer (Intern)", org: "Principal Development Limited", period: "Jan 2024 – Jun 2024", place: "Dhaka", points: [] }
  ],

  education: [
    { title: "B.Sc. in Civil Engineering", org: "Ahsanullah University of Science and Technology", period: "2019 – 2023", note: "CGPA 3.65 out of 4.00" },
    { title: "Higher Secondary Certificate", org: "Birshreshtha Noor Mohammad Public College", period: "2016 – 2018", note: "GPA 4.58 out of 5.00" },
    { title: "Secondary School Certificate", org: "Motijheel Government Boys' High School", period: "2016", note: "GPA 5.00 out of 5.00" }
  ],

  software: [
    ["ETABS", "Building analysis and design"],
    ["SAFE", "Slab and foundation design"],
    ["STAAD.Pro", "Analysis and design"],
    ["AutoCAD", "Drafting and detailing"],
    ["Revit", "BIM modelling"],
    ["MS Office", "Word, Excel, PowerPoint"]
  ],
  codes: ["BNBC 2020", "ACI 318"],

  training: [
    ["RCC Building Structural Analysis, Design & Detailing", "CADD CORE, Dhaka"],
    ["Mastering Revit: Complete BIM Solution", "Freelancer Architects of Bangladesh, Dhaka"],
    ["Mastering Steel Structures Design", "Udemy"]
  ],
  thesis: { title: "Performance of geopolymer concrete as a replacement of cement in concrete block", year: "2023" },
  activities: [
    "Site visit to the Padma Bridge Rail Link Project, Department of Civil Engineering, AUST (2023)",
    "Truss Challenge, Mindspark '22, AUST Innovation and Design Club",
    "Organiser, AUST Civilian's Euphoric Carnival (Fall 2021) and Iftar Mahfil (2022)"
  ]
};
