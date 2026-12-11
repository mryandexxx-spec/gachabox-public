# GACHA-02 — public technical contract
Status: R8e playable, initial automated and subjective device checks passed; final L3 technical qualification underway. Three.js + Rapier preferred. See [laboratory evidence](LAB-L2.md).

L0: Compare a small set of free and compatible 3D/physics candidates (Babylon.js, Three.js with physics, PlayCanvas are examples, not dependencies). Verify version, license, browser compatibility, ES modules, static hosting and feasible touch support. Do not select by reputation alone.

L1: Single portrait machine with a constrained claw, receiver and differently shaped test objects. User manually positions X/Z and triggers drop. Genuine gravity, contacts, capture, lift, travel, release and falling objects. No scripted RNG result or automatic targeting. Fixed, bounded assists may favor the player; disclose and test them. Count a prize only when it enters receiver; no consolation rewards. Guard against duplicate action, object leaks and invalid transitions. Evaluate arrangement behavior between attempts.

L2: Add readable depth cues, glass/lighting, coherent boutique visual style, motor/contact sounds, responsive portrait controls, safe areas, no page scroll and background/resume behavior. Test touch cancellation and rapid inputs. Target stable 30 FPS on a representative iPhone as a provisional goal, optional 60 FPS. Test on hardware before claiming mobile acceptance.

L3: compare actual results; include dependencies/versions, test setup, physical capture/miss cases, timing/frames, limitations and a link to a playable prototype if deployed. Keep production engine choice open until qualified. One machine, no production economy, no full game or private materials.

Required checks: axis bounds, single action state machine, legitimate win and miss, receiver validation, no adaptive payout, repeated-cycle cleanup, portrait resize/touch/background. Synthetic fixtures only. Focused PUBLIC CI when implementation exists; no unrelated full regression.
