# Pesapal Forum Content Inventory

**Sources:** [Recent Topics](https://developer.pesapal.com/forum) and [Categories](https://developer.pesapal.com/forum/index)
**Additional pages:** [Rules](https://developer.pesapal.com/forum/rules), [Help](https://developer.pesapal.com/forum/help), [Search](https://developer.pesapal.com/forum/search)
**Checked:** 13 December 2026 (Africa/Nairobi)

## Forum and Recent Topics page

- Breadcrumb: Home / Forum; page title: Forum.
- Forum navigation: Index, Recent Topics, Rules, Help, Search.
- Guest login area has username and password fields and links for forgotten password, forgotten username, and account creation.
- Recent Topics lists ten live topic rows with reply counts, category, topic title, author, age, views, and last post. Current topics and counts are user-generated and change frequently; this rebuild does not copy them into a static snapshot.
- Page includes topic-count and page controls, online-user totals, member statistics, and footer links. These are live/dynamic forum data.

## Categories page (`/forum/index`)

Two sections and six categories were visible:

- **Main Forum**
  - Pesapal Integration — integration questions for Pesapal on websites.
  - Suggestion Box — feedback and suggestions.
  - Announcements — official Pesapal announcements.
- **Plugins**
  - Shopping Cart — a plugin for a shopping cart using Pesapal.
  - Donations — extensions for organizations to accept donations using Pesapal.
  - Payments — category label; no description appeared in the source extract.

The source view also includes current topic/reply counts, last-post information, online users, and forum statistics. These values are dynamic and were not copied.

## Rules and Help

Both pages display the following nine rules in the captured source:

1. Don't spam/troll the forum. Repeatedly doing this will result in a ban.
2. Only one account per person is permitted.
3. If you make a post, put it in the correct category.
4. Be nice, and professional. If you disagree with a post someone posted, feel free to post that you disagree, and why you disagree. If you do, please keep it nice and professional.
5. No use of abusive words that would cause us to lose other members.
6. No lying or presenting blatantly false information with an intent to deceive.
7. No Advertising - You are not permitted to make money using this forum.
8. Keep all posts on-topic.
9. Check that your question has not been answered anywhere else on the site. Use the search feature.

## Search

The source Search page exposes Advanced Search and Search Options. It has keyword and username search, exact-name option, date range selectors, result sorting, jump-to-result controls, category selector, and subcategory option. Search behavior requires the live forum; local rebuild links to the official route rather than presenting a nonfunctional form.

## Scope and behavior

- Local `/forum` and `/forum/index` pages are read-only directory views with clear links to the live forum for changing topics, login, account creation, and search.
- No local authentication, posting, search, statistics, or forum activity is simulated.
- User-generated topics and counts are not mirrored because they are dynamic and can change at any time.
- Footer links: Help & Contact, Terms & Conditions, Privacy Policy, Security.
