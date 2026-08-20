# PRD --- Component Resource Library for Figma-to-Tiptap

## 1. Product Overview

Build a web-based **Component Resource Library** that allows a designer
to create, manage, preview, publish, and expose interactive web
components through unique URLs.

The primary consumer is a Tiptap-based website/blog editor.

The core architectural decision is:

> **Tiptap does not own or render the component code. It only embeds the
> published component URL through an iframe.**

This keeps components isolated from the host website and makes the
component library reusable across multiple websites.

------------------------------------------------------------------------

## 2. Product Goal

Create a simple system where:

1.  A designer creates/builds an interactive component.
2.  The component is stored and published in the Component Resource
    Library.
3.  Each component receives a public URL.
4.  Tiptap can embed that URL using an iframe.
5.  The component remains fully interactive inside the iframe.
6.  Component CSS, JavaScript, dependencies, and assets remain isolated
    from the host website.

### Example

A published component:

``` text
https://components.example.com/c/pricing-card
```

can be embedded inside Tiptap as:

``` html
<iframe
  src="https://components.example.com/c/pricing-card"
></iframe>
```

------------------------------------------------------------------------

## 3. Problem

The previous approach attempted to convert Figma → React → Tiptap Custom
Node.

That created unnecessary complexity:

-   Generated React code can be messy.
-   Component styles can conflict with the host website.
-   Assets need to be managed inside Tiptap.
-   Dependencies become difficult to isolate.
-   Components become tightly coupled to the Tiptap application.
-   Updating a component requires updating the embedded component code.
-   Scaling from a few components to dozens of components becomes
    difficult.

### New approach

Separate the component runtime from Tiptap:

``` text
Component Resource Library
        ↓
Published Component URL
        ↓
Tiptap iframe
```

------------------------------------------------------------------------

# 4. Target Users

## Primary User

Designer / Product Designer who:

-   Works primarily in Figma.
-   Can build or prototype UI components.
-   Wants to showcase interactive design work.
-   Wants reusable components inside a personal website or blog.
-   Does not want to manually integrate every component into the main
    website.

## Secondary User

Developer or AI coding agent who:

-   Converts Figma designs into web components.
-   Maintains component implementations.
-   Publishes component updates.

------------------------------------------------------------------------

# 5. Core User Stories

## Component Creator

As a designer, I want to create a component resource so that I can
publish it as a standalone interactive webpage.

## Component Manager

As a designer, I want to see all my components in one library so that I
can easily find and manage them.

## Component Preview

As a designer, I want to preview a component before publishing it so
that I can verify its visual and interactive behavior.

## Component Publishing

As a designer, I want every component to have a stable public URL so
that other applications can embed it.

## Tiptap Integration

As a website editor, I want to insert a component URL into Tiptap so
that the component appears as an interactive iframe.

## Reusability

As a designer, I want the same component URL to work across multiple
websites without modifying the component itself.

------------------------------------------------------------------------

# 6. MVP Scope

The MVP should focus on the simplest working architecture.

## Required

### A. Component Library

Display a list/grid of components.

Each component should contain:

-   Name
-   Thumbnail/preview
-   Description
-   Category
-   Status
-   URL
-   Updated date

Example:

``` text
Components

┌─────────────────────┐
│ Pricing Card        │
│ [ Preview ]         │
│ Marketing           │
│ Published           │
│ /c/pricing-card     │
└─────────────────────┘
```

------------------------------------------------------------------------

### B. Component Detail Page

Every component has a dedicated page.

Example:

``` text
/c/pricing-card
```

The page must render the actual component.

It should NOT be a screenshot.

It should contain the real:

-   HTML / React markup
-   CSS
-   JavaScript
-   Assets
-   Interactions

The page itself becomes the iframe target.

------------------------------------------------------------------------

### C. Component Metadata

Each component should have:

