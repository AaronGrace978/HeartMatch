// All 50 US States - Foster Care Laws, Resources, and Information
// FosterCarePrime State Database

use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct StateInfo {
    pub code: String,
    pub name: String,
    pub dcf_name: String,
    pub dcf_website: String,
    pub dcf_phone: String,
    pub extended_foster_care_age: u8,
    pub etv_available: bool,
    pub medicaid_to_26: bool,
    pub tuition_waiver: bool,
    pub laws: Vec<StateLaw>,
    pub programs: Vec<StateProgram>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct StateLaw {
    pub name: String,
    pub description: String,
    pub citation: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct StateProgram {
    pub name: String,
    pub description: String,
    pub eligibility: String,
    pub contact: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Resource {
    pub name: String,
    pub category: String,
    pub description: String,
    pub contact: String,
    pub website: String,
    pub state_code: String,
}

pub fn get_state_info(code: &str) -> Option<StateInfo> {
    get_all_states().into_iter().find(|s| s.code == code.to_uppercase())
}

pub fn get_all_states() -> Vec<StateInfo> {
    vec![
        // ALABAMA
        StateInfo {
            code: "AL".to_string(),
            name: "Alabama".to_string(),
            dcf_name: "Alabama Department of Human Resources".to_string(),
            dcf_website: "https://dhr.alabama.gov".to_string(),
            dcf_phone: "1-334-242-1310".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Alabama Extended Foster Care".to_string(),
                    description: "Youth may remain in care until age 21 if enrolled in education or employment program".to_string(),
                    citation: "Ala. Code § 38-12-2".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "GIFTS (Gaining Independence for Tomorrow's Success)".to_string(),
                    description: "Independent living program for foster youth ages 14-21".to_string(),
                    eligibility: "Foster youth ages 14-21".to_string(),
                    contact: "Contact local DHR office".to_string(),
                },
            ],
        },
        
        // ALASKA
        StateInfo {
            code: "AK".to_string(),
            name: "Alaska".to_string(),
            dcf_name: "Alaska Office of Children's Services".to_string(),
            dcf_website: "https://dfcs.alaska.gov/ocs".to_string(),
            dcf_phone: "1-907-465-3191".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Extended Foster Care".to_string(),
                    description: "Youth may remain in care until 21".to_string(),
                    citation: "AS 47.14.100".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Adolescent Services Program".to_string(),
                    description: "Life skills and independent living support".to_string(),
                    eligibility: "Foster youth ages 14-21".to_string(),
                    contact: "1-907-465-3191".to_string(),
                },
            ],
        },
        
        // ARIZONA
        StateInfo {
            code: "AZ".to_string(),
            name: "Arizona".to_string(),
            dcf_name: "Arizona Department of Child Safety".to_string(),
            dcf_website: "https://dcs.az.gov".to_string(),
            dcf_phone: "1-888-767-2445".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Young Adult Program".to_string(),
                    description: "Voluntary extended care for youth 18-21".to_string(),
                    citation: "A.R.S. § 8-521.02".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Arizona Friends of Foster Children Foundation".to_string(),
                    description: "Scholarships, emergency funds, and support".to_string(),
                    eligibility: "Current and former foster youth".to_string(),
                    contact: "1-602-252-9445".to_string(),
                },
            ],
        },
        
        // ARKANSAS
        StateInfo {
            code: "AR".to_string(),
            name: "Arkansas".to_string(),
            dcf_name: "Arkansas Division of Children and Family Services".to_string(),
            dcf_website: "https://humanservices.arkansas.gov/divisions-shared-services/children-family-services/".to_string(),
            dcf_phone: "1-800-482-8988".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Extended Foster Care Act".to_string(),
                    description: "Youth may extend care to 21 if meeting program requirements".to_string(),
                    citation: "A.C.A. § 9-28-118".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Transitional Youth Services".to_string(),
                    description: "Housing, education, employment support".to_string(),
                    eligibility: "Foster youth ages 16-21".to_string(),
                    contact: "1-800-482-8988".to_string(),
                },
            ],
        },
        
        // CALIFORNIA
        StateInfo {
            code: "CA".to_string(),
            name: "California".to_string(),
            dcf_name: "California Department of Social Services".to_string(),
            dcf_website: "https://cdss.ca.gov".to_string(),
            dcf_phone: "1-916-651-8848".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "California Fostering Connections to Success Act (AB 12)".to_string(),
                    description: "Extended foster care to age 21 with participation requirements".to_string(),
                    citation: "Welf. & Inst. Code § 11400-11405".to_string(),
                },
                StateLaw {
                    name: "Foster Youth Bill of Rights".to_string(),
                    description: "Comprehensive rights for foster youth including to be free from discrimination".to_string(),
                    citation: "Welf. & Inst. Code § 16001.9".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Independent Living Program (ILP)".to_string(),
                    description: "Life skills, education, employment training".to_string(),
                    eligibility: "Foster youth ages 16-21".to_string(),
                    contact: "Contact county ILP coordinator".to_string(),
                },
                StateProgram {
                    name: "Chafee Housing Program".to_string(),
                    description: "Housing assistance for former foster youth".to_string(),
                    eligibility: "Ages 18-24, aged out of foster care".to_string(),
                    contact: "Contact county social services".to_string(),
                },
            ],
        },
        
        // COLORADO
        StateInfo {
            code: "CO".to_string(),
            name: "Colorado".to_string(),
            dcf_name: "Colorado Department of Human Services - Child Welfare".to_string(),
            dcf_website: "https://cdhs.colorado.gov/our-services/child-and-family-services".to_string(),
            dcf_phone: "1-844-264-5437".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Colorado Foster Youth in Transition Program".to_string(),
                    description: "Extended support and services to age 21".to_string(),
                    citation: "C.R.S. § 26-5-101".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Chafee Foster Care Program for Successful Transition to Adulthood".to_string(),
                    description: "Education, employment, housing, life skills".to_string(),
                    eligibility: "Foster youth ages 14-23".to_string(),
                    contact: "1-844-264-5437".to_string(),
                },
            ],
        },
        
        // CONNECTICUT
        StateInfo {
            code: "CT".to_string(),
            name: "Connecticut".to_string(),
            dcf_name: "Connecticut Department of Children and Families".to_string(),
            dcf_website: "https://portal.ct.gov/dcf".to_string(),
            dcf_phone: "1-860-550-6300".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Extended Care and Support".to_string(),
                    description: "Voluntary extension to age 21".to_string(),
                    citation: "Conn. Gen. Stat. § 17a-11a".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Community Housing Assistance Program (CHAP)".to_string(),
                    description: "Housing subsidies for former foster youth".to_string(),
                    eligibility: "Ages 18-23, aged out of care".to_string(),
                    contact: "1-860-550-6300".to_string(),
                },
            ],
        },
        
        // DELAWARE
        StateInfo {
            code: "DE".to_string(),
            name: "Delaware".to_string(),
            dcf_name: "Delaware Division of Family Services".to_string(),
            dcf_website: "https://kids.delaware.gov/fs/".to_string(),
            dcf_phone: "1-302-633-2500".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Extended Jurisdiction".to_string(),
                    description: "Care extended to 21 for eligible youth".to_string(),
                    citation: "13 Del. C. § 2512".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Transitional Living Program".to_string(),
                    description: "Housing and support services".to_string(),
                    eligibility: "Foster youth ages 16-21".to_string(),
                    contact: "1-302-633-2500".to_string(),
                },
            ],
        },
        
        // FLORIDA
        StateInfo {
            code: "FL".to_string(),
            name: "Florida".to_string(),
            dcf_name: "Florida Department of Children and Families".to_string(),
            dcf_website: "https://www.myflfamilies.com".to_string(),
            dcf_phone: "1-866-762-2237".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Extended Foster Care".to_string(),
                    description: "Youth may remain until 21 or 22 if still in school".to_string(),
                    citation: "F.S. § 39.6251".to_string(),
                },
                StateLaw {
                    name: "Road to Independence Program".to_string(),
                    description: "Monthly financial assistance for former foster youth in education".to_string(),
                    citation: "F.S. § 409.1451".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Road to Independence (RTI)".to_string(),
                    description: "Up to $1,720/month for youth in education".to_string(),
                    eligibility: "Ages 18-23, aged out of care, enrolled in education".to_string(),
                    contact: "Contact local Community-Based Care agency".to_string(),
                },
                StateProgram {
                    name: "Tuition and Fee Exemption".to_string(),
                    description: "Free tuition at Florida public colleges and universities".to_string(),
                    eligibility: "Former foster youth, adopted from foster care after age 13".to_string(),
                    contact: "Contact school financial aid office".to_string(),
                },
            ],
        },
        
        // GEORGIA
        StateInfo {
            code: "GA".to_string(),
            name: "Georgia".to_string(),
            dcf_name: "Georgia Division of Family and Children Services".to_string(),
            dcf_website: "https://dfcs.georgia.gov".to_string(),
            dcf_phone: "1-877-423-4746".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Extended Youth Support Services".to_string(),
                    description: "Voluntary services for youth 18-21".to_string(),
                    citation: "O.C.G.A. § 49-5-8".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Independent Living Program".to_string(),
                    description: "Life skills and transitional support".to_string(),
                    eligibility: "Foster youth ages 14-21".to_string(),
                    contact: "1-877-423-4746".to_string(),
                },
            ],
        },
        
        // HAWAII
        StateInfo {
            code: "HI".to_string(),
            name: "Hawaii".to_string(),
            dcf_name: "Hawaii Department of Human Services - Child Welfare Services".to_string(),
            dcf_website: "https://humanservices.hawaii.gov/ssd/child-welfare-services/".to_string(),
            dcf_phone: "1-808-586-5698".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Extended Foster Care".to_string(),
                    description: "Voluntary care extended to age 21".to_string(),
                    citation: "HRS § 587A-2".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Ho'opono Mamo".to_string(),
                    description: "Transitional living and independent living services".to_string(),
                    eligibility: "Foster youth ages 14-21".to_string(),
                    contact: "1-808-586-5698".to_string(),
                },
            ],
        },
        
        // IDAHO
        StateInfo {
            code: "ID".to_string(),
            name: "Idaho".to_string(),
            dcf_name: "Idaho Department of Health and Welfare - Child Welfare".to_string(),
            dcf_website: "https://healthandwelfare.idaho.gov/Children/AbuseNeglect/tabid/74/Default.aspx".to_string(),
            dcf_phone: "1-800-926-2588".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Extended Foster Care Act".to_string(),
                    description: "Youth may voluntarily remain to 21".to_string(),
                    citation: "Idaho Code § 16-1601".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Youth Empowerment Services (YES)".to_string(),
                    description: "Transitional support and life skills".to_string(),
                    eligibility: "Foster youth ages 14-21".to_string(),
                    contact: "1-800-926-2588".to_string(),
                },
            ],
        },
        
        // ILLINOIS
        StateInfo {
            code: "IL".to_string(),
            name: "Illinois".to_string(),
            dcf_name: "Illinois Department of Children and Family Services".to_string(),
            dcf_website: "https://dcfs.illinois.gov".to_string(),
            dcf_phone: "1-800-232-3798".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Extended Foster Care".to_string(),
                    description: "Youth may remain in care until 21".to_string(),
                    citation: "705 ILCS 405/2-31".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Youth in College/DCFS Scholarship".to_string(),
                    description: "Full tuition scholarship for state universities".to_string(),
                    eligibility: "Former foster youth enrolled in IL public university".to_string(),
                    contact: "1-800-232-3798".to_string(),
                },
                StateProgram {
                    name: "Youth Housing Assistance Program".to_string(),
                    description: "Rental assistance and housing support".to_string(),
                    eligibility: "Former foster youth ages 18-24".to_string(),
                    contact: "Contact local DCFS office".to_string(),
                },
            ],
        },
        
        // INDIANA
        StateInfo {
            code: "IN".to_string(),
            name: "Indiana".to_string(),
            dcf_name: "Indiana Department of Child Services".to_string(),
            dcf_website: "https://www.in.gov/dcs/".to_string(),
            dcf_phone: "1-800-723-7797".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Collaborative Care".to_string(),
                    description: "Voluntary services for youth 18-21".to_string(),
                    citation: "IC 31-28-5.8".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Collaborative Care Program".to_string(),
                    description: "Housing, education, employment support".to_string(),
                    eligibility: "Youth ages 18-21 who aged out".to_string(),
                    contact: "1-800-723-7797".to_string(),
                },
            ],
        },
        
        // IOWA
        StateInfo {
            code: "IA".to_string(),
            name: "Iowa".to_string(),
            dcf_name: "Iowa Department of Human Services".to_string(),
            dcf_website: "https://dhs.iowa.gov/child-welfare".to_string(),
            dcf_phone: "1-800-362-2178".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Preparation for Adult Living (PAL)".to_string(),
                    description: "Services for transitioning youth".to_string(),
                    citation: "Iowa Code § 234.46".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Aftercare Services".to_string(),
                    description: "Support services after aging out".to_string(),
                    eligibility: "Youth ages 18-21 who aged out".to_string(),
                    contact: "1-800-362-2178".to_string(),
                },
            ],
        },
        
        // KANSAS
        StateInfo {
            code: "KS".to_string(),
            name: "Kansas".to_string(),
            dcf_name: "Kansas Department for Children and Families".to_string(),
            dcf_website: "https://www.dcf.ks.gov".to_string(),
            dcf_phone: "1-888-369-4777".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Extended Foster Care".to_string(),
                    description: "Care available to age 21".to_string(),
                    citation: "K.S.A. 38-2203".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Independent Living Program".to_string(),
                    description: "Life skills and transition services".to_string(),
                    eligibility: "Foster youth ages 14-21".to_string(),
                    contact: "1-888-369-4777".to_string(),
                },
            ],
        },
        
        // KENTUCKY
        StateInfo {
            code: "KY".to_string(),
            name: "Kentucky".to_string(),
            dcf_name: "Kentucky Cabinet for Health and Family Services".to_string(),
            dcf_website: "https://chfs.ky.gov/agencies/dcbs".to_string(),
            dcf_phone: "1-800-232-5437".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Extended Commitment".to_string(),
                    description: "Youth may remain to age 21".to_string(),
                    citation: "KRS 620.140".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "LINKS Independent Living".to_string(),
                    description: "Life skills training and support".to_string(),
                    eligibility: "Foster youth ages 14-21".to_string(),
                    contact: "1-800-232-5437".to_string(),
                },
            ],
        },
        
        // LOUISIANA
        StateInfo {
            code: "LA".to_string(),
            name: "Louisiana".to_string(),
            dcf_name: "Louisiana Department of Children and Family Services".to_string(),
            dcf_website: "https://www.dcfs.louisiana.gov".to_string(),
            dcf_phone: "1-888-524-3578".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Extended Foster Care".to_string(),
                    description: "Voluntary care to age 21".to_string(),
                    citation: "La. Ch.C. Art. 681".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Young Adult Program (YAP)".to_string(),
                    description: "Transitional support services".to_string(),
                    eligibility: "Youth ages 18-21".to_string(),
                    contact: "1-888-524-3578".to_string(),
                },
            ],
        },
        
        // MAINE
        StateInfo {
            code: "ME".to_string(),
            name: "Maine".to_string(),
            dcf_name: "Maine Department of Health and Human Services - Child and Family Services".to_string(),
            dcf_website: "https://www.maine.gov/dhhs/ocfs/".to_string(),
            dcf_phone: "1-800-452-1999".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Voluntary Extended Care".to_string(),
                    description: "Services available to age 21".to_string(),
                    citation: "22 M.R.S. § 4037-A".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "V9 Transition Services".to_string(),
                    description: "Housing, education, employment support".to_string(),
                    eligibility: "Youth ages 18-21 who aged out".to_string(),
                    contact: "1-800-452-1999".to_string(),
                },
            ],
        },
        
        // MARYLAND
        StateInfo {
            code: "MD".to_string(),
            name: "Maryland".to_string(),
            dcf_name: "Maryland Department of Human Services - Social Services Administration".to_string(),
            dcf_website: "https://dhs.maryland.gov/child-protective-services/".to_string(),
            dcf_phone: "1-800-332-6347".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "REACH Independence Program".to_string(),
                    description: "Extended care to age 21".to_string(),
                    citation: "Md. Code, Fam. Law § 5-525".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "REACH Program".to_string(),
                    description: "Ready by 21, Equipped, Achieving, Connected, Healthy".to_string(),
                    eligibility: "Foster youth ages 14-21".to_string(),
                    contact: "1-800-332-6347".to_string(),
                },
                StateProgram {
                    name: "Foster Care Tuition Waiver".to_string(),
                    description: "Waiver of tuition and fees at state institutions".to_string(),
                    eligibility: "Former foster youth".to_string(),
                    contact: "Contact school financial aid office".to_string(),
                },
            ],
        },
        
        // MASSACHUSETTS
        StateInfo {
            code: "MA".to_string(),
            name: "Massachusetts".to_string(),
            dcf_name: "Massachusetts Department of Children and Families".to_string(),
            dcf_website: "https://www.mass.gov/orgs/massachusetts-department-of-children-families".to_string(),
            dcf_phone: "1-617-748-2000".to_string(),
            extended_foster_care_age: 22,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Foster Care Review Policy".to_string(),
                    description: "Comprehensive case review and permanency planning".to_string(),
                    citation: "M.G.L. c. 119 § 29B".to_string(),
                },
                StateLaw {
                    name: "Extended Care to Age 22".to_string(),
                    description: "Youth may remain in care until age 22 if in education or employment".to_string(),
                    citation: "M.G.L. c. 119 § 23(f)".to_string(),
                },
                StateLaw {
                    name: "Foster Child Bill of Rights".to_string(),
                    description: "Rights including to be treated with dignity, to education, to legal representation".to_string(),
                    citation: "M.G.L. c. 119 § 23".to_string(),
                },
                StateLaw {
                    name: "Sibling Placement Preference".to_string(),
                    description: "Siblings should be placed together when possible".to_string(),
                    citation: "M.G.L. c. 119 § 26B".to_string(),
                },
                StateLaw {
                    name: "Educational Stability".to_string(),
                    description: "Right to remain in school of origin when in best interest".to_string(),
                    citation: "M.G.L. c. 76 § 21".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Transitional Living Program (TLP)".to_string(),
                    description: "Housing and support for youth aging out, including supervised apartments".to_string(),
                    eligibility: "Foster youth ages 17-23".to_string(),
                    contact: "Contact local DCF office or 1-617-748-2000".to_string(),
                },
                StateProgram {
                    name: "Foster Care Tuition Waiver".to_string(),
                    description: "Full tuition waiver at any Massachusetts state college or university".to_string(),
                    eligibility: "Current or former foster youth, ward of state at time of HS graduation/GED".to_string(),
                    contact: "Contact college financial aid office".to_string(),
                },
                StateProgram {
                    name: "Mass Health (Medicaid) for Former Foster Youth".to_string(),
                    description: "Health coverage until age 26 for those who aged out of care".to_string(),
                    eligibility: "Was in foster care at age 18 and aged out".to_string(),
                    contact: "1-800-841-2900".to_string(),
                },
                StateProgram {
                    name: "Outreach Workers/Caring Together".to_string(),
                    description: "Mentoring and support services".to_string(),
                    eligibility: "Foster youth ages 14+".to_string(),
                    contact: "Contact local DCF office".to_string(),
                },
                StateProgram {
                    name: "Chafee Foster Care Independence Program".to_string(),
                    description: "Education, employment, life skills training, and financial assistance".to_string(),
                    eligibility: "Foster youth ages 14-23".to_string(),
                    contact: "1-617-748-2000".to_string(),
                },
                StateProgram {
                    name: "FUTUREs Program".to_string(),
                    description: "College preparation and support program".to_string(),
                    eligibility: "Foster youth ages 14-23".to_string(),
                    contact: "Contact local DCF office".to_string(),
                },
                StateProgram {
                    name: "Housing Consumer Education Center".to_string(),
                    description: "Help finding affordable housing".to_string(),
                    eligibility: "All ages".to_string(),
                    contact: "1-800-224-5124".to_string(),
                },
            ],
        },
        
        // MICHIGAN
        StateInfo {
            code: "MI".to_string(),
            name: "Michigan".to_string(),
            dcf_name: "Michigan Department of Health and Human Services - Children's Services".to_string(),
            dcf_website: "https://www.michigan.gov/mdhhs/doing-business/providers/child-welfare".to_string(),
            dcf_phone: "1-855-444-3911".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Young Adult Voluntary Foster Care".to_string(),
                    description: "Extended care to age 21".to_string(),
                    citation: "MCL 400.655".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Youth in Transition (YIT)".to_string(),
                    description: "Life skills and independent living".to_string(),
                    eligibility: "Foster youth ages 14-21".to_string(),
                    contact: "1-855-444-3911".to_string(),
                },
                StateProgram {
                    name: "Fostering Futures Scholarship".to_string(),
                    description: "Tuition assistance for higher education".to_string(),
                    eligibility: "Former foster youth attending MI colleges".to_string(),
                    contact: "Contact school financial aid".to_string(),
                },
            ],
        },
        
        // MINNESOTA
        StateInfo {
            code: "MN".to_string(),
            name: "Minnesota".to_string(),
            dcf_name: "Minnesota Department of Human Services - Child Protection".to_string(),
            dcf_website: "https://mn.gov/dhs/people-we-serve/children-and-families/services/child-protection/".to_string(),
            dcf_phone: "1-651-431-4000".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Extended Foster Care".to_string(),
                    description: "Voluntary care to age 21".to_string(),
                    citation: "Minn. Stat. § 260C.451".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Succeed Transitional Support".to_string(),
                    description: "Housing, education, employment".to_string(),
                    eligibility: "Youth ages 18-21 who aged out".to_string(),
                    contact: "1-651-431-4000".to_string(),
                },
            ],
        },
        
        // MISSISSIPPI
        StateInfo {
            code: "MS".to_string(),
            name: "Mississippi".to_string(),
            dcf_name: "Mississippi Department of Child Protection Services".to_string(),
            dcf_website: "https://www.mdcps.ms.gov".to_string(),
            dcf_phone: "1-800-222-8000".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: false,
            laws: vec![
                StateLaw {
                    name: "Transitional Living Services".to_string(),
                    description: "Support services for aging out youth".to_string(),
                    citation: "Miss. Code Ann. § 43-15-13".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Independent Living Program".to_string(),
                    description: "Life skills training".to_string(),
                    eligibility: "Foster youth ages 14-21".to_string(),
                    contact: "1-800-222-8000".to_string(),
                },
            ],
        },
        
        // MISSOURI
        StateInfo {
            code: "MO".to_string(),
            name: "Missouri".to_string(),
            dcf_name: "Missouri Department of Social Services - Children's Division".to_string(),
            dcf_website: "https://dss.mo.gov/cd/".to_string(),
            dcf_phone: "1-800-735-2466".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Extended Foster Care".to_string(),
                    description: "Voluntary care to age 21".to_string(),
                    citation: "Mo. Rev. Stat. § 211.036".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Older Youth Program".to_string(),
                    description: "Transitional support services".to_string(),
                    eligibility: "Foster youth ages 14-21".to_string(),
                    contact: "1-800-735-2466".to_string(),
                },
                StateProgram {
                    name: "Foster Care Tuition Waiver".to_string(),
                    description: "Waiver at state institutions".to_string(),
                    eligibility: "Former foster youth".to_string(),
                    contact: "Contact school financial aid".to_string(),
                },
            ],
        },
        
        // MONTANA
        StateInfo {
            code: "MT".to_string(),
            name: "Montana".to_string(),
            dcf_name: "Montana Department of Public Health and Human Services - Child and Family Services".to_string(),
            dcf_website: "https://dphhs.mt.gov/cfsd".to_string(),
            dcf_phone: "1-866-820-5437".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Extended Foster Care".to_string(),
                    description: "Services available to age 21".to_string(),
                    citation: "MCA § 41-3-101".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Chafee Program".to_string(),
                    description: "Independent living services".to_string(),
                    eligibility: "Foster youth ages 14-23".to_string(),
                    contact: "1-866-820-5437".to_string(),
                },
            ],
        },
        
        // NEBRASKA
        StateInfo {
            code: "NE".to_string(),
            name: "Nebraska".to_string(),
            dcf_name: "Nebraska Department of Health and Human Services - Children and Family Services".to_string(),
            dcf_website: "https://dhhs.ne.gov/Pages/CFS.aspx".to_string(),
            dcf_phone: "1-800-652-1999".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Bridge to Independence".to_string(),
                    description: "Voluntary program for youth ages 19-21".to_string(),
                    citation: "Neb. Rev. Stat. § 43-4503".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Bridge to Independence".to_string(),
                    description: "Monthly stipend and support services".to_string(),
                    eligibility: "Youth ages 19-21 who aged out".to_string(),
                    contact: "1-800-652-1999".to_string(),
                },
            ],
        },
        
        // NEVADA
        StateInfo {
            code: "NV".to_string(),
            name: "Nevada".to_string(),
            dcf_name: "Nevada Division of Child and Family Services".to_string(),
            dcf_website: "https://dcfs.nv.gov".to_string(),
            dcf_phone: "1-775-684-4400".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Extended Foster Care".to_string(),
                    description: "Care extended to age 21".to_string(),
                    citation: "NRS 432.017".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Independent Living Program".to_string(),
                    description: "Life skills and transitional services".to_string(),
                    eligibility: "Foster youth ages 14-21".to_string(),
                    contact: "1-775-684-4400".to_string(),
                },
            ],
        },
        
        // NEW HAMPSHIRE
        StateInfo {
            code: "NH".to_string(),
            name: "New Hampshire".to_string(),
            dcf_name: "New Hampshire Division for Children, Youth and Families".to_string(),
            dcf_website: "https://www.dhhs.nh.gov/dcyf/".to_string(),
            dcf_phone: "1-800-894-5533".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Extended Voluntary Services".to_string(),
                    description: "Services to age 21".to_string(),
                    citation: "RSA 169-B:4".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Independent Living Program".to_string(),
                    description: "Transitional support".to_string(),
                    eligibility: "Foster youth ages 14-21".to_string(),
                    contact: "1-800-894-5533".to_string(),
                },
            ],
        },
        
        // NEW JERSEY
        StateInfo {
            code: "NJ".to_string(),
            name: "New Jersey".to_string(),
            dcf_name: "New Jersey Department of Children and Families".to_string(),
            dcf_website: "https://www.nj.gov/dcf/".to_string(),
            dcf_phone: "1-877-652-2873".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "NJ Extended Foster Care".to_string(),
                    description: "Care to age 21 for eligible youth".to_string(),
                    citation: "N.J.S.A. 30:4C-2.3".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "NJ Foster Care Scholars".to_string(),
                    description: "Comprehensive support for college".to_string(),
                    eligibility: "Former foster youth attending NJ colleges".to_string(),
                    contact: "1-877-652-2873".to_string(),
                },
            ],
        },
        
        // NEW MEXICO
        StateInfo {
            code: "NM".to_string(),
            name: "New Mexico".to_string(),
            dcf_name: "New Mexico Children, Youth and Families Department".to_string(),
            dcf_website: "https://cyfd.org".to_string(),
            dcf_phone: "1-800-797-3260".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Extended Foster Care Act".to_string(),
                    description: "Care extended to 21".to_string(),
                    citation: "NMSA 1978, § 32A-1-4".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Youth Services".to_string(),
                    description: "Independent living program".to_string(),
                    eligibility: "Foster youth ages 14-21".to_string(),
                    contact: "1-800-797-3260".to_string(),
                },
            ],
        },
        
        // NEW YORK
        StateInfo {
            code: "NY".to_string(),
            name: "New York".to_string(),
            dcf_name: "New York Office of Children and Family Services".to_string(),
            dcf_website: "https://ocfs.ny.gov".to_string(),
            dcf_phone: "1-518-473-7793".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Extended Foster Care".to_string(),
                    description: "Youth may remain to age 21".to_string(),
                    citation: "SSL § 392".to_string(),
                },
                StateLaw {
                    name: "Foster Youth Rights".to_string(),
                    description: "Comprehensive bill of rights".to_string(),
                    citation: "SSL § 383-a".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Foster Youth College Success Initiative".to_string(),
                    description: "Support services at colleges".to_string(),
                    eligibility: "Former foster youth in NY colleges".to_string(),
                    contact: "Contact college foster youth liaison".to_string(),
                },
                StateProgram {
                    name: "Independent Living Services".to_string(),
                    description: "Life skills and transitional support".to_string(),
                    eligibility: "Foster youth ages 14-21".to_string(),
                    contact: "1-518-473-7793".to_string(),
                },
            ],
        },
        
        // NORTH CAROLINA
        StateInfo {
            code: "NC".to_string(),
            name: "North Carolina".to_string(),
            dcf_name: "North Carolina Department of Health and Human Services - Child Welfare".to_string(),
            dcf_website: "https://www.ncdhhs.gov/divisions/social-services/child-welfare-services".to_string(),
            dcf_phone: "1-800-662-7030".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Foster Care 18 to 21".to_string(),
                    description: "Extended care program".to_string(),
                    citation: "N.C.G.S. § 108A-48".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "NC LINKS".to_string(),
                    description: "Independent living services".to_string(),
                    eligibility: "Foster youth ages 13-21".to_string(),
                    contact: "1-800-662-7030".to_string(),
                },
                StateProgram {
                    name: "NC Reach".to_string(),
                    description: "Scholarship and support program".to_string(),
                    eligibility: "Former foster youth attending NC colleges".to_string(),
                    contact: "1-866-866-2362".to_string(),
                },
            ],
        },
        
        // NORTH DAKOTA
        StateInfo {
            code: "ND".to_string(),
            name: "North Dakota".to_string(),
            dcf_name: "North Dakota Department of Human Services - Children and Family Services".to_string(),
            dcf_website: "https://www.hhs.nd.gov/cfs".to_string(),
            dcf_phone: "1-800-472-2622".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: false,
            laws: vec![
                StateLaw {
                    name: "Extended Foster Care".to_string(),
                    description: "Services to age 21".to_string(),
                    citation: "N.D.C.C. § 50-06-06.3".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Chafee Foster Care Program".to_string(),
                    description: "Independent living services".to_string(),
                    eligibility: "Foster youth ages 14-23".to_string(),
                    contact: "1-800-472-2622".to_string(),
                },
            ],
        },
        
        // OHIO
        StateInfo {
            code: "OH".to_string(),
            name: "Ohio".to_string(),
            dcf_name: "Ohio Department of Job and Family Services - Child Protection".to_string(),
            dcf_website: "https://jfs.ohio.gov/ocf".to_string(),
            dcf_phone: "1-800-324-8680".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Bridges".to_string(),
                    description: "Extended care for youth 18-21".to_string(),
                    citation: "ORC § 5101.141".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Bridges Program".to_string(),
                    description: "Monthly stipend and support".to_string(),
                    eligibility: "Youth ages 18-21 who aged out".to_string(),
                    contact: "1-800-324-8680".to_string(),
                },
                StateProgram {
                    name: "Ohio Reach".to_string(),
                    description: "College support program".to_string(),
                    eligibility: "Former foster youth in Ohio colleges".to_string(),
                    contact: "Contact campus liaison".to_string(),
                },
            ],
        },
        
        // OKLAHOMA
        StateInfo {
            code: "OK".to_string(),
            name: "Oklahoma".to_string(),
            dcf_name: "Oklahoma Department of Human Services - Child Welfare".to_string(),
            dcf_website: "https://oklahoma.gov/okdhs/services/cw.html".to_string(),
            dcf_phone: "1-800-522-3511".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Extended Foster Care".to_string(),
                    description: "Voluntary care to 21".to_string(),
                    citation: "10A O.S. § 1-4-709".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Oklahoma Successful Adulthood".to_string(),
                    description: "Transitional living program".to_string(),
                    eligibility: "Foster youth ages 16-21".to_string(),
                    contact: "1-800-522-3511".to_string(),
                },
            ],
        },
        
        // OREGON
        StateInfo {
            code: "OR".to_string(),
            name: "Oregon".to_string(),
            dcf_name: "Oregon Department of Human Services - Child Welfare".to_string(),
            dcf_website: "https://www.oregon.gov/dhs/children/child-welfare".to_string(),
            dcf_phone: "1-800-854-3508".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Independent Living Program".to_string(),
                    description: "Services to age 21".to_string(),
                    citation: "ORS 418.475".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "ILP Scholars".to_string(),
                    description: "Education support program".to_string(),
                    eligibility: "Former foster youth".to_string(),
                    contact: "1-800-854-3508".to_string(),
                },
                StateProgram {
                    name: "Chafee Housing Program".to_string(),
                    description: "Housing assistance".to_string(),
                    eligibility: "Youth ages 18-21".to_string(),
                    contact: "Contact local DHS office".to_string(),
                },
            ],
        },
        
        // PENNSYLVANIA
        StateInfo {
            code: "PA".to_string(),
            name: "Pennsylvania".to_string(),
            dcf_name: "Pennsylvania Department of Human Services - Office of Children, Youth and Families".to_string(),
            dcf_website: "https://www.dhs.pa.gov/Services/Children/Pages/default.aspx".to_string(),
            dcf_phone: "1-800-932-0313".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Act 91 - Extended Care".to_string(),
                    description: "Care extended to age 21".to_string(),
                    citation: "23 Pa.C.S. § 6351".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "IL Program".to_string(),
                    description: "Independent living services".to_string(),
                    eligibility: "Foster youth ages 14-21".to_string(),
                    contact: "1-800-932-0313".to_string(),
                },
                StateProgram {
                    name: "Chafee Foster Care Independence Program".to_string(),
                    description: "Education, training, financial assistance".to_string(),
                    eligibility: "Foster youth ages 14-23".to_string(),
                    contact: "Contact county children and youth agency".to_string(),
                },
            ],
        },
        
        // RHODE ISLAND
        StateInfo {
            code: "RI".to_string(),
            name: "Rhode Island".to_string(),
            dcf_name: "Rhode Island Department of Children, Youth and Families".to_string(),
            dcf_website: "https://dcyf.ri.gov".to_string(),
            dcf_phone: "1-401-528-3502".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Extended Voluntary Care".to_string(),
                    description: "Care to age 21".to_string(),
                    citation: "R.I. Gen. Laws § 42-72-8".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Youth Transition Services".to_string(),
                    description: "Independent living program".to_string(),
                    eligibility: "Foster youth ages 14-21".to_string(),
                    contact: "1-401-528-3502".to_string(),
                },
            ],
        },
        
        // SOUTH CAROLINA
        StateInfo {
            code: "SC".to_string(),
            name: "South Carolina".to_string(),
            dcf_name: "South Carolina Department of Social Services".to_string(),
            dcf_website: "https://dss.sc.gov/child-welfare/".to_string(),
            dcf_phone: "1-888-227-3487".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Extended Foster Care".to_string(),
                    description: "Voluntary care to 21".to_string(),
                    citation: "S.C. Code § 63-7-1700".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "LIFE Program".to_string(),
                    description: "Independent living services".to_string(),
                    eligibility: "Foster youth ages 14-21".to_string(),
                    contact: "1-888-227-3487".to_string(),
                },
            ],
        },
        
        // SOUTH DAKOTA
        StateInfo {
            code: "SD".to_string(),
            name: "South Dakota".to_string(),
            dcf_name: "South Dakota Department of Social Services - Child Protection Services".to_string(),
            dcf_website: "https://dss.sd.gov/childprotection/".to_string(),
            dcf_phone: "1-605-773-3227".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: false,
            laws: vec![
                StateLaw {
                    name: "Extended Support Services".to_string(),
                    description: "Services to age 21".to_string(),
                    citation: "SDCL § 26-7A-1".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Chafee Program".to_string(),
                    description: "Independent living services".to_string(),
                    eligibility: "Foster youth ages 14-23".to_string(),
                    contact: "1-605-773-3227".to_string(),
                },
            ],
        },
        
        // TENNESSEE
        StateInfo {
            code: "TN".to_string(),
            name: "Tennessee".to_string(),
            dcf_name: "Tennessee Department of Children's Services".to_string(),
            dcf_website: "https://www.tn.gov/dcs.html".to_string(),
            dcf_phone: "1-877-237-0004".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Extension of Foster Care".to_string(),
                    description: "Care to age 21".to_string(),
                    citation: "T.C.A. § 37-2-417".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Jim Casey Youth Opportunities Initiative".to_string(),
                    description: "Opportunity Passport matched savings".to_string(),
                    eligibility: "Foster youth ages 14-26".to_string(),
                    contact: "1-877-237-0004".to_string(),
                },
            ],
        },
        
        // TEXAS
        StateInfo {
            code: "TX".to_string(),
            name: "Texas".to_string(),
            dcf_name: "Texas Department of Family and Protective Services".to_string(),
            dcf_website: "https://www.dfps.state.tx.us".to_string(),
            dcf_phone: "1-800-252-5400".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Extended Foster Care".to_string(),
                    description: "Care to age 21 with participation requirements".to_string(),
                    citation: "Tex. Fam. Code § 263.6015".to_string(),
                },
                StateLaw {
                    name: "Tuition and Fee Exemption".to_string(),
                    description: "Free tuition at Texas public institutions".to_string(),
                    citation: "Tex. Educ. Code § 54.366".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Preparation for Adult Living (PAL)".to_string(),
                    description: "Life skills training program".to_string(),
                    eligibility: "Foster youth ages 14-21".to_string(),
                    contact: "1-800-252-5400".to_string(),
                },
                StateProgram {
                    name: "Tuition and Fee Waiver".to_string(),
                    description: "Free tuition at any Texas public college/university".to_string(),
                    eligibility: "Former foster youth".to_string(),
                    contact: "Contact school financial aid".to_string(),
                },
            ],
        },
        
        // UTAH
        StateInfo {
            code: "UT".to_string(),
            name: "Utah".to_string(),
            dcf_name: "Utah Department of Human Services - Division of Child and Family Services".to_string(),
            dcf_website: "https://dcfs.utah.gov".to_string(),
            dcf_phone: "1-800-323-3237".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Extended Support Services".to_string(),
                    description: "Services to age 21".to_string(),
                    citation: "Utah Code § 78A-6-117".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Transition to Adult Living".to_string(),
                    description: "Independent living services".to_string(),
                    eligibility: "Foster youth ages 14-21".to_string(),
                    contact: "1-800-323-3237".to_string(),
                },
            ],
        },
        
        // VERMONT
        StateInfo {
            code: "VT".to_string(),
            name: "Vermont".to_string(),
            dcf_name: "Vermont Department for Children and Families".to_string(),
            dcf_website: "https://dcf.vermont.gov".to_string(),
            dcf_phone: "1-800-649-2642".to_string(),
            extended_foster_care_age: 22,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Extended Care".to_string(),
                    description: "Care extended to age 22".to_string(),
                    citation: "33 V.S.A. § 5124".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Youth Development Program".to_string(),
                    description: "Life skills and transition services".to_string(),
                    eligibility: "Foster youth ages 14-22".to_string(),
                    contact: "1-800-649-2642".to_string(),
                },
            ],
        },
        
        // VIRGINIA
        StateInfo {
            code: "VA".to_string(),
            name: "Virginia".to_string(),
            dcf_name: "Virginia Department of Social Services".to_string(),
            dcf_website: "https://www.dss.virginia.gov/family/fc/".to_string(),
            dcf_phone: "1-800-552-3431".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Fostering Futures".to_string(),
                    description: "Extended care to age 21".to_string(),
                    citation: "Va. Code § 63.2-905.1".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Fostering Futures".to_string(),
                    description: "Monthly stipend and support services".to_string(),
                    eligibility: "Youth ages 18-21 who aged out".to_string(),
                    contact: "1-800-552-3431".to_string(),
                },
                StateProgram {
                    name: "Great Expectations".to_string(),
                    description: "College support program at community colleges".to_string(),
                    eligibility: "Former foster youth".to_string(),
                    contact: "Contact local community college".to_string(),
                },
            ],
        },
        
        // WASHINGTON
        StateInfo {
            code: "WA".to_string(),
            name: "Washington".to_string(),
            dcf_name: "Washington Department of Children, Youth, and Families".to_string(),
            dcf_website: "https://www.dcyf.wa.gov".to_string(),
            dcf_phone: "1-866-363-4276".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Extended Foster Care".to_string(),
                    description: "Care to age 21".to_string(),
                    citation: "RCW 74.13.031".to_string(),
                },
                StateLaw {
                    name: "Passport to College Promise".to_string(),
                    description: "State financial aid for foster youth".to_string(),
                    citation: "RCW 28B.117".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Independent Living Program".to_string(),
                    description: "Life skills and housing support".to_string(),
                    eligibility: "Foster youth ages 15-21".to_string(),
                    contact: "1-866-363-4276".to_string(),
                },
                StateProgram {
                    name: "Passport to College Promise".to_string(),
                    description: "Financial aid for higher education".to_string(),
                    eligibility: "Former foster youth attending WA schools".to_string(),
                    contact: "Contact school financial aid".to_string(),
                },
            ],
        },
        
        // WEST VIRGINIA
        StateInfo {
            code: "WV".to_string(),
            name: "West Virginia".to_string(),
            dcf_name: "West Virginia Department of Health and Human Resources - Bureau for Children and Families".to_string(),
            dcf_website: "https://dhhr.wv.gov/bcf/Pages/default.aspx".to_string(),
            dcf_phone: "1-800-352-6513".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Chafee Youth".to_string(),
                    description: "Services to age 21".to_string(),
                    citation: "W. Va. Code § 49-4-114".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Chafee Foster Care Independence Program".to_string(),
                    description: "Independent living services".to_string(),
                    eligibility: "Foster youth ages 14-23".to_string(),
                    contact: "1-800-352-6513".to_string(),
                },
            ],
        },
        
        // WISCONSIN
        StateInfo {
            code: "WI".to_string(),
            name: "Wisconsin".to_string(),
            dcf_name: "Wisconsin Department of Children and Families".to_string(),
            dcf_website: "https://dcf.wisconsin.gov".to_string(),
            dcf_phone: "1-608-266-3595".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: true,
            laws: vec![
                StateLaw {
                    name: "Extended Transition to Independent Living".to_string(),
                    description: "Support to age 21".to_string(),
                    citation: "Wis. Stat. § 48.366".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Independent Living Program".to_string(),
                    description: "Life skills and support".to_string(),
                    eligibility: "Foster youth ages 14-21".to_string(),
                    contact: "1-608-266-3595".to_string(),
                },
            ],
        },
        
        // WYOMING
        StateInfo {
            code: "WY".to_string(),
            name: "Wyoming".to_string(),
            dcf_name: "Wyoming Department of Family Services".to_string(),
            dcf_website: "https://dfs.wyo.gov".to_string(),
            dcf_phone: "1-307-777-6285".to_string(),
            extended_foster_care_age: 21,
            etv_available: true,
            medicaid_to_26: true,
            tuition_waiver: false,
            laws: vec![
                StateLaw {
                    name: "Extended Foster Care".to_string(),
                    description: "Services to age 21".to_string(),
                    citation: "Wyo. Stat. § 14-3-431".to_string(),
                },
            ],
            programs: vec![
                StateProgram {
                    name: "Chafee Program".to_string(),
                    description: "Independent living services".to_string(),
                    eligibility: "Foster youth ages 14-23".to_string(),
                    contact: "1-307-777-6285".to_string(),
                },
            ],
        },
    ]
}

