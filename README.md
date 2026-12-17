# 🏐 VOLLEYBALL PRO

<div align="center">

**Developed by Pengly**

![Three.js](https://img.shields.io/badge/Three.js-3D-black?style=for-the-badge&logo=three.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![6v6](https://img.shields.io/badge/Mode-6v6-22C55E?style=for-the-badge)
![Mouse Aim](https://img.shields.io/badge/Aiming-Mouse-FFB454?style=for-the-badge)
![Desktop](https://img.shields.io/badge/Platform-Desktop-0078D6?style=for-the-badge)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

**3D 6v6 volleyball in Three.js and TypeScript.**

*Move · Sprint · Jump · Spike · Set · Receive · Dive · Serve*

[🚀 Run](#-run) • [🎮 Controls](#-controls) • [🚢 Deploy](#-deploy) • [🗺️ Roadmap](#-not-included-yet)

</div>

---

## 📖 Overview

**VOLLEYBALL PRO** is a **3D 6v6 volleyball game** built with **Three.js and TypeScript**.

### Core Idea

> **Real volleyball fundamentals. Real 3D space.**
>
> **Move, sprint, jump, spike, set, receive, dive, and serve** — **with mouse aiming for attacks and serves.**

### The Rally Loop

```mermaid
flowchart LR
    Serve["🎯 Serve<br/>F + mouse aim"] --> Rally["🏐 Rally<br/>6v6 on court"]
    Rally --> Receive["🤲 Receive<br/>E"]
    Rally --> Set["🎯 Set<br/>Right click"]
    Rally --> Spike["💥 Spike<br/>Left click"]
    Rally --> Dive["🤿 Dive<br/>Q"]
    Receive --> Rally
    Set --> Spike
    Spike --> Point{"Point scored?"}
    Dive --> Rally
    Point -->|Yes| Serve
    Point -->|No| Rally

    style Serve fill:#61DAFB,color:#000
    style Rally fill:#22C55E,color:#fff
    style Receive fill:#FFB454,color:#000
    style Set fill:#8B5CF6,color:#fff
    style Spike fill:#FF6B6B,color:#fff
    style Dive fill:#0EA5E9,color:#fff
    style Point fill:#FFD700,color:#000
```

---

## 🚀 Run

```bash
npm install
npm run dev
```

---

## 🎮 Controls

<div align="center">

| Input | Action |
|:-----:|--------|
| **W A S D** | **Move** *(broadcast camera directions)* |
| **Shift** | **Sprint** |
| **Space** | **Jump** |
| **Left click** | **Spike** |
| **Right click** | **Set** |
| **E** | **Receive** |
| **Q** | **Dive** |
| **F** | **Serve** |
| **Mouse** | **Aim attacks and serves** |
| **C** | **Camera** |
| **Esc** | **Menu** *(ends the match)* |

</div>

### 🎯 Player Assistance

> **Your player is ringed** — and **runs to the ball if you press no movement key**.
>
> **Time the hit.**

---

## 🏗️ Architecture

### System Overview

```mermaid
flowchart TB
    subgraph APP["⚙️ App"]
        Main["main.ts<br/>entry"]
        Game["Game loop<br/>physics · scoring"]
    end

    subgraph RENDER["🎨 Rendering"]
        ThreeJS["Three.js<br/>3D scene"]
        Camera["Camera<br/>broadcast view"]
        Court["Court · players · ball"]
    end

    subgraph INPUT["🎮 Input"]
        Keyboard["Keyboard<br/>WASD · Shift<br/>Space · E · Q · F<br/>C · Esc"]
        Mouse["Mouse<br/>Left click · Right click<br/>Aim"]
    end

    subgraph GAME["⚙️ Gameplay"]
        Move["Movement<br/>sprint · jump"]
        Actions["Actions<br/>serve · receive<br/>set · spike · dive"]
        Ball["Ball physics<br/>trajectory · collision"]
        AI["AI teammates<br/>and opponents"]
        Scoring["Rally scoring<br/>6v6"]
    end

    subgraph UI["🖥️ UI"]
        HUD["HUD"]
        Menu["Menu"]
    end

    INPUT --> GAME
    GAME --> RENDER
    GAME --> UI

    style APP fill:#000,color:#fff
    style RENDER fill:#22C55E,color:#fff
    style INPUT fill:#61DAFB,color:#000
    style GAME fill:#8B5CF6,color:#fff
    style UI fill:#FFB454,color:#000
```

### Design Principles

<div align="center">

| Principle | Implementation |
|:---------:|---------------|
| **🎮 Real volleyball actions** | **Serve · receive · set · spike · dive** — **not generic combat** |
| **🎯 Mouse aiming** | **Attacks and serves aim at where the cursor points** |
| **🤝 Player assistance** | **Your player is ringed and auto-runs to the ball if you press no movement key** |
| **⏱️ Timing matters** | **You must time the hit** — **not just be in position** |
| **🏐 6v6** | **Full team on both sides of the net** |
| **📺 Broadcast camera** | **The camera follows broadcast conventions** — **and `WASD` maps to camera directions** |

</div>

---

## 🚢 Deploy

### Steps

1. **Push to GitHub**
2. **Import into Vercel**
3. **Preset: Vite** — **build `npm run build`**, **output `dist`**

---

## ⚠️ Not Included Yet

> **These are stated honestly — not faked.**

<div align="center">

| Feature | Status |
|:-------:|:------:|
| **🏆 Tournament** | ❌ |
| **📈 Career** | ❌ |
| **🎓 Training** | ❌ |
| **🏖️ Beach 2v2** | ❌ |
| **🌐 Online multiplayer** | ❌ |
| **📱 Mobile controls** | ❌ |
| **🎮 Gamepad controls** | ❌ |
| **🎥 Free camera** | ❌ |
| **🎵 Music** | ❌ |
| **👟 Shoe squeaks** | ❌ |
| **🎨 Detailed models and textures** | ❌ |

</div>

---

## 🗺️ Roadmap

### ✅ Current

- [x] 3D 6v6 volleyball in Three.js and TypeScript
- [x] WASD movement in broadcast camera directions
- [x] Shift sprint
- [x] Space jump
- [x] Left click spike
- [x] Right click set
- [x] E receive
- [x] Q dive
- [x] F serve
- [x] Mouse aiming for attacks and serves
- [x] C camera toggle
- [x] Esc menu — ends the match
- [x] **Player is ringed** in the world
- [x] **Auto-run to the ball** if no movement key is pressed
- [x] **Timing-based hits**
- [x] Vercel deployment with Vite preset

### 🔜 Not Included Yet

- [ ] **Tournament mode**
- [ ] **Career mode**
- [ ] **Training mode**
- [ ] **Beach 2v2**
- [ ] **Online multiplayer**
- [ ] **Mobile controls**
- [ ] **Gamepad controls**
- [ ] **Free camera**
- [ ] **Music**
- [ ] **Shoe squeaks**
- [ ] **Detailed models and textures**

---

## 🤝 Contributing

Contributions are welcome. Please:

1. Fork the repository
2. **Keep the volleyball fundamentals** — serve, receive, set, spike, dive are the core actions
3. **Keep mouse aiming for attacks and serves**
4. **Preserve player assistance** — the ring and auto-run are accessibility features
5. **Keep timing-based hits** — the game should reward skill
6. **Keep it deployable to Vercel** with the Vite preset
7. **Update the "Not Included Yet" list** when you complete a feature
8. **Test in Chrome, Edge, and Firefox** before submitting
9. Submit a Pull Request

### Guidelines

- **Never claim a feature is built** when the roadmap says otherwise
- **Never remove player assistance** — it makes the game playable
- **Never break the broadcast camera conventions**
- **Never add a required backend** for the current feature set
- **Never present a stub as a feature**

---

## 📜 License

MIT — see [LICENSE](LICENSE) for details.

---

## 🙏 Acknowledgments

- **Three.js** — for making 3D volleyball possible in the browser
- **Every volleyball match that ever came down to the last point** — this one's for you

---

<div align="center">

### 🏐 SERVE. RECEIVE. SET. SPIKE.

**3D 6v6 volleyball in Three.js and TypeScript.**

**Real volleyball fundamentals. Real 3D space. Mouse aiming.**

<br>

### Developed by Pengly

<br>

⭐ If VOLLEYBALL PRO made you want to spike, consider giving it a star.

<br>

[⬆ Back to Top](#-volleyball-pro)

</div>