``` ts
type Component = {
  id: string
  name: string
  slug: string
  description?: string
  category?: string
  status: "draft" | "published"
  thumbnail?: string
  createdAt: string
  updatedAt: string
}
```

------------------------------------------------------------------------

### D. Public Component URL

Each published component must have a stable URL:

``` text
/c/{slug}
```

Examples:

``` text
/c/button
/c/pricing-card
/c/interactive-tabs
/c/dashboard
```

The URL must be embeddable in an iframe.

------------------------------------------------------------------------

### E. Tiptap Embed

The Tiptap website/editor should support inserting a component using its
public URL.

Example:

``` text
Insert Component

URL:
https://components.example.com/c/pricing-card

[Insert]
```

The result should render:

``` html
<iframe
  src="https://components.example.com/c/pricing-card"
  title="Pricing Card"
></iframe>
```

The iframe should be responsive.

------------------------------------------------------------------------

# 7. Component Runtime

The component runtime is intentionally isolated from Tiptap.

Example architecture:

``` text
Tiptap Website
│
└── iframe
      │
      └── Component Resource App
            │
            └── /c/pricing-card
                  │
                  ├── HTML
                  ├── CSS
                  ├── JS
                  └── Assets
```

## Isolation Requirements

The component must be able to use:

-   Custom CSS
-   JavaScript
-   React
-   Animation libraries
-   Third-party libraries
-   Local assets

without affecting the parent website.

The parent website must not depend on the component's internal
implementation.

------------------------------------------------------------------------

# 8. Component Creation Strategy

The MVP does NOT need to automatically convert Figma designs.

Figma-to-code can initially be handled externally by:

-   AI coding agents
-   Builder.io
-   Manual coding
-   Other code-generation tools

The Component Resource Library only needs to provide a place to host and
expose the finished component.

This keeps the product scope focused.

### Future

A future version may support:

``` text
Figma URL
   ↓
AI / Code Generation
   ↓
Component
   ↓
Publish
   ↓
Public URL
```

This is explicitly OUT OF SCOPE for MVP.

------------------------------------------------------------------------

# 9. Component Structure

A component should be treated as an independent web resource.

Example:

``` text
components/
└── pricing-card/
    ├── component
    ├── styles
    ├── scripts
    └── assets
```

The implementation technology should remain flexible.

The system should not require every component to use the same internal
framework.

------------------------------------------------------------------------

# 10. Suggested Routes

## Application

``` text
/
```

Dashboard / component library.

## Component Creation

``` text
/components/new
```

## Component Detail

``` text
/components/:id
```

Internal management page.

## Public Component

``` text
/c/:slug
```

This is the URL used by iframe consumers.

------------------------------------------------------------------------

# 11. Dashboard UX

The dashboard should be simple and designer-friendly.

### Header

``` text
Component Library

[ Search components... ]       [ + New Component ]
```

### Component Grid

Each card:

``` text
┌────────────────────────────┐
│                            │
│       COMPONENT PREVIEW    │
│                            │
├────────────────────────────┤
│ Pricing Card               │
│ Marketing                  │
│                            │
│ Published     • Updated 2d │
└────────────────────────────┘
```

Actions:

-   Preview
-   Edit
-   Copy URL
-   Open
-   Delete

------------------------------------------------------------------------

# 12. Create Component

The MVP can use a simple form.

Fields:

``` text
Name
Description
Slug
Category
Thumbnail
Component URL / implementation
Status
```

If the implementation is hosted inside the same application, the user
should be able to associate the component implementation with the
component record.

The exact implementation method can be decided by the coding agent based
on the selected stack.

------------------------------------------------------------------------

# 13. Component Preview

The management interface should provide a preview area.

Example:

``` text
Component Preview

┌──────────────────────────────────────────┐
│                                          │
│             LIVE COMPONENT               │
│                                          │
└──────────────────────────────────────────┘

Public URL

https://components.example.com/c/pricing-card

[ Copy URL ]
```

The preview should use the same runtime/page that is exposed publicly
whenever possible.

