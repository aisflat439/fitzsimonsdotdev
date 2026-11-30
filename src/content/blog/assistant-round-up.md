---
date: "2026-11-30"
updated: "2026-11-30"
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

chatgpt's plus button has just a metric ton of stuff, and it feels overwhelming to me. you're sort of onboarding people to all the concepts that exist within ai, like files and folders, projects, goal setting, planning and skills. they also have plugins, which i can only assume is some kind of mcp-type thing, and it feels like a lot. i find it really overwhelming, but it is really powerful, which i like.

![chatgpt's plus menu: files and folders, attach code, work in a project, goal, plan mode, record a skill, then a list of plugins](/posts/assistant-round-up/attachments.png)

claude is doing a very similar thing, where it's sort of giving you everything it can and treating it like a cli that's in your ui. this isn't necessarily a pattern that i love, and i'm not sure it's what customers want. but i'm excited that everybody's figuring it out, because i don't think anybody knows the answer yet.

![claude's plus menu: upload files, add folder, skills, connectors, design system, add plugins, research and memory](/posts/assistant-round-up/attachments-claude.png)

## switchers

i don't know what the difference between chat and work is, and i've been using chatgpt for a while. i find it very confusing to have a difference between chat and work. i don't think of these tools as chat and work. i don't know that switching is something i care about as a user. i just want it to infer what i'm asking and be able to do it. i don't love that about chat and work.

i do like the idea of having sandboxed privates and publics or something like that. that's kind of interesting. but i don't really love this.

![chatgpt's two-way toggle between chat and work, with work selected](/posts/assistant-round-up/mode-switcher.png)

the next one is the model switcher in claude. i do like that i'm able to switch quickly and that there's something in there for me. once again though, i wish it was just part of the product. it would use the models, understand what i was doing and say, "you know what? we're starting to do something hard. we need to move to fable." or, "we're starting to do something that needs to go fast. let's quickly switch to haiku because he's asking lots of quick iterative questions." it would just do that dynamically behind the scenes and then somehow tell me about it. i think that's the preferred experience for me.

![claude's model picker, with a one-line description under each model, an effort setting and a "more models" item](/posts/assistant-round-up/model-switcher.png)

## settings

the first one we see is datadog, and it is overwhelming, which is consistent with datadog's worldview. i don't think it's necessarily bad, but yikes. this is very much a power tool for a power user, which is how their customers think.

![datadog bits chat settings: a user context box, a table of skills with on and off toggles, and slack integration](/posts/assistant-round-up/settings.png)

## promos and errata

i like slack's push toward a happy little helpful assistant, and i like their use of color. i don't like that they have "slackbot is ai and can make mistakes." if you don't know that ai can make mistakes by now, i don't know who you are.

![slackbot's greeting, "new day, clean slate", above its input, with the line "slackbot is ai and can make mistakes" underneath](/posts/assistant-round-up/settings-2.png)

the next one is "try chatgpt voice". i don't really love the way it's been moved around a lot, but i do really like voice, especially for learning things. during my dog walks i've been doing event-driven paradigm work and just having a conversation with chatgpt as a tutor. i find that really useful, and so far it's the most personally valuable experience i've gotten out of llms. i want that to just be part of the experience.

i think it would be cool if that was promoted in some way, because right now it doesn't feel like we're teaching people the right way to use these tools and how powerful they can be. we're just trying to blob as much text out there so that we can do things that look like work but aren't actually work.

![chatgpt's home screen with a "try chatgpt voice" promo pinned to the bottom](/posts/assistant-round-up/promo-section.png)

i'm going to keep watching this space. as we build assistants into our products, we're going to find what's good and bad about each of these. in time we'll converge on some ui patterns that are good for customers. hopefully they can be a little less dull than the ones we've picked so far.
