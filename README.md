# congenial-sniffle

A starter repository for planning and building a small website release.

## Phase 1 Website Plan

### Objective
Ship a lightweight, trustworthy website that helps first-time visitors understand the project and complete one primary action (contact, signup, or demo request).

### Audience
- New visitors who need a fast overview
- Potential users/customers evaluating fit
- Collaborators/partners looking for project context

### Scope
**In scope (Phase 1):**
- 3-page launch: Home, About, Contact
- Mobile-friendly layout
- Basic analytics for page views + CTA clicks
- Clear, single primary call-to-action

**Out of scope (later phases):**
- Blog/CMS
- Advanced authentication
- Complex dashboards or account management

### Concrete page requirements
1. **Home**
   - One-sentence value proposition
   - Top 3 benefits/features
   - Primary CTA above the fold
   - Link path to Contact page in main navigation
2. **About**
   - Mission and short project story
   - Team/owner identity or trust signal
   - One CTA back to Home or Contact
3. **Contact**
   - Contact form or direct email
   - Expected response time
   - Confirmation message after form submission

### Launch-blocking checklist (implementation + review)
- [ ] Value proposition finalized and reviewed
- [ ] CTA text finalized (example: "Get started")
- [ ] Benefits/features copy approved
- [ ] Contact method tested end-to-end
- [ ] Basic SEO metadata added (title + description per page)
- [ ] Home/About/Contact page requirements validated
- [ ] Mobile layout checked at small/medium/large breakpoints

### Success metrics (first 30 days)
- Contact page visit rate from Home page
- Primary CTA click-through rate
- Number of inbound inquiries per week

### Delivery timeline (2 weeks)
- **Week 1:** finalize copy, wireframes, and visual direction
- **Week 2:** implement pages, QA mobile/responsive behavior, publish, and record baseline metrics

## Demo website files
- `index.html` — Home page with value proposition, CTA, and local metrics note.
- `about.html` — About page with mission/story content.
- `contact.html` — Contact form with validation and confirmation message.
- `styles.css` — Shared styling and responsive layout rules.
- `script.js` — Local metrics tracking + contact form behavior.

## Run locally
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000`.

## Helpful websites
- [MDN Web Docs](https://developer.mozilla.org/) — HTML, CSS, and JavaScript reference
- [freeCodeCamp](https://www.freecodecamp.org/) — beginner-friendly web tutorials
- [W3Schools](https://www.w3schools.com/) — quick syntax/examples for newcomers
- [React Documentation](https://react.dev/) — component-based frontend docs
- [Next.js Documentation](https://nextjs.org/docs) — full-stack React framework docs
- [Node.js Documentation](https://nodejs.org/en/docs) — runtime and backend APIs
- [FastAPI Documentation](https://fastapi.tiangolo.com/) — Python API framework docs
- [FastAPI GitHub Repository](https://github.com/fastapi/fastapi) — FastAPI source code and examples
- [GitHub Docs](https://docs.github.com/) — collaboration and project management docs


## Browser web checks
- Verify Home/About/Contact render in Chrome, Edge, Firefox, and Safari.
- Confirm CTA and contact form validation work with JavaScript enabled.
- Confirm layout remains readable on mobile-width browser windows.
