<div align="center">
  <img src="https://via.placeholder.com/150/111827/6366f1?text=ProWorkHub" alt="ProWorkHub Logo" width="150" />
  
  # 🚀 ProWorkHub
  **Next-Generation Managed Freelance Marketplace & Trust Platform**

  [![AWS x SBG Hackathon](https://img.shields.io/badge/Hackathon-AWS_x_SBG-FF9900?style=for-the-badge&logo=amazonaws)](#)
  [![Status: Active Development](https://img.shields.io/badge/Status-Active_Development-10B981?style=for-the-badge)](#)
  [![Tech Stack](https://img.shields.io/badge/Stack-Next.js_|_React_|_Node.js-blue?style=for-the-badge)](#)

  *A powerful B2B/B2C marketplace redefining digital procurement through Admin-mediated workflows, military-grade secure deliveries, and dynamic 3D user interfaces.*
</div>

---

## 🔒 Note to Hackathon Judges
> **ProWorkHub is currently in active development as a proprietary startup.** To protect intellectual property, our core source code is housed in a private repository. This showcase repository serves as an architectural overview and feature presentation. We are fully prepared to provide a live code walk-through, architecture deep-dive, and UI demonstration during the evaluation phase. 

---

## 🛑 The Problem: Trust & Fraud in the Gig Economy
Traditional freelance platforms (like Upwork or Fiverr) act merely as bulletin boards, leaving clients and freelancers to fend for themselves when disputes arise. 
* **For Freelancers:** Rampant payment fraud. Clients often "test" work or demand raw files before disappearing without making final payments.
* **For Clients:** Quality control is practically non-existent.

## 💡 The Solution: A "Managed" Marketplace
ProWorkHub is a **Managed Marketplace**. Instead of direct, unmediated peer-to-peer transactions, the platform's Admins act as a secure intermediary to guarantee both payment and quality.

### ✨ Key Innovations

#### 1. 🛡️ The "Secure Preview" Anti-Fraud Delivery System (Core Innovation)
To completely eliminate freelance payment fraud, we engineered a proprietary **Secure Delivery Workflow**. 
* When a freelancer finishes a job, the client does not receive the raw files.
* Instead, the system generates a **self-destructing Secure Preview Link**.
* **Total Lockdown:** The viewer uses advanced CSS and DOM manipulation (`pointer-events: none`, `user-select: none`) to completely block text highlighting, right-clicking, and keyboard shortcuts (like `Ctrl+C`).
* **Strike System:** If a client attempts to click or interact with the document to bypass protections, a warning overlay flashes, scrolling pauses, and a "strike" is recorded. 3 strikes result in permanent self-destruction of the preview link.
* **Result:** The client can verify the work's quality but *cannot* steal it. They are forced to complete the final payment to unlock the clean files.

#### 2. 🎛️ Tri-Panel Role-Based Architecture
We built dedicated, high-performance portals tailored for three distinct user types:
* **Client Dashboard:** For submitting requests, viewing secure previews, and processing escrow payments.
* **Freelancer Dashboard:** For receiving assigned tasks, submitting deliverables, and tracking earnings.
* **Admin Command Center:** For negotiating prices, assigning vetted freelancers, and QA testing deliverables before releasing them to clients.

#### 3. 💬 Real-Time Infrastructure
Integrated WebSockets (`Socket.io`) power role-based chat rooms, allowing instant communication between clients, freelancers, and admins without leaving the platform.

#### 4. 🌌 Next-Gen Immersive UX
Built with Framer Motion and Tailwind CSS, the platform features a highly premium, dark-mode glassmorphic UI, complete with dynamic animations and integrated 3D holographic user avatars.

---

## 🛠️ Technology Stack

| Category | Technology |
|---|---|
| **Frontend Framework** | Next.js 16 (Turbopack), React.js |
| **Styling & Animation** | Tailwind CSS, Framer Motion |
| **Backend API** | Node.js, Express |
| **Real-Time Communication**| Socket.io (WebSockets) |
| **Database & ORM** | PostgreSQL (Supabase), Prisma ORM |
| **Cloud Storage** | Supabase S3 Buckets |

---

## 📸 Platform Previews
*(Live demonstrations of the UI, Secure Viewer, and Admin workflow will be provided during the judging presentation).*

### 1. The Secure Preview Viewer
*A client attempting to view a delivered project. Notice the dynamic watermarking and the "Pay to Unlock" persistent overlay.*

### 2. Admin Command Center
*The administrative overview showing project assignment pipelines, delivery links, and one-click Secure Preview generation.*

### 3. Holographic Client Profiles
*Interactive 3D avatars bringing a modern, "metaverse" feel to the standard B2B dashboard.*

---

<div align="center">
  <b>Built for the AWS x SBG Hackathon</b><br>
  <i>Empowering the Future of Secure Digital Work</i>
</div>
