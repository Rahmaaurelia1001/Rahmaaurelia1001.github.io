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

  const projectDetails = {
    'simonika': {
      title: 'SIMONIKA: Performance and Budget Monitoring System',
      image: 'images/simonika_dashboard.jpg',
      tags: ['Web App', 'Laravel 12', 'Filament'],
      metadata: {
        team: 'System Analyst & Web Developer Intern, coordinating 10 stakeholders',
        method: 'Stakeholder interviews, business process flows, Jira tracking',
        tools: 'Laravel 12, Filament, MySQL, Jira'
      },
      problem: 'PPSDMAP, a human resources development center in the Ministry of Transportation, reported its performance and budget manually in Google Sheets.',
      actions: [
        'Managed the 3-month development and delivered weekly progress reports to supervisors and end users.',
        'Defined the scope through interviews and official documents, then produced the blueprint and business process flows.',
        'Designed a 5-stage approval workflow for 6 user roles.',
        'Validated the calculation logic against the official indicator manual.',
        'Ran user testing with 60+ test scenarios before rollout.'
      ],
      result: 'Delivered a deploy-ready system on schedule. It now serves 10 users.',
      impacts: [
        'Made reporting faster than the manual spreadsheet process.',
        'Caught a weighting error in a composite indicator (70:30 instead of 40:60) before it reached official reports.'
      ]
    },
    'sirena': {
      title: 'SIRENA: Sistem Perencanaan Anggaran (Budget Planning System)',
      image: 'images/sirena_login.jpg',
      tags: ['Web App', 'Laravel 12', 'Vue', 'Inertia.js'],
      metadata: {
        team: 'System Analyst & Web Developer Intern (PPSDMAP)',
        method: 'Role-based approval workflow with automated feature tests',
        tools: 'Laravel 12, Vue, Inertia.js, PhpSpreadsheet, Dompdf'
      },
      problem: 'Work units at PPSDMAP need to prepare detailed budget plans (RAB), have them reviewed, and combine them into the yearly budget ceiling (pagu).',
      actions: [
        'Built budget plan entry with automatic volume and total calculations.',
        'Implemented submission, approval, return with notes, and final acceptance for each role.',
        'Added versioned budget ceiling stages, from initial needs to allocation.',
        'Added activity logs and Excel and PDF report exports.'
      ],
      result: 'Developed one workspace that covers budget entry, approval, budget ceilings, and reports.',
      impacts: [
        'Every status change is recorded with the user, notes, and total, so the review history can be traced.',
        'Accepted budget plans lock once the budget ceiling is set.'
      ]
    },
    'dropout': {
      title: 'Predictive Student Retention System (SPK-MFEP)',
      image: 'images/project1.png?v=1.2',
      tags: ['Web App', 'Laravel', 'Blade'],
      metadata: {
        team: 'Individual (Thesis Project)',
        method: 'Multi-Factor Evaluation Process (MFEP)',
        dataset: 'Student Academic & Attendance Records',
        tools: 'Laravel, PHP, MySQL, Blade Template'
      },
      problem: 'SDN 11 Kampung Batu Dalam, an elementary school, needed an objective way to identify students at risk of dropping out. Manually reviewing student records is time-consuming and prone to human oversight.',
      actions: [
        'Coded a Decision Support System (DSS) using the MFEP algorithm.',
        'Preprocessed student attendance and academic scores.',
        'Set evaluation weights to calculate individual risk factors.'
      ],
      result: 'Deployed a responsive web portal displaying student risk lists, academic statistics, and warning categories.',
      impacts: [
        'Reduced assessment reviews from weeks of manual sorting to minutes.',
        'Enabled early guidance counseling interventions for high-risk profiles.'
      ]
    },
    'cloud-task': {
      title: 'Stateless Enterprise Task Manager API',
      image: 'images/project2.png?v=1.2',
      tags: ['Backend API', 'Node.js', 'Cloud Computing'],
      metadata: {
        team: 'Individual (Cloud Course Project)',
        method: 'RESTful API Design & Stateless Middleware',
        dataset: 'Dynamic Task Records',
        tools: 'Node.js, Express, Javascript'
      },
      problem: 'Developing lightweight APIs that track tasks asynchronously requires clean security CORS policies and stateless request validation.',
      actions: [
        'Created Express server endpoints with full CRUD capabilities.',
        'Structured middleware layers for input sanitation.',
        'Handled client authentication and identification using UUIDs.'
      ],
      result: 'Implemented a fast, stateless, and secure RESTful backend interface.',
      impacts: [
        'Provided reusable stateless endpoints that streamline frontend integrations.',
        'Minimized development overhead for client-side task operations.'
      ]
    },
    'wsa-telkom': {
      title: 'WSA Telecom Integration & Ticket Monitor',
      image: 'images/project3.png?v=1.2',
      tags: ['Web App', 'Telkom Enterprise', 'Laravel'],
      metadata: {
        team: '3-member cross-functional team (PT Telkom Internship)',
        method: 'Full Stack Web Development & Database Indexing',
        dataset: 'System integration nodes and ticket logs',
        tools: 'Laravel, PHP, MySQL'
      },
      problem: 'Real-time integration and network node logs at PT Telkom were scattered, making node error tracking delayed.',
      actions: [
        'Developed a centralized integration dashboard using Laravel.',
        'Indexed database queries to search and sort ticket records quickly.',
        'Designed real-time controller logs to aggregate server state.'
      ],
      result: 'Implemented a clean monitoring interface displaying live network tickets and node operational states.',
      impacts: [
        'Accelerated coordination between technical divisions.',
        'Prevented system synchronization lags and shortened reaction times.'
      ]
    },

    'siaga': {
      title: 'SIAGA Sentiment & Issue Tracker',
      image: 'images/siaga_preview.png',
      tags: ['Data Analytics', 'Sentiment Analysis', 'Python'],
      metadata: {
        team: 'Individual (BEM KM UNAND)',
        method: 'Sentiment Analysis & Early Warning Thresholds',
        dataset: 'Student opinion records and survey entries',
        tools: 'Python, Excel'
      },
      problem: 'The student executive body (BEM KM UNAND) struggled to monitor public opinions and spot student complaints about faculty policies.',
      actions: [
        'Designed a Python opinion parser and calculated sentiment percentages.',
        'Established threshold warnings for negative trend detection.',
        'Created visual feedback metrics grouped per faculty.'
      ],
      result: 'Generated a live sentiment database categorized by faculty and issue urgency.',
      impacts: [
        'Shortened issue collection times, allowing faster academic policy discussions.',
        'Automated sentiment classification of unstructured feedback text.'
      ]
    },
    'databencana': {
      title: 'DataBencana Dashboard',
      image: 'images/databencana_preview.png',
      tags: ['Data Analytics', 'Visualization', 'Python'],
      metadata: {
        team: 'Individual',
        method: 'Geographic Mapping & Time Series Plotting',
        dataset: 'Global disaster entries (1900 - 2021)',
        tools: 'Python (Pandas/Plotly)'
      },
      problem: 'Over 120 years of global natural disaster records are too complex to query or inspect for policy preparation without geographic plotting.',
      actions: [
        'Wrangled and filtered public data entries using Pandas.',
        'Geocoded coordinates and plotted map markers with Plotly.',
        'Compiled timelines displaying victim rates and relief distributions.'
      ],
      result: 'Constructed an interactive web dashboard for natural disaster trends.',
      impacts: [
        'Streamlined access to global disaster histories, improving data exploratory speed.',
        'Synthesized dense multi-decade global logs into accessible charts.'
      ]
    },
    'elistrik': {
      title: 'E-Listrik EV Sentiment',
      image: 'images/elistrik_sentiment.jpg',
      tags: ['Data Analytics', 'Naive Bayes', 'NLP'],
      metadata: {
        team: 'Individual',
        method: 'Indonesian Text Preprocessing & Naive Bayes',
        dataset: 'Comment records regarding EV policies',
        tools: 'Python, Excel'
      },
      problem: 'Reviewing thousands of comment strings manually to gauge response toward electric vehicle policies is slow and scale-limited.',
      actions: [
        'Preprocessed comments by removing symbols, normalization, and stemming.',
        'Trained a Multinomial Naive Bayes model to categorize comments.',
        'Validated results using K-fold Cross Validation.'
      ],
      result: 'Classed public opinion comments into positive, negative, and neutral metrics.',
      impacts: [
        'Automated policy feedback analysis, replacing weeks of manual categorization.',
        'Provided statistical distribution charts mapping overall public responses.'
      ]
    },
    'heartcare': {
      title: 'HeartCare AI Heart Risk Predictor',
      image: 'images/heartcare_age_risk.jpg',
      tags: ['Data Analytics', 'Random Forest', 'Web App'],
      metadata: {
        team: 'Individual',
        method: 'Random Forest Machine Learning Model',
        dataset: 'Patient clinical parameters',
        tools: 'Python, Flask, Random Forest Classifier'
      },
      problem: 'Diagnostic heart disease risk predictions are hard to aggregate quickly from multiple patient test values without automated guidance.',
      actions: [
        'Trained a Random Forest classifier model on patient metrics.',
        'Developed a web form taking inputs like age, cholesterol, and EKG data.',
        'Designed logic to compute risk probability percentages instantly.'
      ],
      result: 'Designed a web tool displaying heart risk probability percentages and factor weightings.',
      impacts: [
        'Provided medical support staff with quick risk pre-screeners.',
        'Visualized risk correlations and age histograms to assist analysis.'
      ]
    },
    'tokopedia': {
      title: 'Tokopedia Reviews Analysis',
      image: 'images/tokopedia_sentiment.jpg',
      tags: ['Data Analytics', 'Big Data', 'E-Commerce'],
      metadata: {
        team: 'Individual',
        method: 'Text Mining & Rating Correlations',
        dataset: 'E-commerce customer feedback comments',
        tools: 'Python, Excel'
      },
      problem: 'Large e-commerce platforms receive too many product reviews to read, leaving product errors unnoticed.',
      actions: [
        'Parsed unstructured e-commerce review log datasets.',
        'Coded text mining algorithms to extract reviewer complaint trends.',
        'Correlated text analysis with star rating points.'
      ],
      result: 'Compiled structured statistics mapping common satisfaction factors.',
      impacts: [
        'Identified target areas for quality assurance and customer support.',
        'Supplied data-driven recommendations to optimization divisions.'
      ]
    },
    'politikcheck': {
      title: 'PolitikCheck Hoax Detector',
      image: 'images/politikcheck_preview.png',
      tags: ['Data Analytics', 'Machine Learning', 'Misinformation'],
      metadata: {
        team: 'Individual',
        method: 'Supervised Classifier & Confusion Matrix Calculation',
        dataset: 'Online news articles and statements',
        tools: 'Python, Excel, Machine Learning Model'
      },
      problem: 'Fake news spreads fast during political campaigns, requiring automated filters to flag hoaxes.',
      actions: [
        'Coded a supervised text classification model.',
        'Structured dynamic Excel sheet uploads for real-time testing.',
        'Generated validation matrix charts and precision score outputs.'
      ],
      result: 'Developed a web tool displaying hoax/valid probability ratios.',
      impacts: [
        'Guided fact-checking validation workflows, shortening review times.',
        'Enabled users to check political news validity interactively.'
      ]
    }
  };

  let lastOpened = null;

  openProjectBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projId = btn.getAttribute('data-project');
      const data = projectDetails[projId];

      if (data) {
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
                    <p>System Analysis · UI/UX · Development · Testing</p>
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
                    <li>Identifying and documenting system requirements</li>
                    <li>Translating requirements into system functionality</li>
                    <li>Designing user interfaces and system flows</li>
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
                        <td>15 issues logged</td>
                      </tr>
                      <tr>
                        <td><strong>Resolution</strong></td>
                        <td>Debugging & refinement (100% resolved)</td>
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
                  <p>The resulting system provided a centralized platform for monitoring ticket information and progress, while testing helped identify and resolve issues before deployment.</p>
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
          let tagHTML = '';
          data.tags.forEach(t => {
            tagHTML += `<span class="project-tag">${t}</span>`;
          });

          let actionHTML = '';
          data.actions.forEach(a => {
            actionHTML += `<li>${a}</li>`;
          });

          let impactHTML = '';
          data.impacts.forEach(i => {
            impactHTML += `<li>${i}</li>`;
          });

          modalBodyContent.innerHTML = `
            <h3 class="modal-title">${data.title}</h3>
            <div class="modal-tags">${tagHTML}</div>
            
            <div class="modal-grid">
              <!-- Left Column: Image & Meta -->
              <div>
                <img src="${data.image}" alt="${data.title}" class="modal-img">
                
                <div class="modal-meta-card">
                  <div class="modal-meta-item">
                    <div class="modal-meta-label">Role and Team</div>
                    <div class="modal-meta-value">${data.metadata.team}</div>
                  </div>
                  <div class="modal-meta-item">
                    <div class="modal-meta-label">Method</div>
                    <div class="modal-meta-value">${data.metadata.method}</div>
                  </div>
                  ${data.metadata.dataset ? `<div class="modal-meta-item">
                    <div class="modal-meta-label">Dataset</div>
                    <div class="modal-meta-value">${data.metadata.dataset}</div>
                  </div>` : ''}
                  <div class="modal-meta-item">
                    <div class="modal-meta-label">Tools</div>
                    <div class="modal-meta-value">${data.metadata.tools}</div>
                  </div>
                </div>
              </div>
              
              <!-- Right Column: PARI content -->
              <div>
                <div class="modal-section">
                  <div class="modal-section-title"><i class="fa-solid fa-triangle-exclamation"></i> Problem</div>
                  <p class="modal-desc">${data.problem}</p>
                </div>
                
                <div class="modal-section">
                  <div class="modal-section-title"><i class="fa-solid fa-gears"></i> Action</div>
                  <ul class="modal-features">${actionHTML}</ul>
                </div>
                
                <div class="modal-section">
                  <div class="modal-section-title"><i class="fa-solid fa-square-poll-vertical"></i> Result</div>
                  <p class="modal-desc">${data.result}</p>
                </div>
                
                <div class="modal-section">
                  <div class="modal-section-title"><i class="fa-solid fa-circle-check"></i> Impact</div>
                  <ul class="modal-features">${impactHTML}</ul>
                </div>
              </div>
            </div>
          `;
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
