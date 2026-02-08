// HeartMatch - Comprehensive Foster Care Laws Database
// All 50 US States + International

export const US_STATE_LAWS = {
    // ALABAMA
    AL: {
        name: "Alabama",
        agency: "Alabama Department of Human Resources (DHR)",
        website: "https://dhr.alabama.gov",
        phone: "1-334-242-1310",
        hotline: "1-800-222-2387",
        extendedCareAge: 21,
        laws: [
            {
                name: "Alabama Extended Foster Care",
                citation: "Ala. Code § 38-12-2",
                description: "Youth may remain in care until age 21 if enrolled in education, employment program, or has a documented medical condition preventing participation.",
                effectiveDate: "2013"
            },
            {
                name: "Foster Parent Bill of Rights",
                citation: "Ala. Code § 38-12A-1",
                description: "Establishes rights for foster parents including the right to information about the child, support services, and to be treated with dignity.",
                effectiveDate: "2006"
            },
            {
                name: "Sibling Placement",
                citation: "Ala. Code § 12-15-314",
                description: "Requires reasonable efforts to place siblings together unless contrary to safety or well-being.",
                effectiveDate: "2008"
            },
            {
                name: "Termination of Parental Rights Timeline",
                citation: "Ala. Code § 12-15-319",
                description: "TPR petition must be filed if child has been in care for 12 of the last 22 months.",
                effectiveDate: "1997"
            }
        ],
        rights: [
            "Right to be treated with dignity and respect",
            "Right to be free from abuse, neglect, and exploitation",
            "Right to receive adequate food, clothing, and shelter",
            "Right to education and educational advocacy",
            "Right to medical and mental health care",
            "Right to communicate with family unless restricted by court",
            "Right to legal representation",
            "Right to attend court hearings about your case"
        ],
        programs: [
            {
                name: "GIFTS Program (Gaining Independence for Tomorrow's Success)",
                description: "Independent living services for youth ages 14-21",
                eligibility: "Foster youth ages 14-21",
                benefits: "Life skills training, education support, employment assistance, housing resources"
            },
            {
                name: "Education and Training Voucher (ETV)",
                description: "Up to $5,000 annually for post-secondary education",
                eligibility: "Youth who aged out of care or were adopted after age 16",
                benefits: "Tuition, fees, books, supplies, transportation, housing"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // ALASKA
    AK: {
        name: "Alaska",
        agency: "Alaska Office of Children's Services (OCS)",
        website: "https://dfcs.alaska.gov/ocs",
        phone: "1-907-465-3191",
        hotline: "1-800-478-4444",
        extendedCareAge: 21,
        laws: [
            {
                name: "Extended Foster Care",
                citation: "AS 47.14.100",
                description: "Youth may voluntarily remain in care until age 21 to complete education or establish independence.",
                effectiveDate: "2011"
            },
            {
                name: "Indian Child Welfare Act Compliance",
                citation: "AS 47.14.100",
                description: "Alaska requires enhanced protections for Alaska Native children consistent with ICWA.",
                effectiveDate: "1978"
            },
            {
                name: "Permanency Hearing Requirements",
                citation: "AS 47.10.080",
                description: "Permanency hearings must occur within 12 months of entry into care.",
                effectiveDate: "1997"
            }
        ],
        rights: [
            "Right to a safe living environment",
            "Right to education in least restrictive setting",
            "Right to maintain cultural connections",
            "Right to healthcare and mental health services",
            "Right to privacy in personal matters",
            "Right to communicate with caseworker",
            "Right to be informed about your case"
        ],
        programs: [
            {
                name: "Adolescent Services Program",
                description: "Comprehensive independent living services",
                eligibility: "Foster youth ages 14-21",
                benefits: "Life skills, education support, employment training, housing assistance"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // ARIZONA
    AZ: {
        name: "Arizona",
        agency: "Arizona Department of Child Safety (DCS)",
        website: "https://dcs.az.gov",
        phone: "1-888-767-2445",
        hotline: "1-888-767-2445",
        extendedCareAge: 21,
        laws: [
            {
                name: "Young Adult Program",
                citation: "A.R.S. § 8-521.02",
                description: "Voluntary extended care for youth ages 18-21 who are completing education, employed, or participating in program to promote employment.",
                effectiveDate: "2012"
            },
            {
                name: "Foster Youth Bill of Rights",
                citation: "A.R.S. § 8-529",
                description: "Comprehensive rights including the right to be safe, have stability, be heard, and be involved in case planning.",
                effectiveDate: "2009"
            },
            {
                name: "Sibling Contact and Placement",
                citation: "A.R.S. § 8-862",
                description: "Requires efforts to place siblings together and maintain contact when separated.",
                effectiveDate: "2006"
            },
            {
                name: "Normalcy for Foster Children",
                citation: "A.R.S. § 8-514.05",
                description: "Allows foster parents to use reasonable and prudent parent standard for decisions about extracurricular activities.",
                effectiveDate: "2015"
            }
        ],
        rights: [
            "Right to live in a safe, healthy, and comfortable home",
            "Right to be free from physical, sexual, emotional abuse",
            "Right to receive adequate and healthy food",
            "Right to appropriate clothing for age and activities",
            "Right to receive medical, dental, vision, and mental health services",
            "Right to attend school and receive educational support",
            "Right to participate in extracurricular activities",
            "Right to keep and acquire personal possessions",
            "Right to contact family members unless prohibited by court",
            "Right to speak with caseworker and attorney privately"
        ],
        programs: [
            {
                name: "Arizona Friends of Foster Children Foundation",
                description: "Scholarships, emergency funds, and support services",
                eligibility: "Current and former foster youth",
                benefits: "Scholarships up to $5,000, emergency assistance, mentoring"
            },
            {
                name: "Young Adult Transitional Insurance (YATI)",
                description: "Extended Medicaid coverage",
                eligibility: "Youth who aged out of care",
                benefits: "Health insurance until age 26"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // ARKANSAS
    AR: {
        name: "Arkansas",
        agency: "Arkansas Division of Children and Family Services (DCFS)",
        website: "https://humanservices.arkansas.gov/divisions-shared-services/children-family-services/",
        phone: "1-800-482-8988",
        hotline: "1-800-482-5964",
        extendedCareAge: 21,
        laws: [
            {
                name: "Extended Foster Care Act",
                citation: "A.C.A. § 9-28-118",
                description: "Youth may extend care until 21 if meeting participation requirements in education or employment.",
                effectiveDate: "2013"
            },
            {
                name: "Foster Children's Bill of Rights",
                citation: "A.C.A. § 9-28-113",
                description: "Establishes comprehensive rights for children in foster care.",
                effectiveDate: "2005"
            }
        ],
        rights: [
            "Right to live in a safe and healthy environment",
            "Right to be treated with respect and dignity",
            "Right to be free from discrimination",
            "Right to education and educational stability",
            "Right to health care services",
            "Right to be heard in court proceedings"
        ],
        programs: [
            {
                name: "Transitional Youth Services",
                description: "Comprehensive support for aging out youth",
                eligibility: "Foster youth ages 16-21",
                benefits: "Housing, education, employment support, life skills training"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // CALIFORNIA
    CA: {
        name: "California",
        agency: "California Department of Social Services (CDSS)",
        website: "https://cdss.ca.gov",
        phone: "1-916-651-8848",
        hotline: "1-800-540-4000",
        extendedCareAge: 21,
        laws: [
            {
                name: "California Fostering Connections to Success Act (AB 12)",
                citation: "Welf. & Inst. Code § 11400-11405",
                description: "Landmark legislation extending foster care to age 21 with participation requirements including education, employment, or documented condition.",
                effectiveDate: "2012"
            },
            {
                name: "Foster Youth Bill of Rights (AB 175)",
                citation: "Welf. & Inst. Code § 16001.9",
                description: "Comprehensive rights including freedom from discrimination, right to education, health care, and participation in case planning.",
                effectiveDate: "2004"
            },
            {
                name: "Sealing of Records (SB 1038)",
                citation: "Welf. & Inst. Code § 781",
                description: "Allows juvenile records to be sealed to help former foster youth obtain employment and housing.",
                effectiveDate: "2015"
            },
            {
                name: "Foster Youth Higher Education Preparation (AB 801)",
                citation: "Educ. Code § 67003.5",
                description: "Requires universities to provide support services for current and former foster youth.",
                effectiveDate: "2015"
            },
            {
                name: "Homeless Youth Education Rights (AB 1806)",
                citation: "Educ. Code § 48852.7",
                description: "Educational rights for homeless and foster youth including immediate enrollment.",
                effectiveDate: "2016"
            }
        ],
        rights: [
            "Right to live in a safe, healthy, comfortable place",
            "Right to be free from physical, sexual, emotional, or other abuse",
            "Right to receive adequate food and clothing",
            "Right to receive medical, dental, vision, and mental health services",
            "Right to be placed with siblings if possible",
            "Right to contact family members unless restricted by court",
            "Right to visit with family in private unless otherwise ordered",
            "Right to contact attorney, social worker, probation officer, CASA",
            "Right to make and receive confidential phone calls",
            "Right to attend school and receive educational support",
            "Right to attend religious services of choice",
            "Right to participate in extracurricular, cultural, and personal enrichment activities",
            "Right to keep personal belongings",
            "Right to reasonable access to personal items",
            "Right to privacy and confidentiality",
            "Right to be free from discrimination based on race, ethnicity, ancestry, national origin, color, religion, sex, sexual orientation, gender identity"
        ],
        programs: [
            {
                name: "Independent Living Program (ILP)",
                description: "Life skills, education, employment training",
                eligibility: "Foster youth ages 16-21",
                benefits: "Life skills classes, college preparation, employment training, housing assistance"
            },
            {
                name: "Chafee Housing Program/Transitional Housing Placement Program (THPP)",
                description: "Housing assistance for former foster youth",
                eligibility: "Ages 18-24 who aged out of foster care",
                benefits: "Housing placement, rental assistance, support services"
            },
            {
                name: "California Chafee Grant",
                description: "Financial assistance for post-secondary education",
                eligibility: "Current and former foster youth",
                benefits: "Up to $5,000 per year for college expenses"
            },
            {
                name: "Guardian Scholars Programs",
                description: "Campus-based support at many CA universities",
                eligibility: "Current and former foster youth enrolled in college",
                benefits: "Housing, mentoring, academic support, financial assistance"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // COLORADO
    CO: {
        name: "Colorado",
        agency: "Colorado Department of Human Services - Child Welfare",
        website: "https://cdhs.colorado.gov/our-services/child-and-family-services",
        phone: "1-844-264-5437",
        hotline: "1-844-264-5437",
        extendedCareAge: 21,
        laws: [
            {
                name: "Colorado Foster Youth in Transition Program",
                citation: "C.R.S. § 26-5-101",
                description: "Extended support and services for youth ages 18-21 transitioning from foster care.",
                effectiveDate: "2014"
            },
            {
                name: "Colorado Children's Code",
                citation: "C.R.S. § 19-1-101",
                description: "Comprehensive code governing child welfare, juvenile justice, and foster care.",
                effectiveDate: "Ongoing amendments"
            }
        ],
        rights: [
            "Right to a safe living environment",
            "Right to education and educational stability",
            "Right to health care and mental health services",
            "Right to be involved in case planning",
            "Right to legal representation",
            "Right to maintain family connections"
        ],
        programs: [
            {
                name: "Chafee Foster Care Program for Successful Transition to Adulthood",
                description: "Comprehensive transition services",
                eligibility: "Foster youth ages 14-23",
                benefits: "Education, employment, housing, life skills, financial literacy"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // CONNECTICUT
    CT: {
        name: "Connecticut",
        agency: "Connecticut Department of Children and Families (DCF)",
        website: "https://portal.ct.gov/dcf",
        phone: "1-860-550-6300",
        hotline: "1-800-842-2288",
        extendedCareAge: 21,
        laws: [
            {
                name: "Extended Care and Support",
                citation: "Conn. Gen. Stat. § 17a-11a",
                description: "Voluntary extension of services to age 21 for youth who were in care at age 18.",
                effectiveDate: "2014"
            },
            {
                name: "Foster Care Bill of Rights",
                citation: "Conn. Gen. Stat. § 17a-16a",
                description: "Establishes rights for children in DCF care.",
                effectiveDate: "2002"
            }
        ],
        rights: [
            "Right to be treated with dignity and respect",
            "Right to be safe and free from abuse",
            "Right to appropriate food, clothing, and shelter",
            "Right to education",
            "Right to medical and mental health care",
            "Right to privacy",
            "Right to maintain family relationships"
        ],
        programs: [
            {
                name: "Community Housing Assistance Program (CHAP)",
                description: "Housing subsidies for former foster youth",
                eligibility: "Ages 18-23 who aged out of care",
                benefits: "Rental subsidies, case management, support services"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // DELAWARE
    DE: {
        name: "Delaware",
        agency: "Delaware Division of Family Services",
        website: "https://kids.delaware.gov/fs/",
        phone: "1-302-633-2500",
        hotline: "1-800-292-9582",
        extendedCareAge: 21,
        laws: [
            {
                name: "Extended Jurisdiction",
                citation: "13 Del. C. § 2512",
                description: "Family Court may retain jurisdiction to age 21 for eligible youth.",
                effectiveDate: "2012"
            }
        ],
        rights: [
            "Right to safety and appropriate care",
            "Right to education",
            "Right to health services",
            "Right to contact with family",
            "Right to be heard in court"
        ],
        programs: [
            {
                name: "Transitional Living Program",
                description: "Housing and support services",
                eligibility: "Foster youth ages 16-21",
                benefits: "Independent living skills, housing assistance, employment support"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // FLORIDA
    FL: {
        name: "Florida",
        agency: "Florida Department of Children and Families (DCF)",
        website: "https://www.myflfamilies.com",
        phone: "1-866-762-2237",
        hotline: "1-800-962-2873",
        extendedCareAge: 22,
        laws: [
            {
                name: "Extended Foster Care",
                citation: "F.S. § 39.6251",
                description: "Youth may remain in care until age 21, or 22 if still enrolled in secondary education.",
                effectiveDate: "2013"
            },
            {
                name: "Road to Independence Program",
                citation: "F.S. § 409.1451",
                description: "Monthly financial assistance for former foster youth pursuing education.",
                effectiveDate: "2002"
            },
            {
                name: "Foster Youth Bill of Rights",
                citation: "F.S. § 39.4091",
                description: "Comprehensive rights including quality of care, education, and health services.",
                effectiveDate: "2010"
            },
            {
                name: "Tuition and Fee Exemption",
                citation: "F.S. § 1009.25",
                description: "Exemption from tuition and fees at Florida public colleges and universities.",
                effectiveDate: "2003"
            },
            {
                name: "Normalcy",
                citation: "F.S. § 409.145",
                description: "Reasonable and prudent parent standard allowing normal childhood activities.",
                effectiveDate: "2015"
            }
        ],
        rights: [
            "Right to a safe, stable, and healthy living environment",
            "Right to be treated with respect and dignity",
            "Right to be free from physical, sexual, emotional, and mental abuse",
            "Right to receive adequate and healthy food, adequate clothing, and grooming",
            "Right to receive quality health care, dental care, and mental health treatment",
            "Right to attend school and receive an education appropriate to age and developmental level",
            "Right to participate in extracurricular, cultural, and personal enrichment activities",
            "Right to have personal possessions",
            "Right to privacy in correspondence and phone calls unless restricted by court order",
            "Right to speak to attorneys, social workers, and judges",
            "Right to be heard in all proceedings",
            "Right to visit and communicate with parents, siblings, and other relatives unless restricted"
        ],
        programs: [
            {
                name: "Road to Independence (RTI)",
                description: "Monthly stipend for youth in education",
                eligibility: "Ages 18-23, aged out of care, enrolled in education",
                benefits: "Up to $1,720/month, case management"
            },
            {
                name: "Postsecondary Education Services and Support (PESS)",
                description: "Aftercare services for youth in college",
                eligibility: "Former foster youth ages 18-23 in college",
                benefits: "On-campus housing during breaks, support services"
            },
            {
                name: "Tuition and Fee Exemption",
                description: "Free tuition at Florida public colleges and universities",
                eligibility: "Former foster youth, adopted from foster care after age 13",
                benefits: "100% tuition and fee waiver"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // GEORGIA
    GA: {
        name: "Georgia",
        agency: "Georgia Division of Family and Children Services (DFCS)",
        website: "https://dfcs.georgia.gov",
        phone: "1-877-423-4746",
        hotline: "1-855-422-4453",
        extendedCareAge: 21,
        laws: [
            {
                name: "Extended Youth Support Services",
                citation: "O.C.G.A. § 49-5-8",
                description: "Voluntary services for youth ages 18-21 who aged out of care.",
                effectiveDate: "2014"
            }
        ],
        rights: [
            "Right to safety and appropriate care",
            "Right to education",
            "Right to health care",
            "Right to be heard in court",
            "Right to maintain family connections"
        ],
        programs: [
            {
                name: "Independent Living Program",
                description: "Life skills and transitional support",
                eligibility: "Foster youth ages 14-21",
                benefits: "Life skills training, education support, employment assistance"
            },
            {
                name: "REACH Georgia",
                description: "Scholarship program",
                eligibility: "Georgia high school students including foster youth",
                benefits: "College scholarship funds"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // HAWAII
    HI: {
        name: "Hawaii",
        agency: "Hawaii Department of Human Services - Child Welfare Services",
        website: "https://humanservices.hawaii.gov/ssd/child-welfare-services/",
        phone: "1-808-586-5698",
        hotline: "1-808-832-5300",
        extendedCareAge: 21,
        laws: [
            {
                name: "Extended Foster Care",
                citation: "HRS § 587A-2",
                description: "Voluntary care extended to age 21.",
                effectiveDate: "2012"
            }
        ],
        rights: [
            "Right to safe and appropriate care",
            "Right to education",
            "Right to health services",
            "Right to cultural connections",
            "Right to family contact"
        ],
        programs: [
            {
                name: "Ho'opono Mamo",
                description: "Transitional living and independent living services",
                eligibility: "Foster youth ages 14-21",
                benefits: "Life skills, housing support, education assistance"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // IDAHO
    ID: {
        name: "Idaho",
        agency: "Idaho Department of Health and Welfare - Child Welfare",
        website: "https://healthandwelfare.idaho.gov/Children/AbuseNeglect/tabid/74/Default.aspx",
        phone: "1-800-926-2588",
        hotline: "1-800-926-2588",
        extendedCareAge: 21,
        laws: [
            {
                name: "Extended Foster Care Act",
                citation: "Idaho Code § 16-1601",
                description: "Youth may voluntarily remain to age 21.",
                effectiveDate: "2015"
            }
        ],
        rights: [
            "Right to safety",
            "Right to education",
            "Right to health care",
            "Right to be informed about your case",
            "Right to participate in case planning"
        ],
        programs: [
            {
                name: "Youth Empowerment Services (YES)",
                description: "Transitional support and life skills",
                eligibility: "Foster youth ages 14-21",
                benefits: "Life skills training, education support, employment assistance"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // ILLINOIS
    IL: {
        name: "Illinois",
        agency: "Illinois Department of Children and Family Services (DCFS)",
        website: "https://dcfs.illinois.gov",
        phone: "1-800-232-3798",
        hotline: "1-800-252-2873",
        extendedCareAge: 21,
        laws: [
            {
                name: "Extended Foster Care",
                citation: "705 ILCS 405/2-31",
                description: "Youth may remain in care until age 21.",
                effectiveDate: "2010"
            },
            {
                name: "Foster Children Bill of Rights",
                citation: "20 ILCS 520/1-5",
                description: "Comprehensive rights for children in DCFS care.",
                effectiveDate: "2005"
            }
        ],
        rights: [
            "Right to live in a safe, healthy, and comfortable home",
            "Right to be free from physical, sexual, emotional, or other abuse",
            "Right to receive adequate food and clothing",
            "Right to receive medical, dental, and mental health services",
            "Right to education",
            "Right to contact with family",
            "Right to be heard in court"
        ],
        programs: [
            {
                name: "Youth in College/DCFS Scholarship",
                description: "Full tuition scholarship for state universities",
                eligibility: "Former foster youth enrolled in IL public university",
                benefits: "100% tuition waiver"
            },
            {
                name: "Youth Housing Assistance Program",
                description: "Rental assistance and housing support",
                eligibility: "Former foster youth ages 18-24",
                benefits: "Rental assistance, security deposits, move-in costs"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // INDIANA
    IN: {
        name: "Indiana",
        agency: "Indiana Department of Child Services (DCS)",
        website: "https://www.in.gov/dcs/",
        phone: "1-800-723-7797",
        hotline: "1-800-800-5556",
        extendedCareAge: 21,
        laws: [
            {
                name: "Collaborative Care",
                citation: "IC 31-28-5.8",
                description: "Voluntary services for youth ages 18-21.",
                effectiveDate: "2012"
            }
        ],
        rights: [
            "Right to safety and appropriate care",
            "Right to education",
            "Right to health services",
            "Right to be heard",
            "Right to family connections"
        ],
        programs: [
            {
                name: "Collaborative Care Program",
                description: "Housing, education, employment support",
                eligibility: "Youth ages 18-21 who aged out",
                benefits: "Monthly stipend, case management, support services"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // IOWA
    IA: {
        name: "Iowa",
        agency: "Iowa Department of Human Services",
        website: "https://dhs.iowa.gov/child-welfare",
        phone: "1-800-362-2178",
        hotline: "1-800-362-2178",
        extendedCareAge: 21,
        laws: [
            {
                name: "Preparation for Adult Living (PAL)",
                citation: "Iowa Code § 234.46",
                description: "Services for transitioning youth.",
                effectiveDate: "2009"
            }
        ],
        rights: [
            "Right to safe care",
            "Right to education",
            "Right to health services",
            "Right to participate in planning"
        ],
        programs: [
            {
                name: "Aftercare Services",
                description: "Support services after aging out",
                eligibility: "Youth ages 18-21 who aged out",
                benefits: "Case management, housing support, life skills"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // KANSAS
    KS: {
        name: "Kansas",
        agency: "Kansas Department for Children and Families",
        website: "https://www.dcf.ks.gov",
        phone: "1-888-369-4777",
        hotline: "1-800-922-5330",
        extendedCareAge: 21,
        laws: [
            {
                name: "Extended Foster Care",
                citation: "K.S.A. 38-2203",
                description: "Care available to age 21.",
                effectiveDate: "2013"
            }
        ],
        rights: [
            "Right to safety",
            "Right to education",
            "Right to health care",
            "Right to be informed"
        ],
        programs: [
            {
                name: "Independent Living Program",
                description: "Life skills and transition services",
                eligibility: "Foster youth ages 14-21",
                benefits: "Life skills training, education support"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // KENTUCKY
    KY: {
        name: "Kentucky",
        agency: "Kentucky Cabinet for Health and Family Services",
        website: "https://chfs.ky.gov/agencies/dcbs",
        phone: "1-800-232-5437",
        hotline: "1-877-597-2331",
        extendedCareAge: 21,
        laws: [
            {
                name: "Extended Commitment",
                citation: "KRS 620.140",
                description: "Youth may remain to age 21.",
                effectiveDate: "2012"
            }
        ],
        rights: [
            "Right to safe care",
            "Right to education",
            "Right to health services",
            "Right to legal representation"
        ],
        programs: [
            {
                name: "LINKS Independent Living",
                description: "Life skills training and support",
                eligibility: "Foster youth ages 14-21",
                benefits: "Life skills, education support, employment training"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // LOUISIANA
    LA: {
        name: "Louisiana",
        agency: "Louisiana Department of Children and Family Services",
        website: "https://www.dcfs.louisiana.gov",
        phone: "1-888-524-3578",
        hotline: "1-855-452-5437",
        extendedCareAge: 21,
        laws: [
            {
                name: "Extended Foster Care",
                citation: "La. Ch.C. Art. 681",
                description: "Voluntary care to age 21.",
                effectiveDate: "2014"
            }
        ],
        rights: [
            "Right to safety",
            "Right to appropriate care",
            "Right to education",
            "Right to health services"
        ],
        programs: [
            {
                name: "Young Adult Program (YAP)",
                description: "Transitional support services",
                eligibility: "Youth ages 18-21",
                benefits: "Housing, education, employment support"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // MAINE
    ME: {
        name: "Maine",
        agency: "Maine Department of Health and Human Services - Child and Family Services",
        website: "https://www.maine.gov/dhhs/ocfs/",
        phone: "1-800-452-1999",
        hotline: "1-800-452-1999",
        extendedCareAge: 21,
        laws: [
            {
                name: "Voluntary Extended Care",
                citation: "22 M.R.S. § 4037-A",
                description: "Services available to age 21.",
                effectiveDate: "2012"
            }
        ],
        rights: [
            "Right to safety",
            "Right to education",
            "Right to health care",
            "Right to participate in planning"
        ],
        programs: [
            {
                name: "V9 Transition Services",
                description: "Housing, education, employment support",
                eligibility: "Youth ages 18-21 who aged out",
                benefits: "Transition support, housing assistance"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // MARYLAND
    MD: {
        name: "Maryland",
        agency: "Maryland Department of Human Services - Social Services Administration",
        website: "https://dhs.maryland.gov/child-protective-services/",
        phone: "1-800-332-6347",
        hotline: "1-800-332-6347",
        extendedCareAge: 21,
        laws: [
            {
                name: "REACH Independence Program",
                citation: "Md. Code, Fam. Law § 5-525",
                description: "Extended care to age 21.",
                effectiveDate: "2014"
            }
        ],
        rights: [
            "Right to safety and appropriate care",
            "Right to education",
            "Right to health services",
            "Right to be heard"
        ],
        programs: [
            {
                name: "REACH Program",
                description: "Ready by 21, Equipped, Achieving, Connected, Healthy",
                eligibility: "Foster youth ages 14-21",
                benefits: "Life skills, education, employment, housing support"
            },
            {
                name: "Foster Care Tuition Waiver",
                description: "Waiver of tuition and fees at state institutions",
                eligibility: "Former foster youth",
                benefits: "100% tuition waiver at MD public colleges"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // MASSACHUSETTS
    MA: {
        name: "Massachusetts",
        agency: "Massachusetts Department of Children and Families (DCF)",
        website: "https://www.mass.gov/orgs/massachusetts-department-of-children-families",
        phone: "1-617-748-2000",
        hotline: "1-800-792-5200",
        extendedCareAge: 22,
        laws: [
            {
                name: "Foster Care Review Policy",
                citation: "M.G.L. c. 119 § 29B",
                description: "Comprehensive case review and permanency planning.",
                effectiveDate: "1997"
            },
            {
                name: "Extended Care to Age 22",
                citation: "M.G.L. c. 119 § 23(f)",
                description: "Youth may remain in care until age 22 if enrolled in education or has documented condition.",
                effectiveDate: "2012"
            },
            {
                name: "Foster Child Bill of Rights",
                citation: "M.G.L. c. 119 § 23",
                description: "Comprehensive rights including dignity, education, legal representation, and to be heard.",
                effectiveDate: "2008"
            },
            {
                name: "Sibling Placement Preference",
                citation: "M.G.L. c. 119 § 26B",
                description: "Siblings should be placed together when possible and in their best interests.",
                effectiveDate: "2006"
            },
            {
                name: "Educational Stability",
                citation: "M.G.L. c. 76 § 21",
                description: "Foster children have the right to remain in school of origin when in best interest.",
                effectiveDate: "2012"
            },
            {
                name: "Reasonable and Prudent Parent Standard",
                citation: "M.G.L. c. 119 § 23",
                description: "Foster parents may make day-to-day decisions about extracurricular activities.",
                effectiveDate: "2015"
            },
            {
                name: "Credit Report Protection",
                citation: "M.G.L. c. 93 § 57",
                description: "DCF must request credit reports for youth 14+ and resolve any issues.",
                effectiveDate: "2011"
            }
        ],
        rights: [
            "Right to be treated with dignity and respect",
            "Right to be free from abuse, neglect, and exploitation",
            "Right to a safe, clean, and comfortable living environment",
            "Right to receive adequate and nutritious food",
            "Right to appropriate clothing for age, size, and climate",
            "Right to receive comprehensive health care including medical, dental, vision, and mental health",
            "Right to attend school appropriate to age and educational level",
            "Right to educational stability and immediate school enrollment",
            "Right to educational advocacy and support services",
            "Right to participate in extracurricular activities",
            "Right to be placed with siblings when possible",
            "Right to maintain contact with parents and siblings unless restricted by court",
            "Right to visits with family in a comfortable setting",
            "Right to receive mail and make phone calls",
            "Right to privacy in personal matters",
            "Right to have personal belongings respected and protected",
            "Right to practice religion of choice",
            "Right to legal representation",
            "Right to attend court hearings about your case",
            "Right to be heard and have opinions considered",
            "Right to be informed about your case plan and participate in planning",
            "Right to be free from discrimination based on race, ethnicity, religion, gender, sexual orientation, or disability",
            "Right to know your rights and have them explained"
        ],
        programs: [
            {
                name: "Transitional Living Program (TLP)",
                description: "Housing and support for youth aging out, including supervised apartments",
                eligibility: "Foster youth ages 17-23",
                benefits: "Supervised housing, life skills training, case management, support services"
            },
            {
                name: "Foster Care Tuition Waiver",
                description: "Full tuition waiver at any Massachusetts state college or university",
                eligibility: "Current or former foster youth who was ward of state at time of HS graduation/GED",
                benefits: "100% tuition waiver at all MA public colleges and universities"
            },
            {
                name: "MassHealth (Medicaid) for Former Foster Youth",
                description: "Health coverage until age 26 for those who aged out of care",
                eligibility: "Was in foster care at age 18 and aged out in Massachusetts",
                benefits: "Comprehensive health insurance including medical, dental, behavioral health"
            },
            {
                name: "Outreach Workers/Caring Together",
                description: "Mentoring and support services",
                eligibility: "Foster youth ages 14+",
                benefits: "One-on-one mentoring, advocacy, support"
            },
            {
                name: "Chafee Foster Care Independence Program",
                description: "Education, employment, life skills training, and financial assistance",
                eligibility: "Foster youth ages 14-23",
                benefits: "Life skills classes, employment training, education support, ETV funds"
            },
            {
                name: "FUTUREs Program",
                description: "College preparation and support program",
                eligibility: "Foster youth ages 14-23",
                benefits: "College tours, application assistance, FAFSA help, campus support"
            },
            {
                name: "Housing Consumer Education Center",
                description: "Help finding affordable housing",
                eligibility: "All ages",
                benefits: "Housing search assistance, tenant rights education, subsidy information"
            },
            {
                name: "DCF Adoption & Guardianship Support",
                description: "Support for adoptive families and guardians",
                eligibility: "Families who adopted or have guardianship of former foster youth",
                benefits: "Subsidies, support services, post-adoption resources"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // MICHIGAN
    MI: {
        name: "Michigan",
        agency: "Michigan Department of Health and Human Services - Children's Services",
        website: "https://www.michigan.gov/mdhhs/doing-business/providers/child-welfare",
        phone: "1-855-444-3911",
        hotline: "1-855-444-3911",
        extendedCareAge: 21,
        laws: [
            {
                name: "Young Adult Voluntary Foster Care",
                citation: "MCL 400.655",
                description: "Extended care to age 21.",
                effectiveDate: "2012"
            }
        ],
        rights: [
            "Right to safety",
            "Right to education",
            "Right to health care",
            "Right to be informed",
            "Right to participate in planning"
        ],
        programs: [
            {
                name: "Youth in Transition (YIT)",
                description: "Life skills and independent living",
                eligibility: "Foster youth ages 14-21",
                benefits: "Life skills, education, employment support"
            },
            {
                name: "Fostering Futures Scholarship",
                description: "Tuition assistance for higher education",
                eligibility: "Former foster youth attending MI colleges",
                benefits: "Up to $3,000 per year"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // MINNESOTA
    MN: {
        name: "Minnesota",
        agency: "Minnesota Department of Human Services - Child Protection",
        website: "https://mn.gov/dhs/people-we-serve/children-and-families/services/child-protection/",
        phone: "1-651-431-4000",
        hotline: "1-651-431-4000",
        extendedCareAge: 21,
        laws: [
            {
                name: "Extended Foster Care",
                citation: "Minn. Stat. § 260C.451",
                description: "Voluntary care to age 21.",
                effectiveDate: "2013"
            }
        ],
        rights: [
            "Right to safety",
            "Right to appropriate care",
            "Right to education",
            "Right to health services"
        ],
        programs: [
            {
                name: "Succeed Transitional Support",
                description: "Housing, education, employment",
                eligibility: "Youth ages 18-21 who aged out",
                benefits: "Transition support services"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // MISSISSIPPI
    MS: {
        name: "Mississippi",
        agency: "Mississippi Department of Child Protection Services",
        website: "https://www.mdcps.ms.gov",
        phone: "1-800-222-8000",
        hotline: "1-800-222-8000",
        extendedCareAge: 21,
        laws: [
            {
                name: "Transitional Living Services",
                citation: "Miss. Code Ann. § 43-15-13",
                description: "Support services for aging out youth.",
                effectiveDate: "2014"
            }
        ],
        rights: [
            "Right to safety",
            "Right to education",
            "Right to health care"
        ],
        programs: [
            {
                name: "Independent Living Program",
                description: "Life skills training",
                eligibility: "Foster youth ages 14-21",
                benefits: "Life skills, education support"
            }
        ],
        tuitionWaiver: false,
        medicaidTo26: true,
        etvAvailable: true
    },

    // MISSOURI
    MO: {
        name: "Missouri",
        agency: "Missouri Department of Social Services - Children's Division",
        website: "https://dss.mo.gov/cd/",
        phone: "1-800-735-2466",
        hotline: "1-800-392-3738",
        extendedCareAge: 21,
        laws: [
            {
                name: "Extended Foster Care",
                citation: "Mo. Rev. Stat. § 211.036",
                description: "Voluntary care to age 21.",
                effectiveDate: "2013"
            }
        ],
        rights: [
            "Right to safety",
            "Right to education",
            "Right to health care",
            "Right to be heard"
        ],
        programs: [
            {
                name: "Older Youth Program",
                description: "Transitional support services",
                eligibility: "Foster youth ages 14-21",
                benefits: "Life skills, housing, employment support"
            },
            {
                name: "Foster Care Tuition Waiver",
                description: "Waiver at state institutions",
                eligibility: "Former foster youth",
                benefits: "Tuition waiver at MO public colleges"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // MONTANA
    MT: {
        name: "Montana",
        agency: "Montana Department of Public Health and Human Services - Child and Family Services",
        website: "https://dphhs.mt.gov/cfsd",
        phone: "1-866-820-5437",
        hotline: "1-866-820-5437",
        extendedCareAge: 21,
        laws: [
            {
                name: "Extended Foster Care",
                citation: "MCA § 41-3-101",
                description: "Services available to age 21.",
                effectiveDate: "2013"
            }
        ],
        rights: [
            "Right to safety",
            "Right to education",
            "Right to health care"
        ],
        programs: [
            {
                name: "Chafee Program",
                description: "Independent living services",
                eligibility: "Foster youth ages 14-23",
                benefits: "Life skills, education, housing support"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // NEBRASKA
    NE: {
        name: "Nebraska",
        agency: "Nebraska Department of Health and Human Services - Children and Family Services",
        website: "https://dhhs.ne.gov/Pages/CFS.aspx",
        phone: "1-800-652-1999",
        hotline: "1-800-652-1999",
        extendedCareAge: 21,
        laws: [
            {
                name: "Bridge to Independence",
                citation: "Neb. Rev. Stat. § 43-4503",
                description: "Voluntary program for youth ages 19-21.",
                effectiveDate: "2013"
            }
        ],
        rights: [
            "Right to safety",
            "Right to education",
            "Right to health care",
            "Right to participate in planning"
        ],
        programs: [
            {
                name: "Bridge to Independence",
                description: "Monthly stipend and support services",
                eligibility: "Youth ages 19-21 who aged out",
                benefits: "Monthly stipend, case management, housing support"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // NEVADA
    NV: {
        name: "Nevada",
        agency: "Nevada Division of Child and Family Services",
        website: "https://dcfs.nv.gov",
        phone: "1-775-684-4400",
        hotline: "1-833-803-1183",
        extendedCareAge: 21,
        laws: [
            {
                name: "Extended Foster Care",
                citation: "NRS 432.017",
                description: "Care extended to age 21.",
                effectiveDate: "2013"
            }
        ],
        rights: [
            "Right to safety",
            "Right to education",
            "Right to health care"
        ],
        programs: [
            {
                name: "Independent Living Program",
                description: "Life skills and transitional services",
                eligibility: "Foster youth ages 14-21",
                benefits: "Life skills, education, employment support"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // NEW HAMPSHIRE
    NH: {
        name: "New Hampshire",
        agency: "New Hampshire Division for Children, Youth and Families",
        website: "https://www.dhhs.nh.gov/dcyf/",
        phone: "1-800-894-5533",
        hotline: "1-800-894-5533",
        extendedCareAge: 21,
        laws: [
            {
                name: "Extended Voluntary Services",
                citation: "RSA 169-B:4",
                description: "Services to age 21.",
                effectiveDate: "2012"
            }
        ],
        rights: [
            "Right to safety",
            "Right to education",
            "Right to health care"
        ],
        programs: [
            {
                name: "Independent Living Program",
                description: "Transitional support",
                eligibility: "Foster youth ages 14-21",
                benefits: "Life skills, housing support"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // NEW JERSEY
    NJ: {
        name: "New Jersey",
        agency: "New Jersey Department of Children and Families",
        website: "https://www.nj.gov/dcf/",
        phone: "1-877-652-2873",
        hotline: "1-877-652-2873",
        extendedCareAge: 21,
        laws: [
            {
                name: "NJ Extended Foster Care",
                citation: "N.J.S.A. 30:4C-2.3",
                description: "Care to age 21 for eligible youth.",
                effectiveDate: "2012"
            }
        ],
        rights: [
            "Right to safety and appropriate care",
            "Right to education",
            "Right to health services",
            "Right to be heard"
        ],
        programs: [
            {
                name: "NJ Foster Care Scholars",
                description: "Comprehensive support for college",
                eligibility: "Former foster youth attending NJ colleges",
                benefits: "Tuition assistance, housing, support services"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // NEW MEXICO
    NM: {
        name: "New Mexico",
        agency: "New Mexico Children, Youth and Families Department",
        website: "https://cyfd.org",
        phone: "1-800-797-3260",
        hotline: "1-800-797-3260",
        extendedCareAge: 21,
        laws: [
            {
                name: "Extended Foster Care Act",
                citation: "NMSA 1978, § 32A-1-4",
                description: "Care extended to 21.",
                effectiveDate: "2014"
            }
        ],
        rights: [
            "Right to safety",
            "Right to education",
            "Right to health care"
        ],
        programs: [
            {
                name: "Youth Services",
                description: "Independent living program",
                eligibility: "Foster youth ages 14-21",
                benefits: "Life skills, transition support"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // NEW YORK
    NY: {
        name: "New York",
        agency: "New York Office of Children and Family Services",
        website: "https://ocfs.ny.gov",
        phone: "1-518-473-7793",
        hotline: "1-800-342-3720",
        extendedCareAge: 21,
        laws: [
            {
                name: "Extended Foster Care",
                citation: "SSL § 392",
                description: "Youth may remain to age 21.",
                effectiveDate: "2010"
            },
            {
                name: "Foster Youth Rights",
                citation: "SSL § 383-a",
                description: "Comprehensive bill of rights.",
                effectiveDate: "2008"
            }
        ],
        rights: [
            "Right to a safe living environment",
            "Right to be free from abuse and neglect",
            "Right to education",
            "Right to health care",
            "Right to contact with family",
            "Right to be heard in court",
            "Right to legal representation"
        ],
        programs: [
            {
                name: "Foster Youth College Success Initiative",
                description: "Support services at colleges",
                eligibility: "Former foster youth in NY colleges",
                benefits: "Campus support, housing, mentoring"
            },
            {
                name: "Independent Living Services",
                description: "Life skills and transitional support",
                eligibility: "Foster youth ages 14-21",
                benefits: "Life skills training, education support"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // NORTH CAROLINA
    NC: {
        name: "North Carolina",
        agency: "North Carolina Department of Health and Human Services - Child Welfare",
        website: "https://www.ncdhhs.gov/divisions/social-services/child-welfare-services",
        phone: "1-800-662-7030",
        hotline: "1-800-662-7030",
        extendedCareAge: 21,
        laws: [
            {
                name: "Foster Care 18 to 21",
                citation: "N.C.G.S. § 108A-48",
                description: "Extended care program.",
                effectiveDate: "2012"
            }
        ],
        rights: [
            "Right to safety",
            "Right to education",
            "Right to health care",
            "Right to be heard"
        ],
        programs: [
            {
                name: "NC LINKS",
                description: "Independent living services",
                eligibility: "Foster youth ages 13-21",
                benefits: "Life skills, education, employment support"
            },
            {
                name: "NC Reach",
                description: "Scholarship and support program",
                eligibility: "Former foster youth attending NC colleges",
                benefits: "Tuition assistance, campus support, mentoring"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // NORTH DAKOTA
    ND: {
        name: "North Dakota",
        agency: "North Dakota Department of Human Services - Children and Family Services",
        website: "https://www.hhs.nd.gov/cfs",
        phone: "1-800-472-2622",
        hotline: "1-800-472-2622",
        extendedCareAge: 21,
        laws: [
            {
                name: "Extended Foster Care",
                citation: "N.D.C.C. § 50-06-06.3",
                description: "Services to age 21.",
                effectiveDate: "2013"
            }
        ],
        rights: [
            "Right to safety",
            "Right to education",
            "Right to health care"
        ],
        programs: [
            {
                name: "Chafee Foster Care Program",
                description: "Independent living services",
                eligibility: "Foster youth ages 14-23",
                benefits: "Life skills, education support"
            }
        ],
        tuitionWaiver: false,
        medicaidTo26: true,
        etvAvailable: true
    },

    // OHIO
    OH: {
        name: "Ohio",
        agency: "Ohio Department of Job and Family Services - Child Protection",
        website: "https://jfs.ohio.gov/ocf",
        phone: "1-800-324-8680",
        hotline: "1-855-642-4453",
        extendedCareAge: 21,
        laws: [
            {
                name: "Bridges",
                citation: "ORC § 5101.141",
                description: "Extended care for youth 18-21.",
                effectiveDate: "2012"
            }
        ],
        rights: [
            "Right to safety",
            "Right to education",
            "Right to health care",
            "Right to participate in planning"
        ],
        programs: [
            {
                name: "Bridges Program",
                description: "Monthly stipend and support",
                eligibility: "Youth ages 18-21 who aged out",
                benefits: "Monthly stipend, case management"
            },
            {
                name: "Ohio Reach",
                description: "College support program",
                eligibility: "Former foster youth in Ohio colleges",
                benefits: "Campus support, housing, mentoring"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // OKLAHOMA
    OK: {
        name: "Oklahoma",
        agency: "Oklahoma Department of Human Services - Child Welfare",
        website: "https://oklahoma.gov/okdhs/services/cw.html",
        phone: "1-800-522-3511",
        hotline: "1-800-522-3511",
        extendedCareAge: 21,
        laws: [
            {
                name: "Extended Foster Care",
                citation: "10A O.S. § 1-4-709",
                description: "Voluntary care to 21.",
                effectiveDate: "2014"
            }
        ],
        rights: [
            "Right to safety",
            "Right to education",
            "Right to health care"
        ],
        programs: [
            {
                name: "Oklahoma Successful Adulthood",
                description: "Transitional living program",
                eligibility: "Foster youth ages 16-21",
                benefits: "Life skills, housing, employment support"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // OREGON
    OR: {
        name: "Oregon",
        agency: "Oregon Department of Human Services - Child Welfare",
        website: "https://www.oregon.gov/dhs/children/child-welfare",
        phone: "1-800-854-3508",
        hotline: "1-800-854-3508",
        extendedCareAge: 21,
        laws: [
            {
                name: "Independent Living Program",
                citation: "ORS 418.475",
                description: "Services to age 21.",
                effectiveDate: "2013"
            }
        ],
        rights: [
            "Right to safety",
            "Right to education",
            "Right to health care",
            "Right to be heard"
        ],
        programs: [
            {
                name: "ILP Scholars",
                description: "Education support program",
                eligibility: "Former foster youth",
                benefits: "Tuition assistance, support services"
            },
            {
                name: "Chafee Housing Program",
                description: "Housing assistance",
                eligibility: "Youth ages 18-21",
                benefits: "Rental assistance, housing support"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // PENNSYLVANIA
    PA: {
        name: "Pennsylvania",
        agency: "Pennsylvania Department of Human Services - Office of Children, Youth and Families",
        website: "https://www.dhs.pa.gov/Services/Children/Pages/default.aspx",
        phone: "1-800-932-0313",
        hotline: "1-800-932-0313",
        extendedCareAge: 21,
        laws: [
            {
                name: "Act 91 - Extended Care",
                citation: "23 Pa.C.S. § 6351",
                description: "Care extended to age 21.",
                effectiveDate: "2012"
            }
        ],
        rights: [
            "Right to safety",
            "Right to education",
            "Right to health care",
            "Right to participate in planning"
        ],
        programs: [
            {
                name: "IL Program",
                description: "Independent living services",
                eligibility: "Foster youth ages 14-21",
                benefits: "Life skills, education, housing support"
            },
            {
                name: "Chafee Foster Care Independence Program",
                description: "Education, training, financial assistance",
                eligibility: "Foster youth ages 14-23",
                benefits: "Life skills, ETV funds, support services"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // RHODE ISLAND
    RI: {
        name: "Rhode Island",
        agency: "Rhode Island Department of Children, Youth and Families",
        website: "https://dcyf.ri.gov",
        phone: "1-401-528-3502",
        hotline: "1-800-742-4453",
        extendedCareAge: 21,
        laws: [
            {
                name: "Extended Voluntary Care",
                citation: "R.I. Gen. Laws § 42-72-8",
                description: "Care to age 21.",
                effectiveDate: "2012"
            }
        ],
        rights: [
            "Right to safety",
            "Right to education",
            "Right to health care"
        ],
        programs: [
            {
                name: "Youth Transition Services",
                description: "Independent living program",
                eligibility: "Foster youth ages 14-21",
                benefits: "Life skills, housing support"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // SOUTH CAROLINA
    SC: {
        name: "South Carolina",
        agency: "South Carolina Department of Social Services",
        website: "https://dss.sc.gov/child-welfare/",
        phone: "1-888-227-3487",
        hotline: "1-888-227-3487",
        extendedCareAge: 21,
        laws: [
            {
                name: "Extended Foster Care",
                citation: "S.C. Code § 63-7-1700",
                description: "Voluntary care to 21.",
                effectiveDate: "2014"
            }
        ],
        rights: [
            "Right to safety",
            "Right to education",
            "Right to health care"
        ],
        programs: [
            {
                name: "LIFE Program",
                description: "Independent living services",
                eligibility: "Foster youth ages 14-21",
                benefits: "Life skills, education, employment support"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // SOUTH DAKOTA
    SD: {
        name: "South Dakota",
        agency: "South Dakota Department of Social Services - Child Protection Services",
        website: "https://dss.sd.gov/childprotection/",
        phone: "1-605-773-3227",
        hotline: "1-605-773-3227",
        extendedCareAge: 21,
        laws: [
            {
                name: "Extended Support Services",
                citation: "SDCL § 26-7A-1",
                description: "Services to age 21.",
                effectiveDate: "2013"
            }
        ],
        rights: [
            "Right to safety",
            "Right to education",
            "Right to health care"
        ],
        programs: [
            {
                name: "Chafee Program",
                description: "Independent living services",
                eligibility: "Foster youth ages 14-23",
                benefits: "Life skills, education support"
            }
        ],
        tuitionWaiver: false,
        medicaidTo26: true,
        etvAvailable: true
    },

    // TENNESSEE
    TN: {
        name: "Tennessee",
        agency: "Tennessee Department of Children's Services",
        website: "https://www.tn.gov/dcs.html",
        phone: "1-877-237-0004",
        hotline: "1-877-237-0004",
        extendedCareAge: 21,
        laws: [
            {
                name: "Extension of Foster Care",
                citation: "T.C.A. § 37-2-417",
                description: "Care to age 21.",
                effectiveDate: "2012"
            }
        ],
        rights: [
            "Right to safety",
            "Right to education",
            "Right to health care"
        ],
        programs: [
            {
                name: "Jim Casey Youth Opportunities Initiative",
                description: "Opportunity Passport matched savings",
                eligibility: "Foster youth ages 14-26",
                benefits: "Matched savings, financial education"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // TEXAS
    TX: {
        name: "Texas",
        agency: "Texas Department of Family and Protective Services",
        website: "https://www.dfps.state.tx.us",
        phone: "1-800-252-5400",
        hotline: "1-800-252-5400",
        extendedCareAge: 21,
        laws: [
            {
                name: "Extended Foster Care",
                citation: "Tex. Fam. Code § 263.6015",
                description: "Care to age 21 with participation requirements.",
                effectiveDate: "2010"
            },
            {
                name: "Tuition and Fee Exemption",
                citation: "Tex. Educ. Code § 54.366",
                description: "Free tuition at Texas public institutions.",
                effectiveDate: "2001"
            },
            {
                name: "Foster Youth Bill of Rights",
                citation: "Tex. Fam. Code § 263.008",
                description: "Comprehensive rights for foster youth.",
                effectiveDate: "2007"
            }
        ],
        rights: [
            "Right to a safe living environment",
            "Right to be free from abuse and neglect",
            "Right to education",
            "Right to health care",
            "Right to participate in normalcy activities",
            "Right to maintain connections with family and siblings",
            "Right to have input into case planning",
            "Right to legal representation"
        ],
        programs: [
            {
                name: "Preparation for Adult Living (PAL)",
                description: "Life skills training program",
                eligibility: "Foster youth ages 14-21",
                benefits: "Life skills classes, transition planning"
            },
            {
                name: "Tuition and Fee Waiver",
                description: "Free tuition at any Texas public college/university",
                eligibility: "Former foster youth",
                benefits: "100% tuition and fee waiver"
            },
            {
                name: "Transitional Living Allowance",
                description: "Monthly stipend for aged-out youth",
                eligibility: "Youth who completed PAL",
                benefits: "Monthly financial assistance"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // UTAH
    UT: {
        name: "Utah",
        agency: "Utah Department of Human Services - Division of Child and Family Services",
        website: "https://dcfs.utah.gov",
        phone: "1-800-323-3237",
        hotline: "1-800-323-3237",
        extendedCareAge: 21,
        laws: [
            {
                name: "Extended Support Services",
                citation: "Utah Code § 78A-6-117",
                description: "Services to age 21.",
                effectiveDate: "2013"
            }
        ],
        rights: [
            "Right to safety",
            "Right to education",
            "Right to health care"
        ],
        programs: [
            {
                name: "Transition to Adult Living",
                description: "Independent living services",
                eligibility: "Foster youth ages 14-21",
                benefits: "Life skills, education, housing support"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // VERMONT
    VT: {
        name: "Vermont",
        agency: "Vermont Department for Children and Families",
        website: "https://dcf.vermont.gov",
        phone: "1-800-649-2642",
        hotline: "1-800-649-2642",
        extendedCareAge: 22,
        laws: [
            {
                name: "Extended Care",
                citation: "33 V.S.A. § 5124",
                description: "Care extended to age 22.",
                effectiveDate: "2014"
            }
        ],
        rights: [
            "Right to safety",
            "Right to education",
            "Right to health care"
        ],
        programs: [
            {
                name: "Youth Development Program",
                description: "Life skills and transition services",
                eligibility: "Foster youth ages 14-22",
                benefits: "Life skills, housing, education support"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // VIRGINIA
    VA: {
        name: "Virginia",
        agency: "Virginia Department of Social Services",
        website: "https://www.dss.virginia.gov/family/fc/",
        phone: "1-800-552-3431",
        hotline: "1-800-552-7096",
        extendedCareAge: 21,
        laws: [
            {
                name: "Fostering Futures",
                citation: "Va. Code § 63.2-905.1",
                description: "Extended care to age 21.",
                effectiveDate: "2016"
            }
        ],
        rights: [
            "Right to safety",
            "Right to education",
            "Right to health care",
            "Right to be heard"
        ],
        programs: [
            {
                name: "Fostering Futures",
                description: "Monthly stipend and support services",
                eligibility: "Youth ages 18-21 who aged out",
                benefits: "Monthly stipend, case management, housing support"
            },
            {
                name: "Great Expectations",
                description: "College support program at community colleges",
                eligibility: "Former foster youth",
                benefits: "Campus coaching, support services"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // WASHINGTON
    WA: {
        name: "Washington",
        agency: "Washington Department of Children, Youth, and Families",
        website: "https://www.dcyf.wa.gov",
        phone: "1-866-363-4276",
        hotline: "1-866-363-4276",
        extendedCareAge: 21,
        laws: [
            {
                name: "Extended Foster Care",
                citation: "RCW 74.13.031",
                description: "Care to age 21.",
                effectiveDate: "2012"
            },
            {
                name: "Passport to College Promise",
                citation: "RCW 28B.117",
                description: "State financial aid for foster youth.",
                effectiveDate: "2007"
            }
        ],
        rights: [
            "Right to safety",
            "Right to education",
            "Right to health care",
            "Right to be heard"
        ],
        programs: [
            {
                name: "Independent Living Program",
                description: "Life skills and housing support",
                eligibility: "Foster youth ages 15-21",
                benefits: "Life skills, housing, education support"
            },
            {
                name: "Passport to College Promise",
                description: "Financial aid for higher education",
                eligibility: "Former foster youth attending WA schools",
                benefits: "Tuition assistance, support services"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // WEST VIRGINIA
    WV: {
        name: "West Virginia",
        agency: "West Virginia Department of Health and Human Resources - Bureau for Children and Families",
        website: "https://dhhr.wv.gov/bcf/Pages/default.aspx",
        phone: "1-800-352-6513",
        hotline: "1-800-352-6513",
        extendedCareAge: 21,
        laws: [
            {
                name: "Chafee Youth",
                citation: "W. Va. Code § 49-4-114",
                description: "Services to age 21.",
                effectiveDate: "2014"
            }
        ],
        rights: [
            "Right to safety",
            "Right to education",
            "Right to health care"
        ],
        programs: [
            {
                name: "Chafee Foster Care Independence Program",
                description: "Independent living services",
                eligibility: "Foster youth ages 14-23",
                benefits: "Life skills, education support"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // WISCONSIN
    WI: {
        name: "Wisconsin",
        agency: "Wisconsin Department of Children and Families",
        website: "https://dcf.wisconsin.gov",
        phone: "1-608-266-3595",
        hotline: "1-608-266-3595",
        extendedCareAge: 21,
        laws: [
            {
                name: "Extended Transition to Independent Living",
                citation: "Wis. Stat. § 48.366",
                description: "Support to age 21.",
                effectiveDate: "2012"
            }
        ],
        rights: [
            "Right to safety",
            "Right to education",
            "Right to health care"
        ],
        programs: [
            {
                name: "Independent Living Program",
                description: "Life skills and support",
                eligibility: "Foster youth ages 14-21",
                benefits: "Life skills, education, housing support"
            }
        ],
        tuitionWaiver: true,
        medicaidTo26: true,
        etvAvailable: true
    },

    // WYOMING
    WY: {
        name: "Wyoming",
        agency: "Wyoming Department of Family Services",
        website: "https://dfs.wyo.gov",
        phone: "1-307-777-6285",
        hotline: "1-307-777-6285",
        extendedCareAge: 21,
        laws: [
            {
                name: "Extended Foster Care",
                citation: "Wyo. Stat. § 14-3-431",
                description: "Services to age 21.",
                effectiveDate: "2014"
            }
        ],
        rights: [
            "Right to safety",
            "Right to education",
            "Right to health care"
        ],
        programs: [
            {
                name: "Chafee Program",
                description: "Independent living services",
                eligibility: "Foster youth ages 14-23",
                benefits: "Life skills, education support"
            }
        ],
        tuitionWaiver: false,
        medicaidTo26: true,
        etvAvailable: true
    }
};

// INTERNATIONAL FOSTER CARE LAWS AND SYSTEMS
export const INTERNATIONAL_LAWS = {
    // UNITED NATIONS
    UN: {
        name: "United Nations",
        type: "International Framework",
        laws: [
            {
                name: "UN Convention on the Rights of the Child (UNCRC)",
                year: "1989",
                description: "International human rights treaty setting out civil, political, economic, social, health and cultural rights of children. Ratified by 196 countries (all except USA).",
                keyArticles: [
                    "Article 3: Best interests of the child must be primary consideration",
                    "Article 9: Children should not be separated from parents unless necessary",
                    "Article 12: Right to express views and have them considered",
                    "Article 19: Protection from abuse and neglect",
                    "Article 20: Special protection for children deprived of family",
                    "Article 21: Adoption must prioritize child's best interests",
                    "Article 25: Regular review of placement"
                ]
            },
            {
                name: "UN Guidelines for Alternative Care of Children",
                year: "2009",
                description: "Comprehensive framework for care of children outside their families, emphasizing prevention of separation and quality alternative care.",
                principles: [
                    "Family strengthening and prevention of separation",
                    "Necessity principle - removal only when necessary",
                    "Suitability principle - appropriate care settings",
                    "Best interests of the child",
                    "Non-discrimination",
                    "Cultural continuity"
                ]
            }
        ]
    },

    // CANADA
    CA_INT: {
        name: "Canada",
        type: "Federal with Provincial Jurisdiction",
        overview: "Child welfare is provincial/territorial responsibility. Each province has its own legislation.",
        nationalLaws: [
            {
                name: "An Act respecting First Nations, Inuit and Métis children, youth and families",
                citation: "S.C. 2019, c. 24",
                year: "2019",
                description: "Affirms inherent Indigenous jurisdiction over child and family services. Sets national standards prioritizing family preservation."
            }
        ],
        provinces: {
            ON: {
                name: "Ontario",
                law: "Child, Youth and Family Services Act, 2017",
                extendedCareAge: 21,
                key: "Extended Society Care to 21 for youth in care at 18"
            },
            BC: {
                name: "British Columbia",
                law: "Child, Family and Community Service Act",
                extendedCareAge: 27,
                key: "Agreements with Young Adults program to 27"
            },
            AB: {
                name: "Alberta",
                law: "Child, Youth and Family Enhancement Act",
                extendedCareAge: 24,
                key: "Support and Financial Assistance Agreements to 24"
            },
            QC: {
                name: "Quebec",
                law: "Youth Protection Act",
                extendedCareAge: 21,
                key: "Support services available to 21"
            }
        }
    },

    // UNITED KINGDOM
    UK: {
        name: "United Kingdom",
        type: "Separate Jurisdictions",
        jurisdictions: {
            england: {
                name: "England",
                laws: [
                    {
                        name: "Children Act 1989",
                        description: "Primary legislation governing child welfare, including duty to safeguard children and promote welfare.",
                        keyProvisions: [
                            "Local authority duty to safeguard children",
                            "Requirement to consider child's wishes",
                            "Framework for care orders",
                            "Contact with family provisions"
                        ]
                    },
                    {
                        name: "Children Act 2004",
                        description: "Created Children's Commissioners and improved inter-agency cooperation."
                    },
                    {
                        name: "Children and Families Act 2014",
                        description: "Introduced Staying Put arrangements allowing foster youth to remain until 21."
                    },
                    {
                        name: "Children and Social Work Act 2017",
                        description: "Extended support for care leavers, introduced Personal Advisers until 25."
                    }
                ],
                extendedCareAge: 21,
                supportTo: 25,
                programs: [
                    "Staying Put - remain with foster carers to 21",
                    "Personal Adviser support to 25",
                    "Care Leaver Covenant",
                    "Higher Education Bursary"
                ]
            },
            scotland: {
                name: "Scotland",
                laws: [
                    {
                        name: "Children (Scotland) Act 1995",
                        description: "Primary child welfare legislation in Scotland."
                    },
                    {
                        name: "Children and Young People (Scotland) Act 2014",
                        description: "Extended support and introduced Continuing Care to 21."
                    }
                ],
                extendedCareAge: 21,
                supportTo: 26
            },
            wales: {
                name: "Wales",
                laws: [
                    {
                        name: "Social Services and Well-being (Wales) Act 2014",
                        description: "Comprehensive framework for social services including children's services."
                    }
                ],
                extendedCareAge: 21,
                supportTo: 25
            },
            northernIreland: {
                name: "Northern Ireland",
                laws: [
                    {
                        name: "Children (Northern Ireland) Order 1995",
                        description: "Primary child welfare legislation in Northern Ireland."
                    }
                ],
                extendedCareAge: 21,
                supportTo: 25
            }
        }
    },

    // AUSTRALIA
    AU: {
        name: "Australia",
        type: "Federal with State/Territory Jurisdiction",
        overview: "Child protection is state/territory responsibility under Australian Constitution.",
        nationalFramework: {
            name: "National Framework for Protecting Australia's Children 2021-2031",
            description: "National strategy for child safety and wellbeing."
        },
        statesAndTerritories: {
            NSW: {
                name: "New South Wales",
                law: "Children and Young Persons (Care and Protection) Act 1998",
                extendedCareAge: 25,
                key: "Aftercare support available to 25"
            },
            VIC: {
                name: "Victoria",
                law: "Children, Youth and Families Act 2005",
                extendedCareAge: 21,
                key: "Leaving care support to 21, Better Futures to 21"
            },
            QLD: {
                name: "Queensland",
                law: "Child Protection Act 1999",
                extendedCareAge: 25,
                key: "Next Step After Care to 25"
            },
            WA: {
                name: "Western Australia",
                law: "Children and Community Services Act 2004",
                extendedCareAge: 25,
                key: "Home Stretch WA to 21, support to 25"
            },
            SA: {
                name: "South Australia",
                law: "Children and Young People (Safety) Act 2017",
                extendedCareAge: 21,
                key: "Supported care to 21"
            }
        }
    },

    // NEW ZEALAND
    NZ: {
        name: "New Zealand / Aotearoa",
        type: "National System",
        agency: "Oranga Tamariki - Ministry for Children",
        laws: [
            {
                name: "Oranga Tamariki Act 1989 (Children's and Young People's Well-being Act)",
                description: "Primary legislation governing child welfare, recently amended to extend care.",
                amendments: [
                    "2017: Created Oranga Tamariki ministry",
                    "2019: Extended support to age 25",
                    "2022: Greater focus on Māori children and whānau-led approaches"
                ]
            }
        ],
        extendedCareAge: 21,
        supportTo: 25,
        programs: [
            "Transition Support Service",
            "Advice and Assistance to 25",
            "Entitlements for education",
            "Manaaki Tamariki scholarships"
        ],
        culturalFocus: "Strong emphasis on placement with whānau (extended family) for Māori children and maintaining cultural connections."
    },

    // IRELAND
    IE: {
        name: "Ireland",
        type: "National System",
        agency: "Tusla - Child and Family Agency",
        laws: [
            {
                name: "Child Care Act 1991",
                description: "Primary child welfare legislation."
            },
            {
                name: "Child and Family Agency Act 2013",
                description: "Established Tusla as national child and family agency."
            },
            {
                name: "Aftercare provisions (2015 amendments)",
                description: "Statutory right to aftercare assessment and support."
            }
        ],
        extendedCareAge: 21,
        supportTo: 23,
        programs: [
            "Aftercare services to 21 (23 if in education)",
            "Aftercare Allowance",
            "Higher Education Grant",
            "Focus Ireland Aftercare supports"
        ]
    },

    // GERMANY
    DE: {
        name: "Germany",
        type: "Federal with State Implementation",
        laws: [
            {
                name: "Social Code Book VIII (SGB VIII) - Child and Youth Services",
                description: "Comprehensive framework for child and youth welfare services.",
                keyProvisions: [
                    "Right to support for child-rearing",
                    "Day care services",
                    "Support for families in crisis",
                    "Out-of-home care provisions",
                    "Care leaver support"
                ]
            },
            {
                name: "2021 SGB VIII Reform",
                description: "Major reform strengthening rights of children and young people, including care leavers.",
                changes: [
                    "Extended support to 27 in some cases",
                    "Improved participation rights",
                    "Ombudsperson requirements",
                    "Strengthened aftercare"
                ]
            }
        ],
        extendedCareAge: 21,
        supportTo: 27,
        note: "Germany primarily uses residential care (Heimerziehung) and therapeutic residential groups rather than foster families."
    },

    // SWEDEN
    SE: {
        name: "Sweden",
        type: "National System",
        laws: [
            {
                name: "Social Services Act (Socialtjänstlagen)",
                description: "Framework for social services including child welfare."
            },
            {
                name: "Care of Young Persons Act (LVU)",
                description: "Compulsory care provisions for at-risk children."
            }
        ],
        extendedCareAge: 21,
        note: "Sweden has strong family support services aiming to prevent out-of-home placement. Foster care (familjehem) is the primary form of alternative care."
    },

    // NETHERLANDS
    NL: {
        name: "Netherlands",
        type: "National with Municipal Implementation",
        laws: [
            {
                name: "Youth Act 2015 (Jeugdwet)",
                description: "Decentralized youth care to municipalities, aims for preventive and integrated approach."
            }
        ],
        extendedCareAge: 23,
        programs: [
            "Lost Lymers - aftercare support",
            "Municipality transition support",
            "Educational support programs"
        ]
    },

    // JAPAN
    JP: {
        name: "Japan",
        type: "National System",
        agency: "Ministry of Health, Labour and Welfare",
        laws: [
            {
                name: "Child Welfare Law",
                description: "Primary legislation governing child welfare."
            },
            {
                name: "2016 Child Welfare Law Amendment",
                description: "Shifted emphasis from institutional to family-based care, extended support."
            }
        ],
        note: "Japan has historically relied heavily on institutional care (jidō yōgo shisetsu), but is transitioning toward foster care.",
        extendedCareAge: 22,
        recentChanges: "2024 extension of support from 18 to 22"
    },

    // SOUTH KOREA
    KR: {
        name: "South Korea",
        type: "National System",
        agency: "Ministry of Health and Welfare",
        laws: [
            {
                name: "Child Welfare Act",
                description: "Primary legislation for child protection and welfare."
            },
            {
                name: "Support for Discharged Persons from Child Welfare Facilities Act",
                description: "Specific support for youth leaving care."
            }
        ],
        extendedCareAge: 24,
        programs: [
            "Housing support",
            "Jiseowon - self-reliance support centers",
            "University tuition exemption",
            "Employment support"
        ]
    },

    // SOUTH AFRICA
    ZA: {
        name: "South Africa",
        type: "National System",
        laws: [
            {
                name: "Children's Act 38 of 2005",
                description: "Comprehensive children's rights and protection legislation.",
                keyProvisions: [
                    "Best interests of child standard",
                    "Child participation rights",
                    "Alternative care provisions",
                    "Adoption regulations"
                ]
            }
        ],
        extendedCareAge: 21,
        challenges: "High rates of orphaning due to HIV/AIDS, kinship care is predominant"
    },

    // INDIA
    IN_INT: {
        name: "India",
        type: "National with State Implementation",
        laws: [
            {
                name: "Juvenile Justice (Care and Protection of Children) Act, 2015",
                description: "Primary legislation for children in need of care and protection.",
                keyProvisions: [
                    "Child Welfare Committees",
                    "Adoption regulations",
                    "Aftercare provisions",
                    "Institutional and foster care standards"
                ]
            }
        ],
        extendedCareAge: 21,
        aftercareAge: 21,
        note: "Strong emphasis on kinship care and adoption. Aftercare support for institutional care leavers."
    },

    // BRAZIL
    BR: {
        name: "Brazil",
        type: "National with State Implementation",
        laws: [
            {
                name: "Statute of the Child and Adolescent (ECA) - Law 8.069/1990",
                description: "Comprehensive child rights legislation, considered one of the most progressive in the world.",
                keyProvisions: [
                    "Absolute priority for children's rights",
                    "Right to family and community life",
                    "Guardianship Councils (Conselhos Tutelares)",
                    "Exceptional nature of institutional care",
                    "Prohibition of care for more than 18 months without justification"
                ]
            }
        ],
        extendedCareAge: 21,
        note: "Strong emphasis on family preservation and reintegration."
    },

    // MEXICO
    MX: {
        name: "Mexico",
        type: "Federal with State Implementation",
        laws: [
            {
                name: "General Law on the Rights of Children and Adolescents (2014)",
                description: "Comprehensive children's rights legislation."
            }
        ],
        agency: "DIF (Sistema Nacional para el Desarrollo Integral de la Familia)",
        extendedCareAge: 18,
        note: "Transitioning from institutional to family-based care"
    },

    // EUROPEAN UNION
    EU: {
        name: "European Union",
        type: "Supranational Framework",
        laws: [
            {
                name: "EU Charter of Fundamental Rights",
                article24: "Article 24 - Rights of the Child: Children have the right to protection and care, to express views, and have best interests considered."
            },
            {
                name: "EU Strategy on the Rights of the Child (2021-2024)",
                description: "Framework for protecting and promoting children's rights across EU."
            },
            {
                name: "European Child Guarantee (2021)",
                description: "Ensures access to key services for children at risk of poverty, including those in alternative care."
            }
        ],
        note: "EU sets framework but implementation is by member states"
    }
};

// FEDERAL US LAWS (Apply to all states)
export const FEDERAL_US_LAWS = [
    {
        name: "Adoption and Safe Families Act (ASFA)",
        citation: "P.L. 105-89",
        year: "1997",
        description: "Established timelines for permanency decisions. Requires states to file TPR if child in care 15 of 22 months.",
        keyProvisions: [
            "15/22 month rule for TPR petitions",
            "Reasonable efforts findings required",
            "Concurrent planning requirement",
            "Adoption incentives"
        ]
    },
    {
        name: "Fostering Connections to Success and Increasing Adoptions Act",
        citation: "P.L. 110-351",
        year: "2008",
        description: "Allowed states to extend foster care to age 21 with federal funding. Major expansion of supports.",
        keyProvisions: [
            "Option to extend care to 21",
            "Educational stability requirements",
            "Sibling connections",
            "Kinship navigator programs",
            "Health oversight for children in care"
        ]
    },
    {
        name: "Preventing Sex Trafficking and Strengthening Families Act",
        citation: "P.L. 113-183",
        year: "2014",
        description: "Addressed sex trafficking of foster youth and promoted normalcy.",
        keyProvisions: [
            "Reasonable and prudent parent standard",
            "Normalcy in activities",
            "Sex trafficking screening",
            "Limiting use of congregate care"
        ]
    },
    {
        name: "Family First Prevention Services Act",
        citation: "P.L. 115-123",
        year: "2018",
        description: "Major reform allowing federal funds for prevention services. Limits congregate care placements.",
        keyProvisions: [
            "Prevention services funding (mental health, substance abuse, parenting)",
            "Qualified Residential Treatment Programs only",
            "Kinship navigator funding",
            "Evidence-based services requirement"
        ]
    },
    {
        name: "John H. Chafee Foster Care Program for Successful Transition to Adulthood",
        citation: "42 U.S.C. § 677",
        year: "1999 (expanded 2008, 2018)",
        description: "Federal program funding independent living services for youth ages 14-23.",
        keyProvisions: [
            "Life skills training",
            "Education and training vouchers (up to $5,000/year)",
            "Room and board for 18-21",
            "Financial literacy",
            "Housing assistance"
        ]
    },
    {
        name: "Multi-Ethnic Placement Act (MEPA)",
        citation: "P.L. 103-382",
        year: "1994 (amended 1996)",
        description: "Prohibits delays in placement based on race, color, or national origin.",
        keyProvisions: [
            "Cannot deny placement based solely on race",
            "Cannot delay placement to find same-race family",
            "Diligent recruitment of diverse families"
        ]
    },
    {
        name: "Indian Child Welfare Act (ICWA)",
        citation: "25 U.S.C. § 1901",
        year: "1978",
        description: "Establishes standards for placement of Native American children. Preference for tribal jurisdiction and family placement.",
        keyProvisions: [
            "Tribal jurisdiction for children on reservations",
            "Transfer of jurisdiction to tribal courts",
            "Placement preferences (family, tribal, Native)",
            "Active efforts standard (higher than reasonable efforts)",
            "Expert witness requirements"
        ],
        note: "Subject to ongoing litigation - check current status"
    },
    {
        name: "Medicaid - Former Foster Care Children",
        citation: "42 U.S.C. § 1396a(a)(10)(A)(i)(IX)",
        year: "2010 (ACA provision)",
        description: "Extends Medicaid eligibility to age 26 for youth who aged out of foster care.",
        requirements: [
            "Was in foster care at age 18 (or state extended care age)",
            "Was enrolled in Medicaid while in care",
            "Under age 26",
            "In state where aged out OR current state has option"
        ]
    },
    {
        name: "Every Student Succeeds Act (ESSA) - Foster Care Provisions",
        citation: "P.L. 114-95",
        year: "2015",
        description: "Educational stability and support for foster youth in schools.",
        keyProvisions: [
            "Right to remain in school of origin",
            "Immediate enrollment in new school",
            "Transportation to school of origin",
            "Foster care liaison in every school district",
            "Point of contact in child welfare"
        ]
    },
    {
        name: "Credit Protection for Foster Youth",
        citation: "P.L. 112-34",
        year: "2011",
        description: "Requires states to pull credit reports for foster youth 14+ and help resolve any issues.",
        keyProvisions: [
            "Annual credit check for youth 14+",
            "Assistance resolving issues",
            "Financial literacy education"
        ]
    }
];

export default { US_STATE_LAWS, INTERNATIONAL_LAWS, FEDERAL_US_LAWS };
