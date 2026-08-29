const skills = {
    frontend: [
        {
            name: "React.js",
            level: 90,
            desc: "Composants, hooks, state management, JSX",
            tagCls: "react"
        },
        {
            name: "JavaScript (ES6+)",
            level: 90,
            desc: "Fetch API, async/await, destructuring, modules",
            tagCls: "js"
        },
        {
            name: "HTML5",
            level: 95,
            desc: "Semantique, formulaires, accessibilite",
            tagCls: "html"
        },
        {
            name: "CSS3",
            level: 92,
            desc: "Flexbox, Grid, animations, glass morphism",
            tagCls: "css"
        },
        {
            name: "Responsive Design",
            level: 88,
            desc: "Mobile-first, media queries, breakpoints",
            tagCls: "html"
        }
    ],
    backend: [
        {
            name: "Node.js",
            level: 17,
            desc: "Express, middleware, routing",
            tagCls: "node"
        },
        {
            name: "Next.js",
            level: 80,
            desc: "SSR, routing, API routes, optimization",
            tagCls: "js"
        },
        {
            name: "MySQL",
            level: 85,
            desc: "Requetes, jointures, index, optimisation",
            tagCls: "mysql"
        },
        {
            name: "Supabase",
            level: 88,
            desc: "Auth, realtime, Edge Functions, Storage",
            tagCls: "supabase"
        },
        {
            name: "API REST",
            level: 85,
            desc: "CRUD, JWT, endpoints, documentation",
            tagCls: "node"
        }
    ],
    mobile: [
        {
            name: "Flutter",
            level: 82,
            desc: "Widgets, state management, animations",
            tagCls: "flutter"
        },
        {
            name: "Dart",
            level: 80,
            desc: "Syntaxe, async, types, packages",
            tagCls: "flutter"
        },
        {
            name: "PWA",
            level: 75,
            desc: "Service workers, manifest, offline",
            tagCls: "html"
        },
        {
            name: "UI/UX Mobile",
            level: 78,
            desc: "Design system, ergonomie, navigation",
            tagCls: "figma"
        }
    ],
    ai: [
        {
            name: "Python",
            level: 85,
            desc: "Scripting, data analysis, APIs",
            tagCls: "python"
        },
        {
            name: "Machine Learning",
            level: 30,
            desc: "Scikit-learn, modeles predictifs",
            tagCls: "python"
        },
        {
            name: "FastAPI",
            level: 80,
            desc: "APIs Python rapides, async, validation",
            tagCls: "python"
        },
        {
            name: "Prediction IA",
            level: 75,
            desc: "Trading algorithmique, prediction medicale",
            tagCls: "python"
        }
    ],
    tools: [
        {
            name: "Git",
            level: 88,
            desc: "Branches, merge, rebase, collaborative",
            tagCls: "git"
        },
        {
            name: "GitHub",
            level: 90,
            desc: "PR, Actions, Pages, projets",
            tagCls: "git"
        },
        {
            name: "Vercel",
            level: 85,
            deploys: "Deploiement, CI/CD, edge functions",
            tagCls: "js"
        },
        {
            name: "Cloudinary",
            level: 80,
            desc: "Images, videos, transformations",
            tagCls: "node"
        },
        {
            name: "Figma",
            level: 15,
            desc: "Maquettes, prototypes, design system",
            tagCls: "figma"
        },
        {
            name: "Docker",
            level: 69,
            desc: "Containers, docker-compose, images",
            tagCls: "node"
        },
        {
            name: "Kubernetes",
            level: 46,
            desc: "Orchestration, pods, services, deploy",
            tagCls: "node"
        }
    ],
    support: [
        {
            name: "Maintenance Windows",
            level: 85,
            desc: "Installation, configuration, optimisation",
            tagCls: "node"
        },
        {
            name: "Depannage",
            level: 82,
            desc: "Diagnostic, resolution problemes",
            tagCls: "node"
        },
        {
            name: "Installation Logiciels",
            level: 88,
            desc: "Setup, configuration, mise a jour",
            tagCls: "node"
        }
    ]
};

