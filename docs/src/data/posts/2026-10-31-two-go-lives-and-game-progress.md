---
id: 42
date: "31/10/2026"
title: "Two Go-Lives and Solid Game Progress"
image: "maze_game_screenshot.png"
---

Hello everyone, it has been an exciting week at Intouch365. We had two go-lives this week: one for Wijtechniek and the other for the Hotelschool Den Haag! Getting both of those across the finish line in the same week made for a hectic but very rewarding stretch.

On top of that, we kicked off user acceptance testing this week for all the features We've implemented in the TU Delft CRM environment, which covers the Plugins, Power Automate flows, and client-side scripts I built out for them. It's been a deep project, and I've picked up a ton of knowledge along the way that I'll carry forward into every future project I work on at Intouch365.

Outside of work, I made some great progress on the game I've been developing. This week I built out the enemy player logic, added spawning for key items, and implemented timer functionality to track how much time has passed in a game session. Here's a rough breakdown of how it's shaping up so far:

- <strong>Enemy selection:</strong> At the start of a session, an enemy player is randomly chosen from the pool of players currently in that game session.

- <strong>Anti-hoarding tool:</strong> Every session spawns with a tool specifically designed to prevent "puppy-guarding" of items, so no one player can just camp on everything.

- <strong>Asymmetric roles:</strong> The enemy player gets a built-in advantage over the rest of the players, and there are enemy-only and player-only items that each side can pick up, drop, and use — no overlap between the two.

- <strong>Networking (for now):</strong> Everything is currently running over a LAN, so anyone connected to the same WiFi network can join and play a session together. That's obviously going to change down the line, but it's more than good enough for testing while I iterate on gameplay.

Longer term, I'm planning to run multiplayer through the Steam API once things are further along. My priority right now is to finish all of the core gameplay features before shifting focus to sound, art, animation, and music.

Next week I'm planning to write a full article going in-depth on everything I've been doing for the game so far — the systems, the design decisions, and what's still on the roadmap. Stay tuned for that one. Tot volgende weekend allemaal!
