// CampusXchange - Expanded LPU Punjab & Multi-Campus Database

const INITIAL_DATA = {
  currentUser: {
    id: "user-me",
    name: "Raj Aryan",
    branch: "B.Tech CSE '26",
    college: "Lovely Professional University (LPU)",
    hostel: "BH-5 (Boys Hostel 5)",
    roomNo: "Room 412 (Block B)",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    verified: true,
    rating: 4.95,
    dealsCompleted: 8,
    coins: 280,
    studentType: "Hosteller"
  },

  selectedCollegeId: "lpu",

  colleges: [
    {
      id: "lpu",
      name: "Lovely Professional University (LPU)",
      city: "Phagwara / Jalandhar, Punjab",
      hostels: [
        "BH-1 (Boys Hostel 1)", "BH-2 (Boys Hostel 2)", "BH-3 (Boys Hostel 3)", 
        "BH-4 (Boys Hostel 4)", "BH-5 (Boys Hostel 5)", "BH-6 (Boys Hostel 6)", 
        "BH-7 (Boys Hostel 7)", "BH-8 (Boys Hostel 8)",
        "GH-1 (Girls Hostel 1)", "GH-2 (Girls Hostel 2)", "GH-3 (Girls Hostel 3)", 
        "GH-4 (Girls Hostel 4)", "GH-5 (Girls Hostel 5)", "GH-6 (Girls Hostel 6)",
        "UniMall Central Complex", "Block 34 (Engineering Block)", "Block 38 (Computer Science)",
        "Block 32 (Management / MBA)", "Central Library / Robo Park", "Shanti Devi Mittal Auditorium (SDMA)",
        "Shanti Devi Sports Complex / Indoor Stadium"
      ],
      pgAreas: [
        "Law Gate (LPU Main Hub - 200m)",
        "Maheru Village Road (Affordable PGs)",
        "Phagwara (GT Road / Model Town)",
        "Phagwara (Sugar Mill / Railway Station Road)",
        "Jalandhar (Rama Mandi - 15 min bus)",
        "Jalandhar (Cantt / Deep Nagar)",
        "Jalandhar (Model Town Hub)",
        "Chaheru (Near Flyover & GT Road)"
      ]
    },
    {
      id: "iitd",
      name: "IIT Delhi (Hauz Khas)",
      city: "New Delhi",
      hostels: ["Satpura Hostel (Block A/B)", "Aravali Hostel (Block C)", "Kailash Hostel (Girls)", "Himadri Hostel (Girls)", "Zanskar Hostel"],
      pgAreas: ["Ber Sarai (5 min walk)", "Jia Sarai (Near Gate 1)", "Katwaria Sarai", "Kalu Sarai", "SDA Market"]
    },
    {
      id: "du_north",
      name: "Delhi University (North Campus)",
      city: "New Delhi",
      hostels: ["Gwyer Hall", "Jubilee Hall", "Under Graduate Hostel for Girls (UGHG)"],
      pgAreas: ["Kamla Nagar", "Hudson Lane", "Vijay Nagar", "GTB Nagar"]
    },
    {
      id: "thapar",
      name: "Thapar Institute of Engineering & Tech (TIET)",
      city: "Patiala, Punjab",
      hostels: ["Hostel J (Boys)", "Hostel K (Boys)", "Hostel L (Boys)", "Hostel N (Girls)"],
      pgAreas: ["Bhadson Road PGs", "Urban Estate Phase 2", "Leela Bhawan Patiala"]
    },
    {
      id: "gndu",
      name: "Guru Nanak Dev University (GNDU)",
      city: "Amritsar, Punjab",
      hostels: ["Sahibzada Jujhar Singh Hostel", "Mata Nanaki Girls Hostel"],
      pgAreas: ["GT Road Amritsar PGs", "Ranjit Avenue Flats", "Kabir Park"]
    },
    {
      id: "cgc",
      name: "CGC Landran / Chandigarh University",
      city: "Mohali / Gharuan, Punjab",
      hostels: ["Tagore Hostel", "Shastri Hostel", "Kalpana Chawla Girls Hostel"],
      pgAreas: ["Landran Main Market", "Kharar Highway PGs", "Sector 125 Sunny Enclave"]
    }
  ],

  categories: [
    { id: "all", name: "All Campus Listings", icon: "layout-grid", count: 82 },
    { id: "pg_rooms", name: "🏠 Law Gate & Phagwara PGs", icon: "home", count: 22 },
    { id: "books", name: "📚 Free Notes & Solved PYQs", icon: "book-open", count: 18 },
    { id: "electronics", name: "⚡ Coolers, Kettles & Tech", icon: "zap", count: 20 },
    { id: "cycles", name: "🚲 Campus Commute Cycles", icon: "bike", count: 11 },
    { id: "furniture", name: "🪑 Mattresses & Bed Tables", icon: "armchair", count: 12 },
    { id: "lab", name: "🔬 Casio 991, Drafters & Lab", icon: "flask-conical", count: 9 }
  ],

  products: [
    // ------------------- LAW GATE & PG ROOM LISTINGS -------------------
    {
      id: "pg-lpu-1",
      title: "📍 Law Gate Main Hub: Luxury 2-Sharing AC Room + 3-Time Punjabi Mess (200m from LPU Gate 1)",
      category: "pg_rooms",
      type: "pg_rent",
      price: 6800,
      rentRate: 6800,
      rentUnit: "month",
      securityDeposit: 6800,
      condition: "Fully Furnished (Brand New)",
      hostel: "Law Gate (LPU Main Hub - 200m)",
      roomNo: "Royal Heights PG, 3rd Floor (Opp. Chai Sutta Bar)",
      distanceFromGate: "200m from LPU Gate 1",
      amenities: ["1.5 Ton Split AC", "3-Time Unlimited Mess Food", "150 Mbps Fiber WiFi", "24x7 Power Generator", "Attached Washroom with Geyser", "Washing Machine & Daily Maid"],
      flatmateGender: "Boys Sharing",
      postedBy: {
        id: "user-harpreet-pg",
        name: "Harpreet Singh",
        branch: "B.Tech CSE '25 (Day Scholar)",
        verified: true,
        rating: 4.95,
        dealsCompleted: 18,
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
        phone: "+91 98765 11001"
      },
      images: [
        "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Direct student transfer at Law Gate. 2 mins walk from LPU Gate 1. Includes 3-time hot Punjabi home meals, RO water, lift & power backup.",
      tags: ["Law Gate Hub", "Food Included", "AC Room", "2 Min to Gate 1"],
      postedAgo: "15 mins ago",
      urgent: true,
      isSeniorClearance: false,
      likes: 84,
      saved: true
    },
    {
      id: "pg-lpu-3",
      title: "📍 Law Gate Gali No. 1: Safe & Premium Single Studio for LPU Girls (AC + Biometric + Mess)",
      category: "pg_rooms",
      type: "pg_rent",
      price: 8500,
      rentRate: 8500,
      rentUnit: "month",
      securityDeposit: 8000,
      condition: "Brand New Luxury Studio",
      hostel: "Law Gate (LPU Main Hub - 200m)",
      roomNo: "Kasturba Girls Residency #204",
      distanceFromGate: "300m from LPU Gate 2",
      amenities: ["24x7 Female Warden & CCTV", "Split AC + Geyser", "Private Balcony", "3-Time Home Meals", "Study Desk", "150 Mbps WiFi"],
      flatmateGender: "Girls Only",
      postedBy: {
        id: "user-simran-lpu",
        name: "Simran Kaur",
        branch: "B.Des '26 (LPU)",
        verified: true,
        rating: 5.0,
        dealsCompleted: 14,
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
        phone: "+91 99881 77665"
      },
      images: [
        "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Ultra safe environment for LPU female students. Walk to LPU Gate 2 in 4 minutes. Food, laundry & AC included with zero brokerage.",
      tags: ["Law Gate Girls PG", "Single Room", "Food Included", "CCTV Safe"],
      postedAgo: "1 hour ago",
      urgent: true,
      isSeniorClearance: true,
      likes: 92,
      saved: true
    },
    {
      id: "pg-lpu-6",
      title: "📍 Law Gate Gali No. 2: Private Single AC Room with Sunset Balcony (Zero Brokerage)",
      category: "pg_rooms",
      type: "pg_rent",
      price: 7200,
      rentRate: 7200,
      rentUnit: "month",
      securityDeposit: 7000,
      condition: "Fully Furnished AC",
      hostel: "Law Gate (LPU Main Hub - 200m)",
      roomNo: "Gali No. 2, Shivam Residency #102",
      distanceFromGate: "250m from Gate 1",
      amenities: ["Split AC", "Private Balcony", "3-Time Food", "Geyser", "200 Mbps WiFi", "No Curfew"],
      flatmateGender: "Boys Only",
      postedBy: {
        id: "user-sahil-lpu",
        name: "Sahil Arora",
        branch: "B.Tech ECE '25",
        verified: true,
        rating: 4.9,
        dealsCompleted: 15,
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
        phone: "+91 98765 88990"
      },
      images: [
        "https://images.unsplash.com/photo-1540518614846-7ede433c4550?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Complete study privacy with attached bathroom and balcony. Direct student lease transfer for upcoming semester.",
      tags: ["Law Gate", "Single Room", "Private Balcony", "No Curfew"],
      postedAgo: "2 hours ago",
      urgent: true,
      isSeniorClearance: false,
      likes: 68,
      saved: false
    },
    {
      id: "pg-lpu-2",
      title: "📍 Phagwara Model Town: 1 Chill Non-Smoker Flatmate for 2BHK Furnished Flat",
      category: "pg_rooms",
      type: "flatmate",
      price: 4800,
      rentRate: 4800,
      rentUnit: "month",
      securityDeposit: 4500,
      condition: "Fully Furnished with Modular Kitchen",
      hostel: "Phagwara (GT Road / Model Town)",
      roomNo: "Guru Teg Bahadur Nagar, Flat 2B",
      distanceFromGate: "10 mins by LPU Auto / Bus",
      amenities: ["Modular Kitchen with Gas & Fridge", "200 Mbps WiFi", "RO Water Filter", "Covered Bike Parking", "Split Bills"],
      flatmateGender: "Male Flatmate",
      postedBy: {
        id: "user-abhishek-lpu",
        name: "Abhishek Sharma",
        branch: "MBA '25 (LPU)",
        verified: true,
        rating: 4.8,
        dealsCompleted: 11,
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        phone: "+91 98111 44552"
      },
      images: [
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Private room in 2BHK flat available for LPU student. Refrigerator, gas cylinder, stove and WiFi ready.",
      tags: ["Phagwara Flat", "Zero Brokerage", "Kitchen Ready", "Fast WiFi"],
      postedAgo: "3 hours ago",
      urgent: false,
      isSeniorClearance: false,
      likes: 45,
      saved: false
    },
    {
      id: "pg-lpu-4",
      title: "📍 Maheru Village: Budget Single Room for Students (Just ₹3,500/Month)",
      category: "pg_rooms",
      type: "pg_rent",
      price: 3500,
      rentRate: 3500,
      rentUnit: "month",
      securityDeposit: 3000,
      condition: "Basic & Clean",
      hostel: "Maheru Village Road (Affordable PGs)",
      roomNo: "House 45, Near Maheru Gurudwara",
      distanceFromGate: "1.2 km from LPU Gate 4",
      amenities: ["Attached Bathroom", "Cooler Provided", "WiFi Included", "RO Water", "Bike Parking"],
      flatmateGender: "Boys Only",
      postedBy: {
        id: "user-gurpreet-lpu",
        name: "Gurpreet Dhillon",
        branch: "B.Tech ME '25",
        verified: true,
        rating: 4.7,
        dealsCompleted: 6,
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
        phone: "+91 98450 99881"
      },
      images: [
        "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Most budget-friendly single room near LPU Gate 4. Ideal for students having a cycle or scooter.",
      tags: ["Budget PG", "Maheru", "Single Room"],
      postedAgo: "5 hours ago",
      urgent: false,
      isSeniorClearance: false,
      likes: 39,
      saved: false
    },

    // ------------------- 📚 FREE SECTION (NOTES, PYQs, BOOKS) -------------------
    {
      id: "free-notes-1",
      title: "🎁 Complete 1st & 2nd Sem B.Tech CSE Hand-written Notes + Solved LPU PYQs (GPA 9.5)",
      category: "books",
      type: "free",
      price: 0,
      originalPrice: 2200,
      rentRate: null,
      securityDeposit: null,
      condition: "Neat & Color-Coded (PDF + Physical Copies)",
      hostel: "Central Library / Robo Park",
      roomNo: "Study Zone 2nd Floor",
      pickupSpot: "Central Library Steps or UniMall Nescafe",
      postedBy: {
        id: "user-tarun-topper",
        name: "Tarun Batra",
        branch: "CSE (AI/ML) '25",
        verified: true,
        rating: 5.0,
        dealsCompleted: 30,
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
        phone: "+91 99887 76655"
      },
      images: [
        "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&auto=format&fit=crop&q=80"
      ],
      description: "100% Free Senior Giveaway! Complete handwritten notes for Math 1 & 2, Data Structures in C++, Basic Electrical with 5-year solved LPU Endterm question papers.",
      tags: ["Free Giveaway", "Topper Notes", "LPU Endterm", "Library Meet"],
      postedAgo: "20 mins ago",
      urgent: true,
      isSeniorClearance: true,
      likes: 124,
      saved: true
    },
    {
      id: "free-notes-2",
      title: "🎁 Data Structures & Algorithms in C++ Complete Formula Sheet & LeetCode 150 CheatSheet (PDF)",
      category: "books",
      type: "free",
      price: 0,
      originalPrice: 1500,
      rentRate: null,
      securityDeposit: null,
      condition: "Digital PDF + Spiral Book",
      hostel: "Block 38 (Computer Science)",
      roomNo: "Lab 38-301",
      pickupSpot: "Block 38 Entrance or UniMall",
      postedBy: {
        id: "user-dev-coder",
        name: "Devansh Dixit",
        branch: "CSE '25 (Full Stack)",
        verified: true,
        rating: 4.9,
        dealsCompleted: 22,
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
        phone: "+91 98111 66554"
      },
      images: [
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Free DSA preparation guide created by LPU Placement topper (Placed at 24 LPA). Covers Binary Trees, Graphs, DP, Dynamic Programming & Arrays.",
      tags: ["Free DSA Notes", "Block 38", "Coding Placement", "PDF Drive"],
      postedAgo: "45 mins ago",
      urgent: false,
      isSeniorClearance: true,
      likes: 110,
      saved: true
    },
    {
      id: "free-notes-3",
      title: "🎁 Basic Electrical & Electronics (BEE) Hand-written Diagram Notes & Lab Manual (Free)",
      category: "books",
      type: "free",
      price: 0,
      originalPrice: 900,
      rentRate: null,
      securityDeposit: null,
      condition: "Clear Diagrams & Circuit Diagrams",
      hostel: "BH-5 (Boys Hostel 5)",
      roomNo: "Room 412",
      pickupSpot: "BH-5 Gate or Central Library",
      postedBy: {
        id: "user-me",
        name: "Raj Aryan",
        branch: "B.Tech CSE '26",
        verified: true,
        rating: 4.95,
        dealsCompleted: 8,
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
        phone: "+91 98765 00000"
      },
      images: [
        "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Handwritten BEE notes with solved numericals on AC Circuits, Transformers, DC Machines, and Op-Amps. Free pickup at BH-5.",
      tags: ["Free BEE Notes", "BH5", "B.Tech 1st Year"],
      postedAgo: "1 hour ago",
      urgent: false,
      isSeniorClearance: true,
      likes: 87,
      saved: true
    },
    {
      id: "free-notes-4",
      title: "🎁 GATE 2026 CSE Complete Subjectwise Short Revision Notes & Formula Booklets (Free PDF)",
      category: "books",
      type: "free",
      price: 0,
      originalPrice: 3500,
      rentRate: null,
      securityDeposit: null,
      condition: "Clean Printable PDF",
      hostel: "Block 38 (Computer Science)",
      roomNo: "Library Annex",
      pickupSpot: "Central Library Steps",
      postedBy: {
        id: "user-topper-gate",
        name: "Aakash Verma",
        branch: "CSE '24 (GATE AIR 340)",
        verified: true,
        rating: 5.0,
        dealsCompleted: 45,
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
        phone: "+91 98111 99002"
      },
      images: [
        "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Giving away complete GATE CS short notes covering Operating Systems, DBMS, Computer Networks, Theory of Computation, Compiler Design & COA.",
      tags: ["GATE CS", "Free Giveaway", "Topper Short Notes"],
      postedAgo: "2 hours ago",
      urgent: false,
      isSeniorClearance: true,
      likes: 145,
      saved: true
    },
    {
      id: "free-notes-5",
      title: "🎁 Organic Chemistry & Pharmacy Practical Lab Manual + Viva Questions (GH-1 Giveaway)",
      category: "books",
      type: "free",
      price: 0,
      originalPrice: 1200,
      rentRate: null,
      securityDeposit: null,
      condition: "Neat Spiral Binder",
      hostel: "GH-1 (Girls Hostel 1)",
      roomNo: "Room 214",
      pickupSpot: "GH-1 Gate or UniMall",
      postedBy: {
        id: "user-sneha-pharma",
        name: "Sneha Reddy",
        branch: "B.Pharm '25",
        verified: true,
        rating: 4.9,
        dealsCompleted: 8,
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
        phone: "+91 98999 11223"
      },
      images: [
        "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Free organic chemistry practical lab notes with reaction mechanisms, titration charts, and top 50 viva questions for LPU exams.",
      tags: ["GH1", "Pharmacy Notes", "Free Giveaway"],
      postedAgo: "3 hours ago",
      urgent: false,
      isSeniorClearance: true,
      likes: 64,
      saved: false
    },
    {
      id: "free-notes-6",
      title: "🎁 MBA Marketing & Financial Accounting Case Study Solutions & PPT Master Files (Free)",
      category: "books",
      type: "free",
      price: 0,
      originalPrice: 1800,
      rentRate: null,
      securityDeposit: null,
      condition: "Digital Drive Link",
      hostel: "Block 32 (Management / MBA)",
      roomNo: "Room 402",
      pickupSpot: "Block 32 Canteen",
      postedBy: {
        id: "user-navneet-mba",
        name: "Navneet Kaur",
        branch: "MBA Finance '24",
        verified: true,
        rating: 5.0,
        dealsCompleted: 14,
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
        phone: "+91 99881 55442"
      },
      images: [
        "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Free Mittal School of Business MBA case study solution PDFs, PPT presentation templates & financial accounting solved midterms.",
      tags: ["Free MBA Notes", "Block 32", "Mittal Business School"],
      postedAgo: "4 hours ago",
      urgent: false,
      isSeniorClearance: true,
      likes: 78,
      saved: false
    },

    // ------------------- ⚡ ELECTRONICS & APPLIANCES -------------------
    {
      id: "prod-lpu-1",
      title: "Havells 1.2L Electric Kettle (Must-Have for BH5/GH3 Late Night Maggi)",
      category: "electronics",
      type: "sell",
      price: 480,
      originalPrice: 1250,
      rentRate: null,
      securityDeposit: null,
      condition: "Like New (Mint Condition)",
      hostel: "BH-5 (Boys Hostel 5)",
      roomNo: "Room 412 (Block B)",
      pickupSpot: "BH-5 Gate or UniMall Food Court",
      postedBy: {
        id: "user-me",
        name: "Raj Aryan",
        branch: "B.Tech CSE '26",
        verified: true,
        rating: 4.95,
        dealsCompleted: 8,
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
        phone: "+91 98765 00000"
      },
      images: [
        "https://images.unsplash.com/photo-1594213114663-d94db9b17125?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Hostel life lifesaver! Perfect for midnight tea, coffee & Maggi during midterms. 360 degree cordless base with automatic cutoff.",
      tags: ["BH5", "Hostel Essential", "Maggi Ready"],
      postedAgo: "10 mins ago",
      urgent: false,
      isSeniorClearance: false,
      likes: 52,
      saved: false
    },
    {
      id: "prod-lpu-cooler",
      title: "Bajaj 25L Personal Air Cooler with Honeycomb Pads (Beat Punjab Summer)",
      category: "electronics",
      type: "sell",
      price: 1750,
      originalPrice: 4200,
      rentRate: null,
      securityDeposit: null,
      condition: "Very Good (Chill Air Flow)",
      hostel: "BH-1 (Boys Hostel 1)",
      roomNo: "Room 218",
      pickupSpot: "BH-1 Ground Floor Gate",
      postedBy: {
        id: "user-amanpreet-bh1",
        name: "Amanpreet Singh",
        branch: "B.Tech ME '24",
        verified: true,
        rating: 5.0,
        dealsCompleted: 16,
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        phone: "+91 98765 44332"
      },
      images: [
        "https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Powerful blower cooler with castor wheels. Keeps standard BH/GH non-AC rooms ice cold during Punjab summer heat.",
      tags: ["BH1", "Summer Cooler", "Chilled Air", "Senior Deal"],
      postedAgo: "30 mins ago",
      urgent: true,
      isSeniorClearance: true,
      likes: 98,
      saved: true
    },
    {
      id: "prod-lpu-monitor",
      title: "Dell 24-inch 75Hz Full HD IPS Monitor (For Coding & Gaming in BH5/BH8)",
      category: "electronics",
      type: "sell",
      price: 4200,
      originalPrice: 9800,
      rentRate: null,
      securityDeposit: null,
      condition: "Mint (Zero dead pixels, HDMI cable included)",
      hostel: "Block 38 (Computer Science)",
      roomNo: "Lab 38-402 / BH5 Room 302",
      pickupSpot: "Block 38 Entrance or UniMall",
      postedBy: {
        id: "user-dev-coder",
        name: "Devansh Dixit",
        branch: "CSE '25 (Full Stack)",
        verified: true,
        rating: 4.9,
        dealsCompleted: 22,
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
        phone: "+91 98111 66554"
      },
      images: [
        "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Ideal for dual-screen DSA coding, web development & FIFA gaming. Ultra-thin bezel with eye care mode.",
      tags: ["Block 38", "Coding Monitor", "Full HD IPS"],
      postedAgo: "1 hour ago",
      urgent: false,
      isSeniorClearance: false,
      likes: 115,
      saved: false
    },
    {
      id: "prod-lpu-keyboard",
      title: "Cosmic Byte Mechanical RGB Keyboard with Blue Switches (Clicky Typing)",
      category: "electronics",
      type: "sell",
      price: 950,
      originalPrice: 2499,
      rentRate: null,
      securityDeposit: null,
      condition: "Like New (All RGB LEDs & keys working)",
      hostel: "BH-8 (Boys Hostel 8)",
      roomNo: "Room 405",
      pickupSpot: "BH-8 Gate or UniMall",
      postedBy: {
        id: "user-tushar-gamer",
        name: "Tushar Gupta",
        branch: "B.Tech CSE '26",
        verified: true,
        rating: 4.8,
        dealsCompleted: 12,
        avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150&auto=format&fit=crop&q=80",
        phone: "+91 98765 22334"
      },
      images: [
        "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Tactile mechanical keyboard with anti-ghosting keys and rainbow RGB backlight. Great for coding and gaming.",
      tags: ["BH8", "Mechanical Keyboard", "RGB Gaming"],
      postedAgo: "2 hours ago",
      urgent: false,
      isSeniorClearance: false,
      likes: 72,
      saved: false
    },
    {
      id: "prod-lpu-speaker",
      title: "JBL Flip 5 Bluetooth Speaker (20W Bass - For Hostel Terrace Parties)",
      category: "electronics",
      type: "sell",
      price: 2800,
      originalPrice: 6999,
      rentRate: null,
      securityDeposit: null,
      condition: "Very Good (Waterproof IPX7)",
      hostel: "BH-3 (Boys Hostel 3)",
      roomNo: "Room 201",
      pickupSpot: "BH-3 Gate or UniMall Fountain",
      postedBy: {
        id: "user-rohit-music",
        name: "Rohit Sen",
        branch: "B.Des '25 (LPU)",
        verified: true,
        rating: 5.0,
        dealsCompleted: 19,
        avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80",
        phone: "+91 97123 33441"
      },
      images: [
        "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Original JBL Flip 5 with 12 hours battery backup. Deep bass sound for weekend hostel celebrations.",
      tags: ["BH3", "JBL Speaker", "Hostel Party"],
      postedAgo: "3 hours ago",
      urgent: false,
      isSeniorClearance: false,
      likes: 89,
      saved: true
    },

    // ------------------- 🚲 CYCLES & COMMUTE -------------------
    {
      id: "prod-lpu-2",
      title: "Hero Sprint 21-Speed Gear Bicycle (Essential for LPU Campus Travel)",
      category: "cycles",
      type: "rent",
      price: null,
      rentRate: 35,
      rentUnit: "day",
      securityDeposit: 400,
      condition: "Smooth & Serviced at UniMall",
      hostel: "BH-3 (Boys Hostel 3)",
      roomNo: "BH3 Cycle Stand #42",
      pickupSpot: "BH-3 Gate or Block 34 Cycle Stand",
      postedBy: {
        id: "user-manpreet-cycle",
        name: "Manpreet Singh",
        branch: "B.Tech ME '25",
        verified: true,
        rating: 4.9,
        dealsCompleted: 15,
        avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80",
        phone: "+91 98111 22334"
      },
      images: [
        "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Traveling from BH-8 to Block 34 takes 20 mins by walk. Rent this 21-speed Shimano gear cycle per day or ₹180/week.",
      tags: ["Campus Ride", "BH3", "Block 34 Commute"],
      postedAgo: "1 hour ago",
      urgent: false,
      isSeniorClearance: false,
      likes: 65,
      saved: true
    },
    {
      id: "prod-lpu-btwin",
      title: "Btwin Rockrider 27.5T Mountain Bike with Front Suspension (Senior Clearance)",
      category: "cycles",
      type: "sell",
      price: 3400,
      originalPrice: 8500,
      rentRate: null,
      securityDeposit: null,
      condition: "Very Good (Both Tyres 90% Thread)",
      hostel: "BH-8 (Boys Hostel 8)",
      roomNo: "Cycle Stand A-12",
      pickupSpot: "BH-8 Main Gate",
      postedBy: {
        id: "user-gurman-bh8",
        name: "Gurman Sandhu",
        branch: "B.Tech CSE '24 (Passing Out)",
        verified: true,
        rating: 5.0,
        dealsCompleted: 17,
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
        phone: "+91 98765 99001"
      },
      images: [
        "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Decathlon Btwin Rockrider with disc brakes & quick-release front wheel. Passing out this semester so selling off.",
      tags: ["BH8", "Btwin Decathlon", "Senior Sale"],
      postedAgo: "2 hours ago",
      urgent: true,
      isSeniorClearance: true,
      likes: 94,
      saved: false
    },

    // ------------------- 🪑 MATTRESSES & FURNITURE -------------------
    {
      id: "prod-lpu-mattress",
      title: "Kurlon 4-inch High Density Orthopedic Foam Mattress (Fits LPU Hostel Cot)",
      category: "furniture",
      type: "sell",
      price: 990,
      originalPrice: 3400,
      rentRate: null,
      securityDeposit: null,
      condition: "Clean / Spotless (Washable Cover)",
      hostel: "BH-8 (Boys Hostel 8)",
      roomNo: "Room 312",
      pickupSpot: "BH-8 Ground Floor",
      postedBy: {
        id: "user-param-bh8",
        name: "Paramjeet Singh",
        branch: "B.Tech Civil '24",
        verified: true,
        rating: 4.8,
        dealsCompleted: 11,
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
        phone: "+91 98765 22119"
      },
      images: [
        "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Super comfortable memory foam mattress fits standard BH & GH single wooden cots. Senior checkout deal.",
      tags: ["BH8", "Mattress", "High Comfort"],
      postedAgo: "1 hour ago",
      urgent: true,
      isSeniorClearance: true,
      likes: 68,
      saved: false
    },
    {
      id: "prod-lpu-9",
      title: "Foldable Wooden Bed Study Table with Laptop Stand & Cup Holder",
      category: "furniture",
      type: "sell",
      price: 320,
      originalPrice: 850,
      rentRate: null,
      securityDeposit: null,
      condition: "Like New",
      hostel: "BH-7 (Boys Hostel 7)",
      roomNo: "Room 502",
      pickupSpot: "BH-7 Entrance",
      postedBy: {
        id: "user-aman-bh7",
        name: "Aman Sharma",
        branch: "BBA '26",
        verified: true,
        rating: 4.8,
        dealsCompleted: 7,
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
        phone: "+91 98765 43210"
      },
      images: [
        "https://images.unsplash.com/photo-1588072432836-e10032774350?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Study comfortably while sitting on your hostel cot during winter exam prep. Has tablet groove & cup holder.",
      tags: ["BH7", "Late Night Study", "Compact"],
      postedAgo: "5 hours ago",
      urgent: false,
      isSeniorClearance: false,
      likes: 41,
      saved: false
    },

    // ------------------- 🔬 LAB & STATIONERY -------------------
    {
      id: "prod-lpu-3",
      title: "Casio FX-991CW Scientific Calculator + Omega Engineering Drafter",
      category: "lab",
      type: "sell",
      price: 750,
      originalPrice: 1700,
      rentRate: null,
      securityDeposit: null,
      condition: "Excellent (With Hard Cover)",
      hostel: "Block 34 (Engineering Block)",
      roomNo: "Room 204 (Mechanical Dept)",
      pickupSpot: "Block 34 Entrance or UniMall Ground Floor",
      postedBy: {
        id: "user-vikram-lpu",
        name: "Vikram Malhotra",
        branch: "B.Tech EEE '24 (Graduating Senior)",
        verified: true,
        rating: 5.0,
        dealsCompleted: 26,
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        phone: "+91 97654 32109"
      },
      images: [
        "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&auto=format&fit=crop&q=80"
      ],
      description: "LPU Senior Clearance! Casio 991CW original with solar + battery, allowed in all LPU midterms & endterm exams.",
      tags: ["Block 34", "Senior Clearance", "Exam Ready"],
      postedAgo: "25 mins ago",
      urgent: true,
      isSeniorClearance: true,
      likes: 85,
      saved: false
    },
    {
      id: "prod-lpu-arduino",
      title: "Arduino Uno R3 Kit with Breadboard, Jumper Wires & 16x2 LCD (IoT Lab)",
      category: "lab",
      type: "sell",
      price: 580,
      originalPrice: 1400,
      rentRate: null,
      securityDeposit: null,
      condition: "Tested & Working 100%",
      hostel: "Block 34 (Engineering Block)",
      roomNo: "Robotics Lab 34-108 / BH5",
      pickupSpot: "Block 34 Entrance or UniMall",
      postedBy: {
        id: "user-ankit-robotics",
        name: "Ankit Sharma",
        branch: "B.Tech ECE '25",
        verified: true,
        rating: 4.9,
        dealsCompleted: 13,
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
        phone: "+91 98450 66778"
      },
      images: [
        "https://images.unsplash.com/photo-1553406830-ef2513450d76?w=800&auto=format&fit=crop&q=80"
      ],
      description: "Includes original Arduino Uno with USB cable, ultrasonic distance sensor, DHT11 temp sensor, servo motor, and 50+ jumper wires.",
      tags: ["Block 34", "IoT Lab", "Arduino Kit"],
      postedAgo: "5 hours ago",
      urgent: false,
      isSeniorClearance: false,
      likes: 74,
      saved: false
    }
  ],

  chats: [
    {
      id: "chat-lpu-1",
      productId: "pg-lpu-1",
      otherUser: {
        id: "user-harpreet-pg",
        name: "Harpreet Singh",
        branch: "B.Tech CSE '25 (Day Scholar)",
        hostel: "Law Gate (Royal Heights PG)",
        verified: true,
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
        onlineStatus: "Active now"
      },
      productSnippet: {
        id: "pg-lpu-1",
        title: "Law Gate Main Hub: 2-Sharing AC Room (Food+WiFi)",
        price: 6800,
        rentUnit: "month",
        type: "pg_rent",
        image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=200&auto=format&fit=crop&q=80"
      },
      unreadCount: 1,
      lastMessage: "Bhai shaam ko 6:30 PM Law Gate aake room dekh lo, chai pe milte hain!",
      lastMessageTime: "3:15 PM",
      offerStatus: "none",
      messages: [
        { id: "m-lpu-1", sender: "me", text: "Hi Harpreet, Law Gate wale PG me room abhi vacant hai kya?", time: "3:05 PM", status: "read" },
        { id: "m-lpu-2", sender: "them", text: "Haan bhai vacant hai! AC room hai with attached washroom aur 3-time North Indian mess food included hai.", time: "3:08 PM", status: "read" },
        { id: "m-lpu-3", sender: "me", text: "Bhai WiFi speed aur power backup kaisa hai Law Gate me?", time: "3:11 PM", status: "read" },
        { id: "m-lpu-4", sender: "them", text: "Bhai shaam ko 6:30 PM Law Gate aake room dekh lo, chai pe milte hain!", time: "3:15 PM", status: "unread" }
      ]
    },
    {
      id: "chat-lpu-2",
      productId: "prod-lpu-1",
      otherUser: {
        id: "user-aman-buyer",
        name: "Amanjot Gill",
        branch: "B.Tech IT '26",
        hostel: "BH-6 (Boys Hostel 6)",
        verified: true,
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
        onlineStatus: "Active now"
      },
      productSnippet: {
        id: "prod-lpu-1",
        title: "Havells 1.2L Electric Kettle",
        price: 480,
        type: "sell",
        image: "https://images.unsplash.com/photo-1594213114663-d94db9b17125?w=200&auto=format&fit=crop&q=80"
      },
      unreadCount: 0,
      lastMessage: "Done bhai, ₹450 final! 8 PM UniMall ke bahar milte hain.",
      lastMessageTime: "2:10 PM",
      offerStatus: "counter_offered",
      offeredAmount: 450,
      messages: [
        { id: "m-201", sender: "them", text: "Hi Raj, kettle abhi available hai kya BH5 me?", time: "1:50 PM", status: "read" },
        { id: "m-202", sender: "me", text: "Haan bhai available hai. Ekdum proper working condition me hai.", time: "1:55 PM", status: "read" },
        { id: "m-203", sender: "them", isOffer: true, offerText: "Counter Offer: ₹450 (Ready to pick at UniMall)", time: "2:05 PM", status: "read" },
        { id: "m-204", sender: "me", text: "Done bhai, ₹450 final! 8 PM UniMall ke bahar milte hain.", time: "2:10 PM", status: "read" }
      ]
    }
  ],

  isoRequests: [
    {
      id: "iso-lpu-1",
      title: "Urgent: Need Cycle Air Pump near BH-5 / BH-6 block for 10 mins",
      category: "Cycles & Tools",
      author: {
        name: "Tushar Gupta",
        hostel: "BH-5 (Boys Hostel 5)",
        room: "Room 208",
        avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150&auto=format&fit=crop&q=80",
        timeAgo: "20 mins ago"
      },
      urgency: "Urgent",
      reward: "Free cold coffee at UniMall ☕",
      commentsCount: 2,
      replies: [
        { name: "Harsh V. (BH5)", text: "Bhai Room 412 me aake pump le jao, pada hai!", time: "10m ago" },
        { name: "Tushar (OP)", text: "Thanks bhai, coming right now!", time: "5m ago" }
      ]
    },
    {
      id: "iso-lpu-2",
      title: "Need 1 Flatmate (Non-Smoker) for 3BHK flat at Law Gate from next month",
      category: "PG & Flatmates",
      author: {
        name: "Rishabh Singhal",
        hostel: "Law Gate (LPU Hub)",
        room: "Shree Ram Enclave #301",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
        timeAgo: "45 mins ago"
      },
      urgency: "High",
      reward: "Rent: ₹4,500/mo (Zero Brokerage)",
      commentsCount: 1,
      replies: [
        { name: "Simar S.", text: "Bhai single room milega ya shared? AC hai?", time: "25m ago" }
      ]
    }
  ],

  noticeBoard: [
    { id: "notice-1", title: "🎉 Law Gate New Girls AC PG Opening", desc: "Walkable from Gate 2 with 3-time meals & 24x7 security", tag: "Law Gate News", time: "Today" },
    { id: "notice-2", title: "⚡ Senior Checkout Clearance Week", desc: "Hostellers from BH-8 & GH-6 clearing kettles, coolers & cycles at 70% off", tag: "Marketplace Alert", time: "Active" },
    { id: "notice-3", title: "🔑 Lost & Found Hub at UniMall", desc: "Casio calculator & hostel keys found at UniMall Nescafe. Contact support.", tag: "Campus Notice", time: "1h ago" }
  ],

  testimonials: [
    {
      name: "Sahil Verma",
      branch: "B.Tech CSE '25 (LPU)",
      role: "Law Gate Resident",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
      text: "Saved ₹12,000 brokerage on Law Gate PG! Directly connected with a senior who was vacating a 2-sharing AC room with food included."
    },
    {
      name: "Prerna Gupta",
      branch: "B.Des '26 (LPU)",
      role: "Hosteller GH-3",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
      text: "Got free complete 1st sem notes and bought a Decathlon cycle for just ₹1,200 at UniMall handover spot. Super fast and safe!"
    },
    {
      name: "Gurpreet Singh",
      branch: "MBA '24 (LPU)",
      role: "Maheru Flatmate",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      text: "Found a non-smoker flatmate for my 2BHK flat near Law Gate in less than 2 hours using CampusXchange!"
    }
  ],

  faqs: [
    {
      q: "How does Zero Brokerage Law Gate PG booking work?",
      a: "All listings on CampusXchange are posted directly by LPU students or direct PG building owners. There are no middleman brokers or hidden fees. You chat directly, schedule a room visit, and agree on rent."
    },
    {
      q: "How do I verify my LPU Student Identity?",
      a: "Go to 'My Profile' or post a listing and upload your LPU Student Registration Card photo or verify your college registration number. Once verified, you earn the green '🛡️ LPU Verified Student' badge."
    },
    {
      q: "What is the recommended safe pickup spot for items?",
      a: "For hostel items, we recommend meeting at UniMall Central Food Court, UniMall Nescafe, or Hostel Main Security Gates (BH1-BH8, GH1-GH6). For Law Gate PGs, meet at Chai Sutta Bar or Law Gate Gate 1 Entry."
    },
    {
      q: "Are the notes in the Free section really 100% free?",
      a: "Yes! Graduating seniors and high GPA toppers pass on their handwritten notes, solved PYQs, and formula cheat sheets to juniors for ₹0 (free giveaway)."
    }
  ],

  quickChips: [
    "UniMall pe 7:30 PM mil sakte hain?",
    "Bhai thoda price kam karega kya?",
    "Law Gate me PG visit kab kar sakte hain?",
    "BH-5 / BH-6 me aake check kar lu?",
    "Working condition me hai na bhai?",
    "Mess food charges rent me included hain?"
  ],

  meetupSpots: [
    "UniMall Central Food Court",
    "UniMall Ground Floor Nescafe",
    "BH-5 / BH-6 Main Gate",
    "GH-3 / GH-4 Reception Lounge",
    "Block 34 Engineering Entrance",
    "Central Library Steps / Robo Park",
    "Law Gate Main Entry (Near Chai Sutta Bar)",
    "Shanti Devi Mittal Auditorium (SDMA)",
    "Shanti Devi Sports Complex / Indoor Stadium"
  ]
};
