
  window.addEventListener('DOMContentLoaded', () => {
    const toastEl = document.getElementById('autoToast');
    const toast = new bootstrap.Toast(toastEl);
    toast.show();
  });


  // click the resume button and show the resume 


    document.getElementById('hero_btn_resume').addEventListener('click', function(event) {
    event.preventDefault();
    window.location.href = 'resume.html';
  });

// gsap animation
  var tl = gsap.timeline();
     tl.from("#por_brand",{
      y:-30,
    duration:0.6,
    opacity:0,
    stagger:1,
  })
  tl.from(".nav-link",{
      y:-30,
    duration:0.6,
    opacity:0,
    stagger:1,
  })
    tl.from("#nav_icons",{
      y:-30,
    duration:0.6,
    opacity:0,
    stagger:1,
  })




   // Project data
   // Project data - INCLUDING QR CODE APP
    const projects = [
      {
        id: 1,
        title: "QR Code Generator",
        category: "utility",
        description: "A customizable QR code generator with color options. Create QR codes for URLs, text, or contact information with different color schemes.",
        image: "https://images.unsplash.com/photo-1620012253295-c15cc3b65dbe?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        technologies: ["JavaScript", "HTML5", "CSS3", "QR Server API"],
        features: [
          "Generate QR codes from URLs or text",
          "Customizable color options",
          "Real-time preview",
          "Responsive design",
          "Easy to use interface"
        ],
        demoLink: "#",
        codeLink: "#",
        keywords: ["qr", "qrcode", "qr code", "generator", "utility"]
      },
      {
        id: 2,
        title: "E-Commerce Platform",
        category: "web",
        description: "A fully responsive e-commerce platform with user authentication, product catalog, shopping cart, and payment integration.",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        technologies: ["React", "Node.js", "MongoDB", "Stripe API", "JWT"],
        features: [
          "User registration and authentication",
          "Product catalog with search and filters",
          "Shopping cart functionality",
          "Secure payment processing",
          "Order history and tracking"
        ],
        demoLink: "#",
        codeLink: "#",
        keywords: ["ecommerce", "shop", "store", "shopping"]
      },
      {
        id: 3,
        title: "Weather Dashboard",
        category: "web",
        description: "A responsive weather application that displays current conditions and forecasts with an intuitive UI.",
        image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1065&q=80",
        technologies: ["JavaScript", "API Integration", "CSS3", "HTML5"],
        features: [
          "Current weather conditions",
          "5-day forecast",
          "Location-based weather",
          "Responsive design",
          "Weather maps integration"
        ],
        demoLink: "#",
        codeLink: "#",
        keywords: ["weather", "forecast", "dashboard", "climate"]
      },
      {
        id: 4,
        title: "Task Management App",
        category: "mobile",
        description: "A cross-platform mobile application for task management with collaboration features.",
        image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1139&q=80",
        technologies: ["React Native", "Firebase", "Redux", "Push Notifications"],
        features: [
          "Create and organize tasks",
          "Team collaboration",
          "Push notifications",
          "Offline functionality",
          "Data synchronization"
        ],
        demoLink: "#",
        codeLink: "#",
        keywords: ["task", "todo", "management", "productivity"]
      },
      {
        id: 5,
        title: "Portfolio Website",
        category: "web",
        description: "A modern, responsive portfolio website with smooth animations and interactive elements.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1115&q=80",
        technologies: ["HTML5", "CSS3", "JavaScript", "GSAP", "Bootstrap"],
        features: [
          "Responsive design",
          "Smooth animations",
          "Project showcase",
          "Contact form",
          "SEO optimized"
        ],
        demoLink: "#",
        codeLink: "#",
        keywords: ["portfolio", "website", "showcase", "personal"]
      },
      {
        id: 6,
        title: "UI Design System",
        category: "ui",
        description: "A comprehensive design system with reusable components for consistent user interfaces.",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1064&q=80",
        technologies: ["Figma", "Adobe XD", "Design Tokens", "Component Library"],
        features: [
          "Consistent design language",
          "Reusable components",
          "Design tokens",
          "Documentation",
          "Accessibility guidelines"
        ],
        demoLink: "#",
        codeLink: "#",
        keywords: ["ui", "design", "system", "components"]
      }
    ];

    // DOM Elements
    const projectGrid = document.getElementById('projectGrid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('projectSearch');
    
    // QR Code App Elements
    const qrAppModal = new bootstrap.Modal(document.getElementById('qrAppModal'));
    const qrText = document.getElementById('qrText');
    const qrImage = document.getElementById('qrImage');
    const qrImgBox = document.getElementById('qrImgBox');
    const generateQrBtn = document.getElementById('generateQrBtn');
    const colorOptions = document.querySelectorAll('.color-option');

    // QR Code App Variables
    let selectedColor = "000000"; // default black

    // Initialize
    let activeFilter = 'all';
    let searchTerm = '';
    
    // Render projects
    function renderProjects() {
      projectGrid.innerHTML = '';
      
      const filteredProjects = projects.filter(project => {
        const matchesFilter = activeFilter === 'all' || project.category === activeFilter;
        const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                             project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             (project.keywords && project.keywords.some(keyword => 
                               keyword.toLowerCase().includes(searchTerm.toLowerCase())));
        return matchesFilter && matchesSearch;
      });
      
      if (filteredProjects.length === 0) {
        projectGrid.innerHTML = `
          <div class="no-results">
            <i class="fas fa-search"></i>
            <h4>No projects found</h4>
            <p>Try adjusting your search or filter criteria</p>
          </div>
        `;
        return;
      }
      
      filteredProjects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        projectCard.innerHTML = `
          <div class="project-image">
            <img src="${project.image}" alt="${project.title}">
            <div class="project-overlay">
              <div class="project-links">
                <a href="#" class="project-link view-project" data-id="${project.id}">
                  <i class="fas fa-eye"></i>
                </a>
                <a href="${project.demoLink}" class="project-link" target="_blank">
                  <i class="fas fa-external-link-alt"></i>
                </a>
                <a href="${project.codeLink}" class="project-link" target="_blank">
                  <i class="fab fa-github"></i>
                </a>
              </div>
            </div>
          </div>
          <div class="project-content">
            <span class="project-category">${project.category}</span>
            <h3 class="project-title">${project.title}</h3>
            <p class="project-description">${project.description}</p>
            <div class="project-tech">
              ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
            </div>
          </div>
        `;
        
        projectGrid.appendChild(projectCard);
      });
      
      // Add event listeners to view project buttons
      document.querySelectorAll('.view-project').forEach(button => {
        button.addEventListener('click', function(e) {
          e.preventDefault();
          const projectId = parseInt(this.getAttribute('data-id'));
          
          // Special handling for QR Code app
          if (projectId === 1) {
            openQrApp();
          } else {
            // For other projects, you can implement a regular modal
            alert(`Opening project details for project ID: ${projectId}`);
          }
        });
      });
    }
    
    // QR Code App Functions
    function openQrApp() {
      // Reset QR app state
      qrText.value = '';
      qrImgBox.classList.remove('show-img');
      selectedColor = "000000";
      
      // Reset color selection
      colorOptions.forEach(option => {
        option.classList.remove('selected');
        option.style.border = '1px solid black';
      });
      
      // Show the modal
      qrAppModal.show();
    }
    
    function generateQRCode() {
      const text = qrText.value.trim();

      if (text) {
        qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(text)}&color=${selectedColor}`;
        qrImgBox.classList.add("show-img");
        
        // Update button color to match selected color
        generateQrBtn.style.backgroundColor = `#${selectedColor}`;
        qrText.style.borderColor = `#${selectedColor}`;
      } else {
        alert("Please enter a URL or text.");
        qrImgBox.classList.remove("show-img");
      }
    }
    
    // Initialize QR Code App
    function initQrApp() {
      generateQrBtn.addEventListener("click", generateQRCode);
      
      colorOptions.forEach(option => {
        option.addEventListener('click', function() {
          selectedColor = this.getAttribute("data-color");

          // Update button and input border color
          generateQrBtn.style.backgroundColor = `#${selectedColor}`;
          qrText.style.borderColor = `#${selectedColor}`;

          // Reset border for all options, then highlight the selected one
          colorOptions.forEach(opt => {
            opt.classList.remove('selected');
            opt.style.border = '1px solid black';
          });
          this.classList.add('selected');
          this.style.border = '3px solid #000';

          // Regenerate QR code with new color if there's text
          if (qrText.value.trim()) {
            generateQRCode();
          }
        });
      });
    }
    
    // Filter projects
    filterButtons.forEach(button => {
      button.addEventListener('click', function() {
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
        
        // Update filter and render
        activeFilter = this.getAttribute('data-filter');
        renderProjects();
      });
    });
    
    // Search projects
    searchInput.addEventListener('input', function() {
      searchTerm = this.value;
      renderProjects();
    });
    
    // Initial render
    renderProjects();
    initQrApp();