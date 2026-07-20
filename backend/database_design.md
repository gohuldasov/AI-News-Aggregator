# AI News Reader Database Design

## Source
- id
- name
- rss_url
- website_url
- logo
- category
- language
- is_active
- created_at

## Article
- id
- title
- description
- content
- image_url
- article_url
- author
- source (ForeignKey)
- category
- published_at
- ai_summary
- is_ai_summarized
- language
- created_at
- updated_at

## User Preference
- user
- category

## Saved Article
- user
- article

## Reading History
- user
- article
- viewed_at