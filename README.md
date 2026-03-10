# Lead Capture Landing Page

A simple lead capture landing page built with HTML, CSS, JavaScript, and Supabase.

## Features

- Responsive landing page
- Lead capture form
- Front-end validation
- Supabase integration
- Data stored in a PostgreSQL database

## Technologies

- HTML
- CSS
- JavaScript
- Supabase

## Database Structure

Table: `leads`

Fields:
- `id`
- `created_at`
- `name`
- `email`
- `phone`
- `interest`

## How It Works

Users fill out the contact form and the data is sent to Supabase using the JavaScript client.

## Screenshot

![Project Screenshot](assets/screenshot.png)

## Future Improvements

- Better form validation
- Admin dashboard to view leads
- Success/error toast notifications
- Input masks for phone number