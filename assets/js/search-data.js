// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-projects",
          title: "Projects",
          description: "A brief run-through of the major projects I have worked on",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-repositories",
          title: "Repositories",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-graduated-in-mechanical-engineering-from-iit-goa",
          title: 'Graduated in Mechanical Engineering from IIT Goa',
          description: "",
          section: "News",},{id: "news-joined-thermax-limited-as-a-graduate-engineer-trainee",
          title: 'Joined Thermax Limited as a Graduate Engineer Trainee',
          description: "",
          section: "News",},{id: "news-moved-to-innovation-function-of-heating-department-thermax-limited",
          title: 'Moved to Innovation function of Heating department, Thermax Limited',
          description: "",
          section: "News",},{id: "news-moved-to-innovation-function-of-enviro-department-thermax-limited",
          title: 'Moved to Innovation function of Enviro department, Thermax Limited',
          description: "",
          section: "News",},{id: "news-joined-tu-munich-for-ms-cse",
          title: 'Joined TU Munich for MS CSE',
          description: "",
          section: "News",},{id: "news-started-research-assistant-position-at-the-tum-school-of-engineering-and-design",
          title: 'Started Research Assistant position at the TUM School of Engineering and Design.',
          description: "",
          section: "News",},{id: "news-started-tum-data-innovation-lab-project-in-collaboration-with-dlr",
          title: 'Started TUM Data Innovation Lab Project in collaboration with DLR.',
          description: "",
          section: "News",},{id: "projects-vision-language-models-for-vegetation-analysis",
          title: 'Vision–Language Models for Vegetation Analysis',
          description: "TUM Data Innovation Lab project with DLR on adapting instruction-tuned vision–language models to vegetation analysis in aerial imagery",
          section: "Projects",handler: () => {
              window.location.href = "/projects/10_vlm_vegetation/";
            },},{id: "projects-deep-learning-framework-in-c",
          title: 'Deep Learning Framework in C++',
          description: "PyTorch-inspired deep learning framework implemented from scratch using standard C++",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_dl_cpp/";
            },},{id: "projects-genetic-algorithm-for-cfd-geometry-optimization",
          title: 'Genetic Algorithm for CFD Geometry Optimization',
          description: "Evolutionary optimization of CFD geometries using simulation-based drag evaluation",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_ga_cfd/";
            },},{id: "projects-turbulent-combustion-modeling-using-deep-learning",
          title: 'Turbulent Combustion Modeling Using Deep Learning',
          description: "Artificial Neural Network to model CH₄/H₂ bluff-body turbulent combustion",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_turbulent_combustion_dl/";
            },},{id: "projects-smart-boiler-control",
          title: 'Smart Boiler Control',
          description: "Using Machine Learning and Predictive Modeling for pressure and water-level control",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_smart_boiler_control/";
            },},{id: "projects-neural-network-from-scratch-in-python",
          title: 'Neural Network from Scratch in Python',
          description: "Implementation and training of a neural network from first principles without deep learning frameworks",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_nn_python/";
            },},{id: "projects-minicea",
          title: 'MiniCEA',
          description: "Thermochemical calculator to calculate Adiabatic Flame Temperature and Heat of Reaction for various fuels",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_minicea/";
            },},{id: "projects-fmae-fkdc-2021",
          title: 'FMAE-FKDC 2021',
          description: "Go-Kart Design Challenge",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_goKart_design/";
            },},{id: "projects-steel-microstructure-analysis-and-machine-learning",
          title: 'Steel Microstructure Analysis and Machine Learning',
          description: "Research Software for Steel Microstructure Analysis",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_steel_microstructure/";
            },},{id: "projects-transolver-transformer-solver-for-pdes",
          title: 'Transolver: Transformer Solver for PDEs',
          description: "Seminar presentation on Transolver, a fast Transformer-based neural PDE solver for general geometries (ICML 2024)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_transolver/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%61%6E%6D%6F%6C%64%65%65%70%31%32%36%38@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/anmoldeepsingh04", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/anmoldeepsingh04", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