const tagSVGs = {
    react: '<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><circle cx="12" cy="12" r="2.5"/><g stroke="currentColor" fill="none" stroke-width="1.2"><ellipse rx="11" ry="4.2" cx="12" cy="12"/><ellipse rx="11" ry="4.2" cx="12" cy="12" transform="rotate(60 12 12)"/><ellipse rx="11" ry="4.2" cx="12" cy="12" transform="rotate(120 12 12)"/></g></svg>',
    flutter: '<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M14.314 0L2.3 12 6 15.7 21.684 0h-7.37zm0 11.066L7.758 17.58l6.556 6.42h7.37L13.472 11.066z"/></svg>',
    python: '<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.813v.826H3.5S0 5.789 0 11.968c0 6.18 3.106 5.96 3.106 5.96h1.86v-2.863s-.1-3.106 3.054-3.106h5.26s2.955.048 2.955-2.858V2.89S18.35 0 11.914 0zM8.682 1.844a1.044 1.044 0 110 2.089 1.044 1.044 0 010-2.089zm5.616 21.77c5.73 0 6.105-2.656 6.105-2.656l-.007-2.752h-5.813v-.826h8.52s3.5.261 3.5 6.44c0 6.18-3.106 5.96-3.106 5.96h-1.86v2.863s.1 3.106-3.054 3.106h-5.26s-2.955-.048-2.955 2.858v4.676S5.41 24 11.847 24zm3.232-1.844a1.044 1.044 0 110-2.089 1.044 1.044 0 010 2.089z"/></svg>',
    node: '<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M11.998 24c-.321 0-.636-.084-.918-.243l-2.936-1.737c-.438-.245-.224-.332-.08-.383.585-.203.703-.25 1.328-.604.065-.037.151-.023.218.017l2.256 1.339a.29.29 0 00.272 0l8.795-5.076a.277.277 0 00.134-.238V6.921a.28.28 0 00-.137-.242l-8.791-5.072a.278.278 0 00-.271 0L3.075 6.68a.284.284 0 00-.139.241v10.15a.27.27 0 00.134.236l2.409 1.392c1.307.654 2.108-.116 2.108-.89V7.787c0-.142.114-.253.256-.253h1.115c.139 0 .255.112.255.253v10.021c0 1.745-.95 2.745-2.078 2.745-.452 0-.823 0-1.826-.483L2.28 18.675a1.857 1.857 0 01-.921-1.605V6.921c0-.659.353-1.275.921-1.603l8.795-5.082a1.93 1.93 0 011.842 0l8.794 5.082c.569.329.922.944.922 1.603v10.15c0 .659-.353 1.275-.922 1.605l-8.794 5.078c-.28.159-.595.244-.925.244z"/></svg>',
    laravel: '<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M21.8 5.2c-.1-.1-.3-.1-.4 0l-6.1 6.1-2.2-2.2c-.1-.1-.3-.1-.4 0-.1.1-.1.3 0 .4l2.4 2.4c.1.1.3.1.4 0l6.3-6.3c.1-.1.1-.3 0-.4z"/></svg>',
    mysql: '<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M12 2C6.477 2 2 4.688 2 8v8c0 3.312 4.477 6 10 6s10-2.688 10-6V8c0-3.312-4.477-6-10-6zm0 2c4.418 0 8 2.015 8 4.5V10c0 2.485-3.582 4.5-8 4.5S4 12.485 4 10V8.5C4 6.015 7.582 4 12 4z"/></svg>',
    supabase: '<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M13.5 2.5L2 13h6.5l.5 9L22 11h-6.5L13.5 2.5z"/></svg>',
    html: '<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M4 2h16v2H4V2zm0 4h16l-1.5 12H5.5L4 6z"/></svg>',
    css: '<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M4 2h16v2H4V2zm0 4h16l-1.5 12H5.5L4 6z"/></svg>',
    js: '<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M3 3h18v18H3V3zm9.5 14.5v-1.3l1.8-4.2h-1.5l-.8 2.1-1-2.1H9l1.7 3.8v1.5H6.5v-2h1.3l.9-2.2.9 2.2h1.3v2h1.3z"/></svg>',
    git: '<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M23.546 10.93L13.067.452a1.55 1.55 0 00-2.188 0L8.708 2.627l2.76 2.76a1.838 1.838 0 012.347 2.365l2.64 2.64a1.838 1.838 0 11-.948 1.045l-2.434-.63a1.838 1.838 0 01-1.187-1.19l-.626-2.433a1.838 1.838 0 011.928-2.345l.276.06a1.838 1.838 0 011.135 1.034l.051.113 7.874 7.874a1.838 1.838 0 01-.055 2.561l-.113.051a1.838 1.838 0 01-2.139.114l-8.46-8.46a1.838 1.838 0 01-1.965-1.965l-.63-2.43a1.838 1.838 0 011.183-2.161l.265-.041L11.2.194a1.55 1.55 0 01.16-.016 1.55 1.55 0 011.103.457l10.48 10.48a1.55 1.55 0 01-.138 2.517z"/></svg>',
    figma: '<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 8.942v-7.51h3.117c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49h-3.117v-3.461zm0 1.971h2.201c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-2.201v6.038z"/></svg>'
};

