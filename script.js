document.addEventListener('DOMContentLoaded', () => {
  // --- Greeting ---
  const hour = new Date().getHours();
  document.getElementById('greeting').textContent =
    hour < 11 ? 'good morning' : hour < 18 ? 'good afternoon' : 'good evening';

  // --- Project Filter ---
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectItems = document.querySelectorAll('.project-list li');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      filterButtons.forEach(b => {
        b.classList.toggle('active', b === button);
        b.setAttribute('aria-pressed', String(b === button));
      });
      projectItems.forEach(item => {
        item.hidden = filter !== 'all' && item.dataset.category !== filter;
      });
    });
  });

  // --- MFEP Demo (illustrative weights and limits) ---
  const factors = [
    { id: 'grade', weight: 0.4 },
    { id: 'attend', weight: 0.35 },
    { id: 'socio', weight: 0.25 }
  ];

  function updateDemo() {
    let score = 0;
    const parts = factors.map(({ id, weight }) => {
      const value = Number(document.getElementById(`f-${id}`).value);
      document.getElementById(`o-${id}`).textContent = value;
      score += weight * value;
      return `${weight} × ${value}`;
    });
    const level = score < 60 ? 'High risk' : score < 75 ? 'Medium risk' : 'Low risk';
    document.getElementById('demo-level').textContent = level;
    document.getElementById('demo-formula').textContent = `${parts.join(' + ')} = ${score.toFixed(1)}`;
  }

  factors.forEach(({ id }) => document.getElementById(`f-${id}`).addEventListener('input', updateDemo));
  updateDemo();

  // --- Project Modal Logic ---
  const projectModal = document.getElementById('project-modal');
  const closeModal = document.getElementById('close-modal');
  const modalBodyContent = document.getElementById('modal-body-content');
  const openProjectBtns = document.querySelectorAll('.open-project');

  // Every project uses the same case study layout. Sections without data are skipped.
  const projectDetails = {
    'simonika': {
      title: 'SIMONIKA: Performance and Budget Monitoring System',
      subtitle: 'A web-based system that replaces manual spreadsheet reporting with one place to record, approve, and monitor performance and budget realization.',
      image: 'images/simonika_dashboard.jpg',
      meta: [
        ['Role', 'Project Management · System Analysis · Development · Testing'],
        ['Duration', '3 Months'],
        ['Tools & Technologies', 'Laravel 12 · Filament · MySQL · Jira'],
        ['Organization', 'PPSDMAP, Ministry of Transportation (Internship)'],
        ['Stakeholders', '10 stakeholders coordinated']
      ],
      challenge: 'PPSDMAP, a human resources development center in the Ministry of Transportation, reported its performance and budget manually in Google Sheets. Figures were compiled by hand, and there was no built-in approval flow.',
      goal: 'To develop one system where each unit reports its indicators, leaders review them in order, and achievement is calculated from the reported data.',
      roleIntro: 'I managed the 3-month development from scope definition to user testing, coordinated 10 stakeholders, and worked as both system analyst and web developer.',
      role: [
        'Defining the scope through interviews and official documents',
        'Producing the system blueprint and business process flows',
        'Designing a 5-stage workflow for 6 user roles',
        'Developing the system with Laravel and Filament',
        'Validating the calculation logic against the official indicator manual',
        'Planning and tracking tasks and issues in Jira',
        'Delivering weekly progress reports to supervisors and end users',
        'Managing scope changes as rules and deadlines evolved',
        'Running user testing before rollout'
      ],
      requirements: [
        'Performance Indicator & Target Management',
        'Monthly Report Entry with Supporting Evidence',
        'Multi-Stage Report Approval',
        'Return for Revision with Required Notes',
        'Budget Ceiling & Realization Monitoring',
        'Fund Disbursement Targets',
        'Role-Based Dashboards & Access Control',
        'Reporting Schedule & Deadline Reminders'
      ],
      flow: [
        ['fa-file-pen', 'PIC submits report'],
        ['fa-user-check', 'Head of Division'],
        ['fa-users', 'General Affairs Team Lead'],
        ['fa-user-tie', 'Head of General Affairs'],
        ['fa-lock', 'Head of Center: final']
      ],
      flowNote: 'The first three reviewers can return a report with a required note. The PIC then revises and submits it again. Units without a division head go straight to the General Affairs Team Lead.',
      design: 'The dashboard gives each role a view of the indicators, budget, and reports that need their attention.',
      development: [
        'Built calculations for several indicator types: totals, document counts, latest index scores, and weighted composites.',
        'Kept cumulative figures accurate by using the latest reported value instead of adding the same figures twice.',
        'Checked the user role and report status on every approval, and recorded each decision with its reviewer, note, and time.'
      ],
      testing: [
        ['User Testing', '60+ test scenarios'],
        ['Calculation Review', 'Checked against the official indicator manual'],
        ['Key Finding', 'A composite indicator was weighted 70:30 instead of 40:60. It was corrected before reaching official reports.']
      ],
      outcome: 'Delivered a deploy-ready system on schedule. It now serves 10 users and makes reporting faster than the manual spreadsheet process.',
      reflection: 'This project taught me to check every formula against its official source. A system can run without errors and still report the wrong number.'
    },
    'sirena': {
      title: 'SIRENA: Budget Planning System',
      subtitle: 'Sistem Perencanaan Anggaran, a web-based system for preparing, reviewing, and combining work unit budget plans into the yearly budget ceiling.',
      image: 'images/sirena_login.jpg',
      meta: [
        ['Role', 'System Analysis · Development · Testing'],
        ['Tools & Technologies', 'Laravel 12 · Vue · Inertia.js'],
        ['Organization', 'PPSDMAP, Ministry of Transportation (Internship)'],
        ['User Roles', 'Admin · Unit PIC · Division Head · Leadership']
      ],
      challenge: 'Work units at PPSDMAP need to prepare detailed budget plans (RAB), have them reviewed, and combine them into the yearly budget ceiling (pagu). Each step depends on accurate totals and a clear review status.',
      goal: 'To cover budget entry, approval, budget ceilings, and reporting in one workspace with a traceable history.',
      roleIntro: 'I translated the budget planning process into system rules, then built and tested the application.',
      role: [
        'Mapping the budget plan statuses and who can change them',
        'Designing the database for budget codes, plans, and ceilings',
        'Developing features with Laravel, Vue, and Inertia.js',
        'Building Excel and PDF report exports',
        'Writing automated feature tests for the main business rules'
      ],
      requirements: [
        'Budget Plan Entry with Automatic Totals',
        'Submission & Approval Workflow',
        'Return with Notes per Item',
        'Versioned Budget Ceiling Stages',
        'Attachments & Copy from Last Year',
        'Reference Data Management',
        'Activity Log',
        'Excel & PDF Reports'
      ],
      flow: [
        ['fa-file-pen', 'PIC drafts plan'],
        ['fa-paper-plane', 'Submitted'],
        ['fa-user-check', 'Division Head approves'],
        ['fa-clipboard-check', 'Admin accepts'],
        ['fa-coins', 'Budget ceiling'],
        ['fa-file-export', 'Reports']
      ],
      flowNote: 'The budget ceiling moves through four stages: needs (Kebutuhan), indicative (Indikatif), budget (Anggaran), and allocation (Alokasi). Each stage can have revisions with a recorded reason.',
      design: 'One login page leads each user to the menus that match their role.',
      development: [
        'Defined every status change in one workflow service, including who may do it and from which status.',
        'Blocked empty plans and submissions after the input deadline.',
        'Locked accepted plans once the needs-stage ceiling is set, so later figures keep a stable base.',
        'Recorded each status change with the user, note, and total.'
      ],
      testingHead: ['Automated Tests', 'What They Check'],
      testing: [
        ['Approval Flow', 'Submit, return, approve, and accept, including rejected access'],
        ['Calculation', 'Volume and totals without unwanted rounding'],
        ['Budget Ceiling', 'Four stages, revisions, and locked final versions'],
        ['Access Control', 'Each role opens only its own pages and unit data'],
        ['Reports', 'Combined filters and Excel and PDF downloads']
      ],
      outcome: 'Developed one workspace that covers budget entry, approval, budget ceilings, and reports. The review history of each plan can be traced from draft to acceptance.',
      reflection: 'I learned to agree on the business rules first. Once it was clear who could change a budget plan and when, the features and tests were much easier to build.'
    },
    'dropout': {
      title: 'Student Dropout Risk Decision Support System',
      subtitle: 'A web-based decision support system that helps an elementary school identify students at risk of dropping out and choose a follow-up.',
      image: 'images/project1.png?v=1.2',
      meta: [
        ['Role', 'System Analysis · Development (Individual)'],
        ['Duration', 'Nov 2025 - Jun 2026'],
        ['Tools & Technologies', 'Laravel · Blade · MySQL'],
        ['Method', 'Multi-Factor Evaluation Process (MFEP)'],
        ['Project', 'Undergraduate Thesis, Universitas Andalas'],
        ['Dataset', '200+ academic records']
      ],
      challenge: 'SDN 11 Kampung Batu Dalam, an elementary school, needed an objective way to identify students at risk of dropping out. Reviewing records by hand takes time, and warning signs can be missed.',
      goal: 'To score each student with the same weighted criteria, group them by risk level, and suggest a suitable follow-up.',
      roleIntro: 'I completed this thesis project individually, from studying the school’s needs to building the system.',
      role: [
        'Identifying the criteria that affect dropout risk',
        'Translating the MFEP method into system calculations',
        'Designing the database and user access',
        'Developing the application with Laravel',
        'Processing student grade and attendance records'
      ],
      requirements: [
        'Student, Class & Subject Data',
        'Grade & Attendance Import',
        'Configurable Criteria & Weights',
        'MFEP Risk Calculation',
        'Risk Ranking & Dominant Factor',
        'Follow-Up Recommendations',
        'Comments between Teacher & Principal',
        'PDF Report'
      ],
      flow: [
        ['fa-file-import', 'Import records'],
        ['fa-eye', 'Preview data'],
        ['fa-calculator', 'MFEP calculation'],
        ['fa-ranking-star', 'Risk ranking'],
        ['fa-comments', 'Follow-up'],
        ['fa-file-pdf', 'Report']
      ],
      flowNote: 'The system has three roles: admin manages master data, homeroom teachers import records and run the analysis, and the principal reviews the results.',
      design: 'The interface presents risk lists, academic statistics, and warning categories so teachers can see who needs attention first.',
      development: [
        'Used four main criteria: average grade, absences, parents’ occupation, and parents’ education.',
        'Converted each criterion to a 1 to 5 scale, divided it by 5, then multiplied it by the criterion weight.',
        'Added the weighted scores and grouped students into risk categories with quartiles.',
        'Identified the dominant factor for each student and matched it with a recommendation.'
      ],
      testing: [['Validation', 'Risk classifications checked against the documented requirements']],
      outcome: 'Built a working web system that turns student records into a risk list, a dominant factor, and a recommended follow-up for each student.',
      reflection: 'I learned that a score is only useful when people can understand it. Showing the dominant factor gives teachers a clear place to start.'
    },
    'cloud-task': {
      title: 'Task Manager API',
      subtitle: 'A lightweight REST API for creating, reading, updating, and deleting tasks, built for a cloud computing course.',
      image: 'images/project2.png?v=1.2',
      meta: [
        ['Role', 'Backend Development (Individual)'],
        ['Tools & Technologies', 'Node.js · Express · UUID · CORS'],
        ['Project', 'Cloud Computing Course']
      ],
      challenge: 'A to-do application needs a backend that a separate frontend can call, with predictable responses and clear errors.',
      goal: 'To build a small REST API with full task management and a consistent response format, ready to run in a cloud environment.',
      roleIntro: 'I designed and built the backend individually.',
      role: [
        'Designing the API endpoints and task structure',
        'Developing the CRUD operations with Express',
        'Validating required fields',
        'Handling errors and unknown endpoints'
      ],
      requirements: [
        'List All Tasks',
        'Create a Task',
        'View a Task by ID',
        'Update a Task',
        'Delete a Task',
        'Consistent Success & Error Responses'
      ],
      flow: [
        ['fa-display', 'Client'],
        ['fa-shield-halved', 'CORS & JSON'],
        ['fa-route', 'Express route'],
        ['fa-list-check', 'Validation'],
        ['fa-code', 'JSON response']
      ],
      development: [
        'Gave each new task a unique ID with UUID and a creation time.',
        'Returned clear 400 and 404 errors for missing fields and unknown tasks.',
        'Read the port from an environment variable so the hosting service can set it.',
        'Stored tasks in memory to keep the course project simple. Data resets when the server restarts.'
      ],
      outcome: 'Completed a working REST API with five task operations that a frontend can use directly.',
      reflection: 'This project helped me understand how a frontend and backend communicate. The next step would be a database, so tasks remain after a restart.'
    },
    'siaga': {
      title: 'SIAGA: Student Issue and Sentiment Tracker',
      subtitle: 'Sistem Isu dan Aspirasi Gawat Akademik, a web-based system that helps the student executive body monitor student opinions and academic issues.',
      image: 'images/siaga_preview.png',
      meta: [
        ['Role', 'Data Analysis · Development (Individual)'],
        ['Tools & Technologies', 'Python · Excel'],
        ['Method', 'Sentiment Analysis · Warning Thresholds'],
        ['Organization', 'BEM KM Universitas Andalas'],
        ['Dataset', 'Student opinions and survey entries']
      ],
      challenge: 'The student executive body (BEM KM UNAND) struggled to monitor public opinion and spot student complaints about faculty policies.',
      goal: 'To turn unstructured student feedback into sentiment figures per faculty and flag issues that need attention.',
      role: [
        'Preparing student opinion data',
        'Developing the opinion parser and sentiment calculation in Python',
        'Setting thresholds for negative sentiment warnings',
        'Creating visual summaries per faculty'
      ],
      requirements: ['CSV & Excel Upload', 'Issues & Topics per Faculty', 'Early Warning Alerts', 'Follow-Up Recommendations'],
      flow: [
        ['fa-file-arrow-up', 'Upload data'],
        ['fa-filter', 'Parse opinions'],
        ['fa-face-smile', 'Sentiment'],
        ['fa-bell', 'Threshold check'],
        ['fa-chart-column', 'Dashboard']
      ],
      design: 'The dashboard groups issues and trending topics by faculty.',
      development: [
        'Calculated sentiment percentages from the parsed opinions.',
        'Triggered a warning when negative sentiment passes a set threshold.',
        'Linked negative feedback to follow-up recommendations.'
      ],
      outcome: 'Produced a dashboard that organizes student sentiment by faculty and issue urgency, giving the organization a clearer basis for discussing academic policy.'
    },
    'databencana': {
      title: 'DataBencana: Global Disasters, 1900 to 2021',
      subtitle: 'An interactive dashboard for exploring more than a century of natural disaster records.',
      image: 'images/databencana_preview.png',
      meta: [
        ['Role', 'Data Analysis · Visualization (Individual)'],
        ['Tools & Technologies', 'Python · Pandas · Plotly'],
        ['Method', 'Geographic Mapping · Time Series'],
        ['Dataset', 'NASA EOSDIS and public disaster records']
      ],
      challenge: 'Over 120 years of global disaster records are difficult to understand in table form, especially when comparing places, periods, and disaster types.',
      goal: 'To make the records easy to explore through maps, timelines, and filters.',
      role: [
        'Cleaning and filtering the public dataset',
        'Preparing location data for mapping',
        'Designing the charts and filters',
        'Developing the interactive dashboard'
      ],
      requirements: ['Disaster Location Map', 'Trends over Time', 'Filter by Disaster Type', 'Casualty & Financial Impact'],
      flow: [
        ['fa-database', 'Public data'],
        ['fa-broom', 'Clean with Pandas'],
        ['fa-location-dot', 'Map locations'],
        ['fa-chart-line', 'Plot trends'],
        ['fa-sliders', 'Explore']
      ],
      design: 'Maps show where disasters happened, while timelines show how their scale and impact changed.',
      development: [
        'Processed the records with Pandas.',
        'Plotted latitude and longitude markers with Plotly.',
        'Built timelines for casualties, financial impact, and aid distribution.'
      ],
      outcome: 'Built an interactive dashboard that lets users explore global disaster patterns by location, period, and type.'
    },
    'elistrik': {
      title: 'E-Listrik: EV Policy Sentiment Analysis',
      subtitle: 'A sentiment classifier for YouTube comments about electric vehicle incentive policies in Indonesia.',
      image: 'images/elistrik_sentiment.jpg',
      meta: [
        ['Role', 'Data Analysis · Machine Learning (Individual)'],
        ['Tools & Technologies', 'Python · Excel'],
        ['Method', 'Multinomial Naive Bayes'],
        ['Dataset', 'YouTube comments on EV policy']
      ],
      challenge: 'Reading a large number of comments manually to understand the public response to electric vehicle policies is slow and hard to scale.',
      goal: 'To classify comments as positive, neutral, or negative and summarize the public response.',
      role: [
        'Preparing Indonesian comment data',
        'Building the text preprocessing steps',
        'Training the Naive Bayes model',
        'Evaluating and visualizing the results'
      ],
      flow: [
        ['fa-comments', 'Comments'],
        ['fa-broom', 'Clean text'],
        ['fa-scissors', 'Stopwords & stemming'],
        ['fa-brain', 'Naive Bayes'],
        ['fa-chart-pie', 'Sentiment']
      ],
      design: 'Charts show the share of each sentiment so the overall response can be read quickly.',
      development: [
        'Removed symbols, normalized words, removed stopwords, and applied Indonesian stemming.',
        'Trained a Multinomial Naive Bayes model with three sentiment labels.'
      ],
      testing: [['Model Evaluation', 'K-fold cross-validation']],
      outcome: 'Produced a model and visual summary that group public comments into positive, neutral, and negative sentiment.'
    },
    'heartcare': {
      title: 'HeartCare AI: Heart Disease Risk Prediction',
      subtitle: 'A web application that estimates heart disease risk from health measurements with a Random Forest model.',
      image: 'images/heartcare_age_risk.jpg',
      meta: [
        ['Role', 'Machine Learning · Web Development (Individual)'],
        ['Tools & Technologies', 'Python · Flask'],
        ['Method', 'Random Forest Classifier'],
        ['Dataset', 'Patient clinical parameters']
      ],
      challenge: 'Heart disease risk depends on several health measurements, which are difficult to weigh together without a model.',
      goal: 'To estimate risk from a simple health form and show the factors behind the prediction.',
      role: [
        'Exploring patient health data',
        'Training the Random Forest model',
        'Developing the web form and prediction page',
        'Visualizing risk patterns and influential factors'
      ],
      requirements: ['Health Data Form', 'Risk Probability', 'Influential Factors', 'Data Visualization'],
      flow: [
        ['fa-heart-pulse', 'Health data'],
        ['fa-brain', 'Random Forest'],
        ['fa-percent', 'Risk probability'],
        ['fa-chart-column', 'Factors']
      ],
      design: 'The chart above shows how heart disease risk is distributed across age groups.',
      development: [
        'Used inputs such as age, blood pressure, cholesterol, and EKG results.',
        'Connected the trained model to a Flask web form.',
        'Added histograms and correlation charts to explain the data.'
      ],
      outcome: 'Built a web tool that shows a risk percentage and its main factors. It is a learning project, not a replacement for a medical diagnosis.'
    },
    'tokopedia': {
      title: 'Tokopedia Review Sentiment Analysis',
      subtitle: 'A text analysis project that looks for customer satisfaction factors in e-commerce product reviews.',
      image: 'images/tokopedia_sentiment.jpg',
      meta: [
        ['Role', 'Data Analysis (Individual)'],
        ['Tools & Technologies', 'Python · Excel'],
        ['Method', 'Text Mining · Rating Correlation'],
        ['Dataset', 'Product reviews and star ratings']
      ],
      challenge: 'E-commerce platforms receive too many product reviews to read one by one, so recurring complaints can go unnoticed.',
      goal: 'To find what customers praise or complain about and compare it with their star ratings.',
      role: [
        'Preparing unstructured review data',
        'Extracting common complaints and praised features',
        'Comparing review sentiment with star ratings',
        'Summarizing the findings into recommendations'
      ],
      flow: [
        ['fa-star', 'Reviews'],
        ['fa-broom', 'Prepare text'],
        ['fa-magnifying-glass-chart', 'Text mining'],
        ['fa-scale-balanced', 'Compare ratings'],
        ['fa-lightbulb', 'Recommendations']
      ],
      design: 'The visualization summarizes review sentiment so patterns are easier to compare.',
      development: [
        'Parsed review text to find recurring customer concerns.',
        'Compared text sentiment with the star rating of each review.'
      ],
      outcome: 'Compiled the main satisfaction factors and complaint patterns into a report with recommendations.'
    },
    'politikcheck': {
      title: 'PolitikCheck: Political Hoax Detector',
      subtitle: 'A machine learning web interface that classifies Indonesian political news as valid or hoax.',
      image: 'images/politikcheck_preview.png',
      meta: [
        ['Role', 'Machine Learning · Development (Individual)'],
        ['Tools & Technologies', 'Python · Excel'],
        ['Method', 'Supervised Text Classification'],
        ['Dataset', 'Online political news and statements']
      ],
      challenge: 'False political news can spread quickly, and checking many entries manually takes time.',
      goal: 'To help users screen political news by classifying each entry as valid or hoax.',
      role: [
        'Preparing Indonesian political news data',
        'Training the text classification model',
        'Developing the dataset upload and result pages',
        'Evaluating the model'
      ],
      requirements: ['Excel Dataset Upload', 'Valid or Hoax Classification', 'Model Evaluation Charts', 'News Summary & Hoax Ratio'],
      flow: [
        ['fa-file-excel', 'Upload news'],
        ['fa-broom', 'Prepare text'],
        ['fa-brain', 'Classify'],
        ['fa-shield-halved', 'Valid or hoax'],
        ['fa-chart-pie', 'Summary']
      ],
      design: 'The interface brings classification results and summary figures together on one page.',
      development: [
        'Trained a supervised classifier on Indonesian political text.',
        'Supported Excel uploads to evaluate new entries.'
      ],
      testing: [['Model Evaluation', 'Confusion matrix, precision, and recall']],
      outcome: 'Built a web tool that classifies uploaded news and reports the hoax ratio. The result supports, but does not replace, fact-checking.'
    }
  };

  function renderCaseStudy(p) {
    const list = items => `<ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>`;
    const sections = [];
    const add = (title, body) => sections.push({ title, body });

    add('Overview', `
      <div class="cs-grid-2">
        <div class="cs-card"><h4><i class="fa-solid fa-triangle-exclamation"></i> The Challenge</h4><p>${p.challenge}</p></div>
        <div class="cs-card"><h4><i class="fa-solid fa-bullseye"></i> The Goal</h4><p>${p.goal}</p></div>
      </div>`);
    add('My Role', `
      <div class="cs-card">
        ${p.roleIntro ? `<p class="cs-lead">${p.roleIntro}</p>` : ''}
        <h5 class="cs-label">Key Responsibilities</h5>
        ${list(p.role)}
      </div>`);
    if (p.requirements) add('Key Requirements', `
      <div class="cs-req-grid">${p.requirements.map((r, i) => `
        <div class="cs-req-card">
          <div class="req-num">Requirement ${String(i + 1).padStart(2, '0')}</div>
          <div class="req-title">${r}</div>
        </div>`).join('')}
      </div>`);
    add('System Flow', `
      <div class="cs-flow-diagram">${p.flow.map(([icon, label]) =>
        `<div class="cs-flow-step"><i class="fa-solid ${icon}"></i> ${label}</div>`
      ).join('<span class="cs-flow-arrow">➔</span>')}</div>
      ${p.flowNote ? `<p class="cs-note">${p.flowNote}</p>` : ''}`);
    add(p.design ? 'Interface and Visuals' : 'Preview', `
      <div class="cs-card">
        <img src="${p.image}" alt="${p.title}" class="modal-img cs-shot">
        ${p.design ? `<p>${p.design}</p>` : ''}
      </div>`);
    add('Development', `<div class="cs-card">${list(p.development)}</div>`);
    if (p.testing) {
      const head = p.testingHead || ['Testing', 'Result'];
      add('Testing', `
        <div class="cs-card">
          <table class="cs-testing-table">
            <thead><tr><th>${head[0]}</th><th>${head[1]}</th></tr></thead>
            <tbody>${p.testing.map(([a, b]) => `<tr><td><strong>${a}</strong></td><td>${b}</td></tr>`).join('')}</tbody>
          </table>
        </div>`);
    }
    add('Outcome', `<div class="cs-card"><p>${p.outcome}</p></div>`);
    if (p.reflection) add('Reflection', `
      <div class="cs-reflection-card">
        <h5 class="cs-label">What I Learned</h5>
        <blockquote>"${p.reflection}"</blockquote>
      </div>`);

    return `
      <div class="cs-container">
        <div class="cs-hero">
          <h3 class="modal-title">${p.title}</h3>
          <p class="cs-hero-subtitle">${p.subtitle}</p>
          <div class="cs-meta-grid">${p.meta.map(([label, value]) =>
            `<div class="cs-meta-item"><h5>${label}</h5><p>${value}</p></div>`).join('')}
          </div>
        </div>
        ${sections.map((s, i) => `
        <div class="cs-section">
          <div class="cs-section-header">
            <span class="cs-section-num">${String(i + 1).padStart(2, '0')}</span>
            <h4 class="cs-section-title">${s.title}</h4>
          </div>
          ${s.body}
        </div>`).join('')}
      </div>`;
  }

  let lastOpened = null;

  openProjectBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projId = btn.getAttribute('data-project');
      const data = projectDetails[projId];

      if (data || projId === 'wsa-telkom') {
        if (projId === 'wsa-telkom') {
          modalBodyContent.innerHTML = `
            <div class="cs-container">
              <!-- Hero & Metadata -->
              <div class="cs-hero">
                <h3 class="modal-title">WSA Ticket Monitoring System</h3>
                <p class="cs-hero-subtitle">A web-based system designed to streamline ticket monitoring and improve visibility of ticket progress.</p>
                
                <div class="cs-meta-grid">
                  <div class="cs-meta-item">
                    <h5>Role</h5>
                    <p>Project Coordination · System Analysis · UI/UX · Development · Testing</p>
                  </div>
                  <div class="cs-meta-item">
                    <h5>Duration</h5>
                    <p>2 Months</p>
                  </div>
                  <div class="cs-meta-item">
                    <h5>Tools & Technologies</h5>
                    <p>Laravel · MySQL · Figma · SQL</p>
                  </div>
                  <div class="cs-meta-item">
                    <h5>Organization</h5>
                    <p>PT Telkom Indonesia (Internship)</p>
                  </div>
                  <div class="cs-meta-item">
                    <h5>Team</h5>
                    <p>3-member cross-functional team</p>
                  </div>
                </div>
              </div>

              <!-- 01 — Overview -->
              <div class="cs-section">
                <div class="cs-section-header">
                  <span class="cs-section-num">01</span>
                  <h4 class="cs-section-title">Overview</h4>
                </div>
                <div class="cs-grid-2">
                  <div class="cs-card">
                    <h4><i class="fa-solid fa-triangle-exclamation"></i> The Challenge</h4>
                    <p>Managing and monitoring service tickets can become challenging when ticket information, progress, and issue tracking are not centralized in a single system.</p>
                  </div>
                  <div class="cs-card">
                    <h4><i class="fa-solid fa-bullseye"></i> The Goal</h4>
                    <p>To develop a centralized ticket monitoring system that enables users to monitor ticket information and progress more efficiently.</p>
                  </div>
                </div>
              </div>

              <!-- 02 — My Role -->
              <div class="cs-section">
                <div class="cs-section-header">
                  <span class="cs-section-num">02</span>
                  <h4 class="cs-section-title">My Role</h4>
                </div>
                <div class="cs-card">
                  <p style="margin-bottom: 1rem; font-weight: 500; color: var(--text-primary);">Throughout the project, I contributed to the end-to-end process from requirement identification and system analysis to interface design, implementation, and testing.</p>
                  <h5 style="color: var(--accent-primary); margin-bottom: 0.8rem; font-size: 0.95rem; text-transform: uppercase; letter-spacing: 0.5px;">Key Responsibilities:</h5>
                  <ul>
                    <li>Coordinating project activities within the team</li>
                    <li>Identifying and documenting 8 business and user requirements</li>
                    <li>Translating requirements into functional specifications, process workflows, and technical documentation</li>
                    <li>Designing 30+ UI screens and system flows</li>
                    <li>Developing system features using Laravel</li>
                    <li>Managing data using MySQL</li>
                    <li>Conducting functional testing</li>
                    <li>Identifying and documenting system issues</li>
                  </ul>
                </div>
              </div>

              <!-- 03 — Requirement Analysis -->
              <div class="cs-section">
                <div class="cs-section-header">
                  <span class="cs-section-num">03</span>
                  <h4 class="cs-section-title">Requirement Analysis</h4>
                </div>
                <div class="cs-req-grid">
                  <div class="cs-req-card">
                    <div class="req-num">Requirement 01</div>
                    <div class="req-title">Ticket Monitoring Dashboard</div>
                  </div>
                  <div class="cs-req-card">
                    <div class="req-num">Requirement 02</div>
                    <div class="req-title">Ticket Status Tracking</div>
                  </div>
                  <div class="cs-req-card">
                    <div class="req-num">Requirement 03</div>
                    <div class="req-title">User Role & Access Control</div>
                  </div>
                  <div class="cs-req-card">
                    <div class="req-num">Requirement 04</div>
                    <div class="req-title">Ticket Search & Filtering Engine</div>
                  </div>
                  <div class="cs-req-card">
                    <div class="req-num">Requirement 05</div>
                    <div class="req-title">Node Error & Incident Logging</div>
                  </div>
                  <div class="cs-req-card">
                    <div class="req-num">Requirement 06</div>
                    <div class="req-title">Historical Data Archiving</div>
                  </div>
                  <div class="cs-req-card">
                    <div class="req-num">Requirement 07</div>
                    <div class="req-title">Ticket Resolution Assignment</div>
                  </div>
                  <div class="cs-req-card">
                    <div class="req-num">Requirement 08</div>
                    <div class="req-title">Operational Summary Reporting</div>
                  </div>
                </div>
              </div>

              <!-- 04 — System Flow -->
              <div class="cs-section">
                <div class="cs-section-header">
                  <span class="cs-section-num">04</span>
                  <h4 class="cs-section-title">System Flow</h4>
                </div>
                <div class="cs-flow-diagram">
                  <div class="cs-flow-step"><i class="fa-solid fa-user"></i> User</div>
                  <span class="cs-flow-arrow">➔</span>
                  <div class="cs-flow-step"><i class="fa-solid fa-right-to-bracket"></i> Login</div>
                  <span class="cs-flow-arrow">➔</span>
                  <div class="cs-flow-step"><i class="fa-solid fa-chart-line"></i> Dashboard</div>
                  <span class="cs-flow-arrow">➔</span>
                  <div class="cs-flow-step"><i class="fa-solid fa-ticket"></i> Ticket Monitoring</div>
                  <span class="cs-flow-arrow">➔</span>
                  <div class="cs-flow-step"><i class="fa-solid fa-circle-info"></i> Ticket Detail</div>
                  <span class="cs-flow-arrow">➔</span>
                  <div class="cs-flow-step"><i class="fa-solid fa-arrows-rotate"></i> Update/Tracking</div>
                  <span class="cs-flow-arrow">➔</span>
                  <div class="cs-flow-step"><i class="fa-solid fa-file-export"></i> Reporting</div>
                </div>
              </div>

              <!-- 05 — UI/UX Design -->
              <div class="cs-section">
                <div class="cs-section-header">
                  <span class="cs-section-num">05</span>
                  <h4 class="cs-section-title">UI/UX Design</h4>
                </div>
                <div class="cs-card">
                  <img src="images/project3.png?v=1.2" alt="WSA Dashboard Interface" class="modal-img" style="max-height: 350px;">
                  <p style="margin-top: 1rem;">The dashboard was designed to provide users with an overview of ticket status and enable faster access to important ticket information.</p>
                </div>
              </div>

              <!-- 06 — Development -->
              <div class="cs-section">
                <div class="cs-section-header">
                  <span class="cs-section-num">06</span>
                  <h4 class="cs-section-title">Development</h4>
                </div>
                <div class="cs-card">
                  <h5 style="color: var(--accent-primary); margin-bottom: 0.5rem; text-transform: uppercase; letter-spacing: 0.5px; font-size: 0.85rem;">Technology Stack</h5>
                  <p style="font-weight: 600; color: var(--text-primary); margin-bottom: 1rem;">Laravel · MySQL · HTML/CSS · JavaScript</p>
                  <p>Developed core ticketing controllers, database migrations, and real-time interface rendering using PHP Laravel framework and MySQL relational schemas.</p>
                </div>
              </div>

              <!-- 07 — Testing -->
              <div class="cs-section">
                <div class="cs-section-header">
                  <span class="cs-section-num">07</span>
                  <h4 class="cs-section-title">Testing</h4>
                </div>
                <div class="cs-card">
                  <table class="cs-testing-table">
                    <thead>
                      <tr>
                        <th>Testing Phase</th>
                        <th>Result</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>Functional Testing</strong></td>
                        <td>40+ test cases executed</td>
                      </tr>
                      <tr>
                        <td><strong>Issues Identified</strong></td>
                        <td>15+ issues logged</td>
                      </tr>
                      <tr>
                        <td><strong>Resolution</strong></td>
                        <td>15+ issues resolved to support deployment readiness</td>
                      </tr>
                    </tbody>
                  </table>

                  <h5 style="color: var(--accent-primary); margin-top: 1.5rem; margin-bottom: 0.8rem; font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.5px;">Key Test Case Highlights:</h5>
                  
                  <div class="cs-test-case-box">
                    <h5>TC-01: Authentication & Role-Based Access Control <span class="cs-test-status">Passed</span></h5>
                    <p style="margin: 0; font-size: 0.88rem;">Verified that unauthorized operational staff cannot access administrative ticket configuration panels.</p>
                  </div>
                  <div class="cs-test-case-box">
                    <h5>TC-02: Ticket Status State Transition <span class="cs-test-status">Passed</span></h5>
                    <p style="margin: 0; font-size: 0.88rem;">Validated that updating a ticket state from 'In Progress' to 'Resolved' automatically triggers timestamp logging and notifies the assigned handler.</p>
                  </div>
                  <div class="cs-test-case-box">
                    <h5>TC-03: High-Volume Data Query Performance <span class="cs-test-status">Passed</span></h5>
                    <p style="margin: 0; font-size: 0.88rem;">Tested searching and sorting through historical ticket entries after applying database indexing.</p>
                  </div>
                </div>
              </div>

              <!-- 08 — Outcome -->
              <div class="cs-section">
                <div class="cs-section-header">
                  <span class="cs-section-num">08</span>
                  <h4 class="cs-section-title">Outcome</h4>
                </div>
                <div class="cs-card">
                  <p>The system was delivered on schedule with 4 functional modules. It provided a centralized platform for monitoring ticket information and progress, while testing helped identify and resolve issues before deployment.</p>
                </div>
              </div>

              <!-- 09 — Reflection -->
              <div class="cs-section">
                <div class="cs-section-header">
                  <span class="cs-section-num">09</span>
                  <h4 class="cs-section-title">Reflection</h4>
                </div>
                <div class="cs-reflection-card">
                  <h5 style="color: var(--accent-primary); margin-bottom: 0.6rem; text-transform: uppercase; letter-spacing: 1px; font-size: 0.8rem;">What I Learned</h5>
                  <blockquote>"This project strengthened my understanding of how business requirements are translated into functional system requirements and user interfaces. I also learned the importance of structured testing and iterative improvement throughout the development process."</blockquote>
                </div>
              </div>
            </div>
          `;
        } else {
          modalBodyContent.innerHTML = renderCaseStudy(data);
        }

        projectModal.style.display = 'flex';
        projectModal.querySelector('.modal-content').scrollTop = 0;
        setTimeout(() => {
          projectModal.classList.add('open');
        }, 10);
        document.body.style.overflow = 'hidden'; // Disable page scroll
        lastOpened = btn;
        closeModal.focus({ preventScroll: true });
      }
    });
  });

  function closeProjectModal() {
    projectModal.classList.remove('open');
    setTimeout(() => {
      projectModal.style.display = 'none';
    }, 300);
    document.body.style.overflow = ''; // Enable page scroll
    if (lastOpened) lastOpened.focus({ preventScroll: true });
  }

  if (closeModal) {
    closeModal.addEventListener('click', closeProjectModal);
  }

  // Close modal with the Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal.classList.contains('open')) {
      closeProjectModal();
    }
  });

  // Close modal when clicking outside of content
  window.addEventListener('click', (e) => {
    if (e.target === projectModal) {
      closeProjectModal();
    }
  });

  // --- Theme Toggle Logic ---
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = themeToggle ? themeToggle.querySelector('i') : null;

  // Check saved theme or system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  
  if (savedTheme === 'light' || (!savedTheme && systemPrefersLight)) {
    document.body.classList.add('light-theme');
    if (themeIcon) {
      themeIcon.className = 'fa-solid fa-sun';
    }
  } else {
    document.body.classList.remove('light-theme');
    if (themeIcon) {
      themeIcon.className = 'fa-solid fa-moon';
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('light-theme');
      const isLight = document.body.classList.contains('light-theme');
      localStorage.setItem('theme', isLight ? 'light' : 'dark');
      
      if (themeIcon) {
        themeIcon.className = isLight ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
      }
    });
  }
});
