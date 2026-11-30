---
date: "2026-11-25"
updated: "2026-11-25"
title: "assistant roundup"
hashtags: ["ai", "assistants", "product", "design"]
description: "an entirely incomplete set of observations for embedded assistants."
revisions: 0
---

## getting in

one of the biggest problems i've noticed so far in assistants is that they're in the way. we're putting them in floating uis, in sidebars and in application drawers, and we want our customers to interact with them for lots of great reasons. we know people will have good experiences and that assistants are more flexible at achieving end goals.

however, the cultural vibe is sometimes anti-ai.

sometimes, in the case of saas apps, people just want to get their work done. they don't want to learn a better, faster way. they just want to do it the same reliable way they've been doing it. so adding an assistant to the ui just makes customers cranky.

this is a real trick that we're all going to need to figure out as we onboard customers to assistants.

notion has this idea that you can chat about a page.

![a small floating assistant button in the corner of a notion page, with a "chat about this page" tooltip and a keyboard shortcut](/posts/assistant-round-up/minimized-mode.png)

datadog is trying to get you to notice it with a small blue button.

![an "ask bits" button in the top right corner of datadog, above the top edge of the chat panel it opens](/posts/assistant-round-up/ask-bits.png)

the last pic is amplitude, which has a hovered chat, like an expandable pop-up drawer.

![the header of amplitude's assistant drawer: new chat on the left, then history, a sidebar toggle and close on the right](/posts/assistant-round-up/header.png)

## empty states

the tough thing i've noticed so far with these assistants is that customers are either ai-forward or they're not. the ai-forward ones are using llms in lots of their daily tasks. they might have even wired up an mcp to their claude code instance. we can do lots of powerful things for them. but if they're not ai-native, they don't realize that an embedded assistant could do stuff like help prep for a one-on-one or think about the skills they should develop next.

you'll see this in lattice.

![lattice's empty assistant panel that says "how can i help today?" with two suggested prompts: prep for my next 1:1, and what skills should i develop next?](/posts/assistant-round-up/empty-state.png)

notion's giving you these starter prompts to summarize a page's contents or create a task tracker based off what's on the page.

![notion ai's empty state with four suggestions about the current page above the input](/posts/assistant-round-up/suggestions.png)

amplitude is offering the ability to get insights based on the page. notice the "flags" chip, which tells you where you are. we're trying to orient the customer as well as give them ideas for how they can interact.

also notice that they have an "automate recurring workflows" block. it's trying to teach you that you can run llms within automations, which you probably already know from apps like if this then that, zapier and n8n.

![amplitude's assistant on a feature flags page asking "what do you want to know?" with three suggestions about the flag, and a "flags" chip in the input](/posts/assistant-round-up/suggestions-amp.png)

langfuse gives you a tabbed layout, which is really interesting. each tab is a cross-cutting concern, and under it is a stack of triggers you can start a conversation with. it's set up so you can really work with the assistant. it's a really interesting pattern because it does both tabs and action cards. i think that's cool.

![langfuse's assistant with its suggestions sorted into tabs: observe, prompts, evaluation and dashboard](/posts/assistant-round-up/suggestions-tabbed.png)

## the plus button

![chatgpt's plus menu: files and folders, attach code, work in a project, goal, plan mode, record a skill, then a list of plugins](/posts/assistant-round-up/attachments.png)

![claude's plus menu: upload files, add folder, skills, connectors, design system, add plugins, research and memory](/posts/assistant-round-up/attachments-claude.png)

## switchers

![a two-way toggle between chat and work, with work selected](/posts/assistant-round-up/mode-switcher.png)

![claude's model picker, with a one-line description under each model, an effort setting and a "more models" item](/posts/assistant-round-up/model-switcher.png)

## settings

![datadog bits chat settings: a user context box, a table of skills with on and off toggles, and slack integration](/posts/assistant-round-up/settings.png)

![slackbot's input with a skills button and a plug button sitting next to the plus](/posts/assistant-round-up/settings-2.png)

## promos and errata

![chatgpt's home screen with a "try chatgpt voice" promo pinned to the bottom](/posts/assistant-round-up/promo-section.png)
