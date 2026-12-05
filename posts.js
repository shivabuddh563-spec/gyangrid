// posts.js - Central Database + Common Header & Footer
const SITE_CONFIG = {
    name: "GyanGrid",
    tagline: "Asli Jaankari, Seedhi Bhasha Mein",
    author: "Sevaram",
    email: "contact@gyangrid.in"
};
const BLOG_POSTS = [
  {
    title: "Bina Coding Ke AI Se Website Kaise Banayein (2026 Complete Guide)",
    url: "bina-coding-ke-ai-se-website-kaise-banayein-2026.html",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
    category: "AI & Web Dev",
    excerpt: "2026 mein bina coding sikhe AI tools aur free hosting ki madad se apni professional website kaise banayein? Janein poora step-by-step tareeka.",
    date: "5 Dec 2026",
    readTime: "5 min read"
  },
  // यहाँ आपकी पुरानी पहली पोस्ट वैसे ही रहेगी...
];

const BLOG_POSTS = [
    {
        id: "free-ai-tools-se-paise-kaise-kamayein-2026",
        title: "2026 Mein Free AI Tools Se Ghar Baithe Paise Kaise Kamayein? (Asli Tareeke)",
        category: "AI & Earning",
        date: "05 Dec 2026",
        readTime: "4 min read",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
        excerpt: "2026 mein bina paisa lagaye ChatGPT aur Gemini jaise free AI tools ka istemal karke freelancing, content creation aur chote businesses ki madad se kamai karne ke 5 asli tareeke.",
        url: "free-ai-tools-se-paise-kaise-kamayein-2026.html"
    }
];

function renderLayout() {
    const headerEl = document.getElementById("site-header");
    const footerEl = document.getElementById("site-footer");

    if (headerEl) {
        headerEl.innerHTML = `
        <header style="background:#ffffff; border-bottom:1px solid #e2e8f0; position:sticky; top:0; z-index:100;">
            <div style="max-width:1000px; margin:0 auto; padding:14px 20px; display:flex; justify-content:space-between; align-items:center;">
                <a href="index.html" style="text-decoration:none; font-size:24px; font-weight:800; color:#0f172a; letter-spacing:-0.5px;">
                    ${SITE_CONFIG.name}<span style="color:#2563eb;">.</span>
                </a>
                <nav style="display:flex; gap:18px; font-size:15px; font-weight:600;">
                    <a href="index.html" style="text-decoration:none; color:#334155;">Home</a>
                    <a href="index.html#articles" style="text-decoration:none; color:#334155;">Articles</a>
                    <a href="admin.html" style="text-decoration:none; color:#2563eb;">Admin</a>
                </nav>
            </div>
        </header>`;
    }

    if (footerEl) {
        footerEl.innerHTML = `
        <footer style="background:#0f172a; color:#cbd5e1; margin-top:60px; padding:40px 20px;">
            <div style="max-width:1000px; margin:0 auto; display:flex; flex-wrap:wrap; justify-content:space-between; gap:20px;">
                <div>
                    <h3 style="color:#ffffff; margin:0 0 8px 0; font-size:20px;">${SITE_CONFIG.name}</h3>
                    <p style="margin:0; font-size:14px; color:#94a3b8;">${SITE_CONFIG.tagline}</p>
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:16px; font-size:14px; align-items:center;">
                    <a href="index.html" style="color:#cbd5e1; text-decoration:none;">Home</a>
                    <a href="admin.html" style="color:#38bdf8; text-decoration:none;">Write Post</a>
                </div>
            </div>
            <div style="max-width:1000px; margin:24px auto 0 auto; padding-top:20px; border-top:1px solid #1e293b; font-size:13px; color:#64748b; display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px;">
                <span>© 2026 ${SITE_CONFIG.name}. All rights reserved.</span>
                <span>Built by SHIVA | Developer by Sevaram</span>
            </div>
        </footer>`;
    }
}
document.addEventListener("DOMContentLoaded", renderLayout);