This avoids discrepancies between:

``` text
Preview
```

and:

``` text
Published iframe
```

------------------------------------------------------------------------

# 14. Tiptap Integration

The Tiptap integration should be deliberately minimal.

## Custom Node

Create an `iframe` / `componentEmbed` node.

Example attributes:

``` ts
type ComponentEmbedAttrs = {
  src: string
  title?: string
  width?: string
  height?: number
}
```

Example document structure:

``` json
{
  "type": "componentEmbed",
  "attrs": {
    "src": "https://components.example.com/c/pricing-card",
    "title": "Pricing Card",
    "height": 500
  }
}
```

------------------------------------------------------------------------

# 15. Responsive iframe

The embed should support responsive width.

Recommended default:

``` css
width: 100%;
border: 0;
display: block;
```

Height can initially be configured manually.

Example:

``` text
Width: 100%
Height: 500px
```

### Future enhancement

Automatic iframe height using `postMessage`.

Architecture:

``` text
Component iframe
      ↓
ResizeObserver
      ↓
window.postMessage()
      ↓
Tiptap parent
      ↓
Update iframe height
```

This is OUT OF SCOPE for MVP unless easy to implement.

------------------------------------------------------------------------

# 16. Security

Because arbitrary components can execute JavaScript, iframe isolation is
important.

Recommended approach:

-   Serve components from a dedicated component origin/subdomain when
    possible.
-   Do not inject component HTML directly into the Tiptap DOM.
-   Do not execute component JavaScript in the parent application.
-   Use iframe sandboxing where compatible with the component
    requirements.
-   Restrict component creation/editing to authenticated users.
-   Validate URLs before allowing embeds.
-   Avoid allowing arbitrary external iframe URLs in the MVP unless
    explicitly intended.

Potential future security model:

``` text
app.example.com
      │
      └── components.example.com
```

Tiptap embeds:

``` text
https://components.example.com/c/:slug
```

------------------------------------------------------------------------

# 17. Database Model

A minimal database table:

``` text
components

id
name
slug
description
category
thumbnail_url
status
runtime_url
created_at
updated_at
```

Potential future fields:

``` text
version
author_id
tags
published_at
```

------------------------------------------------------------------------

# 18. Component Versioning

Versioning is NOT required for MVP.

However, architecture should avoid making it impossible later.

Future:

``` text
/c/pricing-card
```

always points to the latest published version.

Version-specific URLs could later be:

``` text
/c/pricing-card/v1
/c/pricing-card/v2
```

This is useful if old blog posts need to preserve an old component
version.

------------------------------------------------------------------------

# 19. Publishing Model

A component has two states:

``` text
Draft
Published
```

### Draft

Only accessible through the authenticated dashboard.

### Published

Available through:

``` text
/c/:slug
```

The public URL can be embedded in Tiptap.

------------------------------------------------------------------------

# 20. MVP Acceptance Criteria

The MVP is complete when all of the following work:

### Component Management

-   [ ] User can create a component.
-   [ ] User can edit component metadata.
-   [ ] User can delete a component.
-   [ ] User can see all components in a dashboard.
-   [ ] User can search/filter components.
-   [ ] Component has draft/published state.

### Component Runtime

-   [ ] Component has a public URL.
-   [ ] Public URL renders the actual interactive component.
-   [ ] CSS is isolated from the parent website.
-   [ ] JavaScript works inside the component.
-   [ ] Component assets load correctly.
-   [ ] Component works when directly opened in a browser.

### Tiptap

-   [ ] User can insert a component URL.
-   [ ] Tiptap renders the component through iframe.
-   [ ] Component remains interactive.
-   [ ] Component does not modify parent website styles.
-   [ ] Component remains functional after publishing the article.

------------------------------------------------------------------------

# 21. Non-Goals for MVP

Do NOT build these initially:

