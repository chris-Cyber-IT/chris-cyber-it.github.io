// PROJECT INFORMATION

const projects = {

    perfume: {

        title: "Perfume Shop Automation",

        status: "In Progress",

        icon: "⚙️",

        overview: `
        This project focuses on developing an automated
        system to help a perfume business manage inventory,
        customer orders and repetitive business operations.
        `,

        problem: `
        Managing stock manually can lead to inaccurate
        records, missed orders, delayed notifications
        and unnecessary repetitive work.
        `,

        solution: `
        I am developing an automated workflow using n8n
        and Google Sheets to manage product information,
        process orders and improve inventory management.
        `,

        technologies: [
            "n8n",
            "Google Sheets",
            "Webhooks",
            "Conditional Logic"
        ],

        features: [
            "Inventory management",
            "Automated stock updates",
            "Low-stock notifications (planned)",
            "Customer order processing",
            "Payment acknowledgement (planned)",
            "Business reporting"
        ],

        challenges: `
        One challenge has been connecting different
        applications and understanding how information
        moves between them. I am also working on
        integrating notifications into the workflow.
        `,

        lessons: `
        Through this project, I have gained practical
        experience in workflow automation, conditional
        logic, spreadsheet integration and understanding
        how technology can improve business operations.
        `,

        gallery: [],

        video: ""

    },

    portfolio: {

        title: "Personal Portfolio Website",

        status: "In Progress",

        icon: "💻",

        overview: `
        This personal portfolio website is designed
        to showcase my technical abilities, document
        my learning journey and present my projects
        to potential employers and collaborators.
        `,

        problem: `
        I wanted a central platform where people
        could explore my technical skills, personal
        development and practical projects in one place.
        `,

        solution: `
        I am building an interactive portfolio using
        HTML, CSS and JavaScript that can grow alongside
        my knowledge and professional experience.
        `,

        technologies: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "Visual Studio Code"
        ],

        features: [
            "Interactive particle background",
            "Animated terminal",
            "Expandable skill cards",
            "Project filtering system",
            "Project preview windows",
            "Reusable project details page",
            "Admin dashboard (planned)"
        ],

        challenges: `
        One challenge has been understanding how
        HTML, CSS and JavaScript work together to
        create a functional and interactive website.
        `,

        lessons: `
        I am learning how to structure webpages,
        design responsive layouts, create animations
        and use JavaScript to control website behaviour.
        `,

        gallery: [
    "images/portfolio-home.png"
],

        video: ""

    }

};

// GET THE SELECTED PROJECT ID

const parameters =
    new URLSearchParams(window.location.search);

const projectId = parameters.get("id");

// FIND THE SELECTED PROJECT

const selectedProject =
    Object.hasOwn(projects, projectId)
        ? projects[projectId]
        : null;

// DISPLAY PROJECT INFORMATION

if (selectedProject) {

    document.title =
        selectedProject.title + " | Okine Christopher";

    document.getElementById("project-title")
        .textContent = selectedProject.title;

    document.getElementById("project-status")
        .textContent = selectedProject.status;

    document.getElementById("project-banner")
        .textContent = selectedProject.icon;

    document.getElementById("project-overview")
        .textContent = selectedProject.overview;

    document.getElementById("project-problem")
        .textContent = selectedProject.problem;

    document.getElementById("project-solution")
        .textContent = selectedProject.solution;

    document.getElementById("project-challenges")
        .textContent = selectedProject.challenges;

    document.getElementById("project-lessons")
        .textContent = selectedProject.lessons;

    // DISPLAY TECHNOLOGIES

    const technologies =
        document.getElementById("project-technologies");

    selectedProject.technologies.forEach((technology) => {

        const badge = document.createElement("span");

        badge.textContent = technology;

        technologies.appendChild(badge);

    });

    // DISPLAY PROJECT FEATURES

    const features =
        document.getElementById("project-features");

    selectedProject.features.forEach((feature) => {

        const item = document.createElement("li");

        item.textContent = feature;

        features.appendChild(item);

    });

    // DISPLAY PROJECT SCREENSHOTS

    const gallery =
        document.getElementById("project-gallery");

    if (selectedProject.gallery.length > 0) {

        selectedProject.gallery.forEach((image, index) => {

            const photo = document.createElement("img");

            photo.src = image;

            photo.alt =
                selectedProject.title + " screenshot " +
                (index + 1);

            gallery.appendChild(photo);

        });

    } else {

        gallery.textContent =
            "Project screenshots coming soon.";

    }

    // DISPLAY PROJECT VIDEO

    const demo =
        document.getElementById("project-demo");

    if (selectedProject.video) {

        const video = document.createElement("video");

        video.src = selectedProject.video;

        video.controls = true;

        demo.appendChild(video);

    } else {

        demo.textContent =
            "Project demonstration coming soon.";

    }

} else {

    document.getElementById("project-title")
        .textContent = "Project Not Found";

    document.querySelector(".project-information")
        .hidden = true;

    document.getElementById("project-banner")
        .style.display = "none";

    document.getElementById("project-status")
        .style.display = "none";

}