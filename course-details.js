/* =====================================================
   COURSE DETAILS DATA   (key = course id from script.js)

   overview : [ 'paragraph', ... ]
   why      : [ 'text' | { icon, text } ]    -> "Why This Course"
   topics   : [ 'text', ... ]                -> numbered list (Expert)
   modules  : [ { title, points:[...] } ]    -> module cards (Professional / Master)
   master   : [ 'text', ... ]                -> "Skills You Will Master"
   careers  : [ 'text' | { icon, text } ]    -> "Career Outcomes"
   enroll   : [ 'text' | { icon, text } ]    -> "Who Should Enroll"

   Plain text is enough: the icon is picked automatically from the words.
   To force an icon use { icon: 'plane', text: '...' }.
   icons: pen gear layers check users bolt trend wrench bot book briefcase
          shield building monitor cap chip brain plane code network pentool
          target camera plug bulb cloud calendar chart flask battery
   Any section you leave out is hidden on the page.
   ===================================================== */

const COURSE_DETAILS = {

  /* ---------- e1 : Expert in AI-Aided Mechanical Drafting using AutoCAD ---------- */
  e1: {
    overview: [
      'This program builds job-ready mechanical drafting skills in AutoCAD and adds AI-assisted tools on top, so you draw faster, make fewer errors and work to industry dimensioning standards.',
      'From interface setup to parametric constraints, dynamic blocks, BOM generation and automated drawing templates, every module ends with hands-on drafting practice and real-time industry projects.'
    ],

    why: [
      'Produce precise 2D mechanical drawings with correct dimensioning and annotation',
      'Apply parametric constraints and rule-based design to cut rework',
      'Automate repetitive drafting with dynamic blocks, templates and AI-assisted tools',
      'Generate layered drawings, dimensions and BOMs faster with smart workflows',
      'Catch drawing errors early with design-optimization and error-detection techniques',
      'Understand generative design concepts and where AI fits in a CAD workflow',
      'Build a portfolio through real-time industry-style projects'
    ],

    topics: [
      'AutoCAD Mechanical Interface & Smart Workspace Setup',
      'AI in CAD: Concepts, Tools & Industry Applications',
      'Intelligent Sketching & Precision Drafting',
      'Parametric Constraints & Rule-Based Design',
      'Mechanical Component Design & Annotation',
      'Dynamic Blocks & Design Automation',
      'AI-Assisted Layering, Dimensioning & BOM Generation',
      'Design Optimization & Error Detection',
      'Automated Drawing Generation & Templates',
      'Introduction to Generative Design Concepts',
      'Integration with AI Tools for Workflow Enhancement',
      'Real-Time Industry Projects'
    ],

    master: [
      'Create accurate mechanical drawings in AutoCAD',
      'Apply dimensioning and GD&T basics correctly',
      'Use parametric constraints and dynamic blocks',
      'Automate drawing generation with templates',
      'Generate BOMs and documentation faster',
      'Check and optimize designs with AI-aided tools'
    ],

    careers: [
      'Mechanical Drafter',
      'CAD Designer – Mechanical',
      'Design Engineer Trainee',
      'Drawing & Documentation Engineer',
      'CAD Automation Associate'
    ],

    enroll: [
      'Mechanical, production and automobile engineering students',
      'Diploma holders and ITI-trained draftsmen',
      'Working CAD operators who want AI-aided speed',
      'Fabrication and manufacturing professionals',
      'Freshers looking for a core design job'
    ]
  },

  /* ---------- e2 : Expert in AI-Aided Architectural Drafting using AutoCAD ---------- */
  e2: {
    overview: [
      'This program is designed to transform traditional civil and architectural drafting skills into future-ready, AI-powered capabilities. By integrating AutoCAD with intelligent tools, automation, and smart workflows, learners move beyond manual drafting to delivering accurate, efficient, and industry-compliant designs.',
      'The course emphasizes real-world project applications including plans, elevations, and documentation, enabling you to improve productivity, reduce errors, and meet modern construction and design standards.'
    ],

    why: [
      { icon: 'pen', text: 'Create intelligent 2D architectural and civil drawings using AI-assisted drafting' },
      { icon: 'gear', text: 'Automate repetitive drafting tasks with parametric and rule-based techniques' },
      { icon: 'layers', text: 'Develop accurate plans, sections, and elevations aligned with industry standards' },
      { icon: 'check', text: 'Improve drawing quality with smart validation and error detection' },
      { icon: 'users', text: 'Manage large projects efficiently using collaboration and referencing tools' },
      { icon: 'bolt', text: 'Accelerate drafting workflows using AI-powered features' },
      { icon: 'trend', text: 'Enhance productivity in real-world architectural and civil projects' }
    ],

    topics: [
      'Introduction to CAD for Civil & Architecture',
      'Precision Drawing Tools for Architectural Geometry',
      'Modify Tools for Plan Development',
      'Layer Management and CAD Standards',
      'Architectural Elements Creation (Walls, Doors, Windows)',
      'Blocks, Attributes, and Symbol Libraries',
      'Annotation and Drawing Documentation',
      'Parametric and Constraint-Based Drafting',
      'External References and Project Coordination',
      'Layouts, Viewports, and Sheet Preparation',
      'Plotting and Publishing Drawings',
      '2D Civil Drafting (Plans, Sections, Elevations)',
      'Introduction to 3D Modeling for Architecture',
      'Data Extraction, Schedules, and Tables',
      'Templates, Standards, and Project Setup',
      'Automation, AI Tools, and Productivity Enhancement'
    ],

    master: [
      { icon: 'pen', text: 'Create precise architectural and civil drawings using AutoCAD' },
      { icon: 'bolt', text: 'Apply AI-assisted tools to improve drafting speed and accuracy' },
      { icon: 'building', text: 'Develop professional plans, sections, and elevations' },
      { icon: 'gear', text: 'Automate repetitive drafting workflows' },
      { icon: 'briefcase', text: 'Manage large-scale drawing projects efficiently' },
      { icon: 'shield', text: 'Ensure compliance with CAD standards and documentation practices' }
    ],

    careers: [
      { icon: 'building', text: 'CAD Designer Civil' },
      { icon: 'layers', text: 'Architectural Drafting Engineer' },
      { icon: 'monitor', text: 'AutoCAD Design Specialist' },
      { icon: 'gear', text: 'CAD Automation Professional' },
      { icon: 'brain', text: 'AI-Assisted Drafting Specialist' }
    ],

    enroll: [
      { icon: 'cap', text: 'Civil engineering students' },
      { icon: 'pen', text: 'Architecture students and aspiring designers' },
      { icon: 'monitor', text: 'CAD professionals looking to upgrade skills' },
      { icon: 'wrench', text: 'Site engineers and construction professionals' },
      { icon: 'chip', text: 'Professionals transitioning to AI-driven drafting and design' }
    ]
  },

  /* ---------- e3 : Expert in AI-Aided Electrical Drafting using AutoCAD ---------- */
  e3: {
    overview: [
      'Learn to draw and document electrical designs in AutoCAD Electrical, from schematics and symbol libraries to wire numbering, panel layouts and PLC I/O mapping, with AI tools handling the repetitive work.',
      'The course follows real control-panel and wiring workflows, so you finish with reports, terminal schedules and publish-ready drawings, not just isolated commands.'
    ],

    why: [
      'Create standards-based electrical schematics and control circuits',
      'Manage symbols, wire numbers and cross-references automatically',
      'Design panel layouts and terminal wiring with fewer mistakes',
      'Map PLC inputs and outputs and document them clearly',
      'Generate BOMs, wire lists and terminal reports with one click',
      'Catch errors early with cross-referencing and error-checking tools',
      'Speed up documentation with templates and AI-assisted customization'
    ],

    topics: [
      'Introduction to AutoCAD Electrical & AI in Electrical Design',
      'Project Setup and Configuration',
      'Schematic Drawing Fundamentals',
      'Electrical Symbols and Component Libraries',
      'Wire Numbering and Circuit Identification',
      'Circuit Design and Control Logic',
      'Editing and Modification Tools for Electrical Drawings',
      'Cross-Referencing and Error Checking',
      'Panel Layout Design',
      'Terminal Management and Wiring',
      'PLC Integration and I/O Mapping',
      'Reports and Documentation Generation',
      'Annotation and Electrical Documentation Standards',
      'Layouts, Plotting, and Publishing',
      'Automation, AI Tools, and Customization',
      'Data Management, Templates, and Standards',
      'Performance Optimization and Best Practices'
    ],

    master: [
      'Draw electrical schematics in AutoCAD Electrical',
      'Number wires and identify circuits correctly',
      'Design panel layouts and terminal wiring',
      'Map PLC I/O for control systems',
      'Generate electrical reports automatically',
      'Plot and publish drawings to standard'
    ],

    careers: [
      'Electrical Drafter',
      'Control Panel Design Engineer',
      'Electrical CAD Engineer',
      'PLC Documentation Associate',
      'Electrical Design Trainee'
    ],

    enroll: [
      'Electrical and electronics engineering students',
      'EEE diploma holders',
      'Panel builders and electrical contractors',
      'Maintenance and automation technicians',
      'Draftsmen moving from manual to electrical CAD'
    ]
  },

  /* ---------- e4 : Expert in AI-Aided Product Design using CATIA ---------- */
  e4: {
    overview: [
      'Master product design in CATIA, covering sketching, solid and surface modeling, assemblies, drafting and sheet metal, while AI-assisted workflows help you optimize designs and cut iteration time.',
      'You work through the Sketcher, Part Design, Generative Shape Design, Assembly and Drafting workbenches and finish with a quality-checked, fully documented product model.'
    ],

    why: [
      'Build robust parametric parts from clean 2D sketches',
      'Model complex shapes with Generative Shape Design surfaces',
      'Assemble products and manage product structure confidently',
      'Create manufacturing-ready drawings with GD&T and annotations',
      'Design sheet metal parts and understand kinematics basics',
      'Exchange data with other CAD systems without losing quality',
      'Use AI-assisted workflows for design optimization'
    ],

    topics: [
      'Introduction to CATIA & AI in Product Design',
      'Sketcher Workbench – 2D Profile Creation',
      'Part Design – Solid Modeling Fundamentals',
      'Advanced Part Modeling Techniques',
      'Surface Design (Generative Shape Design)',
      'Assembly Design Workbench',
      'Drafting Workbench – 2D Drawing Creation',
      'Annotation, GD&T, and Standards',
      'Sheet Metal Design',
      'Assembly Simulation and Kinematics (Introduction)',
      'Data Management and Product Structure',
      'Automation and AI Tools in CATIA',
      'Rendering and Visualization',
      'Data Exchange and Interoperability',
      'Templates, Standards, and Customization',
      'Design Optimization and AI-Assisted Workflows',
      'Quality Check, Error Control, and Best Practices'
    ],

    master: [
      'Parametric part and surface modeling in CATIA',
      'Assembly design and product structure',
      '2D drafting and GD&T annotation',
      'Sheet metal design',
      'Data exchange and interoperability',
      'Design optimization with AI-assisted workflows'
    ],

    careers: [
      'CATIA Design Engineer',
      'Product Design Engineer',
      'Surface Modeling Engineer',
      'Automotive Design Engineer',
      'Mechanical CAD Engineer'
    ],

    enroll: [
      'Mechanical, automobile and aerospace students',
      'Design engineers moving to CATIA',
      'SOLIDWORKS or Creo users adding CATIA',
      'Product and tooling designers',
      'Freshers targeting automotive and aerospace design roles'
    ]
  },

  /* ---------- e5 : Expert in AI-Aided Simulation & Validation using ANSYS ---------- */
  e5: {
    overview: [
      'Learn the complete simulation workflow in ANSYS: geometry cleanup, meshing, material data, loading, solving and result interpretation across structural, thermal and basic fluid problems.',
      'AI-assisted setup and post-processing help you move faster, but the focus stays on engineering judgment: checking mesh quality, validating results and explaining what the numbers mean.'
    ],

    why: [
      'Run static, modal, harmonic and transient structural analyses',
      'Prepare clean geometry and quality meshes that solve reliably',
      'Perform steady-state and transient thermal studies',
      'Get introduced to Fluent for fluid flow analysis',
      'Handle contact and nonlinear problems with confidence',
      'Validate and verify results before trusting them',
      'Automate repeated studies with parametric setups'
    ],

    topics: [
      'Introduction to Engineering Simulation & ANSYS Platform',
      'Geometry Import, Creation, and Preparation',
      'Meshing Techniques and Quality Control',
      'Material Modeling and Engineering Data',
      'Static Structural Analysis',
      'Modal and Harmonic Analysis',
      'Transient Structural Analysis',
      'Thermal Analysis (Steady-State & Transient)',
      'Fluid Flow Analysis using Fluent',
      'Contact Analysis and Nonlinear Simulation',
      'Parametric Modeling and Design Studies',
      'Validation and Verification Techniques',
      'Post-Processing and Result Interpretation',
      'Automation and Customization in ANSYS',
      'Data Management and Project Organization',
      'Multi-Physics and Advanced Simulation Workflows',
      'Best Practices, Troubleshooting, and Performance Optimization'
    ],

    master: [
      'Prepare geometry and mesh for analysis',
      'Run structural and thermal simulations',
      'Define materials, contacts and boundary conditions',
      'Interpret and validate results',
      'Set up parametric design studies',
      'Document and report simulation findings'
    ],

    careers: [
      'CAE Analyst',
      'FEA Engineer',
      'Simulation Engineer Trainee',
      'Design Validation Engineer',
      'Structural Analysis Engineer'
    ],

    enroll: [
      'Mechanical, aerospace and civil engineering students',
      'M.E. / M.Tech scholars working on FEA projects',
      'Design engineers who want to validate their own models',
      'Professionals moving from design into analysis',
      'Anyone aiming for a CAE career'
    ]
  },

  /* ---------- e6 : Expert in AI-Aided Product Design using SOLIDWORKS ---------- */
  e6: {
    overview: [
      'Learn SOLIDWORKS from sketching and part modeling to sheet metal, weldments, assemblies and drawings, with AI tools that speed up feature creation and design checks.',
      'You build configurable, manufacturable models, run basic motion studies and finish with detailed drawings that follow GD&T and engineering standards.'
    ],

    why: [
      'Model parts with basic and advanced features',
      'Create surface, sheet metal and weldment designs',
      'Build assemblies and test them with motion studies',
      'Produce detailed drawings with GD&T and standards',
      'Use configurations and design tables to manage variants',
      'Render and present designs professionally',
      'Automate routine tasks with AI-assisted tools'
    ],

    topics: [
      'Introduction to SOLIDWORKS & AI in Product Design',
      'Sketching – 2D Profile Creation',
      'Part Modeling – Basic Features',
      'Advanced Part Modeling Techniques',
      'Surface Modeling',
      'Sheet Metal Design',
      'Weldments and Structural Design',
      'Assembly Modeling',
      'Motion Study and Basic Simulation',
      'Drawing and Detailing',
      'GD&T and Engineering Standards',
      'Configurations and Design Tables',
      'Rendering and Visualization',
      'Data Management and Collaboration',
      'Automation and AI Tools',
      'Data Exchange and Interoperability',
      'Best Practices, Validation, and Optimization'
    ],

    master: [
      'Part and assembly modeling',
      'Sheet metal and weldment design',
      'Engineering drawings with GD&T',
      'Configurations and design tables',
      'Motion study and basic simulation',
      'Rendering and visualization'
    ],

    careers: [
      'Mechanical Design Engineer',
      'SOLIDWORKS Designer',
      'Product Design Engineer',
      'Sheet Metal Design Engineer',
      'Tool & Fixture Designer'
    ],

    enroll: [
      'Mechanical, mechatronics and production students',
      'Diploma holders entering design',
      'Fabrication, tooling and fixture designers',
      'Entrepreneurs designing their own products',
      'Makers moving to professional CAD'
    ]
  },

  /* ---------- e7 : Expert in AI-Aided BIM & Digital Construction using Revit Architecture ---------- */
  e7: {
    overview: [
      'Learn BIM with Revit Architecture, from walls, floors, roofs and stairs to families, schedules and construction documentation, with AI-aided workflows that cut modeling time.',
      'You learn to produce views, sections and sheets from a single model and to collaborate through worksharing the way real project teams do.'
    ],

    why: [
      'Build intelligent architectural models, not just drawings',
      'Create parametric families and custom components',
      'Generate plans, sections, elevations and schedules automatically',
      'Plan rooms, areas and spaces accurately',
      'Collaborate with worksharing and coordinate models',
      'Visualize and render directly from the model',
      'Prepare complete sheet sets for construction documentation'
    ],

    topics: [
      'Introduction to BIM, Revit Architecture & AI Integration',
      'Project Setup and Architectural Configuration',
      'Basic Architectural Modeling – Walls and Openings',
      'Doors, Windows, and Components',
      'Floors, Roofs, and Ceilings',
      'Stairs, Ramps, and Railings',
      'Advanced Architectural Modeling',
      'Families and Parametric Design',
      'Annotation and Documentation Tools',
      'Views, Sections, and Architectural Detailing',
      'Schedules and Quantity Takeoff',
      'Room, Area, and Space Planning',
      'Worksharing and BIM Collaboration',
      'Model Coordination and Clash Detection (Architectural Scope)',
      'Visualization and Rendering in Revit',
      'Documentation, Layouts, and Sheet Management',
      'Templates, Standards, and Best Practices'
    ],

    master: [
      'Model architectural elements in Revit',
      'Create and edit parametric families',
      'Produce plans, sections and elevations',
      'Extract schedules and quantities',
      'Work in a shared BIM environment',
      'Prepare construction documentation sets'
    ],

    careers: [
      'BIM Modeler',
      'Revit Technician',
      'Architectural BIM Coordinator',
      'BIM Documentation Specialist',
      'Architectural Assistant (BIM)'
    ],

    enroll: [
      'Architecture and civil engineering students',
      'Architects shifting from AutoCAD to BIM',
      'Interior and design professionals',
      'Site engineers and quantity surveyors',
      'Draftsmen upgrading to BIM'
    ]
  },

  /* ---------- e8 : Expert in AI-Aided Visualization & Rendering using 3ds Max ---------- */
  e8: {
    overview: [
      'Learn 3ds Max for architectural and product visualization: modeling, materials, lighting, cameras and rendering, using AI-accelerated tools for faster, cleaner results.',
      'The course covers editable poly and spline modeling, scene optimization, animation basics and advanced rendering workflows, ending with finished visualization projects.'
    ],

    why: [
      'Model scenes with editable poly, splines and modifiers',
      'Author realistic materials and textures',
      'Light scenes and compose cameras like a visualizer',
      'Choose and tune the right rendering engine',
      'Optimize heavy scenes for speed and stability',
      'Add animation basics and post-processing polish',
      'Follow separate workflows for architecture and product visuals'
    ],

    topics: [
      'Introduction to 3ds Max & AI in Visualization',
      'Object Creation and Scene Setup',
      'Editable Poly Modeling',
      'Modifier Stack and Parametric Modeling',
      'Splines and Shape Modeling',
      'Materials and Textures',
      'Lighting Techniques',
      'Cameras and Composition',
      'Rendering Engines and Settings',
      'Scene Optimization and Performance',
      'Animation Basics',
      'Advanced Rendering and Post-Processing',
      'Architectural Visualization Workflow',
      'Product Visualization Workflow',
      'Data Exchange and Interoperability',
      'Automation and AI Tools in 3ds Max',
      'Best Practices and Quality Control'
    ],

    master: [
      'Model and set up scenes in 3ds Max',
      'Create realistic materials and textures',
      'Light and compose professional shots',
      'Render with production-ready settings',
      'Optimize scenes for performance',
      'Deliver architectural and product visuals'
    ],

    careers: [
      '3D Visualizer',
      'Architectural Visualization Artist',
      'Product Visualization Artist',
      '3D Modeler',
      'Freelance Rendering Artist'
    ],

    enroll: [
      'Architecture, interior and design students',
      'Civil and mechanical students interested in visuals',
      'Designers who outsource renders today',
      'Freelancers and studio artists',
      'Beginners who want a visualization career'
    ]
  },

  /* ---------- e9 : Expert in Cloud-Based Structural Design using STAAD.Pro ---------- */
  e9: {
    overview: [
      'Analyze and design steel and concrete structures in STAAD.Pro, from model creation and load cases to code-based design, foundations and reports, on a cloud-connected workflow.',
      'You learn to define supports, sections and load combinations correctly, read results with confidence and document the design for review.'
    ],

    why: [
      'Model structures with correct sections, materials and supports',
      'Define load cases and combinations properly',
      'Read bending moment, shear and deflection results with confidence',
      'Design steel and concrete members and foundations',
      'Handle plates, surfaces and advanced structural analysis',
      'Generate reports and share work through cloud collaboration',
      'Exchange models with other structural and civil tools'
    ],

    topics: [
      'Introduction to Structural Analysis & STAAD.Pro Environment',
      'Structural Modeling Fundamentals',
      'Material Properties and Section Definition',
      'Supports and Boundary Conditions',
      'Load Definition and Load Cases',
      'Structural Analysis and Solver Settings',
      'Post-Processing and Results Interpretation',
      'Steel Structure Design',
      'Concrete Structure Design',
      'Plate and Surface Analysis',
      'Advanced Structural Analysis',
      'Foundation Modeling and Design',
      'Cloud Integration and Collaboration',
      'Report Generation and Documentation',
      'Interoperability and Data Exchange',
      'Automation and Customization',
      'Best Practices, Validation, and Optimization'
    ],

    master: [
      'Build structural models in STAAD.Pro',
      'Apply loads and load combinations',
      'Run analysis and interpret results',
      'Design steel and concrete members',
      'Model and design foundations',
      'Prepare design reports'
    ],

    careers: [
      'Structural Design Engineer',
      'STAAD.Pro Engineer',
      'Structural Analyst',
      'Civil Design Engineer',
      'Structural CAD Technician'
    ],

    enroll: [
      'Civil and structural engineering students',
      'Site engineers who want design skills',
      'Draftsmen and detailers',
      'Consultants and steel fabrication teams',
      'Professionals preparing for structural design roles'
    ]
  },

  /* ---------- e10 : Expert in Cloud-Based Project Portfolio Management ---------- */
  e10: {
    overview: [
      'Learn to manage a portfolio of projects on cloud PPM platforms: project setup, scheduling, resources, costs, risks, reporting and governance in one connected workspace.',
      'The course shows how to move from tracking one project to steering many, with dashboards, automation and AI features that surface problems early.'
    ],

    why: [
      'Set up projects and portfolios in a cloud platform',
      'Plan schedules, resources and budgets together',
      'Track progress and risk across multiple projects',
      'Build dashboards and reports stakeholders actually read',
      'Manage documents, contracts and team collaboration',
      'Apply governance and compliance practices',
      'Use automation and AI to flag delays early'
    ],

    topics: [
      'Introduction to PPM & Cloud Platforms',
      'System Setup and Configuration',
      'Project Creation and Setup',
      'Scheduling and Planning',
      'Resource Management',
      'Cost Management and Budgeting',
      'Risk Management',
      'Portfolio Management',
      'Progress Tracking and Monitoring',
      'Reporting and Dashboards',
      'Collaboration and Communication',
      'Document and Contract Management',
      'Integration and Interoperability',
      'Automation and AI in PPM',
      'Governance and Compliance',
      'Cloud Administration and System Management',
      'Best Practices and Optimization'
    ],

    master: [
      'Set up projects in a cloud PPM tool',
      'Plan schedules, resources and costs',
      'Track progress and risks',
      'Build dashboards and reports',
      'Manage portfolio-level priorities',
      'Apply governance and best practices'
    ],

    careers: [
      'Project Coordinator',
      'PMO Analyst',
      'Project Control Associate',
      'Portfolio Reporting Analyst',
      'Project Planner'
    ],

    enroll: [
      'Engineering and management graduates',
      'Project coordinators and planners',
      'PMO and operations teams',
      'Construction and infrastructure professionals',
      'Team leads moving into project management'
    ]
  },

  /* ---------- e11 : Expert in AI-Aided Project Planning using Microsoft Project ---------- */
  e11: {
    overview: [
      'Learn Microsoft Project from task creation and WBS to dependencies, resource leveling, baselines and earned value, with AI-assisted forecasting to keep schedules realistic.',
      'You build a complete schedule from scratch, track it against a baseline and present progress through clear views and reports.'
    ],

    why: [
      'Build a work breakdown structure and schedule from scratch',
      'Link tasks with dependencies, constraints and logic',
      'Assign and level resources and costs',
      'Set baselines and track real progress',
      'Measure performance with earned value management',
      'Create views, tables and reports for stakeholders',
      'Use automation and AI features to forecast delays'
    ],

    topics: [
      'Introduction to Project Planning & Microsoft Project',
      'Project Setup and Configuration',
      'Task Creation and Work Breakdown Structure (WBS)',
      'Task Relationships and Scheduling Logic',
      'Resource Management',
      'Cost Planning and Budgeting',
      'Baselines and Progress Tracking',
      'Earned Value Management (EVM)',
      'Advanced Scheduling Techniques',
      'Views, Tables, and Filters',
      'Reporting and Dashboards',
      'Collaboration and Cloud Integration',
      'Risk and Issue Management',
      'Automation and AI Features',
      'Data Exchange and Integration',
      'Project Optimization and Best Practices',
      'Governance, Standards, and Quality Control'
    ],

    master: [
      'Build schedules and WBS in MS Project',
      'Link tasks and manage critical path',
      'Assign and level resources',
      'Control cost and budget',
      'Track progress against baselines',
      'Report with earned value'
    ],

    careers: [
      'Project Planner',
      'Scheduler',
      'Project Coordinator',
      'Planning Engineer',
      'Project Control Executive'
    ],

    enroll: [
      'Civil, mechanical and IT engineering students',
      'Site and project engineers',
      'Project coordinators and team leads',
      'Managers who need to plan and report',
      'Freshers entering project management'
    ]
  },

  /* ---------- e12 : Expert in Cloud-Based Project Control using Primavera P6 ---------- */
  e12: {
    overview: [
      'Learn Primavera P6 on a cloud workflow: enterprise data, WBS, activities, relationships, resources, cost and baselines, to control schedules on large engineering and construction projects.',
      'You practise the full planning cycle, from creating a project to updating progress, analyzing delays and reporting, including multi-project management.'
    ],

    why: [
      'Set up enterprise data and projects correctly',
      'Build WBS and activity networks that reflect real work',
      'Run critical path scheduling and analyze float',
      'Manage resources, costs and budget control',
      'Baseline and update progress the way large projects do',
      'Handle multi-project and advanced scheduling scenarios',
      'Report with dashboards and automate with AI features'
    ],

    topics: [
      'Introduction to Project Control & Primavera P6 Cloud',
      'Enterprise Data Setup',
      'Project Creation and Initialization',
      'Work Breakdown Structure (WBS)',
      'Activity Creation and Management',
      'Relationships and Scheduling',
      'Resource Management',
      'Cost Management and Budget Control',
      'Baselines and Progress Updating',
      'Project Monitoring and Control',
      'Risk Analysis and Issue Management',
      'Reporting and Dashboards',
      'Collaboration and Cloud Workflows',
      'Advanced Scheduling and Multi-Project Management',
      'Integration and Data Exchange',
      'Automation and AI in Primavera P6',
      'Governance, Best Practices, and Optimization'
    ],

    master: [
      'Create projects and WBS in Primavera P6',
      'Build logic-driven activity schedules',
      'Manage resources and costs',
      'Set baselines and update progress',
      'Monitor and control schedule performance',
      'Report and manage multiple projects'
    ],

    careers: [
      'Planning Engineer',
      'Project Scheduler',
      'Project Control Engineer',
      'Primavera P6 Planner',
      'Construction Planner'
    ],

    enroll: [
      'Civil and construction engineering students',
      'Site engineers and planning teams',
      'Contractors and EPC professionals',
      'Project controls professionals upgrading to P6',
      'Quantity surveyors and project coordinators'
    ]
  },

  /* ---------- e13 : Expert in Cloud-Based 5D BIM & Clash Detection using Navisworks ---------- */
  e13: {
    overview: [
      'Learn model coordination in Navisworks: aggregate multidiscipline models, explore them, run clash detection and link schedule and cost data for 4D and 5D BIM.',
      'You practise real coordination workflows, from selection and search sets to clash reports, issue tracking and construction sequencing.'
    ],

    why: [
      'Combine models from different disciplines in one place',
      'Navigate and review large models smoothly',
      'Run clash detection and manage issues to resolution',
      'Link schedules to models for 4D simulation',
      'Link quantities and costs for 5D BIM',
      'Mark up and review models with the team',
      'Collaborate through cloud integration'
    ],

    topics: [
      'Introduction to Navisworks, BIM & AI in Coordination',
      'Model Aggregation and File Management',
      'Navigation and Model Exploration',
      'Selection Sets and Search Sets',
      'Clash Detection Fundamentals',
      'Clash Analysis and Issue Management',
      '4D Simulation (Time-Based Scheduling)',
      '5D BIM – Quantification and Costing',
      'Model Review and Markup Tools',
      'Rendering and Visualization',
      'Collaboration and Cloud Integration',
      'Data Management and Interoperability',
      'Automation and Customization',
      'Advanced Clash Detection and Coordination'
    ],

    master: [
      'Federate and manage multidiscipline models',
      'Run and analyze clash detection',
      'Create selection and search sets',
      'Build 4D construction simulations',
      'Link quantities and cost for 5D BIM',
      'Report coordination issues clearly'
    ],

    careers: [
      'BIM Coordinator',
      'Model Coordination Engineer',
      '4D / 5D BIM Technician',
      'Construction Coordinator',
      'BIM Analyst'
    ],

    enroll: [
      'Civil, architecture and MEP engineering students',
      'BIM modelers moving into coordination',
      'Site and project engineers',
      'Planners and quantity surveyors',
      'Construction professionals adopting digital workflows'
    ]
  },

  /* ---------- e14 : Expert in AI-Aided Concept Modeling using SketchUp ---------- */
  e14: {
    overview: [
      'Learn SketchUp for fast concept modeling: drawing tools, groups and components, materials, scenes and layouts, plus AI-aided shortcuts to explore design ideas quickly.',
      'You model architectural, interior and furniture concepts, organize them cleanly and present them with documentation and rendering integration.'
    ],

    why: [
      'Turn ideas into 3D concepts in hours, not days',
      'Organize models with groups and components',
      'Apply materials, shadows and scene setups',
      'Reuse assets from the components library and 3D Warehouse',
      'Produce layouts and documentation with SketchUp and Layout',
      'Connect to V-Ray or Enscape for quick renders',
      'Optimize models so they stay fast'
    ],

    topics: [
      'Introduction to SketchUp & AI in Concept Modeling',
      'Basic Drawing and Navigation Tools',
      '3D Modeling Fundamentals',
      'Groups, Components, and Model Organization',
      'Advanced Modeling Techniques',
      'Materials and Textures',
      'Lighting, Shadows, and Scene Setup',
      'Components Library and 3D Warehouse',
      'Layouts and Documentation (SketchUp + Layout)',
      'Rendering Integration (V-Ray / Enscape Basics)',
      'Architectural Concept Modeling Workflow',
      'Interior Concept Modeling Workflow',
      'Product and Furniture Concept Modeling',
      'Data Exchange and Interoperability',
      'Automation and AI Tools in SketchUp',
      'Model Optimization and Performance',
      'Best Practices and Quality Control'
    ],

    master: [
      'Create 3D concept models in SketchUp',
      'Organize models with groups and components',
      'Apply materials and scene setups',
      'Prepare layouts and documentation',
      'Use rendering integrations',
      'Model architecture, interiors and furniture'
    ],

    careers: [
      'Concept Modeler',
      '3D Visualizer',
      'Interior Concept Designer',
      'Architectural Assistant',
      'Furniture & Product Concept Modeler'
    ],

    enroll: [
      'Architecture and interior design students',
      'Interior designers and decorators',
      'Furniture and product designers',
      'Contractors who present concepts to clients',
      'Freelancers and beginners in 3D design'
    ]
  },

  /* ---------- e15 : Expert in AI-Aided Photorealistic Rendering using V-Ray ---------- */
  e15: {
    overview: [
      'Learn V-Ray for photorealistic rendering: materials, lighting, cameras, render settings, LightMix and compositing, with AI denoising to cut render time.',
      'You work through interior, exterior and product workflows, learning to balance quality and speed and to finish images with post-processing.'
    ],

    why: [
      'Build realistic materials and textures',
      'Light interior and exterior scenes convincingly',
      'Compose cameras for strong, believable images',
      'Tune render settings for quality and speed',
      'Adjust lighting after rendering with LightMix',
      'Composite render elements and color-correct',
      'Use AI denoising and automation to save time'
    ],

    topics: [
      'Introduction to V-Ray & AI in Rendering',
      'Scene Preparation and Geometry Handling',
      'Materials – Fundamentals',
      'Advanced Materials and Texturing',
      'Lighting Techniques',
      'Cameras and Composition',
      'Render Settings and Optimization',
      'Rendering Workflow and Output',
      'LightMix and Interactive Rendering',
      'Render Elements and Compositing',
      'Post-Processing and Color Correction',
      'Interior Rendering Workflow',
      'Exterior Rendering Workflow',
      'Product Rendering Workflow',
      'Animation Rendering (Basics)',
      'Automation and AI Tools in V-Ray',
      'Performance Optimization and Best Practices'
    ],

    master: [
      'Prepare scenes and geometry for rendering',
      'Create realistic V-Ray materials',
      'Set up lighting and cameras',
      'Optimize render settings',
      'Render interiors, exteriors and products',
      'Post-process and finish images'
    ],

    careers: [
      '3D Rendering Artist',
      'Visualization Artist',
      'Architectural Renderer',
      'Product Rendering Specialist',
      'Freelance 3D Visualizer'
    ],

    enroll: [
      'Architecture and interior design students',
      '3D artists who want photoreal output',
      'Designers using SketchUp, Revit or 3ds Max',
      'Freelancers selling visualization services',
      'Product designers presenting concepts'
    ]
  },

  /* ---------- e16 : Expert in AI-Aided MEP Design using Revit MEP ---------- */
  e16: {
    overview: [
      'Learn to design HVAC, plumbing and electrical systems in Revit MEP: system modeling, routing, families, schedules and coordination, with AI-aided and Dynamo workflows.',
      'You build coordinated MEP models, check clashes, run energy analysis and produce documentation ready for construction.'
    ],

    why: [
      'Model HVAC, plumbing and electrical systems in BIM',
      'Route and connect systems with correct analysis tools',
      'Create parametric MEP families and components',
      'Produce views, sections, schedules and quantities',
      'Detect clashes and coordinate with other disciplines',
      'Run energy analysis and optimize systems',
      'Automate repetitive work with Dynamo and AI tools'
    ],

    topics: [
      'Introduction to BIM, Revit MEP & AI-Driven Design',
      'Project Setup and MEP Configuration',
      'Mechanical Systems – HVAC Modeling Fundamentals',
      'Advanced HVAC Design and Analysis',
      'Plumbing System Modeling',
      'Electrical System Modeling',
      'System Connectivity and Analysis Tools',
      'Families and Parametric Component Creation',
      'Annotation and Documentation Tools',
      'Views, Sections, and Detailing',
      'Schedules and Quantity Takeoff',
      'Clash Detection and Coordination',
      'Worksharing and Collaboration',
      'Energy Analysis and System Optimization',
      'Data Management and Interoperability',
      'Automation and AI Tools (Dynamo for MEP)',
      'Quality Control, Standards, and Best Practices'
    ],

    master: [
      'Model HVAC systems in Revit MEP',
      'Model plumbing and electrical systems',
      'Create parametric MEP families',
      'Coordinate and resolve clashes',
      'Document with views and schedules',
      'Automate with Dynamo and AI tools'
    ],

    careers: [
      'MEP BIM Modeler',
      'MEP Design Engineer',
      'HVAC Design Engineer',
      'MEP Coordinator',
      'BIM MEP Technician'
    ],

    enroll: [
      'Mechanical, electrical and civil engineering students',
      'MEP engineers and draftsmen',
      'HVAC and plumbing contractors',
      'Site engineers',
      'Professionals moving from AutoCAD MEP to BIM'
    ]
  },

  /* ---------- p1 : Professional in Mechanical Design ---------- */
  p1: {
    overview: [
      'Move from drafting to full mechanical design. This track combines AutoCAD drafting, SOLIDWORKS product design and GD&T so you can create parts and assemblies that are ready for manufacturing.',
      'You learn to dimension, tolerance and document designs the way production teams expect, with AI-assisted tools supporting every stage.'
    ],

    why: [
      'Combine drafting, 3D design and GD&T in one learning path',
      'Design parts and assemblies that are ready for production',
      'Apply tolerance concepts, datums and stack-up analysis',
      'Create manufacturing drawings with correct GD&T',
      'Use configurations to manage design variants',
      'Automate drawing and documentation tasks',
      'Build a portfolio of end-to-end design projects'
    ],

    modules: [
      {
        title: 'Module 1: Mechanical Drafting & AutoCAD',
        points: [
          'CAD fundamentals and AI-driven drafting',
          'Precision 2D drafting and geometry creation',
          'Advanced editing and parametric design',
          'Layers, standards, and drawing management',
          'Blocks, symbols, and documentation',
          '3D basics and mechanical modeling',
          'Layouts, plotting, and project workflows',
          'Automation, customization, and productivity tools'
        ]
      },
      {
        title: 'Module 2: Product Design using SOLIDWORKS',
        points: [
          '3D modeling and parametric design',
          'Advanced part and surface modeling',
          'Sheet metal and structural design',
          'Assembly modeling and motion basics',
          'Engineering drawings and GD&T application',
          'Design configurations and variants',
          'Rendering and visualization',
          'Data management and design optimization'
        ]
      },
      {
        title: 'Module 3: GD&T for Manufacturing Excellence',
        points: [
          'GD&T fundamentals and standards',
          'Dimensioning systems and tolerance concepts',
          'Feature control frames and symbols',
          'Form, orientation, and location tolerances',
          'Datum systems and tolerance stack-up',
          'Manufacturing considerations and inspection',
          'Assembly tolerancing and functional design',
          'Advanced GD&T and validation practices'
        ]
      }
    ],

    master: [
      'Draft precisely in AutoCAD',
      'Model parts and assemblies in SOLIDWORKS',
      'Apply GD&T and tolerance stack-up',
      'Create manufacturing-ready drawings',
      'Manage design variants with configurations',
      'Optimize designs with AI-assisted workflows'
    ],

    careers: [
      'Mechanical Design Engineer',
      'Product Design Engineer',
      'GD&T Drafting Engineer',
      'Manufacturing Design Engineer',
      'SOLIDWORKS CAD Engineer'
    ],

    enroll: [
      'Mechanical engineering graduates and diploma holders',
      'Junior designers and draftsmen',
      'Production and quality engineers',
      'Professionals upgrading from 2D drafting to 3D design',
      'Freshers aiming for a design engineer role'
    ]
  },

  /* ---------- p2 : Professional in Product Design & Development ---------- */
  p2: {
    overview: [
      'Take a product from idea to manufacturable design. This track combines AutoCAD documentation, CATIA product design and Design for Manufacturing so designs work on the shop floor, not just on screen.',
      'You learn to balance function, cost and manufacturability, and to document designs for production, supported by AI-assisted optimization.'
    ],

    why: [
      'Follow a complete path from concept to production design',
      'Model complex parts and surfaces in CATIA',
      'Design for machining, casting, molding and sheet metal',
      'Understand tolerancing, GD&T and quality needs',
      'Estimate cost and optimize products for production',
      'Learn prototyping, testing and reliability basics',
      'Use AI-driven manufacturability checks'
    ],

    modules: [
      {
        title: 'Module 1: Mechanical Drafting & AutoCAD',
        points: [
          'CAD fundamentals and AI-driven drafting workflows',
          'Precision 2D drafting and mechanical geometry',
          'Advanced editing, parametric design, and standards',
          'Blocks, symbols, and engineering documentation',
          '3D basics, layouts, and project workflows',
          'BOM generation and documentation automation',
          'Customization, macros, and productivity tools'
        ]
      },
      {
        title: 'Module 2: Product Design using CATIA',
        points: [
          'Parametric 3D modeling and advanced part design',
          'Surface modeling for complex product geometry',
          'Assembly design and product structure management',
          'Sheet metal and manufacturing-oriented design',
          'Engineering drawings with GD&T application',
          'Data management and interoperability workflows',
          'AI-assisted design optimization and validation'
        ]
      },
      {
        title: 'Module 3: Design for Manufacturing (DFM)',
        points: [
          'Manufacturing processes and material selection',
          'Design for machining, casting, and molding',
          'Sheet metal and assembly design principles (DFA)',
          'Tolerancing, GD&T, and quality considerations',
          'Cost estimation and production optimization',
          'Prototyping, testing, and reliability engineering',
          'Supply chain integration and production planning',
          'AI-driven manufacturability and design optimization'
        ]
      }
    ],

    master: [
      'Create documentation-ready drawings in AutoCAD',
      'Design products and surfaces in CATIA',
      'Apply Design for Manufacturing principles',
      'Use GD&T and tolerancing correctly',
      'Estimate cost and optimize designs',
      'Prepare designs for prototyping and production'
    ],

    careers: [
      'Product Design Engineer',
      'CATIA Design Engineer',
      'DFM Engineer',
      'New Product Development Engineer',
      'Manufacturing Engineer'
    ],

    enroll: [
      'Mechanical and automobile engineering graduates',
      'Design engineers moving toward product development',
      'Manufacturing and tooling professionals',
      'Startup founders building physical products',
      'Professionals upgrading to CATIA'
    ]
  },

  /* ---------- p3 : Professional in CAE Simulation (FEA Specialist with CFD) ---------- */
  p3: {
    overview: [
      'Specialize in simulation. This track combines SOLIDWORKS design preparation, ANSYS structural and thermal analysis, CFD with Fluent and DFMEA risk analysis, so designs are validated before prototyping.',
      'You learn the full workflow from simulation-ready geometry to validated results and engineering reports.'
    ],

    why: [
      'Prepare simulation-ready models in SOLIDWORKS',
      'Run structural, thermal and nonlinear analyses in ANSYS',
      'Get hands-on with CFD and fluid flow in Fluent',
      'Study multi-physics and coupled problems',
      'Use DFMEA to find and rank design risks',
      'Optimize designs with parametric studies',
      'Document findings as clear engineering reports'
    ],

    modules: [
      {
        title: 'Module 1: Product Design using SOLIDWORKS',
        points: [
          'Parametric 3D modeling and simulation-ready design',
          'Advanced part, surface, and sheet metal modeling',
          'Assembly design and motion fundamentals',
          'Engineering drawings with GD&T application',
          'Configurations and design variants',
          'Data management and collaborative workflows',
          'AI-assisted modeling and design optimization'
        ]
      },
      {
        title: 'Module 2: Simulation & Validation using ANSYS (FEA-Focused with CFD)',
        points: [
          'End-to-end simulation workflow: geometry, meshing, and setup',
          'Structural analysis: static, modal, harmonic, and transient',
          'Thermal analysis and heat transfer simulations',
          'Contact and nonlinear behavior analysis',
          'Introduction to CFD and fluid flow analysis using Fluent',
          'Multi-physics simulations and coupled analysis',
          'Parametric studies and design optimization',
          'Post-processing, validation, and engineering interpretation',
          'Automation and performance optimization'
        ]
      },
      {
        title: 'Module 3: Design Failure Modes & Effects Analysis (DFMEA)',
        points: [
          'Risk-based design and DFMEA methodology',
          'System, function, and failure analysis',
          'Failure modes, causes, and severity evaluation',
          'Risk prioritization and mitigation strategies',
          'Design validation and control planning',
          'Integration with product development lifecycle',
          'AI-assisted failure prediction and risk optimization'
        ]
      }
    ],

    master: [
      'Prepare simulation-ready geometry',
      'Run FEA for structural and thermal problems',
      'Perform CFD studies with Fluent',
      'Apply DFMEA risk methods',
      'Run parametric studies and optimization',
      'Validate and report simulation results'
    ],

    careers: [
      'CAE Engineer',
      'FEA Analyst',
      'CFD Analyst',
      'Design Validation Engineer',
      'Simulation Engineer'
    ],

    enroll: [
      'Mechanical, aerospace and automobile graduates',
      'M.E. / M.Tech scholars in design or thermal',
      'Design engineers moving into simulation',
      'Quality and reliability engineers',
      'Professionals targeting CAE careers'
    ]
  },

  /* ---------- p4 : Professional in BIM Architecture & Digital Construction ---------- */
  p4: {
    overview: [
      'Lead BIM delivery. This track combines BIM concepts and industry workflow, Revit architectural modeling and Navisworks 4D/5D coordination, tied together with CDE-based collaboration.',
      'You learn how BIM works on real projects, from standards and roles to modeling, clash coordination, scheduling and cost.'
    ],

    why: [
      'Understand BIM standards, roles and project setup',
      'Model architecture in Revit with parametric families',
      'Coordinate disciplines and resolve clashes in Navisworks',
      'Link schedules and cost through 4D and 5D BIM',
      'Work in a Common Data Environment',
      'Deliver documentation, schedules and quantities',
      'Apply AI-driven automation in BIM workflows'
    ],

    modules: [
      {
        title: 'Module 1: BIM Concepts & Industry Workflow',
        points: [
          'BIM fundamentals, lifecycle, and digital construction concepts',
          'BIM standards, frameworks, and global guidelines',
          'Roles, responsibilities, and project setup strategies',
          'BIM modeling principles and discipline coordination',
          'Common Data Environment (CDE) and collaboration workflows',
          '4D scheduling and 5D cost integration',
          'Data management, interoperability, and BIM deliverables',
          'AI-driven BIM workflows and automation'
        ]
      },
      {
        title: 'Module 2: BIM Architecture using Revit',
        points: [
          'Revit interface and project setup for architecture',
          'Architectural modeling: walls, floors, roofs, and components',
          'Parametric families and advanced modeling techniques',
          'Annotation, documentation, and detailing workflows',
          'Schedules, quantity takeoff, and space planning',
          'Worksharing and BIM collaboration',
          'Visualization and rendering for presentations',
          'Standards, templates, and best practices'
        ]
      },
      {
        title: 'Module 3: 5D BIM & Coordination using Navisworks',
        points: [
          'Model aggregation and multi-discipline coordination',
          'Navigation, model review, and selection workflows',
          'Clash detection, analysis, and issue management',
          '4D simulation and construction sequencing',
          '5D quantification and cost estimation',
          'Markups, reporting, and coordination workflows',
          'Cloud collaboration and data integration',
          'Advanced coordination and automation techniques'
        ]
      }
    ],

    master: [
      'Plan and set up BIM projects',
      'Model architecture in Revit',
      'Coordinate models and clashes in Navisworks',
      'Build 4D and 5D simulations',
      'Manage data in a CDE',
      'Deliver complete BIM documentation'
    ],

    careers: [
      'BIM Engineer',
      'Architectural BIM Modeler',
      'BIM Coordinator',
      '4D / 5D BIM Specialist',
      'Digital Construction Engineer'
    ],

    enroll: [
      'Architecture and civil engineering graduates',
      'Working architects and draftsmen',
      'Site engineers and project managers',
      'Quantity surveyors and planners',
      'Professionals moving into digital construction'
    ]
  },

  /* ---------- p5 : Professional in Structural Design ---------- */
  p5: {
    overview: [
      'Build a complete structural design foundation. This track combines structural engineering fundamentals, AutoCAD drafting and STAAD.Pro analysis and design for steel and concrete.',
      'You move from understanding loads, beams and columns to modeling, analyzing and detailing real structures.'
    ],

    why: [
      'Master structural mechanics, loads and equilibrium',
      'Understand beam, column and foundation behavior',
      'Draft civil and structural drawings in AutoCAD',
      'Model and analyze structures in STAAD.Pro',
      'Design steel and concrete members to standards',
      'Design foundations and check results',
      'Validate and optimize designs with automation'
    ],

    modules: [
      {
        title: 'Module 1: Structural Engineering Fundamentals',
        points: [
          'Structural mechanics, loads, and equilibrium principles',
          'Beam behavior, shear force, and bending moment concepts',
          'Stress, strain, torsion, and deflection analysis',
          'Column behavior and buckling fundamentals',
          'Load calculations and structural systems',
          'RCC and steel design basics',
          'Foundations, detailing, and design standards',
          'Structural analysis methods and calculation practices'
        ]
      },
      {
        title: 'Module 2: Architectural Drafting using AutoCAD',
        points: [
          'CAD fundamentals for civil and structural drafting',
          'Precision drawing and plan development',
          'Layers, standards, and drawing management',
          'Architectural elements and detailing workflows',
          'Annotation, documentation, and schedules',
          '2D drafting: plans, sections, and elevations',
          'Basic 3D concepts and project coordination',
          'Automation tools and drawing optimization'
        ]
      },
      {
        title: 'Module 3: Structural Design using STAAD.Pro',
        points: [
          'Structural modeling and analysis workflows',
          'Material properties, supports, and load cases',
          'Structural analysis and result interpretation',
          'Steel and concrete design workflows',
          'Plate, surface, and advanced structural analysis',
          'Foundation modeling and design',
          'Cloud collaboration and data exchange',
          'Automation, validation, and optimization'
        ]
      }
    ],

    master: [
      'Apply structural engineering fundamentals',
      'Draft plans, sections and elevations in AutoCAD',
      'Model structures in STAAD.Pro',
      'Apply loads and load cases',
      'Design steel and concrete members',
      'Design foundations and validate results'
    ],

    careers: [
      'Structural Design Engineer',
      'STAAD.Pro Engineer',
      'Structural Draftsman',
      'Civil Design Engineer',
      'Site Structural Engineer'
    ],

    enroll: [
      'Civil and structural engineering graduates',
      'Site engineers moving into design',
      'Draftsmen and detailers upgrading skills',
      'Construction and consultancy professionals',
      'Freshers aiming for a structural role'
    ]
  },

  /* ---------- p6 : Professional in Architectural Visualization & Rendering ---------- */
  p6: {
    overview: [
      'Deliver client-ready architectural visuals. This track covers visualization principles, 3D scene development and photorealistic rendering to a professional standard.',
      'You learn composition, lighting and materials first, then build and render complete scenes for interior, exterior and product work.'
    ],

    why: [
      'Learn the design principles behind great visuals',
      'Master lighting, color and atmosphere',
      'Build scenes with polygon and parametric modeling',
      'Create realistic materials and environments',
      'Render with advanced settings and compositing',
      'Finish images with post-processing and color correction',
      'Handle interior, exterior and product workflows'
    ],

    modules: [
      {
        title: 'Module 1: Visualization Principles & Design Foundations',
        points: [
          'Fundamentals of architectural visualization and design communication',
          'Visual perception, composition, and framing techniques',
          'Lighting principles and realistic material representation',
          'Color theory, mood, and atmosphere creation',
          'Camera positioning and perspective control',
          'Interior and exterior visualization concepts',
          'Post-processing and image enhancement techniques',
          'Emerging trends, real-time visualization, and AI workflows'
        ]
      },
      {
        title: 'Module 2: 3D Visualization & Scene Development',
        points: [
          '3D modeling fundamentals and scene setup',
          'Polygon modeling and parametric workflows',
          'Materials, textures, and environment creation',
          'Lighting setup for realistic scenes',
          'Camera composition and animation basics',
          'Scene optimization and performance techniques',
          'Architectural and product visualization workflows',
          'Automation and workflow enhancement'
        ]
      },
      {
        title: 'Module 3: Photorealistic Rendering & Output',
        points: [
          'Rendering workflows and quality optimization',
          'Advanced materials and texture detailing',
          'Lighting refinement and environment control',
          'Interactive rendering and real-time adjustments',
          'Render elements and compositing techniques',
          'Post-processing and color correction',
          'Interior, exterior, and product rendering workflows',
          'Performance optimization and best practices'
        ]
      }
    ],

    master: [
      'Apply visualization and composition principles',
      'Light scenes realistically',
      'Model scenes and environments',
      'Create realistic materials',
      'Render and composite final images',
      'Deliver client-ready visuals'
    ],

    careers: [
      'Architectural Visualizer',
      '3D Rendering Artist',
      'Visualization Artist',
      'Interior Rendering Specialist',
      'Lighting & Materials Artist'
    ],

    enroll: [
      'Architecture and interior design graduates',
      '3D artists upgrading to professional level',
      'Designers who present to clients',
      'Freelancers and studio visualizers',
      'Civil and mechanical graduates interested in visuals'
    ]
  },

  /* ---------- p7 : Professional in Project Planning & Control ---------- */
  p7: {
    overview: [
      'Own planning and control on engineering projects. This track covers scheduling, cost, progress tracking, project control and portfolio and enterprise project management.',
      'You learn the methods used on real projects, from WBS and critical path to earned value, risk, dashboards and portfolio decisions.'
    ],

    why: [
      'Plan projects with WBS, logic and critical path',
      'Allocate resources and control cost',
      'Track progress against baselines with EVM',
      'Control multiple projects and programs',
      'Manage risk, issues and variance',
      'Report with dashboards and governance practices',
      'Understand portfolio and enterprise project management'
    ],

    modules: [
      {
        title: 'Module 1: Project Planning & Scheduling',
        points: [
          'Project planning fundamentals and workflows',
          'Work Breakdown Structure (WBS) and task structuring',
          'Scheduling logic, dependencies, and critical path',
          'Resource planning and allocation strategies',
          'Cost planning, budgeting, and tracking',
          'Baselines, progress tracking, and performance measurement',
          'Earned Value Management (EVM) concepts',
          'Advanced scheduling and optimization techniques'
        ]
      },
      {
        title: 'Module 2: Project Control & Monitoring',
        points: [
          'Project control frameworks and lifecycle',
          'Activity management and schedule control',
          'Cost control and budget management',
          'Risk identification and issue management',
          'Performance tracking and variance analysis',
          'Multi-project and program-level control',
          'Reporting, dashboards, and data visualization',
          'Governance, compliance, and quality control'
        ]
      },
      {
        title: 'Module 3: Portfolio & Enterprise Project Management',
        points: [
          'Portfolio management fundamentals and strategy alignment',
          'Project selection, prioritization, and roadmap planning',
          'Resource and capacity planning at portfolio level',
          'Financial management and ROI analysis',
          'Risk management at portfolio level',
          'Collaboration, communication, and stakeholder management',
          'Cloud-based workflows and integration',
          'Automation and AI-driven project insights'
        ]
      }
    ],

    master: [
      'Build and manage schedules',
      'Plan resources and cost',
      'Track progress with baselines and EVM',
      'Control risks and issues',
      'Report through dashboards',
      'Manage portfolios and priorities'
    ],

    careers: [
      'Project Planner',
      'Planning Engineer',
      'Project Control Engineer',
      'PMO Analyst',
      'Project Manager (Associate)'
    ],

    enroll: [
      'Civil, mechanical and industrial engineering graduates',
      'Site engineers and planners',
      'Project coordinators and team leads',
      'Contractors and EPC professionals',
      'Professionals moving into project management'
    ]
  },

  /* ---------- m1 : Master Certificate in Mechanical Design & Product Development ---------- */
  m1: {
    overview: [
      'This master track builds a complete mechanical design profile. You learn GD&T and manufacturing fundamentals, produce precise drawings, model parts and assemblies in 3D, and plan engineering projects, all with modern workflows and AI-driven tools.',
      'Four connected courses take you from GD&T and manufacturing fundamentals through documentation and 3D product design to project planning, ending with capstone projects.'
    ],

    why: [
      'Build a complete mechanical design profile in one track',
      'Master GD&T, tolerancing and inspection concepts',
      'Produce precise drawings and documentation',
      'Design parts, surfaces, assemblies and sheet metal',
      'Automate configurations, BOMs and drawings',
      'Plan and control engineering projects',
      'Prove your skills through capstone projects'
    ],

    modules: [
      {
        title: 'Module 1: Engineering Fundamentals – GD&T & Manufacturing',
        points: [
          'GD&T principles and engineering standards',
          'Dimensioning systems, tolerances, and fits',
          'Feature control frames and GD&T symbols',
          'Form, orientation, location, and profile tolerances',
          'Datum systems and tolerance stack-up analysis',
          'Manufacturing considerations and inspection methods',
          'GD&T for assemblies and functional design',
          'Advanced GD&T concepts and quality control'
        ]
      },
      {
        title: 'Module 2: Mechanical Drafting & Documentation',
        points: [
          'CAD fundamentals and drafting workflows',
          'Precision drawing and geometric construction',
          'Editing tools and drawing optimization',
          'Layers, standards, and documentation practices',
          'Parametric drafting and constraint-based design',
          'Blocks, symbols, and reusable components',
          'Annotation, dimensioning, and GD&T integration',
          '3D basics, BOM extraction, and automation workflows'
        ]
      },
      {
        title: 'Module 3: Product Design & 3D Modeling',
        points: [
          'Sketching and parametric modeling techniques',
          'Part modeling and advanced feature creation',
          'Surface modeling and complex geometry',
          'Sheet metal and structural design',
          'Assembly modeling and motion basics',
          'Drawing creation and detailing standards',
          'Configurations and design automation',
          'Data management, validation, and optimization'
        ]
      },
      {
        title: 'Module 4: Project Planning & Engineering Workflows',
        points: [
          'Project planning fundamentals and scheduling',
          'Work Breakdown Structure (WBS) and task management',
          'Scheduling logic and critical path concepts',
          'Resource and cost planning',
          'Progress tracking and performance analysis',
          'Risk and issue management',
          'Reporting, dashboards, and collaboration workflows',
          'Optimization, governance, and best practices'
        ]
      }
    ],

    master: [
      'Apply advanced GD&T and tolerance analysis',
      'Create production-ready drawings',
      'Model parts and assemblies in 3D',
      'Extract BOMs and automate documentation',
      'Plan and track engineering projects',
      'Govern designs for quality and delivery'
    ],

    careers: [
      'Senior Mechanical Design Engineer',
      'Product Development Engineer',
      'GD&T and Tolerance Engineer',
      'Mechanical Design Lead',
      'Manufacturing Design Engineer',
      'Engineering Project Planner'
    ],

    enroll: [
      'Mechanical engineering graduates aiming high',
      'Design engineers ready to lead',
      'Production and quality engineers',
      'Professionals changing into product design',
      'Manufacturers building in-house design skills'
    ]
  },

  /* ---------- m2 : Master Certificate in Product Design & Development ---------- */
  m2: {
    overview: [
      'This master track covers the full product-development path. You study design for manufacturing, create documentation-ready drawings, model advanced parts and assemblies, and control delivery, using AI-powered tools at each stage.',
      'Four courses cover design for manufacturing, documentation, 3D product modeling and project delivery, with capstone projects that mirror real product development.'
    ],

    why: [
      'Learn design for manufacturing and product engineering',
      'Select materials and processes with cost in mind',
      'Produce drawings and documentation to standard',
      'Model parts, surfaces and assemblies',
      'Understand prototyping, testing and reliability',
      'Control delivery with WBS, scheduling and cost',
      'Finish with capstone-level product projects'
    ],

    modules: [
      {
        title: 'Module 1: Design for Manufacturing & Product Engineering',
        points: [
          'Fundamentals of design for manufacturing (DFM)',
          'Material selection and manufacturing processes',
          'Design for machining, casting, forging, and sheet metal',
          'Injection molding and assembly design principles',
          'Tolerancing, GD&T, and surface finish considerations',
          'Cost estimation and product optimization',
          'Prototyping, testing, and reliability engineering',
          'Supply chain, production planning, and AI-driven design optimization'
        ]
      },
      {
        title: 'Module 2: Mechanical Drafting & Documentation',
        points: [
          'CAD fundamentals and drafting workflows',
          'Precision drawing techniques and geometry creation',
          'Editing tools and drawing optimization',
          'Layers, standards, and documentation practices',
          'Parametric drafting and constraint-based design',
          'Blocks, symbols, and reusable components',
          'Annotation, dimensioning, and GD&T integration',
          'BOM generation, automation, and project standards'
        ]
      },
      {
        title: 'Module 3: Product Design & 3D Modeling',
        points: [
          'Sketch-based parametric modeling',
          'Part design and advanced modeling techniques',
          'Surface modeling and complex geometry creation',
          'Assembly design and kinematics basics',
          'Sheet metal and product structure design',
          'Drafting and detailing for manufacturing',
          'Design optimization and AI-assisted workflows',
          'Data management, validation, and quality control'
        ]
      },
      {
        title: 'Module 4: Project Control & Delivery',
        points: [
          'Project control fundamentals and workflows',
          'Work Breakdown Structure (WBS) and activity planning',
          'Scheduling, dependencies, and critical path analysis',
          'Resource allocation and cost control',
          'Baselines, progress tracking, and performance analysis',
          'Risk and issue management',
          'Reporting, dashboards, and collaboration workflows',
          'Governance, optimization, and best practices'
        ]
      }
    ],

    master: [
      'Apply DFM and DFA principles',
      'Choose materials and processes wisely',
      'Create documentation-ready drawings',
      'Model advanced parts and assemblies',
      'Plan prototyping and testing',
      'Deliver product projects on schedule'
    ],

    careers: [
      'Senior Product Design Engineer',
      'New Product Development Engineer',
      'Design for Manufacturing Specialist',
      'Product Engineering Lead',
      'Mechanical CAD Lead',
      'Project Delivery Engineer'
    ],

    enroll: [
      'Mechanical and automobile engineering graduates',
      'Design engineers moving toward product leadership',
      'Manufacturing and tooling professionals',
      'Entrepreneurs and startup product teams',
      'Professionals who want a full product-development skill set'
    ]
  },

  /* ---------- m3 : Master Certificate in CAE Simulation (FEA & CFD Specialization) ---------- */
  m3: {
    overview: [
      'This master track builds specialist CAE capability. You start with risk analysis and clean, simulation-ready geometry, then run structural, thermal, contact, nonlinear and fluid studies, with AI-powered workflows helping you set up and optimize.',
      'Four courses combine DFMEA, geometry preparation, product modeling and full FEA and CFD simulation, preparing you for specialist CAE roles.'
    ],

    why: [
      'Combine design validation and simulation in one track',
      'Use DFMEA to rank and mitigate design risks',
      'Prepare clean, simulation-ready geometry',
      'Run structural, thermal, contact and nonlinear studies',
      'Study CFD and multi-physics problems',
      'Interpret results and validate against engineering logic',
      'Automate parametric studies and optimization'
    ],

    modules: [
      {
        title: 'Module 1: Design Validation & DFMEA',
        points: [
          'DFMEA methodology and risk-based design',
          'System, function, and failure analysis',
          'Severity, occurrence, and detection evaluation',
          'Risk prioritization and mitigation strategies',
          'DFMEA in product lifecycle and manufacturing',
          'Documentation, standards, and quality assurance',
          'AI-assisted failure prediction and risk analysis'
        ]
      },
      {
        title: 'Module 2: Mechanical Drafting & Geometry Preparation',
        points: [
          'CAD fundamentals and drafting workflows',
          'Precision drawing and geometry creation',
          'Editing tools and design optimization',
          'Layers, standards, and documentation practices',
          'Parametric drafting and constraint-based design',
          'GD&T integration for simulation-ready models',
          'BOM extraction, automation, and data management'
        ]
      },
      {
        title: 'Module 3: Product Design & 3D Modeling',
        points: [
          'Sketch-based parametric modeling',
          'Part and assembly design techniques',
          'Surface modeling and complex geometry creation',
          'Sheet metal and structural design concepts',
          'Drawing and detailing standards',
          'Design validation and optimization workflows',
          'Data management and interoperability'
        ]
      },
      {
        title: 'Module 4: Simulation & Validation (FEA & CFD)',
        points: [
          'Simulation fundamentals and engineering workflows',
          'Geometry preparation and meshing techniques',
          'Material modeling and boundary conditions',
          'Structural analysis (static, modal, transient)',
          'Thermal analysis (steady-state and transient)',
          'Fluid flow analysis and CFD fundamentals',
          'Contact, nonlinear, and multi-physics simulations',
          'Post-processing, result interpretation, and validation',
          'Parametric studies and design optimization',
          'Automation and AI-assisted simulation workflows'
        ]
      }
    ],

    master: [
      'Apply DFMEA and risk analysis',
      'Prepare geometry and meshes for solvers',
      'Run advanced FEA studies',
      'Run CFD and multi-physics studies',
      'Validate and interpret results',
      'Optimize designs with parametric studies'
    ],

    careers: [
      'Senior CAE Engineer',
      'FEA and CFD Specialist',
      'Simulation Lead',
      'Design Validation Engineer',
      'Reliability Engineer',
      'R&D Simulation Engineer'
    ],

    enroll: [
      'Mechanical, aerospace and automobile graduates',
      'M.E. / M.Tech students in design or thermal',
      'Design engineers moving into simulation',
      'Quality and reliability professionals',
      'R&D professionals needing validation skills'
    ]
  },

  /* ---------- m4 : Master Certificate in BIM Architecture & Digital Construction ---------- */
  m4: {
    overview: [
      'This master track prepares you to run BIM at enterprise scale. You cover BIM standards and workflows, architectural modeling, 5D coordination and MEP integration, with a focus on digital twins and full-lifecycle coordination.',
      'Four courses cover BIM fundamentals, architectural modeling, 5D coordination and MEP integration, so you can manage projects across disciplines.'
    ],

    why: [
      'Learn BIM standards, roles and CDE-based workflows',
      'Model architecture with parametric precision',
      'Coordinate clashes and run 4D and 5D simulations',
      'Design and integrate MEP systems in BIM',
      'Understand 4D, 5D and 6D BIM applications',
      'Apply digital construction and emerging technology',
      'Automate workflows with scripting and AI tools'
    ],

    modules: [
      {
        title: 'Module 1: BIM Fundamentals & Industry Workflows',
        points: [
          'BIM concepts, terminology, and frameworks',
          'BIM standards, guidelines, and compliance',
          'Project setup, planning, and execution strategies',
          'BIM roles, responsibilities, and collaboration workflows',
          'Common Data Environment (CDE) and data management',
          '4D, 5D, and 6D BIM applications',
          'Digital construction and emerging technologies',
          'Automation and AI in BIM workflows'
        ]
      },
      {
        title: 'Module 2: Architectural BIM Modeling',
        points: [
          'BIM-based architectural design workflows',
          'Building elements: walls, doors, windows, floors, roofs',
          'Advanced modeling and parametric design',
          'Annotation, documentation, and detailing',
          'Views, sections, and sheet preparation',
          'Quantity takeoff and scheduling',
          'Space planning and model coordination',
          'Standards, templates, and best practices'
        ]
      },
      {
        title: 'Module 3: 5D BIM & Coordination',
        points: [
          'Model aggregation and multi-discipline coordination',
          'Clash detection and issue resolution workflows',
          '4D simulation and construction sequencing',
          '5D BIM for quantity takeoff and cost estimation',
          'Model review, markups, and reporting',
          'Cloud-based collaboration and coordination',
          'Data exchange and interoperability',
          'Advanced coordination and optimization techniques'
        ]
      },
      {
        title: 'Module 4: MEP Design & Integration',
        points: [
          'BIM-based HVAC, plumbing, and electrical design',
          'System modeling and routing workflows',
          'Load calculations and system analysis basics',
          'Parametric family creation and customization',
          'Documentation, detailing, and schedules',
          'Clash detection and interdisciplinary coordination',
          'Energy analysis and system optimization',
          'Automation using visual scripting and AI tools'
        ]
      }
    ],

    master: [
      'Manage BIM projects and standards',
      'Model architecture in BIM',
      'Coordinate multidiscipline models',
      'Build 4D and 5D simulations',
      'Integrate MEP systems',
      'Automate BIM workflows'
    ],

    careers: [
      'BIM Manager',
      'BIM Coordinator',
      'Digital Construction Specialist',
      'MEP BIM Engineer',
      'Architectural BIM Lead',
      '4D / 5D BIM Planner'
    ],

    enroll: [
      'Architecture, civil and MEP graduates',
      'Experienced modelers ready to manage BIM',
      'Project managers and site leads',
      'Consultants and contractors adopting BIM',
      'Professionals moving into digital construction'
    ]
  },

  /* ---------- m5 : Master Certificate in Structural Design & Analysis ---------- */
  m5: {
    overview: [
      'This master track builds deep structural capability for complex projects. You cover structural fundamentals, civil and architectural drafting, advanced modeling and analysis, and project planning across steel, concrete and composite systems.',
      'Four courses cover structural fundamentals, civil and architectural drafting, structural modeling and analysis, and project planning and control.'
    ],

    why: [
      'Build deep structural fundamentals, from beams to foundations',
      'Understand design codes, standards and best practices',
      'Draft civil and architectural drawings accurately',
      'Model complex structures and load cases',
      'Design steel and concrete systems and foundations',
      'Interpret and validate analysis results',
      'Plan and control structural projects'
    ],

    modules: [
      {
        title: 'Course 1: Structural Engineering Fundamentals',
        points: [
          'Engineering mechanics and equilibrium concepts',
          'Structural analysis of beams and load behavior',
          'Shear force and bending moment analysis',
          'Stress, strain, torsion, and deflection concepts',
          'Column behavior and buckling analysis',
          'Load calculations and combinations',
          'Reinforced concrete and steel design basics',
          'Foundations and structural detailing principles',
          'Design codes, standards, and best practices'
        ]
      },
      {
        title: 'Course 2: Civil & Architectural Drafting',
        points: [
          'CAD fundamentals for civil and architectural drawings',
          'Precision drawing and plan development',
          'Layers, standards, and documentation workflows',
          'Architectural elements and detailing',
          'Annotation, dimensioning, and drawing presentation',
          'Parametric drafting and constraint-based design',
          '2D drafting: plans, sections, and elevations',
          '3D modeling basics and data extraction',
          'Automation and productivity enhancement'
        ]
      },
      {
        title: 'Course 3: Structural Modeling & Analysis',
        points: [
          'Structural modeling and system definition',
          'Material properties and section design',
          'Supports, boundary conditions, and load cases',
          'Structural analysis and solver workflows',
          'Steel and concrete structural design',
          'Plate, surface, and advanced analysis techniques',
          'Foundation modeling and design',
          'Result interpretation and validation',
          'Interoperability and data exchange'
        ]
      },
      {
        title: 'Course 4: Project Planning & Control',
        points: [
          'Project control fundamentals and workflows',
          'Work Breakdown Structure (WBS) and activity planning',
          'Scheduling logic and critical path concepts',
          'Resource allocation and cost control',
          'Baselines, progress tracking, and performance analysis',
          'Risk and issue management',
          'Reporting, dashboards, and collaboration workflows',
          'Governance, optimization, and best practices'
        ]
      }
    ],

    master: [
      'Apply structural engineering fundamentals',
      'Draft civil and architectural drawings',
      'Model and analyze complex structures',
      'Design steel and concrete systems',
      'Validate results to design codes',
      'Plan and control structural projects'
    ],

    careers: [
      'Senior Structural Design Engineer',
      'Structural Analysis Specialist',
      'Structural Consultant (Associate)',
      'Design Team Lead',
      'Project Planning Engineer',
      'Structural Detailing Lead'
    ],

    enroll: [
      'Civil and structural engineering graduates',
      'Structural engineers building specialist skills',
      'Site engineers moving into design',
      'Consultants and contractors',
      'M.E. / M.Tech structural students'
    ]
  },

  /* ---------- m6 : Master Certificate in Architectural Visualization & Rendering ---------- */
  m6: {
    overview: [
      'This master track takes you from design principles to cinematic output. You study composition, light and atmosphere, build complete 3D scenes, render photorealistic images and produce animation and immersive walkthroughs.',
      'Four courses cover visualization principles, 3D scene development, photorealistic rendering and concept modeling workflows.'
    ],

    why: [
      'Learn principles of composition, light and atmosphere',
      'Build complete 3D scenes for architecture and interiors',
      'Create photoreal renders with advanced materials',
      'Use interactive rendering and real-time adjustments',
      'Composite and color-grade final images',
      'Link modeling and rendering in one workflow',
      'Explore AI-driven visualization and emerging technology'
    ],

    modules: [
      {
        title: 'Course 1: Visualization Principles & Design Foundations',
        points: [
          'Architectural visualization fundamentals and workflows',
          'Visual perception, composition, and framing techniques',
          'Lighting principles and realistic material representation',
          'Color theory, mood, and atmosphere creation',
          'Camera positioning and perspective control',
          'Interior and exterior visualization concepts',
          'Post-processing and image enhancement',
          'AI-driven visualization workflows and emerging technologies'
        ]
      },
      {
        title: 'Course 2: 3D Modeling & Scene Development',
        points: [
          'Concept modeling and geometry creation',
          'Polygon modeling and parametric workflows',
          'Scene setup and object organization',
          'Materials, textures, and environment building',
          'Lighting setup and shadow control',
          'Camera composition and animation basics',
          'Model optimization and performance techniques',
          'Architectural and interior modeling workflows'
        ]
      },
      {
        title: 'Course 3: Photorealistic Rendering & Output',
        points: [
          'Rendering workflows and quality optimization',
          'Advanced materials and texture detailing',
          'Lighting refinement and realism techniques',
          'Interactive rendering and real-time adjustments',
          'Render elements and compositing techniques',
          'Post-processing and color correction',
          'Interior and exterior rendering workflows',
          'Performance optimization and quality control'
        ]
      },
      {
        title: 'Course 4: Concept Modeling & Visualization Workflows',
        points: [
          'Architectural and interior concept modeling',
          'Furniture and product modeling basics',
          'Layouts and documentation workflows',
          'Integration between modeling and rendering tools',
          'Data exchange and interoperability',
          'Automation and AI-assisted modeling',
          'Workflow optimization and best practices'
        ]
      }
    ],

    master: [
      'Apply visualization and design principles',
      'Build complex 3D scenes',
      'Create photoreal renders',
      'Composite and finish images',
      'Connect modeling and rendering tools',
      'Deliver client-ready visual packages'
    ],

    careers: [
      'Senior Architectural Visualizer',
      'Visualization Lead',
      '3D Rendering Specialist',
      'Interior Visualization Artist',
      'Concept Modeling Specialist',
      'Freelance Visualization Studio Owner'
    ],

    enroll: [
      'Architecture and interior design graduates',
      'Working visualizers moving to master level',
      'Designers who lead client presentations',
      'Studio owners and freelancers',
      'Civil and design professionals entering visualization'
    ]
  },

  /* ---------- m7 : Master Certificate in Electric Vehicle Engineering ---------- */
  m7: {
    overview: [
      'This master track gives you an integrated view of electric vehicles. You study EV architectures, battery systems, propulsion and drive systems, and vehicle dynamics and simulation, from fundamentals to design-level analysis.',
      'Four courses take you from EV fundamentals through battery systems, propulsion and drive systems to vehicle dynamics and simulation.'
    ],

    why: [
      'Understand EV architectures, components and integration',
      'Learn lithium-ion battery design, sizing and BMS basics',
      'Study electric motors, inverters and drive systems',
      'Cover thermal management and regenerative braking',
      'Model vehicle dynamics and energy consumption',
      'Get introduced to MATLAB/Simulink for EV applications',
      'Learn charging infrastructure and future technologies'
    ],

    modules: [
      {
        title: 'Electric Vehicle Engineering Fundamentals',
        points: [
          'Fundamentals of Electric Vehicle Technology',
          'Electric and Hybrid Electric Vehicle architectures',
          'EV components and system integration',
          'Vehicle dynamics and performance parameters',
          'EV powertrain and propulsion fundamentals',
          'Electric motors and drive systems',
          'Charging infrastructure and charging technologies',
          'Sensors, control systems, and data acquisition',
          'Sustainable mobility and future EV technologies',
          'Introduction to EV design concepts and workflows'
        ]
      },
      {
        title: 'Battery Systems Engineering',
        points: [
          'Fundamentals of Lithium-ion battery technology',
          'EV battery systems and architectures',
          'Battery cell design and construction',
          'Battery pack design and integration',
          'Battery sizing and capacity calculations',
          'Battery Management System (BMS) fundamentals',
          'Cell balancing and protection systems',
          'Thermal management systems',
          'Charging and discharging characteristics',
          'Battery performance analysis and efficiency',
          'Battery testing and validation concepts',
          'Emerging battery technologies and innovations'
        ]
      },
      {
        title: 'EV Propulsion Systems Engineering',
        points: [
          'EV propulsion technologies and architectures',
          'Electric motor fundamentals',
          'BLDC, PMSM, and induction motor concepts',
          'Motor selection and performance analysis',
          'EV transmission and drivetrain systems',
          'Inverters and power electronics',
          'Motor controllers and drive systems',
          'Torque, speed, and power calculations',
          'Regenerative braking systems',
          'Powertrain integration and energy efficiency',
          'Thermal management in propulsion systems',
          'Advanced propulsion technologies'
        ]
      },
      {
        title: 'Vehicle Dynamics & Simulation',
        points: [
          'Fundamentals of vehicle dynamics',
          'Longitudinal and lateral vehicle dynamics',
          'Vehicle motion and resistance forces',
          'Traction and tire dynamics',
          'Acceleration and braking performance',
          'EV drivetrain and power flow analysis',
          'Regenerative braking modeling',
          'Battery and energy consumption modeling',
          'Drive cycle analysis',
          'EV stability and handling concepts',
          'Mathematical modeling of EV systems',
          'Introduction to MATLAB/Simulink for EV applications',
          'EV simulation and validation workflows'
        ]
      }
    ],

    master: [
      'Explain EV architectures and systems',
      'Size and design battery packs',
      'Select motors and drive systems',
      'Analyze propulsion and powertrain performance',
      'Model vehicle dynamics and energy use',
      'Validate EV performance through simulation'
    ],

    careers: [
      'EV Design Engineer',
      'Battery Systems Engineer',
      'EV Powertrain Engineer',
      'Vehicle Dynamics Engineer',
      'EV Simulation Engineer',
      'Charging Infrastructure Engineer'
    ],

    enroll: [
      'Automobile and mechanical engineering students',
      'Electrical and electronics engineering students',
      'Engineers moving from ICE to EV',
      'Startup teams building electric vehicles',
      'Professionals targeting the EV industry'
    ]
  },

  /* ---------- m8 : Master Certificate in Advanced Drone Engineering ---------- */
  m8: {
    overview: [
      'Build end-to-end drone engineering skills, from UAV fundamentals and regulations to CAD design, additive manufacturing, assembly, tuning and programming.',
      'Four integrated courses take you from airframe design to autonomous mission automation, with real-time drone projects and flight testing.'
    ],

    why: [
      { icon: 'plane', text: 'Develop complete UAV and drone engineering expertise' },
      { icon: 'wrench', text: 'Learn drone design, assembly, and system integration workflows' },
      { icon: 'chip', text: 'Understand flight controllers, navigation systems, and drone electronics' },
      { icon: 'code', text: 'Gain practical exposure to drone programming and mission automation' },
      { icon: 'network', text: 'Learn autonomous flight systems and telemetry communication' },
      { icon: 'building', text: 'Understand industrial drone applications and deployment workflows' },
      { icon: 'pentool', text: 'Build strong CAD, simulation, and additive manufacturing skills' },
      { icon: 'briefcase', text: 'Gain hands-on experience through real-time drone projects and flight testing' }
    ],

    modules: [
      {
        title: 'Drone Technology & UAV Fundamentals',
        points: [
          'Fundamentals of Drone Technology and UAV Systems',
          'UAV classifications and flight principles',
          'Drone regulations and UAS Rules 2021',
          'Drone hardware components and power systems',
          'Flight controllers and navigation systems',
          'Brushless motors, ESCs, and propeller systems',
          'Aerodynamics and drone flight fundamentals',
          'UAV architecture and operational workflows',
          'Drone safety standards and compliance concepts',
          'Emerging trends in UAV technologies'
        ]
      },
      {
        title: 'UAV Design & Additive Manufacturing',
        points: [
          'CAD design and UAV structural development',
          'Drone frame design workflows',
          'UAV component design principles',
          'Aerodynamics and structural optimization',
          'Additive manufacturing and 3D printing technologies',
          'Prototype development and fabrication concepts',
          'Lightweight structure design methodologies',
          'Drone simulation fundamentals',
          'UAV design validation concepts',
          'Design optimization and workflow integration'
        ]
      },
      {
        title: 'Drone Assembly & System Integration',
        points: [
          'Drone assembly and hardware integration',
          'Flight controller setup and configuration',
          'Sensor integration and calibration',
          'Power distribution and battery management systems',
          'ESC integration and motor tuning',
          'PID tuning and flight optimization',
          'Payload systems and integration workflows',
          'Ground control systems and telemetry setup',
          'Communication systems and diagnostics',
          'Drone maintenance and troubleshooting'
        ]
      },
      {
        title: 'Drone Programming & Automation',
        points: [
          'Mission planning and autonomous flight systems',
          'MAVLink protocol fundamentals',
          'DroneKit and mission automation concepts',
          'Autonomous navigation workflows',
          'Telemetry communication systems',
          'Sensor data acquisition and integration',
          'Flight path optimization concepts',
          'AI-ready drone ecosystem fundamentals',
          'Drone automation and scripting basics',
          'Industrial deployment and operational workflows'
        ]
      }
    ],

    master: [
      'Design UAV airframes and components in CAD',
      'Assemble and integrate drone hardware',
      'Configure flight controllers and tune PID',
      'Program missions with MAVLink and DroneKit',
      'Apply drone safety and regulation standards',
      'Plan and run industrial drone operations'
    ],

    careers: [
      { icon: 'pentool', text: 'Drone Design Engineer' },
      { icon: 'gear', text: 'UAV Systems Engineer' },
      { icon: 'wrench', text: 'Drone Assembly & Integration Engineer' },
      { icon: 'gear', text: 'Drone Maintenance Engineer' },
      { icon: 'code', text: 'UAV Automation Engineer' },
      { icon: 'code', text: 'Drone Programming Specialist' },
      { icon: 'target', text: 'Drone Pilot & Mission Planner' },
      { icon: 'building', text: 'Industrial Drone Operations Specialist' },
      { icon: 'camera', text: 'Surveying & Mapping Drone Specialist' }
    ],

    enroll: [
      { icon: 'cap', text: 'Mechanical Engineering Students and Graduates' },
      { icon: 'plug', text: 'Electronics & Electrical Engineering Students' },
      { icon: 'plane', text: 'Aeronautical & Aerospace Engineering Aspirants' },
      { icon: 'bot', text: 'Robotics and Automation Enthusiasts' },
      { icon: 'plane', text: 'Drone Hobbyists and UAV Enthusiasts' },
      { icon: 'bulb', text: 'Startup Founders and Drone Technology Entrepreneurs' },
      { icon: 'briefcase', text: 'Professionals transitioning into UAV and autonomous systems domains' }
    ]
  }

};