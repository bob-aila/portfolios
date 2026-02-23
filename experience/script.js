
    // 1. PROJECT DATA (JSON-Style Array)
    // Add new projects here easily!
    const projects = [
        {
            id: "inclined",
            title: "Inclined Disk Simulation",
            category: "Simulation",
            image: "images/rolsim.png",
            desc: "A computational physics simulation modeling a disk rolling or sliding down an inclined plane. This project leverages numerical methods to visualize dynamics in real-time and the conditions for rolling versus sliding motion on different angles and friction coefficients.",
            tech: ["Python", "JavaScript", "HTML", "Docker", "Shell"],
            link: "https://inclined-disk.onrender.com"
        },
        {
            id: "sentiment",
            title: "Sentimental Analysis Dashboard",
            category: "Data Science",
            image: "images/dashb.png", 
            desc: "Analyzing social media public sentiment using Tweepy API and Pyspark. Built for identifying trends and emotional variance across platforms. This dashboard is for live analysis and visualization of sentiment data from tweets using tweepy and Pyspark from the users bearer token",
            tech: ["Pyspark", "Tweepy API", "Python", "NLP"],
            link: "https://github.com/bob-aila/Sentimental-Analysis-Using-Twitter-X-and-Reddit-Datahttps://00cc8358-d0e5-4992-b27d-90e2463817eb-00-1ggm5un9s27rk.worf.replit.dev/"
        },
        {
            id: "dashboards",
            title: "Supply Chain Dashboard",
            category: "Business Intelligence",
            image: "../assets/images/projects/flipkartmern.png", 
            desc: "Interactive Executive Dashboard tracking supply chain costs and performance metrics in real-time.",
            tech: ["Power BI", "SQL", "DAX", "BigQuery"],
            link: "#"
        },
        {
            id: "sentiment2",
            title: "Twitter Sentiment Analysis",
            category: "Data Science",
            image: "images/sentim.png", 
            desc: "Analyzing social media public sentiment using Tweepy API and Pyspark. Built for identifying trends and emotional variance across platforms.",
            tech: ["Pyspark", "Tweepy API", "Python", "NLP"],
            link: "https://github.com/bob-aila/Sentimental-Analysis-Using-Twitter-X-and-Reddit-Data"
        },
        {
            id: "dashboards",
            title: "Supply Chain Reconcilliation Dashboard",
            category: "Business Intelligence",
            image: "images/1recon.png", 
            desc: "A dashboard for motnitoring supply chain reconciliation progress. With real-time data updates and visualizations to track key performance indicators and identify bottlenecks in the reconciliation process.",
            tech: ["Big Query","Google Looker Studio", "SQL", "DAX"],
            link: "#"
        },
        {
            id: "dashboards",
            title: "Logistics Order Processing Dashboard",
            category: "Business Intelligence",
            image: "images/2delivery.png", 
            desc: "A dashboard for motnitoring daily orders processed for delivery to shops, tracking weekly, monthly and yearly demand and supply trends. With real-time data updates and visualizations to track key performance indicators and identify the flow of goods allowing correct and strategic positioning of goods based on regional demands.",
            tech: ["Google Looker Studio","Big Query", "SQL","Power BI", "DAX"],
            link: "#"
        },
        {
            id: "dashboards",
            title: "Logostics Declined Orders Dashboard",
            category: "Business Intelligence",
            image: "images/3declined.png", 
            desc: "A dashboard for motnitoring declined daily orders were declined and monitor the reasons for the decline. With real-time data updates and visualizations on what needs to be done for decision making.",
            tech: ["Google Looker Studio","Big Query", "SQL","Power BI", "DAX"],
            link: "#"
        },
        {
            id: "dashboards",
            title: "Purchasing Transactions Dashboard",
            category: "Business Intelligence",
            image: "images/4pbi.png", 
            desc: "A dashboard for logistics transactions moitoring.",
            tech: ["Power BI", "SQL","DAX"],
            link: "#"
        },
        {
            id: "dashboards",
            title: "Supply Chain Transactions Dashboard",
            category: "Business Intelligence",
            image: "images/5pbi.png", 
            desc: "A dashboard for logistics transactions moitoring.",
            tech: ["Power BI", "SQL","DAX"],
            link: "#"
        },
        {
            id: "dashboards",
            title: "Supply Chain Transactions Dashboard",
            category: "Business Intelligence",
            image: "images/6pbi.png", 
            desc: "A dashboard for logistics transactions moitoring.",
            tech: ["Power BI", "SQL","DAX"],
            link: "#"
        },
        {
            id: "dashboards",
            title: "Supply Chain Transactions Dashboard",
            category: "Business Intelligence",
            image: "images/7pbi.png", 
            desc: "A dashboard for logistics transactions moitoring.",
            tech: ["Power BI", "SQL","DAX"],
            link: "#"
        },
        {
            id: "sfl1",
            title: "New year Branding",
            category: "Graphic Design",
            image: "images/sfl2026newy.png", 
            desc: "New year 2026 flyer for emails and social media posts.",
            tech: ["Adobe Illustrator", "Photoshop", "Figma"],
            link: "#"
        },
        {
            id: "project",
            title: "Rolling Disk Design",
            category: "Graphic Design",
            image: "images/rolling disk.png", 
            desc: "Rolling disk design for educational purposes. This design illustrates the physics of rolling motion and can be used in academic materials.",
            tech: ["Adobe Illustrator", "Publisher", "Figma", "mathlab"],
            link: "https://github.com/bob-aila/Inclined-Disk"
        },
        {
            id: "shfl2",
            title: "Christmas Branding",
            category: "Graphic Design",
            image: "images/sflmcs.jpg", 
            desc: "Christmass 2025 flyer for emails and social media posts.",
            tech: ["Adobe Illustrator", "Photoshop", "Figma"],
            link: "#"
        }
    ];

    const grid = document.getElementById('projects-grid');

    // 2. RENDER PROJECTS FUNCTION
    function renderProjects(filter = 'all') {
        grid.innerHTML = "";
        const filtered = filter === 'all' ? projects : projects.filter(p => p.category === filter);
        
        filtered.forEach(p => {
            const card = document.createElement('div');
            card.className = 'project-card';
            card.onclick = () => openProject(p.id);
            card.innerHTML = `
                <img src="${p.image}" alt="${p.title}">
                <div class="project-info">
                    <span class="project-category">${p.category}</span>
                    <h3>${p.title}</h3>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    // 3. FILTER LOGIC
    function filterProjects(category) {
        // Update button active state
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
            if(btn.innerText.includes(category) || (category === 'all' && btn.innerText === 'All Projects')) {
                btn.classList.add('active');
            }
        });
        renderProjects(category);
    }

    // 4. MODAL LOGIC
    function openProject(id) {
        const p = projects.find(item => item.id === id);
        const body = document.getElementById('modalBody');
        body.innerHTML = `
            <h2>${p.title}</h2>
            <p>${p.desc}</p>
            <div class="tech-stack">
                ${p.tech.map(t => `<span class="tech-badge">${t}</span>`).join('')}
            </div>
            <a href="${p.link}" target="_blank" class="btn-link">View Project Details</a>
        `;
        document.getElementById('projectModal').style.display = 'flex';
    }

    function closeProject() {
        document.getElementById('projectModal').style.display = 'none';
    }

    // Initialize
    renderProjects();