const levelIcons = {
    high: '<svg viewBox="0 0 24 24" fill="none" stroke="#43e97b" stroke-width="2" width="16" height="16"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    mid: '<svg viewBox="0 0 24 24" fill="none" stroke="#ffd343" stroke-width="2" width="16" height="16"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>'
};

function getLevelIcon(level) {
    return level >= 85 ? levelIcons.high : levelIcons.mid;
}

function createSkillCard(skill) {
    const levelColor = skill.level >= 85 ? '#43e97b' : skill.level >= 75 ? '#ffd343' : '#ff6584';
    const levelLabel = skill.level >= 85 ? 'Expert' : skill.level >= 75 ? 'Avance' : 'Intermediaire';

    return `<div class="project-card">
        <div class="card-body">
            <div class="card-title">
                ${tagSVGs[skill.tagCls] || ''}
                ${skill.name}
            </div>
            <div class="card-desc">${skill.desc}</div>
            <div class="skill-level" style="margin-top: 15px; padding-top: 15px; border-top: 1px solid rgba(255,255,255,0.06);">
                <div class="level-label" style="display: flex; justify-content: space-between; font-size: 0.75rem; color: rgba(255,255,255,0.6); margin-bottom: 8px;">
                    <span>${levelLabel}</span>
                    <span style="color: ${levelColor};">${skill.level}%</span>
                </div>
                <div class="level-bar" style="width: 100%; height: 6px; background: rgba(255,255,255,0.08); border-radius: 10px; overflow: hidden;">
                    <div class="level-fill" style="width: 0%; height: 100%; background: linear-gradient(90deg, ${levelColor}, ${levelColor}88); border-radius: 10px; transition: width 1.5s ease;" data-width="${skill.level}"></div>
                </div>
            </div>
            <div class="card-tags" style="margin-top: 12px;">
                <span class="tag ${skill.tagCls}">${tagSVGs[skill.tagCls] || ''} ${skill.level}%</span>
            </div>
        </div>
    </div>`;
}

function initSliders() {
    Object.keys(skills).forEach(key => {
        const track = document.getElementById(`slider-${key}`);
        if (track) {
            track.innerHTML = skills[key].map(createSkillCard).join('');
        }
    });
    animateLevelBars();
}

function slidePrev(id) {
    const track = document.getElementById(`slider-${id}`);
    if (track) track.scrollBy({ left: -360, behavior: 'smooth' });
}

function slideNext(id) {
    const track = document.getElementById(`slider-${id}`);
    if (track) track.scrollBy({ left: 360, behavior: 'smooth' });
}

function animateLevelBars() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const fills = entry.target.querySelectorAll('.level-fill');
                fills.forEach(fill => {
                    const width = fill.getAttribute('data-width');
                    setTimeout(() => { fill.style.width = width + '%'; }, 200);
                });
            }
        });
    }, { threshold: 0.3 });

    document.querySelectorAll('.project-card').forEach(card => observer.observe(card));
}

const scrollTopBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('nav-links').classList.toggle('active');
});

initSliders();
