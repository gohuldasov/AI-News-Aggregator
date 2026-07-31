# API Design

## Authentication
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
GET /api/auth/profile

## Articles
GET /api/articles
GET /api/articles/{id}

## Categories
GET /api/categories

## Sources
GET /api/sources

## Feed
GET /api/feed

## Preferences
GET /api/preferences
POST /api/preferences

## Bookmarks
GET /api/bookmarks
POST /api/bookmarks

## AI
POST /api/ai/summarize
POST /api/ai/explain                
POST /api/ai/recommend