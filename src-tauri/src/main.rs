// HeartMatch - AI for Foster Care Youth
// Tauri Backend

#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use serde::{Deserialize, Serialize};
use tauri::State;
use std::sync::Mutex;

mod ollama;
#[allow(dead_code)]
mod database;
mod states;

// User profile for foster youth
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct UserProfile {
    pub id: String,
    pub name: String,
    pub age: u8,
    pub state: String,
    pub created_at: String,
    pub preferences: UserPreferences,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct UserPreferences {
    pub notifications_enabled: bool,
    pub theme: String,
    pub language: String,
}

// Conversation memory
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ConversationMemory {
    pub user_id: String,
    pub messages: Vec<Message>,
    pub context: Vec<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Message {
    pub role: String,
    pub content: String,
    pub timestamp: String,
}

// App state
pub struct AppState {
    pub current_user: Mutex<Option<UserProfile>>,
    pub conversation: Mutex<ConversationMemory>,
}

// Commands exposed to frontend
#[tauri::command]
async fn chat_with_ai(
    message: String,
    state_code: String,
    state: State<'_, AppState>,
) -> Result<String, String> {
    let ollama_response = ollama::send_message(&message, &state_code).await
        .map_err(|e| e.to_string())?;
    
    // Store in conversation memory
    let mut conv = state.conversation.lock().map_err(|e| e.to_string())?;
    conv.messages.push(Message {
        role: "user".to_string(),
        content: message,
        timestamp: chrono_now(),
    });
    conv.messages.push(Message {
        role: "assistant".to_string(),
        content: ollama_response.clone(),
        timestamp: chrono_now(),
    });
    
    Ok(ollama_response)
}

#[tauri::command]
async fn get_state_info(state_code: String) -> Result<states::StateInfo, String> {
    states::get_state_info(&state_code)
        .ok_or_else(|| format!("State {} not found", state_code))
}

#[tauri::command]
async fn get_all_states() -> Result<Vec<states::StateInfo>, String> {
    Ok(states::get_all_states())
}

#[tauri::command]
async fn get_resources(
    state_code: String,
    category: String,
) -> Result<Vec<states::Resource>, String> {
    Ok(states::get_resources(&state_code, &category))
}

#[tauri::command]
async fn get_life_skills(category: String) -> Result<Vec<LifeSkill>, String> {
    Ok(get_life_skills_data(&category))
}

#[tauri::command]
async fn save_user_profile(profile: UserProfile, state: State<'_, AppState>) -> Result<(), String> {
    let mut current = state.current_user.lock().map_err(|e| e.to_string())?;
    *current = Some(profile);
    Ok(())
}

#[tauri::command]
async fn get_user_profile(state: State<'_, AppState>) -> Result<Option<UserProfile>, String> {
    let current = state.current_user.lock().map_err(|e| e.to_string())?;
    Ok(current.clone())
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct LifeSkill {
    pub id: String,
    pub title: String,
    pub category: String,
    pub description: String,
    pub steps: Vec<String>,
    pub resources: Vec<String>,
}

fn get_life_skills_data(category: &str) -> Vec<LifeSkill> {
    let all_skills = vec![
        LifeSkill {
            id: "banking-101".to_string(),
            title: "Opening a Bank Account".to_string(),
            category: "financial".to_string(),
            description: "Learn how to open your first bank account and manage your money.".to_string(),
            steps: vec![
                "Gather required documents: ID (state ID, passport, or birth certificate), Social Security card, proof of address".to_string(),
                "Research banks - look for accounts with no monthly fees and low minimum balances".to_string(),
                "Visit the bank or apply online".to_string(),
                "Make your first deposit (can be as little as $25)".to_string(),
                "Set up direct deposit if you have a job".to_string(),
                "Download the bank's app to track your money".to_string(),
            ],
            resources: vec![
                "Many credit unions offer youth accounts with better rates".to_string(),
                "Ask about fee waivers for students or young adults".to_string(),
            ],
        },
        LifeSkill {
            id: "renting-101".to_string(),
            title: "Renting Your First Apartment".to_string(),
            category: "housing".to_string(),
            description: "Everything you need to know about finding and securing housing.".to_string(),
            steps: vec![
                "Determine your budget (rent should be less than 30% of income)".to_string(),
                "Gather documents: pay stubs, ID, references, bank statements".to_string(),
                "Search for apartments (Zillow, Apartments.com, local listings)".to_string(),
                "Visit apartments in person - check for safety, working utilities, pests".to_string(),
                "Read the lease carefully before signing".to_string(),
                "Document the apartment condition at move-in with photos".to_string(),
                "Set up utilities in your name".to_string(),
            ],
            resources: vec![
                "Look for housing assistance programs for former foster youth".to_string(),
                "Many states offer rental assistance for aging-out youth".to_string(),
            ],
        },
        LifeSkill {
            id: "job-search".to_string(),
            title: "Finding and Keeping a Job".to_string(),
            category: "employment".to_string(),
            description: "How to find employment and succeed in the workplace.".to_string(),
            steps: vec![
                "Create a resume - include any experience, volunteer work, or skills".to_string(),
                "Search job boards: Indeed, LinkedIn, state workforce agency".to_string(),
                "Prepare for interviews: practice common questions, dress appropriately".to_string(),
                "Follow up after applications and interviews".to_string(),
                "Once hired: be punctual, communicate with your manager, ask questions".to_string(),
            ],
            resources: vec![
                "Many workforce agencies have special programs for foster youth".to_string(),
                "Ask about job training programs in your area".to_string(),
            ],
        },
        LifeSkill {
            id: "healthcare".to_string(),
            title: "Managing Your Healthcare".to_string(),
            category: "health".to_string(),
            description: "Understanding health insurance and taking care of your health.".to_string(),
            steps: vec![
                "Know your coverage: Former foster youth qualify for Medicaid until age 26 in most states".to_string(),
                "Find a primary care doctor and dentist".to_string(),
                "Keep your insurance card with you".to_string(),
                "Learn to schedule appointments and communicate with doctors".to_string(),
                "Keep records of your medical history".to_string(),
            ],
            resources: vec![
                "The Affordable Care Act extends Medicaid to former foster youth until 26".to_string(),
                "Community health centers offer services on a sliding scale".to_string(),
            ],
        },
        LifeSkill {
            id: "education".to_string(),
            title: "Continuing Your Education".to_string(),
            category: "education".to_string(),
            description: "Options for education after high school.".to_string(),
            steps: vec![
                "Complete FAFSA - former foster youth often qualify for maximum aid".to_string(),
                "Research Education and Training Voucher (ETV) program in your state".to_string(),
                "Look into community colleges for affordable education".to_string(),
                "Ask about campus support programs for foster youth".to_string(),
                "Consider trade schools and apprenticeships".to_string(),
            ],
            resources: vec![
                "Foster Care to Success offers scholarships".to_string(),
                "Many colleges have dedicated foster youth support programs".to_string(),
            ],
        },
    ];
    
    if category.is_empty() || category == "all" {
        all_skills
    } else {
        all_skills.into_iter().filter(|s| s.category == category).collect()
    }
}

fn chrono_now() -> String {
    // Simple timestamp - in production use chrono crate
    "2026-01-29T00:00:00Z".to_string()
}

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .plugin(tauri_plugin_http::init())
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_store::Builder::default().build())
        .manage(AppState {
            current_user: Mutex::new(None),
            conversation: Mutex::new(ConversationMemory {
                user_id: String::new(),
                messages: Vec::new(),
                context: Vec::new(),
            }),
        })
        .invoke_handler(tauri::generate_handler![
            chat_with_ai,
            get_state_info,
            get_all_states,
            get_resources,
            get_life_skills,
            save_user_profile,
            get_user_profile,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
