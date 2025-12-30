 // BEEFED UP DATA
    const serviceData = {
        domains: {
            title: "Domain Infrastructure",
            specs: [
                "Real-time DNS Management & Propagation",
                "WHOIS Privacy Protection (ID Protection)",
                "Domain Theft Protection & Registrar Lock",
                "Support for .rw, .ke, .tz, .ug, .com, .net, .org",
                "Automated Renewal Reminders & Management"
            ]
        },
        hosting: {
            title: "Cloud Hosting Specs",
            specs: [
                "Pure NVMe SSD Storage (20x faster than SATA)",
                "LiteSpeed Web Server with LS-Cache",
                "cPanel / WHM Control Panel access",
                "Python, Node.js, and Ruby App Support",
                "Unlimited Subdomains & Bandwidth",
                "Softaculous 400+ One-Click App Installer"
            ]
        },
        email: {
            title: "Workplace Email Suite",
            specs: [
                "10GB High-Speed Mailbox Storage",
                "Professional SpamExperts Filtering",
                "Secure IMAP/POP3/SMTP over SSL",
                "Roundcube & Horde Webmail Access",
                "Calendar & Contact Synchronization",
                "Email Forwarding & Auto-responders"
            ]
        },
        security: {
            title: "Security & Protection",
            specs: [
                "Imunify360 Proactive Defense",
                "Free Let's Encrypt SSL Certificates",
                "Advanced DDoS Mitigation (Layer 7)",
                "Daily Automated Malware Scanning",
                "Web Application Firewall (WAF)",
                "Two-Factor Authentication (2FA) Support"
            ]
        },
        vps: {
            title: "VPS & Cloud Server",
            specs: [
                "KVM Hardware Virtualization",
                "Dedicated CPU & RAM Resources",
                "Root Level SSH Access",
                "Choice of OS: Ubuntu, CentOS, AlmaLinux",
                "Dedicated IPv4 Address",
                "Scalable Resources on Demand"
            ]
        },
        maint: {
            title: "Managed Maintenance",
            specs: [
                "Weekly Website Core & Plugin Updates",
                "Database Cleanup & Optimization",
                "Broken Link & Performance Monitoring",
                "Offsite Daily Cloud Backups",
                "Technical Support for Migrations",
                "Uptime Monitoring with Instant Alerts"
            ]
        }
    };

    function openDetails(key) {
        const data = serviceData[key];
        const container = document.getElementById('modalContent');
        
        container.innerHTML = `
            <h2>${data.title}</h2>
            <ul class="spec-list">
                ${data.specs.map(s => `<li><i class="fas fa-check-circle"></i> ${s}</li>`).join('')}
            </ul>
            <p style="font-size:1.6rem; margin-bottom:2rem; color:#666;">
                Need more custom configurations? Contact our team for a tailored solution.
            </p>
            <a href="../contact" class="btn-contact">Inquire for Package</a>
        `;
        
        document.getElementById('hostingModal').style.display = 'flex';
        document.body.style.overflow = 'hidden'; // Stop background scrolling
    }

    function closeDetails() {
        document.getElementById('hostingModal').style.display = 'none';
        document.body.style.overflow = 'auto'; // Re-enable scrolling
    }
    // FAQ Accordion Logic
    document.querySelectorAll('.faq-question').forEach(q => {
        q.addEventListener('click', () => {
            q.parentElement.classList.toggle('active');
            const icon = q.querySelector('i');
            icon.classList.toggle('fa-plus');
            icon.classList.toggle('fa-minus');
        });
    });

    // Close modal if user clicks outside the white box
    window.onclick = function(event) {
        let modal = document.getElementById('hostingModal');
        if (event.target == modal) {
            closeDetails();
        }
    }