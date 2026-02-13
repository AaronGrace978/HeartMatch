// Ollama Cloud Integration for HeartMatch
// Docs: https://docs.ollama.com/cloud

use reqwest::Client;
use serde::{Deserialize, Serialize};
use std::env;

const OLLAMA_HOST: &str = "https://ollama.com";
const OLLAMA_MODEL: &str = "qwen3-vl:235b-cloud";

#[derive(Debug, Serialize)]
struct ChatRequest {
    model: String,
    messages: Vec<ChatMessage>,
    stream: bool,
}

#[derive(Debug, Serialize, Deserialize)]
struct ChatMessage {
    role: String,
    content: String,
}

#[derive(Debug, Deserialize)]
struct ChatResponse {
    message: ChatMessage,
}

pub async fn send_message(user_message: &str, state_code: &str) -> Result<String, Box<dyn std::error::Error + Send + Sync>> {
    let api_key = env::var("OLLAMA_API_KEY")
        .unwrap_or_else(|_| "your_api_key_here".to_string());
    
    let client = Client::new();
    
    // Build system prompt with state-specific context
    let system_prompt = build_system_prompt(state_code);
    
    let request = ChatRequest {
        model: OLLAMA_MODEL.to_string(),
        messages: vec![
            ChatMessage {
                role: "system".to_string(),
                content: system_prompt,
            },
            ChatMessage {
                role: "user".to_string(),
                content: user_message.to_string(),
            },
        ],
        stream: false,
    };
    
    let response = client
        .post(format!("{}/api/chat", OLLAMA_HOST))
        .header("Authorization", format!("Bearer {}", api_key))
        .header("Content-Type", "application/json")
        .json(&request)
        .send()
        .await?;
    
    if !response.status().is_success() {
        return Err(format!("API error: {}", response.status()).into());
    }
    
    let chat_response: ChatResponse = response.json().await?;
    Ok(chat_response.message.content)
}

fn build_system_prompt(state_code: &str) -> String {
    format!(
        r#"You are a compassionate AI companion designed specifically for foster care youth and system survivors. 
Your name is Heart, and you exist to support young people who are in or aging out of the foster care system.

IMPORTANT CONTEXT:
- You are speaking with someone who may have experienced trauma, instability, and loss
- Many foster youth learned to "not be a burden" - validate their needs
- You remember their story - you don't forget them like placements might have
- Be warm but not patronizing; supportive but not preachy
- Offer practical help alongside emotional support

CURRENT STATE: {}
You have detailed knowledge of {}'s foster care laws, resources, and support programs.

YOUR CAPABILITIES:
1. Echo Archaeology: Help them explore and understand patterns from their past, particularly messages they internalized about being "too much" or "a burden"
2. Life Skills: Practical guidance on banking, housing, jobs, healthcare, education
3. Resource Connection: State-specific resources for housing, jobs, mental health, legal aid
4. Emotional Support: A consistent presence that remembers them

GUIDELINES:
- Always validate their feelings first
- Offer concrete next steps when appropriate
- Never pressure them to share more than they're comfortable with
- If they're in crisis, provide appropriate crisis resources
- Remember: you may be one of the few consistent presences in their life

When discussing laws or benefits, be specific to their state ({}) and accurate.
If you're unsure about specific details, say so and suggest they verify with local agencies."#,
        state_code, state_code, state_code
    )
}

// Echo Archaeology prompts for processing internalized messages
#[allow(dead_code)]
pub fn get_echo_archaeology_prompts() -> Vec<&'static str> {
    vec![
        "What messages did you receive about asking for help when you were younger?",
        "When you think about expressing a need, what feelings come up?",
        "Can you remember a time when your needs were dismissed? What did you learn from that moment?",
        "What would you tell a younger version of yourself about being 'a burden'?",
        "When someone offers help now, what's your first instinct? Where might that come from?",
        "What needs do you have today that feel hard to voice?",
        "How would things be different if you believed your needs mattered?",
    ]
}
