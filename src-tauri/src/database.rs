// Database module for HeartMatch
// Handles persistent storage of user data, conversations, and memories
// These functions are prepared for future integration.

use rusqlite::{Connection, Result};
use serde::{Deserialize, Serialize};

const DB_PATH: &str = "fostercare.db";

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct UserRecord {
    pub id: String,
    pub name: String,
    pub age: u8,
    pub state_code: String,
    pub created_at: String,
    pub last_seen: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ConversationRecord {
    pub id: i64,
    pub user_id: String,
    pub role: String,
    pub content: String,
    pub timestamp: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct MemoryRecord {
    pub id: i64,
    pub user_id: String,
    pub memory_type: String,  // e.g., "echo_archaeology", "life_event", "goal", "support_need"
    pub content: String,
    pub created_at: String,
}

pub fn init_database() -> Result<Connection> {
    let conn = Connection::open(DB_PATH)?;
    
    // Create users table
    conn.execute(
        "CREATE TABLE IF NOT EXISTS users (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            age INTEGER,
            state_code TEXT NOT NULL,
            created_at TEXT NOT NULL,
            last_seen TEXT NOT NULL
        )",
        [],
    )?;
    
    // Create conversations table
    conn.execute(
        "CREATE TABLE IF NOT EXISTS conversations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id TEXT NOT NULL,
            role TEXT NOT NULL,
            content TEXT NOT NULL,
            timestamp TEXT NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users(id)
        )",
        [],
    )?;
    
    // Create memories table - this is crucial for "not forgetting them"
    conn.execute(
        "CREATE TABLE IF NOT EXISTS memories (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id TEXT NOT NULL,
            memory_type TEXT NOT NULL,
            content TEXT NOT NULL,
            created_at TEXT NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users(id)
        )",
        [],
    )?;
    
    // Create goals table for tracking progress
    conn.execute(
        "CREATE TABLE IF NOT EXISTS goals (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id TEXT NOT NULL,
            title TEXT NOT NULL,
            description TEXT,
            status TEXT DEFAULT 'active',
            created_at TEXT NOT NULL,
            completed_at TEXT,
            FOREIGN KEY (user_id) REFERENCES users(id)
        )",
        [],
    )?;
    
    // Create resources_accessed table for tracking what resources have been helpful
    conn.execute(
        "CREATE TABLE IF NOT EXISTS resources_accessed (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id TEXT NOT NULL,
            resource_name TEXT NOT NULL,
            resource_category TEXT NOT NULL,
            accessed_at TEXT NOT NULL,
            was_helpful INTEGER,
            FOREIGN KEY (user_id) REFERENCES users(id)
        )",
        [],
    )?;
    
    Ok(conn)
}

// Save a new user
pub fn save_user(conn: &Connection, user: &UserRecord) -> Result<()> {
    conn.execute(
        "INSERT OR REPLACE INTO users (id, name, age, state_code, created_at, last_seen) 
         VALUES (?1, ?2, ?3, ?4, ?5, ?6)",
        [
            &user.id,
            &user.name,
            &user.age.to_string(),
            &user.state_code,
            &user.created_at,
            &user.last_seen,
        ],
    )?;
    Ok(())
}

// Get user by ID
pub fn get_user(conn: &Connection, user_id: &str) -> Result<Option<UserRecord>> {
    let mut stmt = conn.prepare(
        "SELECT id, name, age, state_code, created_at, last_seen FROM users WHERE id = ?1"
    )?;
    
    let user = stmt.query_row([user_id], |row| {
        Ok(UserRecord {
            id: row.get(0)?,
            name: row.get(1)?,
            age: row.get::<_, u8>(2)?,
            state_code: row.get(3)?,
            created_at: row.get(4)?,
            last_seen: row.get(5)?,
        })
    }).ok();
    
    Ok(user)
}

// Save conversation message
pub fn save_message(conn: &Connection, user_id: &str, role: &str, content: &str, timestamp: &str) -> Result<()> {
    conn.execute(
        "INSERT INTO conversations (user_id, role, content, timestamp) VALUES (?1, ?2, ?3, ?4)",
        [user_id, role, content, timestamp],
    )?;
    Ok(())
}

// Get recent conversations for context
pub fn get_recent_conversations(conn: &Connection, user_id: &str, limit: i32) -> Result<Vec<ConversationRecord>> {
    let mut stmt = conn.prepare(
        "SELECT id, user_id, role, content, timestamp FROM conversations 
         WHERE user_id = ?1 ORDER BY timestamp DESC LIMIT ?2"
    )?;
    
    let records = stmt.query_map([user_id, &limit.to_string()], |row| {
        Ok(ConversationRecord {
            id: row.get(0)?,
            user_id: row.get(1)?,
            role: row.get(2)?,
            content: row.get(3)?,
            timestamp: row.get(4)?,
        })
    })?;
    
    let mut result = Vec::new();
    for record in records {
        result.push(record?);
    }
    Ok(result)
}

// Save a memory - important for continuity
pub fn save_memory(conn: &Connection, user_id: &str, memory_type: &str, content: &str, created_at: &str) -> Result<()> {
    conn.execute(
        "INSERT INTO memories (user_id, memory_type, content, created_at) VALUES (?1, ?2, ?3, ?4)",
        [user_id, memory_type, content, created_at],
    )?;
    Ok(())
}

// Get memories by type
pub fn get_memories(conn: &Connection, user_id: &str, memory_type: Option<&str>) -> Result<Vec<MemoryRecord>> {
    let mut result = Vec::new();
    
    if let Some(mt) = memory_type {
        let mut stmt = conn.prepare(
            "SELECT id, user_id, memory_type, content, created_at FROM memories WHERE user_id = ?1 AND memory_type = ?2"
        )?;
        let records = stmt.query_map([user_id, mt], |row| {
            Ok(MemoryRecord {
                id: row.get(0)?,
                user_id: row.get(1)?,
                memory_type: row.get(2)?,
                content: row.get(3)?,
                created_at: row.get(4)?,
            })
        })?;
        for record in records {
            result.push(record?);
        }
    } else {
        let mut stmt = conn.prepare(
            "SELECT id, user_id, memory_type, content, created_at FROM memories WHERE user_id = ?1"
        )?;
        let records = stmt.query_map([user_id], |row| {
            Ok(MemoryRecord {
                id: row.get(0)?,
                user_id: row.get(1)?,
                memory_type: row.get(2)?,
                content: row.get(3)?,
                created_at: row.get(4)?,
            })
        })?;
        for record in records {
            result.push(record?);
        }
    }
    
    Ok(result)
}