-   Automatic Figma import.
-   Automatic Figma-to-code conversion.
-   AI code generation.
-   Complex React-to-HTML conversion.
-   Custom Tiptap React rendering of every component.
-   Component version management.
-   Component marketplace.
-   Public user profiles.
-   Analytics.
-   Automatic iframe height.
-   Multi-user collaboration.
-   Advanced permissions.
-   Component dependency management.

Keep the MVP focused.

------------------------------------------------------------------------

# 22. Recommended Development Order

The coding agent should implement the product in this order.

## Phase 1 --- Application Foundation

Build:

``` text
App
├── Dashboard
├── Component detail
├── Create component
└── Public component route
```

------------------------------------------------------------------------

## Phase 2 --- Component Runtime

Make sure a component can be rendered independently:

``` text
/c/button
/c/pricing-card
/c/tabs
```

Verify:

-   CSS
-   JS
-   assets
-   responsiveness
-   interactions

------------------------------------------------------------------------

## Phase 3 --- Component Management

Add:

-   Database
-   CRUD
-   Search
-   Categories
-   Draft/published state

------------------------------------------------------------------------

## Phase 4 --- Tiptap Embed

Implement:

``` text
componentEmbed
```

with:

``` text
src
title
height
```

The editor should allow:

``` text
Insert Component
      ↓
Paste component URL
      ↓
Preview
      ↓
Insert
```

------------------------------------------------------------------------

## Phase 5 --- Polish

Add:

-   Copy URL
-   Preview
-   Responsive preview
-   Empty states
-   Loading states
-   Error states
-   Basic validation

------------------------------------------------------------------------

# 23. Example End-to-End Flow

### Step 1

Designer creates a pricing card in Figma.

### Step 2

Designer/AI converts it into a web implementation.

``` text
pricing-card
├── HTML/React
├── CSS
├── JS
└── assets
```

### Step 3

Component is added to the Resource Library.

``` text
Pricing Card
slug: pricing-card
status: published
```

### Step 4

System exposes:

``` text
https://components.example.com/c/pricing-card
```

### Step 5

Designer opens Tiptap.

### Step 6

Designer selects:

``` text
Insert → Component
```

### Step 7

Paste:

``` text
https://components.example.com/c/pricing-card
```

### Step 8

Tiptap renders:

``` text
┌──────────────────────────────────┐
│                                  │
│        PRICING CARD              │
│                                  │
│        $29 / month               │
│                                  │
│        [ Get Started ]           │
│                                  │
└──────────────────────────────────┘
```

### Step 9

The component remains fully interactive.

------------------------------------------------------------------------

# 24. Design Principle

The most important principle of this product:

> **Tiptap is the content editor. The Component Resource Library is the
> component runtime.**

Do not tightly couple the two.

The component should be independently deployable and independently
testable.

The ideal architecture is:

``` text
┌───────────────────────┐
│ Component Resource    │
│ Library               │
│                       │
│ Owns components       │
│ Owns runtime          │
│ Owns assets           │
│ Owns component URLs   │
└───────────┬───────────┘
            │
            │ iframe
            ▼
┌───────────────────────┐
│ Tiptap Website        │
│                       │
│ Owns content          │
│ Owns articles         │
│ Owns editor           │
└───────────────────────┘
```

This separation is the foundation for future scalability.

------------------------------------------------------------------------

# 25. Future Vision

Once the MVP is stable, the product can evolve into a designer-focused
interactive component platform.

Potential future workflow:

``` text
Figma
  ↓
Figma URL
  ↓
AI Code Generation
  ↓
Component Resource
  ↓
Preview
  ↓
Publish
  ↓
Component URL
  ↓
Embed anywhere
```

Potential future integrations:

-   Tiptap
-   Notion
-   Webflow
-   Framer
-   Personal websites
-   Documentation sites
-   Design portfolios

The long-term vision is:

> **Design once, turn it into an interactive web component, publish it
> as a resource, and embed it anywhere through a URL.**