pub fn get_resources(state_code: &str, category: &str) -> Vec<Resource> {
    // National resources available in all states
    let mut resources = vec![
        Resource {
            name: "National Foster Care Youth Hotline".to_string(),
            category: "crisis".to_string(),
            description: "24/7 support line specifically for foster youth".to_string(),
            contact: "1-800-344-6000".to_string(),
            website: "https://www.childwelfare.gov".to_string(),
            state_code: "ALL".to_string(),
        },
        Resource {
            name: "National Runaway Safeline".to_string(),
            category: "crisis".to_string(),
            description: "Crisis support for youth".to_string(),
            contact: "1-800-786-2929".to_string(),
            website: "https://www.1800runaway.org".to_string(),
            state_code: "ALL".to_string(),
        },
        Resource {
            name: "988 Suicide & Crisis Lifeline".to_string(),
            category: "crisis".to_string(),
            description: "Mental health crisis support".to_string(),
            contact: "988".to_string(),
            website: "https://988lifeline.org".to_string(),
            state_code: "ALL".to_string(),
        },
        Resource {
            name: "Foster Care to Success".to_string(),
            category: "education".to_string(),
            description: "Scholarships and support for foster youth in college".to_string(),
            contact: "1-571-203-0270".to_string(),
            website: "https://www.fc2success.org".to_string(),
            state_code: "ALL".to_string(),
        },
        Resource {
            name: "FosterClub".to_string(),
            category: "support".to_string(),
            description: "National network for foster youth".to_string(),
            contact: "1-503-717-1552".to_string(),
            website: "https://www.fosterclub.com".to_string(),
            state_code: "ALL".to_string(),
        },
        Resource {
            name: "Job Corps".to_string(),
            category: "employment".to_string(),
            description: "Free education and career training for youth 16-24".to_string(),
            contact: "1-800-733-5627".to_string(),
            website: "https://www.jobcorps.gov".to_string(),
            state_code: "ALL".to_string(),
        },
        Resource {
            name: "Covenant House".to_string(),
            category: "housing".to_string(),
            description: "Shelter and support for homeless youth".to_string(),
            contact: "1-800-388-3888".to_string(),
            website: "https://www.covenanthouse.org".to_string(),
            state_code: "ALL".to_string(),
        },
    ];
    
    // Filter by state and/or category
    if !category.is_empty() && category != "all" {
        resources = resources.into_iter()
            .filter(|r| r.category == category || r.state_code == state_code || r.state_code == "ALL")
            .collect();
    }
    
    resources
}
