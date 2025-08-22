function SendMail(event) {
    event.preventDefault(); 
    const params = {
        from_name: document.getElementById("name").value.trim(),
        email_id: document.getElementById("email").value.trim(),
        message: document.getElementById("message").value.trim(),
    };

    emailjs.send("service_tuapz7d", "template_rla689z", params)
        .then(function(response) {
            alert("Success! Your email has been sent.");
            document.getElementById("contactForm").reset(); 
        })
        .catch(function(error) {
            alert("Failed to send email. Please try again.");
            console.error("EmailJS error:", error);
        });
}
document.getElementById("contactForm").addEventListener("submit", SendMail);
const scrollToTopBtn = document.getElementById('scrollToTop');
window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add('show');
    } else {
        scrollToTopBtn.classList.remove('show');
    }
});
scrollToTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(event) {
        event.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});
const sections = document.querySelectorAll('div[id]');
const navLinks = document.querySelectorAll('.nav');
window.addEventListener('scroll', function() {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120; 
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
    const links = navLinks.querySelectorAll('.nav');
    links.forEach(link => {
        link.onclick = () => navLinks.classList.remove('active');
    });
}

const certificates = [
    {
        src: "./images/wed-devops-certificate.jpg",
        title: "Web Development",
        description: `The Complete 2024 Web Development Bootcamp Udemy
Instructor: Dr. Angela Yu
Completion Date: December 8, 2024

Successfully completed a comprehensive full-stack web development course covering both front-end and back-end technologies. Key areas of focus included:

Front-End: HTML5, CSS3, JavaScript, Bootstrap, and React

Back-End: Node.js, Express.js, MongoDB, and RESTful APIs

Hands-on Projects: Designed and deployed multiple dynamic, responsive web applications

This certification reflects my strong foundation in modern web development practices and readiness to build real-world full-stack solutions.`
    },
    {
        src: "./images/internship.jpg",
        title: "Web Development Internship Intrainz",
        description: `Completed a 2-month internship at Intrainz, gaining practical experience in front-end and full-stack web development.

Key Projects:
- Calculator Website: Developed a fully functional calculator using HTML, CSS, and JavaScript.
- Validation Form: Designed and implemented a dynamic form with real-world validation logic.

Highlights:
- Gained hands-on experience with modern web development tools and practices.
- Awarded Internship Completion Certificate, Industrial Certification, and a Letter of Recommendation.
- Improved skills in UI/UX design, debugging, and collaborative development.

This internship strengthened my foundation in building responsive, user-friendly web applications.`
    },
    {
        src: "./images/cisco.jpg",
        title: "Python Essentials Cisco Networking Academy",
        description: `Completed the Python Essentials course offered by Cisco NetAcad, gaining a strong foundation in core Python programming concepts.
Topics Covered:
- Variables and Data Types
- Control Flow and Looping Constructs
- Functions and Modular Programming
- Object-Oriented Programming Principles

This certification has strengthened my problem-solving skills and laid a solid base for future work in AI, Machine Learning, and Web Development.`
    },
    {
        src: "./images/industrial certificate.jpg",
        title: "Web Development Internship Intrainz",
        description: `Successfully completed a 2-month internship at Intrainz, gaining hands-on experience in web development and enhancing both technical and professional skills.

Projects Accomplished:
- Minor Project: Developed a fully functional calculator website.
- Major Project: Designed and implemented a robust validation form for real-world applications.

Key Highlights:
- Gained expertise in modern web development technologies and practices.
- Earned an Internship Completion Certificate and an Industrial Program Certificate, recognizing participation in an intensive, industry-aligned training.
- Received a Letter of Recommendation for dedication and contributions.
- Strengthened skills in problem-solving, UI/UX design, and real-world project execution.

This internship and the accompanying industrial training have been transformative in preparing for real-world challenges and professional opportunities.`
    },
    {
        src: "./images/virtual intenship.jpg",
        title: "Android Developer Internship Indian Edu Program with Google",
        description: `Completed a 10-week virtual internship as an Android Developer (September - June 2024), supported by the Indian Edu Program in collaboration with Google for Developers and certified by AICTE.
Key Highlights:
- Gained hands-on experience in designing, developing, and optimizing Android applications.
- Enhanced technical skills in mobile app development and Android architecture.
- Participated in a nationally recognized program focused on skill development and innovation.

This internship strengthened my passion for technology and prepared me to build impactful, real-world mobile solutions.`
    },
    {
        src: "./images/Workshop.jpg",
        title: "Generative AI Skill Workshop",
        description: `Successfully completed a Generative AI (GenAI) Skill Workshop led by Mr. Ram Koushik. The workshop combined theoretical concepts with hands-on implementation in a hybrid format.

Workshop Format:
- 2-day offline + 3-day online sessions, structured to be interactive and beginner-friendly.

Key Topics Covered:
- Fundamentals of Machine Learning and Deep Learning.
- Introduction to Large Language Models (LLMs) and Transformers.
- Understanding the working of tools like ChatGPT.

Hands-on Experience:
- Built a custom GPT using Ollama.
- Developed and integrated personalized chat models into websites via APIs.

This workshop provided both foundational knowledge and practical skills, empowering me to build real-world GenAI applications.`
    },
    {
    src: "./images/AI-ML.jpg",
    title: "Certified AI Engineering Masterclass: From Zero to AI Hero",
    description: `I completed the Certified AI Engineering Masterclass: From Zero to AI Hero on Udemy. The course was taught by Vivian Aranha and Jet Drag Academy. It took me through basic AI concepts and advanced applications.

Key Learning Outcomes:
- I have a strong understanding of AI and Machine Learning fundamentals.
- I gained practical experience in training, evaluating, and deploying ML models.
- I learned about Deep Learning architectures and how they are used in real life.
- I acquired skills in Natural Language Processing (NLP), Computer Vision, and Generative AI.
- I explored model optimization, deployment strategies, and best practices in AI engineering.

Duration:
- The course lasted for 31 hours of structured learning and hands-on projects.

This certification gives me the knowledge and practical skills in AI engineering to build intelligent applications from scratch.`
    },
    {
        src :"./images/White Belt.jpg",
        title : "Lean Six Sigma White belt Certified"
    },
    {
    src: "./images/python-deeplearning.jpg",
    title: "Certified Python for Deep Learning Basics",
    description: `I completed the Certified Python for Deep Learning Basics course. It focused on providing a strong foundation in Python programming for AI and deep learning.

Key Learning Outcomes:
- Reviewed Python basics, highlighting AI and ML use cases.
- Used key libraries like NumPy, Pandas, and Matplotlib.
- Learned the basics of TensorFlow and PyTorch for deep learning.
- Understood how to preprocess datasets and set up pipelines for neural networks.
- Built simple deep learning models for image and text data.

This certification improved my Python skills and prepared me for more advanced deep learning projects.`
    }

];


document.querySelectorAll('.certification-card').forEach((card, index) => {
    card.addEventListener('click', () => {
        document.getElementById('modalImage').src = certificates[index].src;
        document.getElementById('modalDescription').innerHTML =
            `<h3>${certificates[index].title}</h3><p>${certificates[index].description}</p>`;
        document.getElementById('certificateModal').style.display = 'flex';
    });
});


function closeModal(event) {
    event.stopPropagation();
    document.getElementById('certificateModal').style.display = 'none';
}

function overlayClose(event) {
    const modal = document.getElementById('certificateModal');
    if (modal && !modal.contains(event.target)) {
        modal.style.display = 'none';
    }
}

document.getElementById('certificateModal').addEventListener('click', overlayClose);

document.addEventListener('keydown', function(e) {
    if (e.key === "Escape") {
        document.getElementById('certificateModal').style.display = 'none';
    }
});
