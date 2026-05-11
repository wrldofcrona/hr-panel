// Demonstration dataset: realistic recruitment funnel with varied statuses.
// Hired candidates are intentionally the smallest group to resemble a real hiring funnel.

export const vacancies = [
  {
    "title": "Backend Developer",
    "department": "Core Platform",
    "requiredSkills": [
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "REST API"
    ],
    "niceToHaveSkills": [
      "MongoDB",
      "Docker",
      "Redis",
      "CI/CD"
    ],
    "minExperienceYears": 3,
    "budgetMin": 190000,
    "budgetMax": 280000,
    "level": "middle",
    "status": "open",
    "description": "Разработка backend-сервисов, API и интеграций для внутренней HR-платформы.",
    "location": "Москва",
    "remoteFormat": "hybrid",
    "createdAt": "2026-01-09T09:00:00.000Z"
  },
  {
    "title": "Frontend Developer",
    "department": "Product UI",
    "requiredSkills": [
      "React",
      "TypeScript",
      "CSS",
      "REST API"
    ],
    "niceToHaveSkills": [
      "Redux",
      "Vite",
      "Testing Library",
      "Figma"
    ],
    "minExperienceYears": 2,
    "budgetMin": 170000,
    "budgetMax": 250000,
    "level": "middle",
    "status": "open",
    "description": "Разработка интерфейсов кабинета HR, аналитических страниц и карточек кандидатов.",
    "location": "Москва",
    "remoteFormat": "hybrid",
    "createdAt": "2026-01-11T09:00:00.000Z"
  },
  {
    "title": "Data Analyst",
    "department": "People Analytics",
    "requiredSkills": [
      "SQL",
      "Python",
      "Power BI",
      "Pandas"
    ],
    "niceToHaveSkills": [
      "Statistics",
      "A/B Testing",
      "Excel",
      "Data Visualization"
    ],
    "minExperienceYears": 2,
    "budgetMin": 160000,
    "budgetMax": 240000,
    "level": "middle",
    "status": "open",
    "description": "Анализ воронки подбора, качества источников кандидатов и HR-метрик.",
    "location": "Санкт-Петербург",
    "remoteFormat": "remote",
    "createdAt": "2026-01-13T09:00:00.000Z"
  },
  {
    "title": "Technical Recruiter",
    "department": "Talent Acquisition",
    "requiredSkills": [
      "Sourcing",
      "Interviewing",
      "Tech Hiring",
      "ATS"
    ],
    "niceToHaveSkills": [
      "Boolean Search",
      "Employer Branding",
      "Communication",
      "Analytics"
    ],
    "minExperienceYears": 2,
    "budgetMin": 130000,
    "budgetMax": 190000,
    "level": "middle",
    "status": "open",
    "description": "Подбор ИТ-специалистов, ведение воронки и коммуникация с нанимающими менеджерами.",
    "location": "Казань",
    "remoteFormat": "remote",
    "createdAt": "2026-01-14T09:00:00.000Z"
  },
  {
    "title": "HR Analyst",
    "department": "HR Operations",
    "requiredSkills": [
      "HR Analytics",
      "Excel",
      "Power BI",
      "SQL"
    ],
    "niceToHaveSkills": [
      "Process Mapping",
      "Data Visualization",
      "Communication",
      "Python"
    ],
    "minExperienceYears": 2,
    "budgetMin": 140000,
    "budgetMax": 210000,
    "level": "middle",
    "status": "open",
    "description": "Подготовка HR-отчетности, анализ кадровых процессов и качества данных.",
    "location": "Москва",
    "remoteFormat": "hybrid",
    "createdAt": "2026-01-16T09:00:00.000Z"
  },
  {
    "title": "DevOps Engineer",
    "department": "Infrastructure",
    "requiredSkills": [
      "Linux",
      "Docker",
      "Kubernetes",
      "CI/CD"
    ],
    "niceToHaveSkills": [
      "Terraform",
      "Monitoring",
      "Nginx",
      "Cloud"
    ],
    "minExperienceYears": 4,
    "budgetMin": 240000,
    "budgetMax": 360000,
    "level": "senior",
    "status": "open",
    "description": "Поддержка инфраструктуры, контейнеризация сервисов и автоматизация развертывания.",
    "location": "Новосибирск",
    "remoteFormat": "remote",
    "createdAt": "2026-01-18T09:00:00.000Z"
  },
  {
    "title": "QA Engineer",
    "department": "Quality Assurance",
    "requiredSkills": [
      "Manual Testing",
      "API Testing",
      "Postman",
      "Test Cases"
    ],
    "niceToHaveSkills": [
      "SQL",
      "Automation",
      "Playwright",
      "Bug Tracking"
    ],
    "minExperienceYears": 1,
    "budgetMin": 120000,
    "budgetMax": 180000,
    "level": "junior",
    "status": "open",
    "description": "Тестирование API, пользовательских сценариев и регрессионных проверок.",
    "location": "Екатеринбург",
    "remoteFormat": "hybrid",
    "createdAt": "2026-01-19T09:00:00.000Z"
  },
  {
    "title": "Business Analyst",
    "department": "Business Solutions",
    "requiredSkills": [
      "BPMN",
      "Requirements Gathering",
      "Documentation",
      "SQL"
    ],
    "niceToHaveSkills": [
      "UML",
      "Stakeholder Management",
      "Process Mapping",
      "Jira"
    ],
    "minExperienceYears": 3,
    "budgetMin": 180000,
    "budgetMax": 260000,
    "level": "middle",
    "status": "open",
    "description": "Сбор требований, моделирование процессов, описание интеграций и постановка задач.",
    "location": "Санкт-Петербург",
    "remoteFormat": "hybrid",
    "createdAt": "2026-01-21T09:00:00.000Z"
  },
  {
    "title": "Product Manager",
    "department": "Product",
    "requiredSkills": [
      "Product Management",
      "Roadmap",
      "Analytics",
      "Communication"
    ],
    "niceToHaveSkills": [
      "SQL",
      "A/B Testing",
      "UX Research",
      "Jira"
    ],
    "minExperienceYears": 3,
    "budgetMin": 210000,
    "budgetMax": 320000,
    "level": "middle",
    "status": "open",
    "description": "Развитие продукта, работа с метриками, приоритизация и управление бэклогом.",
    "location": "Москва",
    "remoteFormat": "hybrid",
    "createdAt": "2026-01-23T09:00:00.000Z"
  },
  {
    "title": "People Partner",
    "department": "HR BP",
    "requiredSkills": [
      "Employee Relations",
      "HR Processes",
      "Communication",
      "Analytics"
    ],
    "niceToHaveSkills": [
      "Conflict Management",
      "Presentation",
      "Engagement",
      "Excel"
    ],
    "minExperienceYears": 3,
    "budgetMin": 150000,
    "budgetMax": 230000,
    "level": "middle",
    "status": "open",
    "description": "Сопровождение команд, анализ HR-рисков и поддержка руководителей подразделений.",
    "location": "Нижний Новгород",
    "remoteFormat": "remote",
    "createdAt": "2026-01-24T09:00:00.000Z"
  },
  {
    "title": "System Analyst",
    "department": "Integration",
    "requiredSkills": [
      "UML",
      "SQL",
      "API Design",
      "Documentation"
    ],
    "niceToHaveSkills": [
      "BPMN",
      "Kafka",
      "Postman",
      "Microservices"
    ],
    "minExperienceYears": 3,
    "budgetMin": 190000,
    "budgetMax": 280000,
    "level": "middle",
    "status": "open",
    "description": "Описание интеграций, API-контрактов, бизнес-правил и системных требований.",
    "location": "Москва",
    "remoteFormat": "hybrid",
    "createdAt": "2026-01-25T09:00:00.000Z"
  },
  {
    "title": "Support Engineer",
    "department": "Customer Operations",
    "requiredSkills": [
      "SQL",
      "Troubleshooting",
      "Linux",
      "Communication"
    ],
    "niceToHaveSkills": [
      "Scripting",
      "Monitoring",
      "API Testing",
      "Documentation"
    ],
    "minExperienceYears": 1,
    "budgetMin": 110000,
    "budgetMax": 170000,
    "level": "junior",
    "status": "on_hold",
    "description": "Разбор обращений пользователей, диагностика ошибок и сопровождение внутренних сервисов.",
    "location": "Самара",
    "remoteFormat": "remote",
    "createdAt": "2026-01-26T09:00:00.000Z"
  }
];

export const candidates = [
  {
    "fullName": "Смирнов Алексей Андреевич",
    "email": "candidate001@hr-demo.ru",
    "phone": "+7 910 100-10-10",
    "desiredPosition": "Backend Developer",
    "status": "rejected",
    "score": 33,
    "skills": [
      "Node.js",
      "MongoDB",
      "Excel",
      "Git"
    ],
    "experienceYears": 1,
    "education": "НИУ ВШЭ",
    "source": "hh.ru",
    "notes": "Кандидат не прошел по одному или нескольким ключевым критериям вакансии.",
    "city": "Москва",
    "salaryExpectation": 341600,
    "createdAt": "2026-02-01T10:00:00.000Z"
  },
  {
    "fullName": "Иванова Мария Дмитриевна",
    "email": "candidate002@hr-demo.ru",
    "phone": "+7 911 117-17-21",
    "desiredPosition": "Frontend Developer",
    "status": "rejected",
    "score": 38,
    "skills": [
      "React",
      "Redux",
      "Git",
      "Communication"
    ],
    "experienceYears": 1,
    "education": "МГТУ им. Н.Э. Баумана",
    "source": "career_site",
    "notes": "Кандидат не прошел по одному или нескольким ключевым критериям вакансии.",
    "city": "Екатеринбург",
    "salaryExpectation": 182000,
    "createdAt": "2026-02-02T10:00:00.000Z"
  },
  {
    "fullName": "Кузнецов Иван Сергеевич",
    "email": "candidate003@hr-demo.ru",
    "phone": "+7 912 134-24-32",
    "desiredPosition": "Data Analyst",
    "status": "screening",
    "score": 66,
    "skills": [
      "SQL",
      "Python",
      "Statistics",
      "A/B Testing",
      "Communication",
      "Jira"
    ],
    "experienceYears": 1,
    "education": "СПбГУ",
    "source": "referral",
    "notes": "Проведен первичный контакт, требуется уточнить детали опыта и мотивации.",
    "city": "Ростов-на-Дону",
    "salaryExpectation": 184000,
    "createdAt": "2026-02-03T10:00:00.000Z"
  },
  {
    "fullName": "Петрова Екатерина Игоревна",
    "email": "candidate004@hr-demo.ru",
    "phone": "+7 913 151-31-43",
    "desiredPosition": "Technical Recruiter",
    "status": "interview",
    "score": 73,
    "skills": [
      "Sourcing",
      "Interviewing",
      "Tech Hiring",
      "Boolean Search",
      "Employer Branding",
      "Communication",
      "Jira",
      "Documentation"
    ],
    "experienceYears": 3,
    "education": "ИТМО",
    "source": "telegram",
    "notes": "Кандидат прошел первичный скрининг и назначен на интервью с командой.",
    "city": "Пермь",
    "salaryExpectation": 166000,
    "createdAt": "2026-02-04T10:00:00.000Z"
  },
  {
    "fullName": "Новиков Даниил Олегович",
    "email": "candidate005@hr-demo.ru",
    "phone": "+7 914 168-38-54",
    "desiredPosition": "HR Analyst",
    "status": "new",
    "score": 56,
    "skills": [
      "HR Analytics",
      "Excel",
      "Process Mapping",
      "Data Visualization",
      "Documentation",
      "English B1"
    ],
    "experienceYears": 1,
    "education": "КФУ",
    "source": "linkedin",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Санкт-Петербург",
    "salaryExpectation": 188000,
    "createdAt": "2026-02-05T10:00:00.000Z"
  },
  {
    "fullName": "Соколова Алина Павловна",
    "email": "candidate006@hr-demo.ru",
    "phone": "+7 915 185-45-65",
    "desiredPosition": "DevOps Engineer",
    "status": "rejected",
    "score": 36,
    "skills": [
      "Linux",
      "Terraform",
      "English B1",
      "English B2"
    ],
    "experienceYears": 3,
    "education": "РЭУ им. Г.В. Плеханова",
    "source": "Habr Career",
    "notes": "Кандидат не прошел по одному или нескольким ключевым критериям вакансии.",
    "city": "Новосибирск",
    "salaryExpectation": 300000,
    "createdAt": "2026-02-06T10:00:00.000Z"
  },
  {
    "fullName": "Попов Никита Максимович",
    "email": "candidate007@hr-demo.ru",
    "phone": "+7 916 202-52-76",
    "desiredPosition": "QA Engineer",
    "status": "screening",
    "score": 64,
    "skills": [
      "Manual Testing",
      "API Testing",
      "SQL",
      "Automation",
      "English B2",
      "Teamwork"
    ],
    "experienceYears": 0,
    "education": "УрФУ",
    "source": "internal_base",
    "notes": "Проведен первичный контакт, требуется уточнить детали опыта и мотивации.",
    "city": "Самара",
    "salaryExpectation": 192000,
    "createdAt": "2026-02-07T10:00:00.000Z"
  },
  {
    "fullName": "Волкова Полина Романовна",
    "email": "candidate008@hr-demo.ru",
    "phone": "+7 917 219-59-87",
    "desiredPosition": "Business Analyst",
    "status": "new",
    "score": 49,
    "skills": [
      "BPMN",
      "Requirements Gathering",
      "UML",
      "Stakeholder Management",
      "Teamwork",
      "Presentation"
    ],
    "experienceYears": 3,
    "education": "МФТИ",
    "source": "job_fair",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Краснодар",
    "salaryExpectation": 180000,
    "createdAt": "2026-02-08T10:00:00.000Z"
  },
  {
    "fullName": "Лебедев Сергей Андреевич",
    "email": "candidate009@hr-demo.ru",
    "phone": "+7 918 236-66-98",
    "desiredPosition": "Product Manager",
    "status": "interview",
    "score": 76,
    "skills": [
      "Product Management",
      "Roadmap",
      "Analytics",
      "SQL",
      "A/B Testing",
      "UX Research",
      "Presentation",
      "Customer Development"
    ],
    "experienceYears": 3,
    "education": "Томский политехнический университет",
    "source": "hh.ru",
    "notes": "Кандидат прошел первичный скрининг и назначен на интервью с командой.",
    "city": "Казань",
    "salaryExpectation": 222000,
    "createdAt": "2026-02-09T10:00:00.000Z"
  },
  {
    "fullName": "Козлова Анна Дмитриевна",
    "email": "candidate010@hr-demo.ru",
    "phone": "+7 919 253-73-19",
    "desiredPosition": "People Partner",
    "status": "rejected",
    "score": 34,
    "skills": [
      "Employee Relations",
      "Conflict Management",
      "Customer Development",
      "Agile"
    ],
    "experienceYears": 2,
    "education": "Сибирский федеральный университет",
    "source": "career_site",
    "notes": "Кандидат не прошел по одному или нескольким ключевым критериям вакансии.",
    "city": "Нижний Новгород",
    "salaryExpectation": 280600,
    "createdAt": "2026-02-10T10:00:00.000Z"
  },
  {
    "fullName": "Орлов Олег Сергеевич",
    "email": "candidate011@hr-demo.ru",
    "phone": "+7 920 270-80-30",
    "desiredPosition": "System Analyst",
    "status": "new",
    "score": 53,
    "skills": [
      "UML",
      "SQL",
      "BPMN",
      "Kafka",
      "Agile",
      "Scrum"
    ],
    "experienceYears": 2,
    "education": "НИУ ВШЭ",
    "source": "referral",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Воронеж",
    "salaryExpectation": 226000,
    "createdAt": "2026-02-11T10:00:00.000Z"
  },
  {
    "fullName": "Павлова Ксения Игоревна",
    "email": "candidate012@hr-demo.ru",
    "phone": "+7 921 287-87-41",
    "desiredPosition": "Support Engineer",
    "status": "interview",
    "score": 69,
    "skills": [
      "SQL",
      "Troubleshooting",
      "Linux",
      "Scripting",
      "Monitoring",
      "API Testing",
      "Scrum"
    ],
    "experienceYears": 2,
    "education": "МГТУ им. Н.Э. Баумана",
    "source": "telegram",
    "notes": "Кандидат прошел первичный скрининг и назначен на интервью с командой.",
    "city": "Москва",
    "salaryExpectation": 158000,
    "createdAt": "2026-02-12T10:00:00.000Z"
  },
  {
    "fullName": "Морозов Дмитрий Олегович",
    "email": "candidate013@hr-demo.ru",
    "phone": "+7 922 304-94-52",
    "desiredPosition": "Backend Developer",
    "status": "new",
    "score": 52,
    "skills": [
      "Node.js",
      "TypeScript",
      "MongoDB",
      "Docker",
      "Linux",
      "Postman"
    ],
    "experienceYears": 2,
    "education": "СПбГУ",
    "source": "linkedin",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Екатеринбург",
    "salaryExpectation": 341600,
    "createdAt": "2026-02-13T10:00:00.000Z"
  },
  {
    "fullName": "Фёдорова Елизавета Павловна",
    "email": "candidate014@hr-demo.ru",
    "phone": "+7 923 321-11-63",
    "desiredPosition": "Frontend Developer",
    "status": "screening",
    "score": 66,
    "skills": [
      "React",
      "TypeScript",
      "Redux",
      "Vite",
      "Postman",
      "Figma"
    ],
    "experienceYears": 2,
    "education": "ИТМО",
    "source": "Habr Career",
    "notes": "Проведен первичный контакт, требуется уточнить детали опыта и мотивации.",
    "city": "Ростов-на-Дону",
    "salaryExpectation": 242000,
    "createdAt": "2026-02-14T10:00:00.000Z"
  },
  {
    "fullName": "Васильев Михаил Максимович",
    "email": "candidate015@hr-demo.ru",
    "phone": "+7 924 338-18-74",
    "desiredPosition": "Data Analyst",
    "status": "screening",
    "score": 60,
    "skills": [
      "SQL",
      "Python",
      "Statistics",
      "A/B Testing",
      "Figma",
      "Excel"
    ],
    "experienceYears": 1,
    "education": "КФУ",
    "source": "internal_base",
    "notes": "Проведен первичный контакт, требуется уточнить детали опыта и мотивации.",
    "city": "Пермь",
    "salaryExpectation": 160000,
    "createdAt": "2026-02-15T10:00:00.000Z"
  },
  {
    "fullName": "Егорова София Романовна",
    "email": "candidate016@hr-demo.ru",
    "phone": "+7 925 355-25-85",
    "desiredPosition": "Technical Recruiter",
    "status": "rejected",
    "score": 42,
    "skills": [
      "Sourcing",
      "Boolean Search",
      "Excel",
      "Git"
    ],
    "experienceYears": 1,
    "education": "РЭУ им. Г.В. Плеханова",
    "source": "job_fair",
    "notes": "Кандидат не прошел по одному или нескольким ключевым критериям вакансии.",
    "city": "Санкт-Петербург",
    "salaryExpectation": 231800,
    "createdAt": "2026-02-16T10:00:00.000Z"
  },
  {
    "fullName": "Семёнов Артём Андреевич",
    "email": "candidate017@hr-demo.ru",
    "phone": "+7 926 372-32-96",
    "desiredPosition": "HR Analyst",
    "status": "screening",
    "score": 59,
    "skills": [
      "HR Analytics",
      "Excel",
      "Process Mapping",
      "Data Visualization",
      "Git",
      "Communication"
    ],
    "experienceYears": 1,
    "education": "УрФУ",
    "source": "hh.ru",
    "notes": "Проведен первичный контакт, требуется уточнить детали опыта и мотивации.",
    "city": "Новосибирск",
    "salaryExpectation": 164000,
    "createdAt": "2026-02-17T10:00:00.000Z"
  },
  {
    "fullName": "Комарова Виктория Дмитриевна",
    "email": "candidate018@hr-demo.ru",
    "phone": "+7 927 389-39-17",
    "desiredPosition": "DevOps Engineer",
    "status": "rejected",
    "score": 41,
    "skills": [
      "Linux",
      "Terraform",
      "Communication",
      "Jira"
    ],
    "experienceYears": 3,
    "education": "МФТИ",
    "source": "career_site",
    "notes": "Кандидат не прошел по одному или нескольким ключевым критериям вакансии.",
    "city": "Самара",
    "salaryExpectation": 276000,
    "createdAt": "2026-02-18T10:00:00.000Z"
  },
  {
    "fullName": "Николаев Максим Сергеевич",
    "email": "candidate019@hr-demo.ru",
    "phone": "+7 928 406-46-28",
    "desiredPosition": "QA Engineer",
    "status": "new",
    "score": 49,
    "skills": [
      "Manual Testing",
      "API Testing",
      "SQL",
      "Automation",
      "Jira",
      "Documentation"
    ],
    "experienceYears": 0,
    "education": "Томский политехнический университет",
    "source": "referral",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Краснодар",
    "salaryExpectation": 219600,
    "createdAt": "2026-02-19T10:00:00.000Z"
  },
  {
    "fullName": "Романова Дарья Игоревна",
    "email": "candidate020@hr-demo.ru",
    "phone": "+7 929 423-53-39",
    "desiredPosition": "Business Analyst",
    "status": "offer",
    "score": 86,
    "skills": [
      "BPMN",
      "Requirements Gathering",
      "Documentation",
      "UML",
      "Stakeholder Management",
      "Process Mapping",
      "English B1"
    ],
    "experienceYears": 5,
    "education": "Сибирский федеральный университет",
    "source": "telegram",
    "notes": "Кандидат прошел основные этапы, обсуждаются условия оффера.",
    "city": "Казань",
    "salaryExpectation": 240000,
    "createdAt": "2026-02-20T10:00:00.000Z"
  },
  {
    "fullName": "Захаров Роман Олегович",
    "email": "candidate021@hr-demo.ru",
    "phone": "+7 930 440-60-50",
    "desiredPosition": "Product Manager",
    "status": "interview",
    "score": 70,
    "skills": [
      "Product Management",
      "Roadmap",
      "Analytics",
      "SQL",
      "A/B Testing",
      "UX Research",
      "English B1",
      "English B2"
    ],
    "experienceYears": 3,
    "education": "НИУ ВШЭ",
    "source": "linkedin",
    "notes": "Кандидат прошел первичный скрининг и назначен на интервью с командой.",
    "city": "Нижний Новгород",
    "salaryExpectation": 282000,
    "createdAt": "2026-02-21T10:00:00.000Z"
  },
  {
    "fullName": "Алексеева Юлия Павловна",
    "email": "candidate022@hr-demo.ru",
    "phone": "+7 931 457-67-61",
    "desiredPosition": "People Partner",
    "status": "screening",
    "score": 62,
    "skills": [
      "Employee Relations",
      "HR Processes",
      "Conflict Management",
      "Presentation",
      "English B2",
      "Teamwork"
    ],
    "experienceYears": 3,
    "education": "МГТУ им. Н.Э. Баумана",
    "source": "Habr Career",
    "notes": "Проведен первичный контакт, требуется уточнить детали опыта и мотивации.",
    "city": "Воронеж",
    "salaryExpectation": 150000,
    "createdAt": "2026-02-22T10:00:00.000Z"
  },
  {
    "fullName": "Белов Кирилл Максимович",
    "email": "candidate023@hr-demo.ru",
    "phone": "+7 932 474-74-72",
    "desiredPosition": "System Analyst",
    "status": "interview",
    "score": 69,
    "skills": [
      "UML",
      "SQL",
      "API Design",
      "BPMN",
      "Kafka",
      "Postman",
      "Teamwork",
      "Presentation"
    ],
    "experienceYears": 3,
    "education": "СПбГУ",
    "source": "internal_base",
    "notes": "Кандидат прошел первичный скрининг и назначен на интервью с командой.",
    "city": "Москва",
    "salaryExpectation": 202000,
    "createdAt": "2026-02-23T10:00:00.000Z"
  },
  {
    "fullName": "Макарова Валерия Романовна",
    "email": "candidate024@hr-demo.ru",
    "phone": "+7 933 491-81-83",
    "desiredPosition": "Support Engineer",
    "status": "rejected",
    "score": 38,
    "skills": [
      "SQL",
      "Scripting",
      "Presentation",
      "Customer Development"
    ],
    "experienceYears": 0,
    "education": "ИТМО",
    "source": "job_fair",
    "notes": "Кандидат не прошел по одному или нескольким ключевым критериям вакансии.",
    "city": "Екатеринбург",
    "salaryExpectation": 134000,
    "createdAt": "2026-02-24T10:00:00.000Z"
  },
  {
    "fullName": "Григорьев Павел Андреевич",
    "email": "candidate025@hr-demo.ru",
    "phone": "+7 934 508-88-94",
    "desiredPosition": "Backend Developer",
    "status": "new",
    "score": 57,
    "skills": [
      "Node.js",
      "TypeScript",
      "MongoDB",
      "Docker",
      "Customer Development",
      "Agile"
    ],
    "experienceYears": 2,
    "education": "КФУ",
    "source": "hh.ru",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Ростов-на-Дону",
    "salaryExpectation": 341600,
    "createdAt": "2026-02-25T10:00:00.000Z"
  },
  {
    "fullName": "Тихонова Анастасия Дмитриевна",
    "email": "candidate026@hr-demo.ru",
    "phone": "+7 935 525-95-15",
    "desiredPosition": "Frontend Developer",
    "status": "screening",
    "score": 60,
    "skills": [
      "React",
      "TypeScript",
      "Redux",
      "Vite",
      "Agile",
      "Scrum"
    ],
    "experienceYears": 2,
    "education": "РЭУ им. Г.В. Плеханова",
    "source": "career_site",
    "notes": "Проведен первичный контакт, требуется уточнить детали опыта и мотивации.",
    "city": "Пермь",
    "salaryExpectation": 218000,
    "createdAt": "2026-02-26T10:00:00.000Z"
  },
  {
    "fullName": "Денисов Георгий Сергеевич",
    "email": "candidate027@hr-demo.ru",
    "phone": "+7 936 542-12-26",
    "desiredPosition": "Data Analyst",
    "status": "rejected",
    "score": 42,
    "skills": [
      "SQL",
      "Statistics",
      "Scrum",
      "Linux"
    ],
    "experienceYears": 0,
    "education": "УрФУ",
    "source": "referral",
    "notes": "Кандидат не прошел по одному или нескольким ключевым критериям вакансии.",
    "city": "Санкт-Петербург",
    "salaryExpectation": 220000,
    "createdAt": "2026-02-27T10:00:00.000Z"
  },
  {
    "fullName": "Беляева Милана Игоревна",
    "email": "candidate028@hr-demo.ru",
    "phone": "+7 937 559-19-37",
    "desiredPosition": "Technical Recruiter",
    "status": "rejected",
    "score": 36,
    "skills": [
      "Sourcing",
      "Boolean Search",
      "Linux",
      "Postman"
    ],
    "experienceYears": 1,
    "education": "МФТИ",
    "source": "telegram",
    "notes": "Кандидат не прошел по одному или нескольким ключевым критериям вакансии.",
    "city": "Новосибирск",
    "salaryExpectation": 231800,
    "createdAt": "2026-02-28T10:00:00.000Z"
  },
  {
    "fullName": "Фролов Тимур Олегович",
    "email": "candidate029@hr-demo.ru",
    "phone": "+7 938 576-26-48",
    "desiredPosition": "HR Analyst",
    "status": "new",
    "score": 55,
    "skills": [
      "HR Analytics",
      "Excel",
      "Process Mapping",
      "Data Visualization",
      "Postman",
      "Figma"
    ],
    "experienceYears": 1,
    "education": "Томский политехнический университет",
    "source": "linkedin",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Самара",
    "salaryExpectation": 140000,
    "createdAt": "2026-02-01T10:00:00.000Z"
  },
  {
    "fullName": "Зуева Наталья Павловна",
    "email": "candidate030@hr-demo.ru",
    "phone": "+7 939 593-33-59",
    "desiredPosition": "DevOps Engineer",
    "status": "screening",
    "score": 58,
    "skills": [
      "Linux",
      "Docker",
      "Terraform",
      "Monitoring",
      "Figma",
      "Excel"
    ],
    "experienceYears": 4,
    "education": "Сибирский федеральный университет",
    "source": "Habr Career",
    "notes": "Проведен первичный контакт, требуется уточнить детали опыта и мотивации.",
    "city": "Краснодар",
    "salaryExpectation": 252000,
    "createdAt": "2026-02-02T10:00:00.000Z"
  },
  {
    "fullName": "Смирнов Алексей Максимович",
    "email": "candidate031@hr-demo.ru",
    "phone": "+7 940 610-40-70",
    "desiredPosition": "QA Engineer",
    "status": "rejected",
    "score": 40,
    "skills": [
      "Manual Testing",
      "SQL",
      "Excel",
      "Git"
    ],
    "experienceYears": 0,
    "education": "НИУ ВШЭ",
    "source": "internal_base",
    "notes": "Кандидат не прошел по одному или нескольким ключевым критериям вакансии.",
    "city": "Казань",
    "salaryExpectation": 219600,
    "createdAt": "2026-02-03T10:00:00.000Z"
  },
  {
    "fullName": "Иванова Мария Романовна",
    "email": "candidate032@hr-demo.ru",
    "phone": "+7 941 627-47-81",
    "desiredPosition": "Business Analyst",
    "status": "screening",
    "score": 57,
    "skills": [
      "BPMN",
      "Requirements Gathering",
      "UML",
      "Stakeholder Management",
      "Git",
      "Communication"
    ],
    "experienceYears": 3,
    "education": "МГТУ им. Н.Э. Баумана",
    "source": "job_fair",
    "notes": "Проведен первичный контакт, требуется уточнить детали опыта и мотивации.",
    "city": "Нижний Новгород",
    "salaryExpectation": 216000,
    "createdAt": "2026-02-04T10:00:00.000Z"
  },
  {
    "fullName": "Кузнецов Иван Андреевич",
    "email": "candidate033@hr-demo.ru",
    "phone": "+7 942 644-54-92",
    "desiredPosition": "Product Manager",
    "status": "screening",
    "score": 62,
    "skills": [
      "Product Management",
      "Roadmap",
      "SQL",
      "A/B Testing",
      "Communication",
      "Jira"
    ],
    "experienceYears": 2,
    "education": "СПбГУ",
    "source": "hh.ru",
    "notes": "Проведен первичный контакт, требуется уточнить детали опыта и мотивации.",
    "city": "Воронеж",
    "salaryExpectation": 258000,
    "createdAt": "2026-02-05T10:00:00.000Z"
  },
  {
    "fullName": "Петрова Екатерина Дмитриевна",
    "email": "candidate034@hr-demo.ru",
    "phone": "+7 943 661-61-13",
    "desiredPosition": "People Partner",
    "status": "screening",
    "score": 56,
    "skills": [
      "Employee Relations",
      "HR Processes",
      "Conflict Management",
      "Presentation",
      "Jira",
      "Documentation"
    ],
    "experienceYears": 3,
    "education": "ИТМО",
    "source": "career_site",
    "notes": "Проведен первичный контакт, требуется уточнить детали опыта и мотивации.",
    "city": "Москва",
    "salaryExpectation": 210000,
    "createdAt": "2026-02-06T10:00:00.000Z"
  },
  {
    "fullName": "Новиков Даниил Сергеевич",
    "email": "candidate035@hr-demo.ru",
    "phone": "+7 944 678-68-24",
    "desiredPosition": "System Analyst",
    "status": "rejected",
    "score": 38,
    "skills": [
      "UML",
      "BPMN",
      "Documentation",
      "English B1"
    ],
    "experienceYears": 1,
    "education": "КФУ",
    "source": "referral",
    "notes": "Кандидат не прошел по одному или нескольким ключевым критериям вакансии.",
    "city": "Екатеринбург",
    "salaryExpectation": 262000,
    "createdAt": "2026-02-07T10:00:00.000Z"
  },
  {
    "fullName": "Соколова Алина Игоревна",
    "email": "candidate036@hr-demo.ru",
    "phone": "+7 945 695-75-35",
    "desiredPosition": "Support Engineer",
    "status": "new",
    "score": 57,
    "skills": [
      "SQL",
      "Troubleshooting",
      "Scripting",
      "Monitoring",
      "English B1",
      "English B2"
    ],
    "experienceYears": 1,
    "education": "РЭУ им. Г.В. Плеханова",
    "source": "telegram",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Ростов-на-Дону",
    "salaryExpectation": 110000,
    "createdAt": "2026-02-08T10:00:00.000Z"
  },
  {
    "fullName": "Попов Никита Олегович",
    "email": "candidate037@hr-demo.ru",
    "phone": "+7 946 712-82-46",
    "desiredPosition": "Backend Developer",
    "status": "screening",
    "score": 60,
    "skills": [
      "Node.js",
      "TypeScript",
      "MongoDB",
      "Docker",
      "English B2",
      "Teamwork"
    ],
    "experienceYears": 2,
    "education": "УрФУ",
    "source": "linkedin",
    "notes": "Проведен первичный контакт, требуется уточнить детали опыта и мотивации.",
    "city": "Пермь",
    "salaryExpectation": 202000,
    "createdAt": "2026-02-09T10:00:00.000Z"
  },
  {
    "fullName": "Волкова Полина Павловна",
    "email": "candidate038@hr-demo.ru",
    "phone": "+7 947 729-89-57",
    "desiredPosition": "Frontend Developer",
    "status": "new",
    "score": 56,
    "skills": [
      "React",
      "TypeScript",
      "Redux",
      "Vite",
      "Teamwork",
      "Presentation"
    ],
    "experienceYears": 2,
    "education": "МФТИ",
    "source": "Habr Career",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Санкт-Петербург",
    "salaryExpectation": 194000,
    "createdAt": "2026-02-10T10:00:00.000Z"
  },
  {
    "fullName": "Лебедев Сергей Максимович",
    "email": "candidate039@hr-demo.ru",
    "phone": "+7 948 746-96-68",
    "desiredPosition": "Data Analyst",
    "status": "screening",
    "score": 59,
    "skills": [
      "SQL",
      "Python",
      "Statistics",
      "A/B Testing",
      "Presentation",
      "Customer Development"
    ],
    "experienceYears": 1,
    "education": "Томский политехнический университет",
    "source": "internal_base",
    "notes": "Проведен первичный контакт, требуется уточнить детали опыта и мотивации.",
    "city": "Новосибирск",
    "salaryExpectation": 196000,
    "createdAt": "2026-02-11T10:00:00.000Z"
  },
  {
    "fullName": "Козлова Анна Романовна",
    "email": "candidate040@hr-demo.ru",
    "phone": "+7 949 763-13-79",
    "desiredPosition": "Technical Recruiter",
    "status": "interview",
    "score": 77,
    "skills": [
      "Sourcing",
      "Interviewing",
      "Tech Hiring",
      "Boolean Search",
      "Employer Branding",
      "Communication",
      "Customer Development",
      "Agile"
    ],
    "experienceYears": 3,
    "education": "Сибирский федеральный университет",
    "source": "job_fair",
    "notes": "Кандидат прошел первичный скрининг и назначен на интервью с командой.",
    "city": "Самара",
    "salaryExpectation": 178000,
    "createdAt": "2026-02-12T10:00:00.000Z"
  },
  {
    "fullName": "Орлов Олег Андреевич",
    "email": "candidate041@hr-demo.ru",
    "phone": "+7 950 780-20-90",
    "desiredPosition": "HR Analyst",
    "status": "offer",
    "score": 81,
    "skills": [
      "HR Analytics",
      "Excel",
      "Power BI",
      "Process Mapping",
      "Data Visualization",
      "Communication",
      "Agile",
      "Scrum"
    ],
    "experienceYears": 3,
    "education": "НИУ ВШЭ",
    "source": "hh.ru",
    "notes": "Кандидат прошел основные этапы, обсуждаются условия оффера.",
    "city": "Краснодар",
    "salaryExpectation": 200000,
    "createdAt": "2026-02-13T10:00:00.000Z"
  },
  {
    "fullName": "Павлова Ксения Дмитриевна",
    "email": "candidate042@hr-demo.ru",
    "phone": "+7 951 797-27-11",
    "desiredPosition": "DevOps Engineer",
    "status": "rejected",
    "score": 40,
    "skills": [
      "Linux",
      "Terraform",
      "Scrum"
    ],
    "experienceYears": 3,
    "education": "МГТУ им. Н.Э. Баумана",
    "source": "career_site",
    "notes": "Кандидат не прошел по одному или нескольким ключевым критериям вакансии.",
    "city": "Казань",
    "salaryExpectation": 312000,
    "createdAt": "2026-02-14T10:00:00.000Z"
  },
  {
    "fullName": "Морозов Дмитрий Сергеевич",
    "email": "candidate043@hr-demo.ru",
    "phone": "+7 952 814-34-22",
    "desiredPosition": "QA Engineer",
    "status": "new",
    "score": 48,
    "skills": [
      "Manual Testing",
      "API Testing",
      "SQL",
      "Automation",
      "Linux",
      "Postman"
    ],
    "experienceYears": 0,
    "education": "СПбГУ",
    "source": "referral",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Нижний Новгород",
    "salaryExpectation": 219600,
    "createdAt": "2026-02-15T10:00:00.000Z"
  },
  {
    "fullName": "Фёдорова Елизавета Игоревна",
    "email": "candidate044@hr-demo.ru",
    "phone": "+7 953 831-41-33",
    "desiredPosition": "Business Analyst",
    "status": "screening",
    "score": 62,
    "skills": [
      "BPMN",
      "Requirements Gathering",
      "UML",
      "Stakeholder Management",
      "Postman",
      "Figma"
    ],
    "experienceYears": 3,
    "education": "ИТМО",
    "source": "telegram",
    "notes": "Проведен первичный контакт, требуется уточнить детали опыта и мотивации.",
    "city": "Воронеж",
    "salaryExpectation": 192000,
    "createdAt": "2026-02-16T10:00:00.000Z"
  },
  {
    "fullName": "Васильев Михаил Олегович",
    "email": "candidate045@hr-demo.ru",
    "phone": "+7 954 848-48-44",
    "desiredPosition": "Product Manager",
    "status": "rejected",
    "score": 33,
    "skills": [
      "Product Management",
      "SQL",
      "Figma",
      "Excel"
    ],
    "experienceYears": 1,
    "education": "КФУ",
    "source": "linkedin",
    "notes": "Кандидат не прошел по одному или нескольким ключевым критериям вакансии.",
    "city": "Москва",
    "salaryExpectation": 234000,
    "createdAt": "2026-02-17T10:00:00.000Z"
  },
  {
    "fullName": "Егорова София Павловна",
    "email": "candidate046@hr-demo.ru",
    "phone": "+7 955 865-55-55",
    "desiredPosition": "People Partner",
    "status": "interview",
    "score": 74,
    "skills": [
      "Employee Relations",
      "HR Processes",
      "Communication",
      "Conflict Management",
      "Presentation",
      "Engagement",
      "Excel",
      "Git"
    ],
    "experienceYears": 4,
    "education": "РЭУ им. Г.В. Плеханова",
    "source": "Habr Career",
    "notes": "Кандидат прошел первичный скрининг и назначен на интервью с командой.",
    "city": "Екатеринбург",
    "salaryExpectation": 186000,
    "createdAt": "2026-02-18T10:00:00.000Z"
  },
  {
    "fullName": "Семёнов Артём Максимович",
    "email": "candidate047@hr-demo.ru",
    "phone": "+7 956 882-62-66",
    "desiredPosition": "System Analyst",
    "status": "hired",
    "score": 96,
    "skills": [
      "UML",
      "SQL",
      "API Design",
      "Documentation",
      "BPMN",
      "Kafka",
      "Postman",
      "Git",
      "Communication"
    ],
    "experienceYears": 5,
    "education": "УрФУ",
    "source": "internal_base",
    "notes": "Кандидат принят, данные сохранены для аналитики эффективности подбора.",
    "city": "Ростов-на-Дону",
    "salaryExpectation": 238000,
    "createdAt": "2026-02-19T10:00:00.000Z"
  },
  {
    "fullName": "Комарова Виктория Романовна",
    "email": "candidate048@hr-demo.ru",
    "phone": "+7 957 899-69-77",
    "desiredPosition": "Support Engineer",
    "status": "screening",
    "score": 60,
    "skills": [
      "SQL",
      "Troubleshooting",
      "Scripting",
      "Monitoring",
      "Communication",
      "Jira"
    ],
    "experienceYears": 1,
    "education": "МФТИ",
    "source": "job_fair",
    "notes": "Проведен первичный контакт, требуется уточнить детали опыта и мотивации.",
    "city": "Пермь",
    "salaryExpectation": 170000,
    "createdAt": "2026-02-20T10:00:00.000Z"
  },
  {
    "fullName": "Николаев Максим Андреевич",
    "email": "candidate049@hr-demo.ru",
    "phone": "+7 958 916-76-88",
    "desiredPosition": "Backend Developer",
    "status": "new",
    "score": 56,
    "skills": [
      "Node.js",
      "TypeScript",
      "MongoDB",
      "Docker",
      "Jira",
      "Documentation"
    ],
    "experienceYears": 2,
    "education": "Томский политехнический университет",
    "source": "hh.ru",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Санкт-Петербург",
    "salaryExpectation": 341600,
    "createdAt": "2026-02-21T10:00:00.000Z"
  },
  {
    "fullName": "Романова Дарья Дмитриевна",
    "email": "candidate050@hr-demo.ru",
    "phone": "+7 959 933-83-99",
    "desiredPosition": "Frontend Developer",
    "status": "interview",
    "score": 72,
    "skills": [
      "React",
      "TypeScript",
      "CSS",
      "Redux",
      "Vite",
      "Testing Library",
      "Documentation",
      "English B1"
    ],
    "experienceYears": 3,
    "education": "Сибирский федеральный университет",
    "source": "career_site",
    "notes": "Кандидат прошел первичный скрининг и назначен на интервью с командой.",
    "city": "Новосибирск",
    "salaryExpectation": 170000,
    "createdAt": "2026-02-22T10:00:00.000Z"
  },
  {
    "fullName": "Захаров Роман Сергеевич",
    "email": "candidate051@hr-demo.ru",
    "phone": "+7 960 950-90-20",
    "desiredPosition": "Data Analyst",
    "status": "rejected",
    "score": 41,
    "skills": [
      "SQL",
      "Statistics",
      "English B1",
      "English B2"
    ],
    "experienceYears": 0,
    "education": "НИУ ВШЭ",
    "source": "referral",
    "notes": "Кандидат не прошел по одному или нескольким ключевым критериям вакансии.",
    "city": "Самара",
    "salaryExpectation": 172000,
    "createdAt": "2026-02-23T10:00:00.000Z"
  },
  {
    "fullName": "Алексеева Юлия Игоревна",
    "email": "candidate052@hr-demo.ru",
    "phone": "+7 961 967-97-31",
    "desiredPosition": "Technical Recruiter",
    "status": "offer",
    "score": 81,
    "skills": [
      "Sourcing",
      "Interviewing",
      "Tech Hiring",
      "Boolean Search",
      "Employer Branding",
      "Communication",
      "English B2",
      "Teamwork"
    ],
    "experienceYears": 4,
    "education": "МГТУ им. Н.Э. Баумана",
    "source": "telegram",
    "notes": "Кандидат прошел основные этапы, обсуждаются условия оффера.",
    "city": "Краснодар",
    "salaryExpectation": 154000,
    "createdAt": "2026-02-24T10:00:00.000Z"
  },
  {
    "fullName": "Белов Кирилл Олегович",
    "email": "candidate053@hr-demo.ru",
    "phone": "+7 962 984-14-42",
    "desiredPosition": "HR Analyst",
    "status": "screening",
    "score": 63,
    "skills": [
      "HR Analytics",
      "Excel",
      "Process Mapping",
      "Data Visualization",
      "Teamwork",
      "Presentation"
    ],
    "experienceYears": 1,
    "education": "СПбГУ",
    "source": "linkedin",
    "notes": "Проведен первичный контакт, требуется уточнить детали опыта и мотивации.",
    "city": "Казань",
    "salaryExpectation": 176000,
    "createdAt": "2026-02-25T10:00:00.000Z"
  },
  {
    "fullName": "Макарова Валерия Павловна",
    "email": "candidate054@hr-demo.ru",
    "phone": "+7 963 101-21-53",
    "desiredPosition": "DevOps Engineer",
    "status": "new",
    "score": 48,
    "skills": [
      "Linux",
      "Docker",
      "Terraform",
      "Monitoring",
      "Presentation",
      "Customer Development"
    ],
    "experienceYears": 4,
    "education": "ИТМО",
    "source": "Habr Career",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Нижний Новгород",
    "salaryExpectation": 288000,
    "createdAt": "2026-02-26T10:00:00.000Z"
  },
  {
    "fullName": "Григорьев Павел Максимович",
    "email": "candidate055@hr-demo.ru",
    "phone": "+7 964 118-28-64",
    "desiredPosition": "QA Engineer",
    "status": "screening",
    "score": 62,
    "skills": [
      "Manual Testing",
      "API Testing",
      "SQL",
      "Automation",
      "Customer Development",
      "Agile"
    ],
    "experienceYears": 0,
    "education": "КФУ",
    "source": "internal_base",
    "notes": "Проведен первичный контакт, требуется уточнить детали опыта и мотивации.",
    "city": "Воронеж",
    "salaryExpectation": 180000,
    "createdAt": "2026-02-27T10:00:00.000Z"
  },
  {
    "fullName": "Тихонова Анастасия Романовна",
    "email": "candidate056@hr-demo.ru",
    "phone": "+7 965 135-35-75",
    "desiredPosition": "Business Analyst",
    "status": "screening",
    "score": 56,
    "skills": [
      "BPMN",
      "Requirements Gathering",
      "UML",
      "Stakeholder Management",
      "Agile",
      "Scrum"
    ],
    "experienceYears": 3,
    "education": "РЭУ им. Г.В. Плеханова",
    "source": "job_fair",
    "notes": "Проведен первичный контакт, требуется уточнить детали опыта и мотивации.",
    "city": "Москва",
    "salaryExpectation": 252000,
    "createdAt": "2026-02-28T10:00:00.000Z"
  },
  {
    "fullName": "Денисов Георгий Андреевич",
    "email": "candidate057@hr-demo.ru",
    "phone": "+7 966 152-42-86",
    "desiredPosition": "Product Manager",
    "status": "interview",
    "score": 74,
    "skills": [
      "Product Management",
      "Roadmap",
      "Analytics",
      "SQL",
      "A/B Testing",
      "UX Research",
      "Scrum",
      "Linux"
    ],
    "experienceYears": 3,
    "education": "УрФУ",
    "source": "hh.ru",
    "notes": "Кандидат прошел первичный скрининг и назначен на интервью с командой.",
    "city": "Екатеринбург",
    "salaryExpectation": 210000,
    "createdAt": "2026-02-01T10:00:00.000Z"
  },
  {
    "fullName": "Беляева Милана Дмитриевна",
    "email": "candidate058@hr-demo.ru",
    "phone": "+7 967 169-49-97",
    "desiredPosition": "People Partner",
    "status": "new",
    "score": 57,
    "skills": [
      "Employee Relations",
      "HR Processes",
      "Conflict Management",
      "Presentation",
      "Linux",
      "Postman"
    ],
    "experienceYears": 3,
    "education": "МФТИ",
    "source": "career_site",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Ростов-на-Дону",
    "salaryExpectation": 280600,
    "createdAt": "2026-02-02T10:00:00.000Z"
  },
  {
    "fullName": "Фролов Тимур Сергеевич",
    "email": "candidate059@hr-demo.ru",
    "phone": "+7 968 186-56-18",
    "desiredPosition": "System Analyst",
    "status": "rejected",
    "score": 37,
    "skills": [
      "UML",
      "BPMN",
      "Postman",
      "Figma"
    ],
    "experienceYears": 1,
    "education": "Томский политехнический университет",
    "source": "referral",
    "notes": "Кандидат не прошел по одному или нескольким ключевым критериям вакансии.",
    "city": "Пермь",
    "salaryExpectation": 214000,
    "createdAt": "2026-02-03T10:00:00.000Z"
  },
  {
    "fullName": "Зуева Наталья Игоревна",
    "email": "candidate060@hr-demo.ru",
    "phone": "+7 969 203-63-29",
    "desiredPosition": "Support Engineer",
    "status": "rejected",
    "score": 42,
    "skills": [
      "SQL",
      "Scripting",
      "Figma",
      "Excel"
    ],
    "experienceYears": 0,
    "education": "Сибирский федеральный университет",
    "source": "telegram",
    "notes": "Кандидат не прошел по одному или нескольким ключевым критериям вакансии.",
    "city": "Санкт-Петербург",
    "salaryExpectation": 146000,
    "createdAt": "2026-02-04T10:00:00.000Z"
  },
  {
    "fullName": "Смирнов Алексей Олегович",
    "email": "candidate061@hr-demo.ru",
    "phone": "+7 970 220-70-40",
    "desiredPosition": "Backend Developer",
    "status": "new",
    "score": 50,
    "skills": [
      "Node.js",
      "TypeScript",
      "MongoDB",
      "Docker",
      "Excel",
      "Git"
    ],
    "experienceYears": 2,
    "education": "НИУ ВШЭ",
    "source": "linkedin",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Новосибирск",
    "salaryExpectation": 341600,
    "createdAt": "2026-02-05T10:00:00.000Z"
  },
  {
    "fullName": "Иванова Мария Павловна",
    "email": "candidate062@hr-demo.ru",
    "phone": "+7 971 237-77-51",
    "desiredPosition": "Frontend Developer",
    "status": "rejected",
    "score": 41,
    "skills": [
      "React",
      "Redux",
      "Git",
      "Communication"
    ],
    "experienceYears": 1,
    "education": "МГТУ им. Н.Э. Баумана",
    "source": "Habr Career",
    "notes": "Кандидат не прошел по одному или нескольким ключевым критериям вакансии.",
    "city": "Самара",
    "salaryExpectation": 230000,
    "createdAt": "2026-02-06T10:00:00.000Z"
  },
  {
    "fullName": "Кузнецов Иван Максимович",
    "email": "candidate063@hr-demo.ru",
    "phone": "+7 972 254-84-62",
    "desiredPosition": "Data Analyst",
    "status": "rejected",
    "score": 35,
    "skills": [
      "SQL",
      "Statistics",
      "Communication",
      "Jira"
    ],
    "experienceYears": 0,
    "education": "СПбГУ",
    "source": "internal_base",
    "notes": "Кандидат не прошел по одному или нескольким ключевым критериям вакансии.",
    "city": "Краснодар",
    "salaryExpectation": 232000,
    "createdAt": "2026-02-07T10:00:00.000Z"
  },
  {
    "fullName": "Петрова Екатерина Романовна",
    "email": "candidate064@hr-demo.ru",
    "phone": "+7 973 271-91-73",
    "desiredPosition": "Technical Recruiter",
    "status": "new",
    "score": 54,
    "skills": [
      "Sourcing",
      "Interviewing",
      "Boolean Search",
      "Employer Branding",
      "Jira",
      "Documentation"
    ],
    "experienceYears": 2,
    "education": "ИТМО",
    "source": "job_fair",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Казань",
    "salaryExpectation": 231800,
    "createdAt": "2026-02-08T10:00:00.000Z"
  },
  {
    "fullName": "Новиков Даниил Андреевич",
    "email": "candidate065@hr-demo.ru",
    "phone": "+7 974 288-98-84",
    "desiredPosition": "HR Analyst",
    "status": "rejected",
    "score": 34,
    "skills": [
      "HR Analytics",
      "Process Mapping",
      "Documentation",
      "English B1"
    ],
    "experienceYears": 0,
    "education": "КФУ",
    "source": "hh.ru",
    "notes": "Кандидат не прошел по одному или нескольким ключевым критериям вакансии.",
    "city": "Нижний Новгород",
    "salaryExpectation": 152000,
    "createdAt": "2026-02-09T10:00:00.000Z"
  },
  {
    "fullName": "Соколова Алина Дмитриевна",
    "email": "candidate066@hr-demo.ru",
    "phone": "+7 975 305-15-95",
    "desiredPosition": "DevOps Engineer",
    "status": "new",
    "score": 53,
    "skills": [
      "Linux",
      "Docker",
      "Terraform",
      "Monitoring",
      "English B1",
      "English B2"
    ],
    "experienceYears": 4,
    "education": "РЭУ им. Г.В. Плеханова",
    "source": "career_site",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Воронеж",
    "salaryExpectation": 264000,
    "createdAt": "2026-02-10T10:00:00.000Z"
  },
  {
    "fullName": "Попов Никита Сергеевич",
    "email": "candidate067@hr-demo.ru",
    "phone": "+7 976 322-22-16",
    "desiredPosition": "QA Engineer",
    "status": "screening",
    "score": 56,
    "skills": [
      "Manual Testing",
      "API Testing",
      "SQL",
      "Automation",
      "English B2",
      "Teamwork"
    ],
    "experienceYears": 0,
    "education": "УрФУ",
    "source": "referral",
    "notes": "Проведен первичный контакт, требуется уточнить детали опыта и мотивации.",
    "city": "Москва",
    "salaryExpectation": 156000,
    "createdAt": "2026-02-11T10:00:00.000Z"
  },
  {
    "fullName": "Волкова Полина Игоревна",
    "email": "candidate068@hr-demo.ru",
    "phone": "+7 977 339-29-27",
    "desiredPosition": "Business Analyst",
    "status": "screening",
    "score": 61,
    "skills": [
      "BPMN",
      "Requirements Gathering",
      "UML",
      "Stakeholder Management",
      "Teamwork",
      "Presentation"
    ],
    "experienceYears": 3,
    "education": "МФТИ",
    "source": "telegram",
    "notes": "Проведен первичный контакт, требуется уточнить детали опыта и мотивации.",
    "city": "Екатеринбург",
    "salaryExpectation": 228000,
    "createdAt": "2026-02-12T10:00:00.000Z"
  },
  {
    "fullName": "Лебедев Сергей Олегович",
    "email": "candidate069@hr-demo.ru",
    "phone": "+7 978 356-36-38",
    "desiredPosition": "Product Manager",
    "status": "screening",
    "score": 66,
    "skills": [
      "Product Management",
      "Roadmap",
      "SQL",
      "A/B Testing",
      "Presentation",
      "Customer Development"
    ],
    "experienceYears": 2,
    "education": "Томский политехнический университет",
    "source": "linkedin",
    "notes": "Проведен первичный контакт, требуется уточнить детали опыта и мотивации.",
    "city": "Ростов-на-Дону",
    "salaryExpectation": 270000,
    "createdAt": "2026-02-13T10:00:00.000Z"
  },
  {
    "fullName": "Козлова Анна Павловна",
    "email": "candidate070@hr-demo.ru",
    "phone": "+7 979 373-43-49",
    "desiredPosition": "People Partner",
    "status": "new",
    "score": 51,
    "skills": [
      "Employee Relations",
      "HR Processes",
      "Conflict Management",
      "Presentation",
      "Customer Development",
      "Agile"
    ],
    "experienceYears": 3,
    "education": "Сибирский федеральный университет",
    "source": "Habr Career",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Пермь",
    "salaryExpectation": 280600,
    "createdAt": "2026-02-14T10:00:00.000Z"
  },
  {
    "fullName": "Орлов Олег Максимович",
    "email": "candidate071@hr-demo.ru",
    "phone": "+7 980 390-50-60",
    "desiredPosition": "System Analyst",
    "status": "screening",
    "score": 65,
    "skills": [
      "UML",
      "SQL",
      "BPMN",
      "Kafka",
      "Agile",
      "Scrum"
    ],
    "experienceYears": 2,
    "education": "НИУ ВШЭ",
    "source": "internal_base",
    "notes": "Проведен первичный контакт, требуется уточнить детали опыта и мотивации.",
    "city": "Санкт-Петербург",
    "salaryExpectation": 190000,
    "createdAt": "2026-02-15T10:00:00.000Z"
  },
  {
    "fullName": "Павлова Ксения Романовна",
    "email": "candidate072@hr-demo.ru",
    "phone": "+7 981 407-57-71",
    "desiredPosition": "Support Engineer",
    "status": "interview",
    "score": 72,
    "skills": [
      "SQL",
      "Troubleshooting",
      "Linux",
      "Scripting",
      "Monitoring",
      "API Testing",
      "Scrum"
    ],
    "experienceYears": 2,
    "education": "МГТУ им. Н.Э. Баумана",
    "source": "job_fair",
    "notes": "Кандидат прошел первичный скрининг и назначен на интервью с командой.",
    "city": "Новосибирск",
    "salaryExpectation": 122000,
    "createdAt": "2026-02-16T10:00:00.000Z"
  },
  {
    "fullName": "Морозов Дмитрий Андреевич",
    "email": "candidate073@hr-demo.ru",
    "phone": "+7 982 424-64-82",
    "desiredPosition": "Backend Developer",
    "status": "offer",
    "score": 87,
    "skills": [
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "MongoDB",
      "Docker",
      "Redis",
      "Linux",
      "Postman"
    ],
    "experienceYears": 4,
    "education": "СПбГУ",
    "source": "hh.ru",
    "notes": "Кандидат прошел основные этапы, обсуждаются условия оффера.",
    "city": "Самара",
    "salaryExpectation": 214000,
    "createdAt": "2026-02-17T10:00:00.000Z"
  },
  {
    "fullName": "Фёдорова Елизавета Дмитриевна",
    "email": "candidate074@hr-demo.ru",
    "phone": "+7 983 441-71-93",
    "desiredPosition": "Frontend Developer",
    "status": "interview",
    "score": 71,
    "skills": [
      "React",
      "TypeScript",
      "CSS",
      "Redux",
      "Vite",
      "Testing Library",
      "Postman",
      "Figma"
    ],
    "experienceYears": 3,
    "education": "ИТМО",
    "source": "career_site",
    "notes": "Кандидат прошел первичный скрининг и назначен на интервью с командой.",
    "city": "Краснодар",
    "salaryExpectation": 206000,
    "createdAt": "2026-02-18T10:00:00.000Z"
  },
  {
    "fullName": "Васильев Михаил Сергеевич",
    "email": "candidate075@hr-demo.ru",
    "phone": "+7 984 458-78-14",
    "desiredPosition": "Data Analyst",
    "status": "offer",
    "score": 86,
    "skills": [
      "SQL",
      "Python",
      "Power BI",
      "Statistics",
      "A/B Testing",
      "Excel",
      "Figma"
    ],
    "experienceYears": 3,
    "education": "КФУ",
    "source": "referral",
    "notes": "Кандидат прошел основные этапы, обсуждаются условия оффера.",
    "city": "Казань",
    "salaryExpectation": 208000,
    "createdAt": "2026-02-19T10:00:00.000Z"
  },
  {
    "fullName": "Егорова София Игоревна",
    "email": "candidate076@hr-demo.ru",
    "phone": "+7 985 475-85-25",
    "desiredPosition": "Technical Recruiter",
    "status": "new",
    "score": 48,
    "skills": [
      "Sourcing",
      "Interviewing",
      "Boolean Search",
      "Employer Branding",
      "Excel",
      "Git"
    ],
    "experienceYears": 2,
    "education": "РЭУ им. Г.В. Плеханова",
    "source": "telegram",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Нижний Новгород",
    "salaryExpectation": 231800,
    "createdAt": "2026-02-20T10:00:00.000Z"
  },
  {
    "fullName": "Семёнов Артём Олегович",
    "email": "candidate077@hr-demo.ru",
    "phone": "+7 986 492-92-36",
    "desiredPosition": "HR Analyst",
    "status": "hired",
    "score": 92,
    "skills": [
      "HR Analytics",
      "Excel",
      "Power BI",
      "SQL",
      "Process Mapping",
      "Data Visualization",
      "Communication",
      "Git"
    ],
    "experienceYears": 4,
    "education": "УрФУ",
    "source": "linkedin",
    "notes": "Кандидат принят, данные сохранены для аналитики эффективности подбора.",
    "city": "Воронеж",
    "salaryExpectation": 212000,
    "createdAt": "2026-02-21T10:00:00.000Z"
  },
  {
    "fullName": "Комарова Виктория Павловна",
    "email": "candidate078@hr-demo.ru",
    "phone": "+7 987 509-99-47",
    "desiredPosition": "DevOps Engineer",
    "status": "screening",
    "score": 56,
    "skills": [
      "Linux",
      "Docker",
      "Terraform",
      "Monitoring",
      "Communication",
      "Jira"
    ],
    "experienceYears": 4,
    "education": "МФТИ",
    "source": "Habr Career",
    "notes": "Проведен первичный контакт, требуется уточнить детали опыта и мотивации.",
    "city": "Москва",
    "salaryExpectation": 240000,
    "createdAt": "2026-02-22T10:00:00.000Z"
  },
  {
    "fullName": "Николаев Максим Максимович",
    "email": "candidate079@hr-demo.ru",
    "phone": "+7 988 526-16-58",
    "desiredPosition": "QA Engineer",
    "status": "interview",
    "score": 74,
    "skills": [
      "Manual Testing",
      "API Testing",
      "Postman",
      "SQL",
      "Automation",
      "Playwright",
      "Jira",
      "Documentation"
    ],
    "experienceYears": 1,
    "education": "Томский политехнический университет",
    "source": "internal_base",
    "notes": "Кандидат прошел первичный скрининг и назначен на интервью с командой.",
    "city": "Екатеринбург",
    "salaryExpectation": 132000,
    "createdAt": "2026-02-23T10:00:00.000Z"
  },
  {
    "fullName": "Романова Дарья Романовна",
    "email": "candidate080@hr-demo.ru",
    "phone": "+7 989 543-23-69",
    "desiredPosition": "Business Analyst",
    "status": "new",
    "score": 57,
    "skills": [
      "BPMN",
      "Requirements Gathering",
      "UML",
      "Stakeholder Management",
      "Documentation",
      "English B1"
    ],
    "experienceYears": 3,
    "education": "Сибирский федеральный университет",
    "source": "job_fair",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Ростов-на-Дону",
    "salaryExpectation": 204000,
    "createdAt": "2026-02-24T10:00:00.000Z"
  },
  {
    "fullName": "Захаров Роман Андреевич",
    "email": "candidate081@hr-demo.ru",
    "phone": "+7 910 560-30-80",
    "desiredPosition": "Product Manager",
    "status": "new",
    "score": 51,
    "skills": [
      "Product Management",
      "Roadmap",
      "SQL",
      "A/B Testing",
      "English B1",
      "English B2"
    ],
    "experienceYears": 2,
    "education": "НИУ ВШЭ",
    "source": "hh.ru",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Пермь",
    "salaryExpectation": 246000,
    "createdAt": "2026-02-25T10:00:00.000Z"
  },
  {
    "fullName": "Алексеева Юлия Дмитриевна",
    "email": "candidate082@hr-demo.ru",
    "phone": "+7 911 577-37-91",
    "desiredPosition": "People Partner",
    "status": "offer",
    "score": 88,
    "skills": [
      "Employee Relations",
      "HR Processes",
      "Communication",
      "Conflict Management",
      "Presentation",
      "Engagement",
      "English B2",
      "Teamwork"
    ],
    "experienceYears": 5,
    "education": "МГТУ им. Н.Э. Баумана",
    "source": "career_site",
    "notes": "Кандидат прошел основные этапы, обсуждаются условия оффера.",
    "city": "Санкт-Петербург",
    "salaryExpectation": 198000,
    "createdAt": "2026-02-26T10:00:00.000Z"
  },
  {
    "fullName": "Белов Кирилл Сергеевич",
    "email": "candidate083@hr-demo.ru",
    "phone": "+7 912 594-44-12",
    "desiredPosition": "System Analyst",
    "status": "interview",
    "score": 72,
    "skills": [
      "UML",
      "SQL",
      "API Design",
      "BPMN",
      "Kafka",
      "Postman",
      "Teamwork",
      "Presentation"
    ],
    "experienceYears": 3,
    "education": "СПбГУ",
    "source": "referral",
    "notes": "Кандидат прошел первичный скрининг и назначен на интервью с командой.",
    "city": "Новосибирск",
    "salaryExpectation": 250000,
    "createdAt": "2026-02-27T10:00:00.000Z"
  },
  {
    "fullName": "Макарова Валерия Игоревна",
    "email": "candidate084@hr-demo.ru",
    "phone": "+7 913 611-51-23",
    "desiredPosition": "Support Engineer",
    "status": "screening",
    "score": 64,
    "skills": [
      "SQL",
      "Troubleshooting",
      "Scripting",
      "Monitoring",
      "Presentation",
      "Customer Development"
    ],
    "experienceYears": 1,
    "education": "ИТМО",
    "source": "telegram",
    "notes": "Проведен первичный контакт, требуется уточнить детали опыта и мотивации.",
    "city": "Самара",
    "salaryExpectation": 182000,
    "createdAt": "2026-02-28T10:00:00.000Z"
  },
  {
    "fullName": "Григорьев Павел Олегович",
    "email": "candidate085@hr-demo.ru",
    "phone": "+7 914 628-58-34",
    "desiredPosition": "Backend Developer",
    "status": "offer",
    "score": 81,
    "skills": [
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "MongoDB",
      "Docker",
      "Redis",
      "Customer Development",
      "Agile"
    ],
    "experienceYears": 4,
    "education": "КФУ",
    "source": "linkedin",
    "notes": "Кандидат прошел основные этапы, обсуждаются условия оффера.",
    "city": "Краснодар",
    "salaryExpectation": 190000,
    "createdAt": "2026-02-01T10:00:00.000Z"
  },
  {
    "fullName": "Тихонова Анастасия Павловна",
    "email": "candidate086@hr-demo.ru",
    "phone": "+7 915 645-65-45",
    "desiredPosition": "Frontend Developer",
    "status": "screening",
    "score": 63,
    "skills": [
      "React",
      "TypeScript",
      "Redux",
      "Vite",
      "Agile",
      "Scrum"
    ],
    "experienceYears": 2,
    "education": "РЭУ им. Г.В. Плеханова",
    "source": "Habr Career",
    "notes": "Проведен первичный контакт, требуется уточнить детали опыта и мотивации.",
    "city": "Казань",
    "salaryExpectation": 182000,
    "createdAt": "2026-02-02T10:00:00.000Z"
  },
  {
    "fullName": "Денисов Георгий Максимович",
    "email": "candidate087@hr-demo.ru",
    "phone": "+7 916 662-72-56",
    "desiredPosition": "Data Analyst",
    "status": "interview",
    "score": 70,
    "skills": [
      "SQL",
      "Python",
      "Power BI",
      "Statistics",
      "A/B Testing",
      "Excel",
      "Scrum",
      "Linux"
    ],
    "experienceYears": 2,
    "education": "УрФУ",
    "source": "internal_base",
    "notes": "Кандидат прошел первичный скрининг и назначен на интервью с командой.",
    "city": "Нижний Новгород",
    "salaryExpectation": 184000,
    "createdAt": "2026-02-03T10:00:00.000Z"
  },
  {
    "fullName": "Беляева Милана Романовна",
    "email": "candidate088@hr-demo.ru",
    "phone": "+7 917 679-79-67",
    "desiredPosition": "Technical Recruiter",
    "status": "rejected",
    "score": 39,
    "skills": [
      "Sourcing",
      "Boolean Search",
      "Linux",
      "Postman"
    ],
    "experienceYears": 1,
    "education": "МФТИ",
    "source": "job_fair",
    "notes": "Кандидат не прошел по одному или нескольким ключевым критериям вакансии.",
    "city": "Воронеж",
    "salaryExpectation": 231800,
    "createdAt": "2026-02-04T10:00:00.000Z"
  },
  {
    "fullName": "Фролов Тимур Андреевич",
    "email": "candidate089@hr-demo.ru",
    "phone": "+7 918 696-86-78",
    "desiredPosition": "HR Analyst",
    "status": "new",
    "score": 47,
    "skills": [
      "HR Analytics",
      "Excel",
      "Process Mapping",
      "Data Visualization",
      "Postman",
      "Figma"
    ],
    "experienceYears": 1,
    "education": "Томский политехнический университет",
    "source": "hh.ru",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Москва",
    "salaryExpectation": 188000,
    "createdAt": "2026-02-05T10:00:00.000Z"
  },
  {
    "fullName": "Зуева Наталья Дмитриевна",
    "email": "candidate090@hr-demo.ru",
    "phone": "+7 919 713-93-89",
    "desiredPosition": "DevOps Engineer",
    "status": "rejected",
    "score": 38,
    "skills": [
      "Linux",
      "Terraform",
      "Figma",
      "Excel"
    ],
    "experienceYears": 3,
    "education": "Сибирский федеральный университет",
    "source": "career_site",
    "notes": "Кандидат не прошел по одному или нескольким ключевым критериям вакансии.",
    "city": "Екатеринбург",
    "salaryExpectation": 300000,
    "createdAt": "2026-02-06T10:00:00.000Z"
  },
  {
    "fullName": "Смирнов Алексей Сергеевич",
    "email": "candidate091@hr-demo.ru",
    "phone": "+7 920 730-10-10",
    "desiredPosition": "QA Engineer",
    "status": "interview",
    "score": 79,
    "skills": [
      "Manual Testing",
      "API Testing",
      "Postman",
      "SQL",
      "Automation",
      "Playwright",
      "Excel",
      "Git"
    ],
    "experienceYears": 1,
    "education": "НИУ ВШЭ",
    "source": "referral",
    "notes": "Кандидат прошел первичный скрининг и назначен на интервью с командой.",
    "city": "Ростов-на-Дону",
    "salaryExpectation": 192000,
    "createdAt": "2026-02-07T10:00:00.000Z"
  },
  {
    "fullName": "Иванова Мария Игоревна",
    "email": "candidate092@hr-demo.ru",
    "phone": "+7 921 747-17-21",
    "desiredPosition": "Business Analyst",
    "status": "rejected",
    "score": 37,
    "skills": [
      "BPMN",
      "UML",
      "Git",
      "Communication"
    ],
    "experienceYears": 2,
    "education": "МГТУ им. Н.Э. Баумана",
    "source": "telegram",
    "notes": "Кандидат не прошел по одному или нескольким ключевым критериям вакансии.",
    "city": "Пермь",
    "salaryExpectation": 180000,
    "createdAt": "2026-02-08T10:00:00.000Z"
  },
  {
    "fullName": "Кузнецов Иван Олегович",
    "email": "candidate093@hr-demo.ru",
    "phone": "+7 922 764-24-32",
    "desiredPosition": "Product Manager",
    "status": "rejected",
    "score": 42,
    "skills": [
      "Product Management",
      "SQL",
      "Communication",
      "Jira"
    ],
    "experienceYears": 1,
    "education": "СПбГУ",
    "source": "linkedin",
    "notes": "Кандидат не прошел по одному или нескольким ключевым критериям вакансии.",
    "city": "Санкт-Петербург",
    "salaryExpectation": 222000,
    "createdAt": "2026-02-09T10:00:00.000Z"
  },
  {
    "fullName": "Петрова Екатерина Павловна",
    "email": "candidate094@hr-demo.ru",
    "phone": "+7 923 781-31-43",
    "desiredPosition": "People Partner",
    "status": "new",
    "score": 50,
    "skills": [
      "Employee Relations",
      "HR Processes",
      "Conflict Management",
      "Presentation",
      "Jira",
      "Documentation"
    ],
    "experienceYears": 3,
    "education": "ИТМО",
    "source": "Habr Career",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Новосибирск",
    "salaryExpectation": 280600,
    "createdAt": "2026-02-10T10:00:00.000Z"
  },
  {
    "fullName": "Новиков Даниил Максимович",
    "email": "candidate095@hr-demo.ru",
    "phone": "+7 924 798-38-54",
    "desiredPosition": "System Analyst",
    "status": "new",
    "score": 55,
    "skills": [
      "UML",
      "SQL",
      "BPMN",
      "Kafka",
      "Documentation",
      "English B1"
    ],
    "experienceYears": 2,
    "education": "КФУ",
    "source": "internal_base",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Самара",
    "salaryExpectation": 226000,
    "createdAt": "2026-02-11T10:00:00.000Z"
  },
  {
    "fullName": "Соколова Алина Романовна",
    "email": "candidate096@hr-demo.ru",
    "phone": "+7 925 815-45-65",
    "desiredPosition": "Support Engineer",
    "status": "interview",
    "score": 71,
    "skills": [
      "SQL",
      "Troubleshooting",
      "Linux",
      "Scripting",
      "Monitoring",
      "API Testing",
      "English B1",
      "English B2"
    ],
    "experienceYears": 2,
    "education": "РЭУ им. Г.В. Плеханова",
    "source": "job_fair",
    "notes": "Кандидат прошел первичный скрининг и назначен на интервью с командой.",
    "city": "Краснодар",
    "salaryExpectation": 158000,
    "createdAt": "2026-02-12T10:00:00.000Z"
  },
  {
    "fullName": "Попов Никита Андреевич",
    "email": "candidate097@hr-demo.ru",
    "phone": "+7 926 832-52-76",
    "desiredPosition": "Backend Developer",
    "status": "hired",
    "score": 93,
    "skills": [
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "REST API",
      "MongoDB",
      "Docker",
      "Redis",
      "English B2",
      "Teamwork"
    ],
    "experienceYears": 5,
    "education": "УрФУ",
    "source": "hh.ru",
    "notes": "Кандидат принят, данные сохранены для аналитики эффективности подбора.",
    "city": "Казань",
    "salaryExpectation": 250000,
    "createdAt": "2026-02-13T10:00:00.000Z"
  },
  {
    "fullName": "Волкова Полина Дмитриевна",
    "email": "candidate098@hr-demo.ru",
    "phone": "+7 927 849-59-87",
    "desiredPosition": "Frontend Developer",
    "status": "new",
    "score": 48,
    "skills": [
      "React",
      "TypeScript",
      "Redux",
      "Vite",
      "Teamwork",
      "Presentation"
    ],
    "experienceYears": 2,
    "education": "МФТИ",
    "source": "career_site",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Нижний Новгород",
    "salaryExpectation": 242000,
    "createdAt": "2026-02-14T10:00:00.000Z"
  },
  {
    "fullName": "Лебедев Сергей Сергеевич",
    "email": "candidate099@hr-demo.ru",
    "phone": "+7 928 866-66-98",
    "desiredPosition": "Data Analyst",
    "status": "screening",
    "score": 62,
    "skills": [
      "SQL",
      "Python",
      "Statistics",
      "A/B Testing",
      "Presentation",
      "Customer Development"
    ],
    "experienceYears": 1,
    "education": "Томский политехнический университет",
    "source": "referral",
    "notes": "Проведен первичный контакт, требуется уточнить детали опыта и мотивации.",
    "city": "Воронеж",
    "salaryExpectation": 160000,
    "createdAt": "2026-02-15T10:00:00.000Z"
  },
  {
    "fullName": "Козлова Анна Игоревна",
    "email": "candidate100@hr-demo.ru",
    "phone": "+7 929 883-73-19",
    "desiredPosition": "Technical Recruiter",
    "status": "rejected",
    "score": 33,
    "skills": [
      "Sourcing",
      "Boolean Search",
      "Customer Development",
      "Agile"
    ],
    "experienceYears": 1,
    "education": "Сибирский федеральный университет",
    "source": "telegram",
    "notes": "Кандидат не прошел по одному или нескольким ключевым критериям вакансии.",
    "city": "Москва",
    "salaryExpectation": 231800,
    "createdAt": "2026-02-16T10:00:00.000Z"
  },
  {
    "fullName": "Орлов Олег Олегович",
    "email": "candidate101@hr-demo.ru",
    "phone": "+7 930 900-80-30",
    "desiredPosition": "HR Analyst",
    "status": "new",
    "score": 52,
    "skills": [
      "HR Analytics",
      "Excel",
      "Process Mapping",
      "Data Visualization",
      "Agile",
      "Scrum"
    ],
    "experienceYears": 1,
    "education": "НИУ ВШЭ",
    "source": "linkedin",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Екатеринбург",
    "salaryExpectation": 164000,
    "createdAt": "2026-02-17T10:00:00.000Z"
  },
  {
    "fullName": "Павлова Ксения Павловна",
    "email": "candidate102@hr-demo.ru",
    "phone": "+7 931 917-87-41",
    "desiredPosition": "DevOps Engineer",
    "status": "rejected",
    "score": 43,
    "skills": [
      "Linux",
      "Terraform",
      "Scrum"
    ],
    "experienceYears": 3,
    "education": "МГТУ им. Н.Э. Баумана",
    "source": "Habr Career",
    "notes": "Кандидат не прошел по одному или нескольким ключевым критериям вакансии.",
    "city": "Ростов-на-Дону",
    "salaryExpectation": 276000,
    "createdAt": "2026-02-18T10:00:00.000Z"
  },
  {
    "fullName": "Морозов Дмитрий Максимович",
    "email": "candidate103@hr-demo.ru",
    "phone": "+7 932 934-94-52",
    "desiredPosition": "QA Engineer",
    "status": "offer",
    "score": 83,
    "skills": [
      "Manual Testing",
      "API Testing",
      "Postman",
      "SQL",
      "Automation",
      "Playwright",
      "Linux"
    ],
    "experienceYears": 2,
    "education": "СПбГУ",
    "source": "internal_base",
    "notes": "Кандидат прошел основные этапы, обсуждаются условия оффера.",
    "city": "Пермь",
    "salaryExpectation": 168000,
    "createdAt": "2026-02-19T10:00:00.000Z"
  },
  {
    "fullName": "Фёдорова Елизавета Романовна",
    "email": "candidate104@hr-demo.ru",
    "phone": "+7 933 951-11-63",
    "desiredPosition": "Business Analyst",
    "status": "interview",
    "score": 78,
    "skills": [
      "BPMN",
      "Requirements Gathering",
      "Documentation",
      "UML",
      "Stakeholder Management",
      "Process Mapping",
      "Postman",
      "Figma"
    ],
    "experienceYears": 4,
    "education": "ИТМО",
    "source": "job_fair",
    "notes": "Кандидат прошел первичный скрининг и назначен на интервью с командой.",
    "city": "Санкт-Петербург",
    "salaryExpectation": 240000,
    "createdAt": "2026-02-20T10:00:00.000Z"
  },
  {
    "fullName": "Васильев Михаил Андреевич",
    "email": "candidate105@hr-demo.ru",
    "phone": "+7 934 968-18-74",
    "desiredPosition": "Product Manager",
    "status": "new",
    "score": 50,
    "skills": [
      "Product Management",
      "Roadmap",
      "SQL",
      "A/B Testing",
      "Figma",
      "Excel"
    ],
    "experienceYears": 2,
    "education": "КФУ",
    "source": "hh.ru",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Новосибирск",
    "salaryExpectation": 282000,
    "createdAt": "2026-02-21T10:00:00.000Z"
  },
  {
    "fullName": "Егорова София Дмитриевна",
    "email": "candidate106@hr-demo.ru",
    "phone": "+7 935 985-25-85",
    "desiredPosition": "People Partner",
    "status": "hired",
    "score": 94,
    "skills": [
      "Employee Relations",
      "HR Processes",
      "Communication",
      "Analytics",
      "Conflict Management",
      "Presentation",
      "Engagement",
      "Excel",
      "Git"
    ],
    "experienceYears": 6,
    "education": "РЭУ им. Г.В. Плеханова",
    "source": "career_site",
    "notes": "Кандидат принят, данные сохранены для аналитики эффективности подбора.",
    "city": "Самара",
    "salaryExpectation": 150000,
    "createdAt": "2026-02-22T10:00:00.000Z"
  },
  {
    "fullName": "Семёнов Артём Сергеевич",
    "email": "candidate107@hr-demo.ru",
    "phone": "+7 936 102-32-96",
    "desiredPosition": "System Analyst",
    "status": "new",
    "score": 49,
    "skills": [
      "UML",
      "SQL",
      "BPMN",
      "Kafka",
      "Git",
      "Communication"
    ],
    "experienceYears": 2,
    "education": "УрФУ",
    "source": "referral",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Краснодар",
    "salaryExpectation": 202000,
    "createdAt": "2026-02-23T10:00:00.000Z"
  },
  {
    "fullName": "Комарова Виктория Игоревна",
    "email": "candidate108@hr-demo.ru",
    "phone": "+7 937 119-39-17",
    "desiredPosition": "Support Engineer",
    "status": "new",
    "score": 54,
    "skills": [
      "SQL",
      "Troubleshooting",
      "Scripting",
      "Monitoring",
      "Communication",
      "Jira"
    ],
    "experienceYears": 1,
    "education": "МФТИ",
    "source": "telegram",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Казань",
    "salaryExpectation": 134000,
    "createdAt": "2026-02-24T10:00:00.000Z"
  },
  {
    "fullName": "Николаев Максим Олегович",
    "email": "candidate109@hr-demo.ru",
    "phone": "+7 938 136-46-28",
    "desiredPosition": "Backend Developer",
    "status": "screening",
    "score": 57,
    "skills": [
      "Node.js",
      "TypeScript",
      "MongoDB",
      "Docker",
      "Jira",
      "Documentation"
    ],
    "experienceYears": 2,
    "education": "Томский политехнический университет",
    "source": "linkedin",
    "notes": "Проведен первичный контакт, требуется уточнить детали опыта и мотивации.",
    "city": "Нижний Новгород",
    "salaryExpectation": 226000,
    "createdAt": "2026-02-25T10:00:00.000Z"
  },
  {
    "fullName": "Романова Дарья Павловна",
    "email": "candidate110@hr-demo.ru",
    "phone": "+7 939 153-53-39",
    "desiredPosition": "Frontend Developer",
    "status": "screening",
    "score": 62,
    "skills": [
      "React",
      "TypeScript",
      "Redux",
      "Vite",
      "Documentation",
      "English B1"
    ],
    "experienceYears": 2,
    "education": "Сибирский федеральный университет",
    "source": "Habr Career",
    "notes": "Проведен первичный контакт, требуется уточнить детали опыта и мотивации.",
    "city": "Воронеж",
    "salaryExpectation": 218000,
    "createdAt": "2026-02-26T10:00:00.000Z"
  },
  {
    "fullName": "Захаров Роман Максимович",
    "email": "candidate111@hr-demo.ru",
    "phone": "+7 940 170-60-50",
    "desiredPosition": "Data Analyst",
    "status": "interview",
    "score": 69,
    "skills": [
      "SQL",
      "Python",
      "Power BI",
      "Statistics",
      "A/B Testing",
      "Excel",
      "English B1",
      "English B2"
    ],
    "experienceYears": 2,
    "education": "НИУ ВШЭ",
    "source": "internal_base",
    "notes": "Кандидат прошел первичный скрининг и назначен на интервью с командой.",
    "city": "Москва",
    "salaryExpectation": 220000,
    "createdAt": "2026-02-27T10:00:00.000Z"
  },
  {
    "fullName": "Алексеева Юлия Романовна",
    "email": "candidate112@hr-demo.ru",
    "phone": "+7 941 187-67-61",
    "desiredPosition": "Technical Recruiter",
    "status": "new",
    "score": 52,
    "skills": [
      "Sourcing",
      "Interviewing",
      "Boolean Search",
      "Employer Branding",
      "English B2",
      "Teamwork"
    ],
    "experienceYears": 2,
    "education": "МГТУ им. Н.Э. Баумана",
    "source": "job_fair",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Екатеринбург",
    "salaryExpectation": 231800,
    "createdAt": "2026-02-28T10:00:00.000Z"
  },
  {
    "fullName": "Белов Кирилл Андреевич",
    "email": "candidate113@hr-demo.ru",
    "phone": "+7 942 204-74-72",
    "desiredPosition": "HR Analyst",
    "status": "new",
    "score": 57,
    "skills": [
      "HR Analytics",
      "Excel",
      "Process Mapping",
      "Data Visualization",
      "Teamwork",
      "Presentation"
    ],
    "experienceYears": 1,
    "education": "СПбГУ",
    "source": "hh.ru",
    "notes": "Профиль ожидает первичной проверки, данные резюме загружены из внешнего источника.",
    "city": "Ростов-на-Дону",
    "salaryExpectation": 140000,
    "createdAt": "2026-02-01T10:00:00.000Z"
  },
  {
    "fullName": "Макарова Валерия Дмитриевна",
    "email": "candidate114@hr-demo.ru",
    "phone": "+7 943 221-81-83",
    "desiredPosition": "DevOps Engineer",
    "status": "rejected",
    "score": 37,
    "skills": [
      "Linux",
      "Terraform",
      "Presentation",
      "Customer Development"
    ],
    "experienceYears": 3,
    "education": "ИТМО",
    "source": "career_site",
    "notes": "Кандидат не прошел по одному или нескольким ключевым критериям вакансии.",
    "city": "Пермь",
    "salaryExpectation": 252000,
    "createdAt": "2026-02-02T10:00:00.000Z"
  }
];

export const documents = [
  {
    "title": "Регламент первичного скрининга",
    "type": "policy",
    "status": "active",
    "relatedPerson": "",
    "vacancyTitle": "",
    "tags": [
      "screening",
      "policy"
    ],
    "summary": "Правила первичного отбора и фиксации результатов общения с кандидатом.",
    "content": "Регламент описывает порядок проверки резюме, коммуникации и внесения данных в систему.",
    "fileName": "screening_policy.pdf",
    "importedFrom": "seed",
    "createdAt": "2026-02-01T09:00:00.000Z"
  },
  {
    "title": "Шаблон листа интервью",
    "type": "interview_sheet",
    "status": "template",
    "relatedPerson": "",
    "vacancyTitle": "",
    "tags": [
      "interview",
      "template"
    ],
    "summary": "Типовая форма фиксации результатов интервью.",
    "content": "Шаблон содержит критерии оценки профессиональных навыков, мотивации и рисков.",
    "fileName": "interview_template.docx",
    "importedFrom": "seed",
    "createdAt": "2026-02-02T09:00:00.000Z"
  },
  {
    "title": "Шаблон оффера",
    "type": "offer",
    "status": "template",
    "relatedPerson": "",
    "vacancyTitle": "",
    "tags": [
      "offer",
      "template"
    ],
    "summary": "Типовой шаблон предложения о работе.",
    "content": "Документ содержит условия выхода, компенсацию, обязанности и дату начала работы.",
    "fileName": "offer_template.docx",
    "importedFrom": "seed",
    "createdAt": "2026-02-03T09:00:00.000Z"
  },
  {
    "title": "Резюме: Смирнов Алексей Андреевич",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Смирнов Алексей Андреевич",
    "vacancyTitle": "Backend Developer",
    "tags": [
      "Backend Developer",
      "Москва",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Смирнов Алексей Андреевич претендует на Backend Developer. Навыки: Node.js, MongoDB, Excel, Git. Опыт: 1 лет.",
    "fileName": "resume_001.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-01T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Смирнов Алексей Андреевич",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Смирнов Алексей Андреевич",
    "vacancyTitle": "Backend Developer",
    "tags": [
      "screening",
      "Backend Developer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: rejected.",
    "fileName": "screening_001.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-04T09:00:00.000Z"
  },
  {
    "title": "Резюме: Иванова Мария Дмитриевна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Иванова Мария Дмитриевна",
    "vacancyTitle": "Frontend Developer",
    "tags": [
      "Frontend Developer",
      "Екатеринбург",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Иванова Мария Дмитриевна претендует на Frontend Developer. Навыки: React, Redux, Git, Communication. Опыт: 1 лет.",
    "fileName": "resume_002.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-02T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Иванова Мария Дмитриевна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Иванова Мария Дмитриевна",
    "vacancyTitle": "Frontend Developer",
    "tags": [
      "screening",
      "Frontend Developer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: rejected.",
    "fileName": "screening_002.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-05T09:00:00.000Z"
  },
  {
    "title": "Резюме: Кузнецов Иван Сергеевич",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Кузнецов Иван Сергеевич",
    "vacancyTitle": "Data Analyst",
    "tags": [
      "Data Analyst",
      "Ростов-на-Дону",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Кузнецов Иван Сергеевич претендует на Data Analyst. Навыки: SQL, Python, Statistics, A/B Testing, Communication, Jira. Опыт: 1 лет.",
    "fileName": "resume_003.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-03T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Кузнецов Иван Сергеевич",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Кузнецов Иван Сергеевич",
    "vacancyTitle": "Data Analyst",
    "tags": [
      "screening",
      "Data Analyst"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: screening.",
    "fileName": "screening_003.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-06T09:00:00.000Z"
  },
  {
    "title": "Резюме: Петрова Екатерина Игоревна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Петрова Екатерина Игоревна",
    "vacancyTitle": "Technical Recruiter",
    "tags": [
      "Technical Recruiter",
      "Пермь",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Петрова Екатерина Игоревна претендует на Technical Recruiter. Навыки: Sourcing, Interviewing, Tech Hiring, Boolean Search, Employer Branding, Communication, Jira, Documentation. Опыт: 3 лет.",
    "fileName": "resume_004.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-04T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Петрова Екатерина Игоревна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Петрова Екатерина Игоревна",
    "vacancyTitle": "Technical Recruiter",
    "tags": [
      "screening",
      "Technical Recruiter"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: interview.",
    "fileName": "screening_004.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-07T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Петрова Екатерина Игоревна",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Петрова Екатерина Игоревна",
    "vacancyTitle": "Technical Recruiter",
    "tags": [
      "evaluation",
      "Technical Recruiter"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 73. Отмечены сильные стороны и риски по вакансии Technical Recruiter.",
    "fileName": "evaluation_004.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-11T09:00:00.000Z"
  },
  {
    "title": "Резюме: Новиков Даниил Олегович",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Новиков Даниил Олегович",
    "vacancyTitle": "HR Analyst",
    "tags": [
      "HR Analyst",
      "Санкт-Петербург",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Новиков Даниил Олегович претендует на HR Analyst. Навыки: HR Analytics, Excel, Process Mapping, Data Visualization, Documentation, English B1. Опыт: 1 лет.",
    "fileName": "resume_005.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-05T09:00:00.000Z"
  },
  {
    "title": "Резюме: Соколова Алина Павловна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Соколова Алина Павловна",
    "vacancyTitle": "DevOps Engineer",
    "tags": [
      "DevOps Engineer",
      "Новосибирск",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Соколова Алина Павловна претендует на DevOps Engineer. Навыки: Linux, Terraform, English B1, English B2. Опыт: 3 лет.",
    "fileName": "resume_006.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-06T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Соколова Алина Павловна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Соколова Алина Павловна",
    "vacancyTitle": "DevOps Engineer",
    "tags": [
      "screening",
      "DevOps Engineer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: rejected.",
    "fileName": "screening_006.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-09T09:00:00.000Z"
  },
  {
    "title": "Резюме: Попов Никита Максимович",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Попов Никита Максимович",
    "vacancyTitle": "QA Engineer",
    "tags": [
      "QA Engineer",
      "Самара",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Попов Никита Максимович претендует на QA Engineer. Навыки: Manual Testing, API Testing, SQL, Automation, English B2, Teamwork. Опыт: 0 лет.",
    "fileName": "resume_007.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-07T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Попов Никита Максимович",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Попов Никита Максимович",
    "vacancyTitle": "QA Engineer",
    "tags": [
      "screening",
      "QA Engineer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: screening.",
    "fileName": "screening_007.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-10T09:00:00.000Z"
  },
  {
    "title": "Резюме: Волкова Полина Романовна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Волкова Полина Романовна",
    "vacancyTitle": "Business Analyst",
    "tags": [
      "Business Analyst",
      "Краснодар",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Волкова Полина Романовна претендует на Business Analyst. Навыки: BPMN, Requirements Gathering, UML, Stakeholder Management, Teamwork, Presentation. Опыт: 3 лет.",
    "fileName": "resume_008.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-08T09:00:00.000Z"
  },
  {
    "title": "Резюме: Лебедев Сергей Андреевич",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Лебедев Сергей Андреевич",
    "vacancyTitle": "Product Manager",
    "tags": [
      "Product Manager",
      "Казань",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Лебедев Сергей Андреевич претендует на Product Manager. Навыки: Product Management, Roadmap, Analytics, SQL, A/B Testing, UX Research, Presentation, Customer Development. Опыт: 3 лет.",
    "fileName": "resume_009.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-09T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Лебедев Сергей Андреевич",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Лебедев Сергей Андреевич",
    "vacancyTitle": "Product Manager",
    "tags": [
      "screening",
      "Product Manager"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: interview.",
    "fileName": "screening_009.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-12T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Лебедев Сергей Андреевич",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Лебедев Сергей Андреевич",
    "vacancyTitle": "Product Manager",
    "tags": [
      "evaluation",
      "Product Manager"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 76. Отмечены сильные стороны и риски по вакансии Product Manager.",
    "fileName": "evaluation_009.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-16T09:00:00.000Z"
  },
  {
    "title": "Резюме: Козлова Анна Дмитриевна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Козлова Анна Дмитриевна",
    "vacancyTitle": "People Partner",
    "tags": [
      "People Partner",
      "Нижний Новгород",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Козлова Анна Дмитриевна претендует на People Partner. Навыки: Employee Relations, Conflict Management, Customer Development, Agile. Опыт: 2 лет.",
    "fileName": "resume_010.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-10T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Козлова Анна Дмитриевна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Козлова Анна Дмитриевна",
    "vacancyTitle": "People Partner",
    "tags": [
      "screening",
      "People Partner"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: rejected.",
    "fileName": "screening_010.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-13T09:00:00.000Z"
  },
  {
    "title": "Резюме: Орлов Олег Сергеевич",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Орлов Олег Сергеевич",
    "vacancyTitle": "System Analyst",
    "tags": [
      "System Analyst",
      "Воронеж",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Орлов Олег Сергеевич претендует на System Analyst. Навыки: UML, SQL, BPMN, Kafka, Agile, Scrum. Опыт: 2 лет.",
    "fileName": "resume_011.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-11T09:00:00.000Z"
  },
  {
    "title": "Резюме: Павлова Ксения Игоревна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Павлова Ксения Игоревна",
    "vacancyTitle": "Support Engineer",
    "tags": [
      "Support Engineer",
      "Москва",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Павлова Ксения Игоревна претендует на Support Engineer. Навыки: SQL, Troubleshooting, Linux, Scripting, Monitoring, API Testing, Scrum. Опыт: 2 лет.",
    "fileName": "resume_012.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-12T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Павлова Ксения Игоревна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Павлова Ксения Игоревна",
    "vacancyTitle": "Support Engineer",
    "tags": [
      "screening",
      "Support Engineer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: interview.",
    "fileName": "screening_012.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-15T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Павлова Ксения Игоревна",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Павлова Ксения Игоревна",
    "vacancyTitle": "Support Engineer",
    "tags": [
      "evaluation",
      "Support Engineer"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 69. Отмечены сильные стороны и риски по вакансии Support Engineer.",
    "fileName": "evaluation_012.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-19T09:00:00.000Z"
  },
  {
    "title": "Резюме: Морозов Дмитрий Олегович",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Морозов Дмитрий Олегович",
    "vacancyTitle": "Backend Developer",
    "tags": [
      "Backend Developer",
      "Екатеринбург",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Морозов Дмитрий Олегович претендует на Backend Developer. Навыки: Node.js, TypeScript, MongoDB, Docker, Linux, Postman. Опыт: 2 лет.",
    "fileName": "resume_013.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-13T09:00:00.000Z"
  },
  {
    "title": "Резюме: Фёдорова Елизавета Павловна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Фёдорова Елизавета Павловна",
    "vacancyTitle": "Frontend Developer",
    "tags": [
      "Frontend Developer",
      "Ростов-на-Дону",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Фёдорова Елизавета Павловна претендует на Frontend Developer. Навыки: React, TypeScript, Redux, Vite, Postman, Figma. Опыт: 2 лет.",
    "fileName": "resume_014.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-14T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Фёдорова Елизавета Павловна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Фёдорова Елизавета Павловна",
    "vacancyTitle": "Frontend Developer",
    "tags": [
      "screening",
      "Frontend Developer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: screening.",
    "fileName": "screening_014.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-17T09:00:00.000Z"
  },
  {
    "title": "Резюме: Васильев Михаил Максимович",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Васильев Михаил Максимович",
    "vacancyTitle": "Data Analyst",
    "tags": [
      "Data Analyst",
      "Пермь",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Васильев Михаил Максимович претендует на Data Analyst. Навыки: SQL, Python, Statistics, A/B Testing, Figma, Excel. Опыт: 1 лет.",
    "fileName": "resume_015.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-15T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Васильев Михаил Максимович",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Васильев Михаил Максимович",
    "vacancyTitle": "Data Analyst",
    "tags": [
      "screening",
      "Data Analyst"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: screening.",
    "fileName": "screening_015.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-18T09:00:00.000Z"
  },
  {
    "title": "Резюме: Егорова София Романовна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Егорова София Романовна",
    "vacancyTitle": "Technical Recruiter",
    "tags": [
      "Technical Recruiter",
      "Санкт-Петербург",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Егорова София Романовна претендует на Technical Recruiter. Навыки: Sourcing, Boolean Search, Excel, Git. Опыт: 1 лет.",
    "fileName": "resume_016.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-16T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Егорова София Романовна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Егорова София Романовна",
    "vacancyTitle": "Technical Recruiter",
    "tags": [
      "screening",
      "Technical Recruiter"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: rejected.",
    "fileName": "screening_016.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-19T09:00:00.000Z"
  },
  {
    "title": "Резюме: Семёнов Артём Андреевич",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Семёнов Артём Андреевич",
    "vacancyTitle": "HR Analyst",
    "tags": [
      "HR Analyst",
      "Новосибирск",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Семёнов Артём Андреевич претендует на HR Analyst. Навыки: HR Analytics, Excel, Process Mapping, Data Visualization, Git, Communication. Опыт: 1 лет.",
    "fileName": "resume_017.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-17T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Семёнов Артём Андреевич",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Семёнов Артём Андреевич",
    "vacancyTitle": "HR Analyst",
    "tags": [
      "screening",
      "HR Analyst"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: screening.",
    "fileName": "screening_017.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-20T09:00:00.000Z"
  },
  {
    "title": "Резюме: Комарова Виктория Дмитриевна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Комарова Виктория Дмитриевна",
    "vacancyTitle": "DevOps Engineer",
    "tags": [
      "DevOps Engineer",
      "Самара",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Комарова Виктория Дмитриевна претендует на DevOps Engineer. Навыки: Linux, Terraform, Communication, Jira. Опыт: 3 лет.",
    "fileName": "resume_018.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-18T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Комарова Виктория Дмитриевна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Комарова Виктория Дмитриевна",
    "vacancyTitle": "DevOps Engineer",
    "tags": [
      "screening",
      "DevOps Engineer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: rejected.",
    "fileName": "screening_018.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-21T09:00:00.000Z"
  },
  {
    "title": "Резюме: Николаев Максим Сергеевич",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Николаев Максим Сергеевич",
    "vacancyTitle": "QA Engineer",
    "tags": [
      "QA Engineer",
      "Краснодар",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Николаев Максим Сергеевич претендует на QA Engineer. Навыки: Manual Testing, API Testing, SQL, Automation, Jira, Documentation. Опыт: 0 лет.",
    "fileName": "resume_019.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-19T09:00:00.000Z"
  },
  {
    "title": "Резюме: Романова Дарья Игоревна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Романова Дарья Игоревна",
    "vacancyTitle": "Business Analyst",
    "tags": [
      "Business Analyst",
      "Казань",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Романова Дарья Игоревна претендует на Business Analyst. Навыки: BPMN, Requirements Gathering, Documentation, UML, Stakeholder Management, Process Mapping, English B1. Опыт: 5 лет.",
    "fileName": "resume_020.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-20T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Романова Дарья Игоревна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Романова Дарья Игоревна",
    "vacancyTitle": "Business Analyst",
    "tags": [
      "screening",
      "Business Analyst"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: offer.",
    "fileName": "screening_020.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-23T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Романова Дарья Игоревна",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Романова Дарья Игоревна",
    "vacancyTitle": "Business Analyst",
    "tags": [
      "evaluation",
      "Business Analyst"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 86. Отмечены сильные стороны и риски по вакансии Business Analyst.",
    "fileName": "evaluation_020.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-27T09:00:00.000Z"
  },
  {
    "title": "Оффер: Романова Дарья Игоревна",
    "type": "offer",
    "status": "active",
    "relatedPerson": "Романова Дарья Игоревна",
    "vacancyTitle": "Business Analyst",
    "tags": [
      "offer",
      "Business Analyst"
    ],
    "summary": "Предложение о работе и условия выхода.",
    "content": "Подготовлено предложение для кандидата Романова Дарья Игоревна на позицию Business Analyst.",
    "fileName": "offer_020.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-03T09:00:00.000Z"
  },
  {
    "title": "Резюме: Захаров Роман Олегович",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Захаров Роман Олегович",
    "vacancyTitle": "Product Manager",
    "tags": [
      "Product Manager",
      "Нижний Новгород",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Захаров Роман Олегович претендует на Product Manager. Навыки: Product Management, Roadmap, Analytics, SQL, A/B Testing, UX Research, English B1, English B2. Опыт: 3 лет.",
    "fileName": "resume_021.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-21T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Захаров Роман Олегович",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Захаров Роман Олегович",
    "vacancyTitle": "Product Manager",
    "tags": [
      "screening",
      "Product Manager"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: interview.",
    "fileName": "screening_021.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-24T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Захаров Роман Олегович",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Захаров Роман Олегович",
    "vacancyTitle": "Product Manager",
    "tags": [
      "evaluation",
      "Product Manager"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 70. Отмечены сильные стороны и риски по вакансии Product Manager.",
    "fileName": "evaluation_021.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-28T09:00:00.000Z"
  },
  {
    "title": "Резюме: Алексеева Юлия Павловна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Алексеева Юлия Павловна",
    "vacancyTitle": "People Partner",
    "tags": [
      "People Partner",
      "Воронеж",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Алексеева Юлия Павловна претендует на People Partner. Навыки: Employee Relations, HR Processes, Conflict Management, Presentation, English B2, Teamwork. Опыт: 3 лет.",
    "fileName": "resume_022.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-22T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Алексеева Юлия Павловна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Алексеева Юлия Павловна",
    "vacancyTitle": "People Partner",
    "tags": [
      "screening",
      "People Partner"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: screening.",
    "fileName": "screening_022.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-25T09:00:00.000Z"
  },
  {
    "title": "Резюме: Белов Кирилл Максимович",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Белов Кирилл Максимович",
    "vacancyTitle": "System Analyst",
    "tags": [
      "System Analyst",
      "Москва",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Белов Кирилл Максимович претендует на System Analyst. Навыки: UML, SQL, API Design, BPMN, Kafka, Postman, Teamwork, Presentation. Опыт: 3 лет.",
    "fileName": "resume_023.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-23T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Белов Кирилл Максимович",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Белов Кирилл Максимович",
    "vacancyTitle": "System Analyst",
    "tags": [
      "screening",
      "System Analyst"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: interview.",
    "fileName": "screening_023.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-26T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Белов Кирилл Максимович",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Белов Кирилл Максимович",
    "vacancyTitle": "System Analyst",
    "tags": [
      "evaluation",
      "System Analyst"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 69. Отмечены сильные стороны и риски по вакансии System Analyst.",
    "fileName": "evaluation_023.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-02T09:00:00.000Z"
  },
  {
    "title": "Резюме: Макарова Валерия Романовна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Макарова Валерия Романовна",
    "vacancyTitle": "Support Engineer",
    "tags": [
      "Support Engineer",
      "Екатеринбург",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Макарова Валерия Романовна претендует на Support Engineer. Навыки: SQL, Scripting, Presentation, Customer Development. Опыт: 0 лет.",
    "fileName": "resume_024.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-24T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Макарова Валерия Романовна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Макарова Валерия Романовна",
    "vacancyTitle": "Support Engineer",
    "tags": [
      "screening",
      "Support Engineer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: rejected.",
    "fileName": "screening_024.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-27T09:00:00.000Z"
  },
  {
    "title": "Резюме: Григорьев Павел Андреевич",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Григорьев Павел Андреевич",
    "vacancyTitle": "Backend Developer",
    "tags": [
      "Backend Developer",
      "Ростов-на-Дону",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Григорьев Павел Андреевич претендует на Backend Developer. Навыки: Node.js, TypeScript, MongoDB, Docker, Customer Development, Agile. Опыт: 2 лет.",
    "fileName": "resume_025.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-25T09:00:00.000Z"
  },
  {
    "title": "Резюме: Тихонова Анастасия Дмитриевна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Тихонова Анастасия Дмитриевна",
    "vacancyTitle": "Frontend Developer",
    "tags": [
      "Frontend Developer",
      "Пермь",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Тихонова Анастасия Дмитриевна претендует на Frontend Developer. Навыки: React, TypeScript, Redux, Vite, Agile, Scrum. Опыт: 2 лет.",
    "fileName": "resume_026.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-26T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Тихонова Анастасия Дмитриевна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Тихонова Анастасия Дмитриевна",
    "vacancyTitle": "Frontend Developer",
    "tags": [
      "screening",
      "Frontend Developer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: screening.",
    "fileName": "screening_026.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-01T09:00:00.000Z"
  },
  {
    "title": "Резюме: Денисов Георгий Сергеевич",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Денисов Георгий Сергеевич",
    "vacancyTitle": "Data Analyst",
    "tags": [
      "Data Analyst",
      "Санкт-Петербург",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Денисов Георгий Сергеевич претендует на Data Analyst. Навыки: SQL, Statistics, Scrum, Linux. Опыт: 0 лет.",
    "fileName": "resume_027.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-27T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Денисов Георгий Сергеевич",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Денисов Георгий Сергеевич",
    "vacancyTitle": "Data Analyst",
    "tags": [
      "screening",
      "Data Analyst"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: rejected.",
    "fileName": "screening_027.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-02T09:00:00.000Z"
  },
  {
    "title": "Резюме: Беляева Милана Игоревна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Беляева Милана Игоревна",
    "vacancyTitle": "Technical Recruiter",
    "tags": [
      "Technical Recruiter",
      "Новосибирск",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Беляева Милана Игоревна претендует на Technical Recruiter. Навыки: Sourcing, Boolean Search, Linux, Postman. Опыт: 1 лет.",
    "fileName": "resume_028.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-28T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Беляева Милана Игоревна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Беляева Милана Игоревна",
    "vacancyTitle": "Technical Recruiter",
    "tags": [
      "screening",
      "Technical Recruiter"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: rejected.",
    "fileName": "screening_028.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-03T09:00:00.000Z"
  },
  {
    "title": "Резюме: Фролов Тимур Олегович",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Фролов Тимур Олегович",
    "vacancyTitle": "HR Analyst",
    "tags": [
      "HR Analyst",
      "Самара",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Фролов Тимур Олегович претендует на HR Analyst. Навыки: HR Analytics, Excel, Process Mapping, Data Visualization, Postman, Figma. Опыт: 1 лет.",
    "fileName": "resume_029.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-01T09:00:00.000Z"
  },
  {
    "title": "Резюме: Зуева Наталья Павловна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Зуева Наталья Павловна",
    "vacancyTitle": "DevOps Engineer",
    "tags": [
      "DevOps Engineer",
      "Краснодар",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Зуева Наталья Павловна претендует на DevOps Engineer. Навыки: Linux, Docker, Terraform, Monitoring, Figma, Excel. Опыт: 4 лет.",
    "fileName": "resume_030.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-02T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Зуева Наталья Павловна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Зуева Наталья Павловна",
    "vacancyTitle": "DevOps Engineer",
    "tags": [
      "screening",
      "DevOps Engineer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: screening.",
    "fileName": "screening_030.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-05T09:00:00.000Z"
  },
  {
    "title": "Резюме: Смирнов Алексей Максимович",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Смирнов Алексей Максимович",
    "vacancyTitle": "QA Engineer",
    "tags": [
      "QA Engineer",
      "Казань",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Смирнов Алексей Максимович претендует на QA Engineer. Навыки: Manual Testing, SQL, Excel, Git. Опыт: 0 лет.",
    "fileName": "resume_031.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-03T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Смирнов Алексей Максимович",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Смирнов Алексей Максимович",
    "vacancyTitle": "QA Engineer",
    "tags": [
      "screening",
      "QA Engineer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: rejected.",
    "fileName": "screening_031.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-06T09:00:00.000Z"
  },
  {
    "title": "Резюме: Иванова Мария Романовна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Иванова Мария Романовна",
    "vacancyTitle": "Business Analyst",
    "tags": [
      "Business Analyst",
      "Нижний Новгород",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Иванова Мария Романовна претендует на Business Analyst. Навыки: BPMN, Requirements Gathering, UML, Stakeholder Management, Git, Communication. Опыт: 3 лет.",
    "fileName": "resume_032.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-04T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Иванова Мария Романовна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Иванова Мария Романовна",
    "vacancyTitle": "Business Analyst",
    "tags": [
      "screening",
      "Business Analyst"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: screening.",
    "fileName": "screening_032.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-07T09:00:00.000Z"
  },
  {
    "title": "Резюме: Кузнецов Иван Андреевич",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Кузнецов Иван Андреевич",
    "vacancyTitle": "Product Manager",
    "tags": [
      "Product Manager",
      "Воронеж",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Кузнецов Иван Андреевич претендует на Product Manager. Навыки: Product Management, Roadmap, SQL, A/B Testing, Communication, Jira. Опыт: 2 лет.",
    "fileName": "resume_033.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-05T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Кузнецов Иван Андреевич",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Кузнецов Иван Андреевич",
    "vacancyTitle": "Product Manager",
    "tags": [
      "screening",
      "Product Manager"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: screening.",
    "fileName": "screening_033.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-08T09:00:00.000Z"
  },
  {
    "title": "Резюме: Петрова Екатерина Дмитриевна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Петрова Екатерина Дмитриевна",
    "vacancyTitle": "People Partner",
    "tags": [
      "People Partner",
      "Москва",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Петрова Екатерина Дмитриевна претендует на People Partner. Навыки: Employee Relations, HR Processes, Conflict Management, Presentation, Jira, Documentation. Опыт: 3 лет.",
    "fileName": "resume_034.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-06T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Петрова Екатерина Дмитриевна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Петрова Екатерина Дмитриевна",
    "vacancyTitle": "People Partner",
    "tags": [
      "screening",
      "People Partner"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: screening.",
    "fileName": "screening_034.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-09T09:00:00.000Z"
  },
  {
    "title": "Резюме: Новиков Даниил Сергеевич",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Новиков Даниил Сергеевич",
    "vacancyTitle": "System Analyst",
    "tags": [
      "System Analyst",
      "Екатеринбург",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Новиков Даниил Сергеевич претендует на System Analyst. Навыки: UML, BPMN, Documentation, English B1. Опыт: 1 лет.",
    "fileName": "resume_035.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-07T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Новиков Даниил Сергеевич",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Новиков Даниил Сергеевич",
    "vacancyTitle": "System Analyst",
    "tags": [
      "screening",
      "System Analyst"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: rejected.",
    "fileName": "screening_035.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-10T09:00:00.000Z"
  },
  {
    "title": "Резюме: Соколова Алина Игоревна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Соколова Алина Игоревна",
    "vacancyTitle": "Support Engineer",
    "tags": [
      "Support Engineer",
      "Ростов-на-Дону",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Соколова Алина Игоревна претендует на Support Engineer. Навыки: SQL, Troubleshooting, Scripting, Monitoring, English B1, English B2. Опыт: 1 лет.",
    "fileName": "resume_036.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-08T09:00:00.000Z"
  },
  {
    "title": "Резюме: Попов Никита Олегович",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Попов Никита Олегович",
    "vacancyTitle": "Backend Developer",
    "tags": [
      "Backend Developer",
      "Пермь",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Попов Никита Олегович претендует на Backend Developer. Навыки: Node.js, TypeScript, MongoDB, Docker, English B2, Teamwork. Опыт: 2 лет.",
    "fileName": "resume_037.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-09T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Попов Никита Олегович",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Попов Никита Олегович",
    "vacancyTitle": "Backend Developer",
    "tags": [
      "screening",
      "Backend Developer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: screening.",
    "fileName": "screening_037.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-12T09:00:00.000Z"
  },
  {
    "title": "Резюме: Волкова Полина Павловна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Волкова Полина Павловна",
    "vacancyTitle": "Frontend Developer",
    "tags": [
      "Frontend Developer",
      "Санкт-Петербург",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Волкова Полина Павловна претендует на Frontend Developer. Навыки: React, TypeScript, Redux, Vite, Teamwork, Presentation. Опыт: 2 лет.",
    "fileName": "resume_038.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-10T09:00:00.000Z"
  },
  {
    "title": "Резюме: Лебедев Сергей Максимович",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Лебедев Сергей Максимович",
    "vacancyTitle": "Data Analyst",
    "tags": [
      "Data Analyst",
      "Новосибирск",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Лебедев Сергей Максимович претендует на Data Analyst. Навыки: SQL, Python, Statistics, A/B Testing, Presentation, Customer Development. Опыт: 1 лет.",
    "fileName": "resume_039.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-11T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Лебедев Сергей Максимович",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Лебедев Сергей Максимович",
    "vacancyTitle": "Data Analyst",
    "tags": [
      "screening",
      "Data Analyst"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: screening.",
    "fileName": "screening_039.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-14T09:00:00.000Z"
  },
  {
    "title": "Резюме: Козлова Анна Романовна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Козлова Анна Романовна",
    "vacancyTitle": "Technical Recruiter",
    "tags": [
      "Technical Recruiter",
      "Самара",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Козлова Анна Романовна претендует на Technical Recruiter. Навыки: Sourcing, Interviewing, Tech Hiring, Boolean Search, Employer Branding, Communication, Customer Development, Agile. Опыт: 3 лет.",
    "fileName": "resume_040.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-12T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Козлова Анна Романовна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Козлова Анна Романовна",
    "vacancyTitle": "Technical Recruiter",
    "tags": [
      "screening",
      "Technical Recruiter"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: interview.",
    "fileName": "screening_040.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-15T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Козлова Анна Романовна",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Козлова Анна Романовна",
    "vacancyTitle": "Technical Recruiter",
    "tags": [
      "evaluation",
      "Technical Recruiter"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 77. Отмечены сильные стороны и риски по вакансии Technical Recruiter.",
    "fileName": "evaluation_040.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-19T09:00:00.000Z"
  },
  {
    "title": "Резюме: Орлов Олег Андреевич",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Орлов Олег Андреевич",
    "vacancyTitle": "HR Analyst",
    "tags": [
      "HR Analyst",
      "Краснодар",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Орлов Олег Андреевич претендует на HR Analyst. Навыки: HR Analytics, Excel, Power BI, Process Mapping, Data Visualization, Communication, Agile, Scrum. Опыт: 3 лет.",
    "fileName": "resume_041.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-13T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Орлов Олег Андреевич",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Орлов Олег Андреевич",
    "vacancyTitle": "HR Analyst",
    "tags": [
      "screening",
      "HR Analyst"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: offer.",
    "fileName": "screening_041.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-16T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Орлов Олег Андреевич",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Орлов Олег Андреевич",
    "vacancyTitle": "HR Analyst",
    "tags": [
      "evaluation",
      "HR Analyst"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 81. Отмечены сильные стороны и риски по вакансии HR Analyst.",
    "fileName": "evaluation_041.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-20T09:00:00.000Z"
  },
  {
    "title": "Оффер: Орлов Олег Андреевич",
    "type": "offer",
    "status": "active",
    "relatedPerson": "Орлов Олег Андреевич",
    "vacancyTitle": "HR Analyst",
    "tags": [
      "offer",
      "HR Analyst"
    ],
    "summary": "Предложение о работе и условия выхода.",
    "content": "Подготовлено предложение для кандидата Орлов Олег Андреевич на позицию HR Analyst.",
    "fileName": "offer_041.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-24T09:00:00.000Z"
  },
  {
    "title": "Резюме: Павлова Ксения Дмитриевна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Павлова Ксения Дмитриевна",
    "vacancyTitle": "DevOps Engineer",
    "tags": [
      "DevOps Engineer",
      "Казань",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Павлова Ксения Дмитриевна претендует на DevOps Engineer. Навыки: Linux, Terraform, Scrum. Опыт: 3 лет.",
    "fileName": "resume_042.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-14T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Павлова Ксения Дмитриевна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Павлова Ксения Дмитриевна",
    "vacancyTitle": "DevOps Engineer",
    "tags": [
      "screening",
      "DevOps Engineer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: rejected.",
    "fileName": "screening_042.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-17T09:00:00.000Z"
  },
  {
    "title": "Резюме: Морозов Дмитрий Сергеевич",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Морозов Дмитрий Сергеевич",
    "vacancyTitle": "QA Engineer",
    "tags": [
      "QA Engineer",
      "Нижний Новгород",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Морозов Дмитрий Сергеевич претендует на QA Engineer. Навыки: Manual Testing, API Testing, SQL, Automation, Linux, Postman. Опыт: 0 лет.",
    "fileName": "resume_043.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-15T09:00:00.000Z"
  },
  {
    "title": "Резюме: Фёдорова Елизавета Игоревна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Фёдорова Елизавета Игоревна",
    "vacancyTitle": "Business Analyst",
    "tags": [
      "Business Analyst",
      "Воронеж",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Фёдорова Елизавета Игоревна претендует на Business Analyst. Навыки: BPMN, Requirements Gathering, UML, Stakeholder Management, Postman, Figma. Опыт: 3 лет.",
    "fileName": "resume_044.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-16T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Фёдорова Елизавета Игоревна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Фёдорова Елизавета Игоревна",
    "vacancyTitle": "Business Analyst",
    "tags": [
      "screening",
      "Business Analyst"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: screening.",
    "fileName": "screening_044.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-19T09:00:00.000Z"
  },
  {
    "title": "Резюме: Васильев Михаил Олегович",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Васильев Михаил Олегович",
    "vacancyTitle": "Product Manager",
    "tags": [
      "Product Manager",
      "Москва",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Васильев Михаил Олегович претендует на Product Manager. Навыки: Product Management, SQL, Figma, Excel. Опыт: 1 лет.",
    "fileName": "resume_045.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-17T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Васильев Михаил Олегович",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Васильев Михаил Олегович",
    "vacancyTitle": "Product Manager",
    "tags": [
      "screening",
      "Product Manager"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: rejected.",
    "fileName": "screening_045.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-20T09:00:00.000Z"
  },
  {
    "title": "Резюме: Егорова София Павловна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Егорова София Павловна",
    "vacancyTitle": "People Partner",
    "tags": [
      "People Partner",
      "Екатеринбург",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Егорова София Павловна претендует на People Partner. Навыки: Employee Relations, HR Processes, Communication, Conflict Management, Presentation, Engagement, Excel, Git. Опыт: 4 лет.",
    "fileName": "resume_046.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-18T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Егорова София Павловна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Егорова София Павловна",
    "vacancyTitle": "People Partner",
    "tags": [
      "screening",
      "People Partner"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: interview.",
    "fileName": "screening_046.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-21T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Егорова София Павловна",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Егорова София Павловна",
    "vacancyTitle": "People Partner",
    "tags": [
      "evaluation",
      "People Partner"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 74. Отмечены сильные стороны и риски по вакансии People Partner.",
    "fileName": "evaluation_046.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-25T09:00:00.000Z"
  },
  {
    "title": "Резюме: Семёнов Артём Максимович",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Семёнов Артём Максимович",
    "vacancyTitle": "System Analyst",
    "tags": [
      "System Analyst",
      "Ростов-на-Дону",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Семёнов Артём Максимович претендует на System Analyst. Навыки: UML, SQL, API Design, Documentation, BPMN, Kafka, Postman, Git, Communication. Опыт: 5 лет.",
    "fileName": "resume_047.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-19T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Семёнов Артём Максимович",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Семёнов Артём Максимович",
    "vacancyTitle": "System Analyst",
    "tags": [
      "screening",
      "System Analyst"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: hired.",
    "fileName": "screening_047.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-22T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Семёнов Артём Максимович",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Семёнов Артём Максимович",
    "vacancyTitle": "System Analyst",
    "tags": [
      "evaluation",
      "System Analyst"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 96. Отмечены сильные стороны и риски по вакансии System Analyst.",
    "fileName": "evaluation_047.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-26T09:00:00.000Z"
  },
  {
    "title": "Оффер: Семёнов Артём Максимович",
    "type": "offer",
    "status": "active",
    "relatedPerson": "Семёнов Артём Максимович",
    "vacancyTitle": "System Analyst",
    "tags": [
      "offer",
      "System Analyst"
    ],
    "summary": "Предложение о работе и условия выхода.",
    "content": "Подготовлено предложение для кандидата Семёнов Артём Максимович на позицию System Analyst.",
    "fileName": "offer_047.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-02T09:00:00.000Z"
  },
  {
    "title": "Резюме: Комарова Виктория Романовна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Комарова Виктория Романовна",
    "vacancyTitle": "Support Engineer",
    "tags": [
      "Support Engineer",
      "Пермь",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Комарова Виктория Романовна претендует на Support Engineer. Навыки: SQL, Troubleshooting, Scripting, Monitoring, Communication, Jira. Опыт: 1 лет.",
    "fileName": "resume_048.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-20T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Комарова Виктория Романовна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Комарова Виктория Романовна",
    "vacancyTitle": "Support Engineer",
    "tags": [
      "screening",
      "Support Engineer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: screening.",
    "fileName": "screening_048.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-23T09:00:00.000Z"
  },
  {
    "title": "Резюме: Николаев Максим Андреевич",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Николаев Максим Андреевич",
    "vacancyTitle": "Backend Developer",
    "tags": [
      "Backend Developer",
      "Санкт-Петербург",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Николаев Максим Андреевич претендует на Backend Developer. Навыки: Node.js, TypeScript, MongoDB, Docker, Jira, Documentation. Опыт: 2 лет.",
    "fileName": "resume_049.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-21T09:00:00.000Z"
  },
  {
    "title": "Резюме: Романова Дарья Дмитриевна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Романова Дарья Дмитриевна",
    "vacancyTitle": "Frontend Developer",
    "tags": [
      "Frontend Developer",
      "Новосибирск",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Романова Дарья Дмитриевна претендует на Frontend Developer. Навыки: React, TypeScript, CSS, Redux, Vite, Testing Library, Documentation, English B1. Опыт: 3 лет.",
    "fileName": "resume_050.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-22T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Романова Дарья Дмитриевна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Романова Дарья Дмитриевна",
    "vacancyTitle": "Frontend Developer",
    "tags": [
      "screening",
      "Frontend Developer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: interview.",
    "fileName": "screening_050.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-25T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Романова Дарья Дмитриевна",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Романова Дарья Дмитриевна",
    "vacancyTitle": "Frontend Developer",
    "tags": [
      "evaluation",
      "Frontend Developer"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 72. Отмечены сильные стороны и риски по вакансии Frontend Developer.",
    "fileName": "evaluation_050.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-01T09:00:00.000Z"
  },
  {
    "title": "Резюме: Захаров Роман Сергеевич",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Захаров Роман Сергеевич",
    "vacancyTitle": "Data Analyst",
    "tags": [
      "Data Analyst",
      "Самара",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Захаров Роман Сергеевич претендует на Data Analyst. Навыки: SQL, Statistics, English B1, English B2. Опыт: 0 лет.",
    "fileName": "resume_051.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-23T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Захаров Роман Сергеевич",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Захаров Роман Сергеевич",
    "vacancyTitle": "Data Analyst",
    "tags": [
      "screening",
      "Data Analyst"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: rejected.",
    "fileName": "screening_051.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-26T09:00:00.000Z"
  },
  {
    "title": "Резюме: Алексеева Юлия Игоревна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Алексеева Юлия Игоревна",
    "vacancyTitle": "Technical Recruiter",
    "tags": [
      "Technical Recruiter",
      "Краснодар",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Алексеева Юлия Игоревна претендует на Technical Recruiter. Навыки: Sourcing, Interviewing, Tech Hiring, Boolean Search, Employer Branding, Communication, English B2, Teamwork. Опыт: 4 лет.",
    "fileName": "resume_052.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-24T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Алексеева Юлия Игоревна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Алексеева Юлия Игоревна",
    "vacancyTitle": "Technical Recruiter",
    "tags": [
      "screening",
      "Technical Recruiter"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: offer.",
    "fileName": "screening_052.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-27T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Алексеева Юлия Игоревна",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Алексеева Юлия Игоревна",
    "vacancyTitle": "Technical Recruiter",
    "tags": [
      "evaluation",
      "Technical Recruiter"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 81. Отмечены сильные стороны и риски по вакансии Technical Recruiter.",
    "fileName": "evaluation_052.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-03T09:00:00.000Z"
  },
  {
    "title": "Оффер: Алексеева Юлия Игоревна",
    "type": "offer",
    "status": "active",
    "relatedPerson": "Алексеева Юлия Игоревна",
    "vacancyTitle": "Technical Recruiter",
    "tags": [
      "offer",
      "Technical Recruiter"
    ],
    "summary": "Предложение о работе и условия выхода.",
    "content": "Подготовлено предложение для кандидата Алексеева Юлия Игоревна на позицию Technical Recruiter.",
    "fileName": "offer_052.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-07T09:00:00.000Z"
  },
  {
    "title": "Резюме: Белов Кирилл Олегович",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Белов Кирилл Олегович",
    "vacancyTitle": "HR Analyst",
    "tags": [
      "HR Analyst",
      "Казань",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Белов Кирилл Олегович претендует на HR Analyst. Навыки: HR Analytics, Excel, Process Mapping, Data Visualization, Teamwork, Presentation. Опыт: 1 лет.",
    "fileName": "resume_053.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-25T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Белов Кирилл Олегович",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Белов Кирилл Олегович",
    "vacancyTitle": "HR Analyst",
    "tags": [
      "screening",
      "HR Analyst"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: screening.",
    "fileName": "screening_053.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-28T09:00:00.000Z"
  },
  {
    "title": "Резюме: Макарова Валерия Павловна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Макарова Валерия Павловна",
    "vacancyTitle": "DevOps Engineer",
    "tags": [
      "DevOps Engineer",
      "Нижний Новгород",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Макарова Валерия Павловна претендует на DevOps Engineer. Навыки: Linux, Docker, Terraform, Monitoring, Presentation, Customer Development. Опыт: 4 лет.",
    "fileName": "resume_054.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-26T09:00:00.000Z"
  },
  {
    "title": "Резюме: Григорьев Павел Максимович",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Григорьев Павел Максимович",
    "vacancyTitle": "QA Engineer",
    "tags": [
      "QA Engineer",
      "Воронеж",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Григорьев Павел Максимович претендует на QA Engineer. Навыки: Manual Testing, API Testing, SQL, Automation, Customer Development, Agile. Опыт: 0 лет.",
    "fileName": "resume_055.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-27T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Григорьев Павел Максимович",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Григорьев Павел Максимович",
    "vacancyTitle": "QA Engineer",
    "tags": [
      "screening",
      "QA Engineer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: screening.",
    "fileName": "screening_055.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-02T09:00:00.000Z"
  },
  {
    "title": "Резюме: Тихонова Анастасия Романовна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Тихонова Анастасия Романовна",
    "vacancyTitle": "Business Analyst",
    "tags": [
      "Business Analyst",
      "Москва",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Тихонова Анастасия Романовна претендует на Business Analyst. Навыки: BPMN, Requirements Gathering, UML, Stakeholder Management, Agile, Scrum. Опыт: 3 лет.",
    "fileName": "resume_056.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-28T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Тихонова Анастасия Романовна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Тихонова Анастасия Романовна",
    "vacancyTitle": "Business Analyst",
    "tags": [
      "screening",
      "Business Analyst"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: screening.",
    "fileName": "screening_056.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-03T09:00:00.000Z"
  },
  {
    "title": "Резюме: Денисов Георгий Андреевич",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Денисов Георгий Андреевич",
    "vacancyTitle": "Product Manager",
    "tags": [
      "Product Manager",
      "Екатеринбург",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Денисов Георгий Андреевич претендует на Product Manager. Навыки: Product Management, Roadmap, Analytics, SQL, A/B Testing, UX Research, Scrum, Linux. Опыт: 3 лет.",
    "fileName": "resume_057.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-01T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Денисов Георгий Андреевич",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Денисов Георгий Андреевич",
    "vacancyTitle": "Product Manager",
    "tags": [
      "screening",
      "Product Manager"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: interview.",
    "fileName": "screening_057.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-04T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Денисов Георгий Андреевич",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Денисов Георгий Андреевич",
    "vacancyTitle": "Product Manager",
    "tags": [
      "evaluation",
      "Product Manager"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 74. Отмечены сильные стороны и риски по вакансии Product Manager.",
    "fileName": "evaluation_057.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-08T09:00:00.000Z"
  },
  {
    "title": "Резюме: Беляева Милана Дмитриевна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Беляева Милана Дмитриевна",
    "vacancyTitle": "People Partner",
    "tags": [
      "People Partner",
      "Ростов-на-Дону",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Беляева Милана Дмитриевна претендует на People Partner. Навыки: Employee Relations, HR Processes, Conflict Management, Presentation, Linux, Postman. Опыт: 3 лет.",
    "fileName": "resume_058.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-02T09:00:00.000Z"
  },
  {
    "title": "Резюме: Фролов Тимур Сергеевич",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Фролов Тимур Сергеевич",
    "vacancyTitle": "System Analyst",
    "tags": [
      "System Analyst",
      "Пермь",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Фролов Тимур Сергеевич претендует на System Analyst. Навыки: UML, BPMN, Postman, Figma. Опыт: 1 лет.",
    "fileName": "resume_059.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-03T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Фролов Тимур Сергеевич",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Фролов Тимур Сергеевич",
    "vacancyTitle": "System Analyst",
    "tags": [
      "screening",
      "System Analyst"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: rejected.",
    "fileName": "screening_059.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-06T09:00:00.000Z"
  },
  {
    "title": "Резюме: Зуева Наталья Игоревна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Зуева Наталья Игоревна",
    "vacancyTitle": "Support Engineer",
    "tags": [
      "Support Engineer",
      "Санкт-Петербург",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Зуева Наталья Игоревна претендует на Support Engineer. Навыки: SQL, Scripting, Figma, Excel. Опыт: 0 лет.",
    "fileName": "resume_060.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-04T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Зуева Наталья Игоревна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Зуева Наталья Игоревна",
    "vacancyTitle": "Support Engineer",
    "tags": [
      "screening",
      "Support Engineer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: rejected.",
    "fileName": "screening_060.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-07T09:00:00.000Z"
  },
  {
    "title": "Резюме: Смирнов Алексей Олегович",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Смирнов Алексей Олегович",
    "vacancyTitle": "Backend Developer",
    "tags": [
      "Backend Developer",
      "Новосибирск",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Смирнов Алексей Олегович претендует на Backend Developer. Навыки: Node.js, TypeScript, MongoDB, Docker, Excel, Git. Опыт: 2 лет.",
    "fileName": "resume_061.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-05T09:00:00.000Z"
  },
  {
    "title": "Резюме: Иванова Мария Павловна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Иванова Мария Павловна",
    "vacancyTitle": "Frontend Developer",
    "tags": [
      "Frontend Developer",
      "Самара",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Иванова Мария Павловна претендует на Frontend Developer. Навыки: React, Redux, Git, Communication. Опыт: 1 лет.",
    "fileName": "resume_062.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-06T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Иванова Мария Павловна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Иванова Мария Павловна",
    "vacancyTitle": "Frontend Developer",
    "tags": [
      "screening",
      "Frontend Developer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: rejected.",
    "fileName": "screening_062.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-09T09:00:00.000Z"
  },
  {
    "title": "Резюме: Кузнецов Иван Максимович",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Кузнецов Иван Максимович",
    "vacancyTitle": "Data Analyst",
    "tags": [
      "Data Analyst",
      "Краснодар",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Кузнецов Иван Максимович претендует на Data Analyst. Навыки: SQL, Statistics, Communication, Jira. Опыт: 0 лет.",
    "fileName": "resume_063.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-07T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Кузнецов Иван Максимович",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Кузнецов Иван Максимович",
    "vacancyTitle": "Data Analyst",
    "tags": [
      "screening",
      "Data Analyst"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: rejected.",
    "fileName": "screening_063.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-10T09:00:00.000Z"
  },
  {
    "title": "Резюме: Петрова Екатерина Романовна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Петрова Екатерина Романовна",
    "vacancyTitle": "Technical Recruiter",
    "tags": [
      "Technical Recruiter",
      "Казань",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Петрова Екатерина Романовна претендует на Technical Recruiter. Навыки: Sourcing, Interviewing, Boolean Search, Employer Branding, Jira, Documentation. Опыт: 2 лет.",
    "fileName": "resume_064.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-08T09:00:00.000Z"
  },
  {
    "title": "Резюме: Новиков Даниил Андреевич",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Новиков Даниил Андреевич",
    "vacancyTitle": "HR Analyst",
    "tags": [
      "HR Analyst",
      "Нижний Новгород",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Новиков Даниил Андреевич претендует на HR Analyst. Навыки: HR Analytics, Process Mapping, Documentation, English B1. Опыт: 0 лет.",
    "fileName": "resume_065.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-09T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Новиков Даниил Андреевич",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Новиков Даниил Андреевич",
    "vacancyTitle": "HR Analyst",
    "tags": [
      "screening",
      "HR Analyst"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: rejected.",
    "fileName": "screening_065.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-12T09:00:00.000Z"
  },
  {
    "title": "Резюме: Соколова Алина Дмитриевна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Соколова Алина Дмитриевна",
    "vacancyTitle": "DevOps Engineer",
    "tags": [
      "DevOps Engineer",
      "Воронеж",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Соколова Алина Дмитриевна претендует на DevOps Engineer. Навыки: Linux, Docker, Terraform, Monitoring, English B1, English B2. Опыт: 4 лет.",
    "fileName": "resume_066.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-10T09:00:00.000Z"
  },
  {
    "title": "Резюме: Попов Никита Сергеевич",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Попов Никита Сергеевич",
    "vacancyTitle": "QA Engineer",
    "tags": [
      "QA Engineer",
      "Москва",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Попов Никита Сергеевич претендует на QA Engineer. Навыки: Manual Testing, API Testing, SQL, Automation, English B2, Teamwork. Опыт: 0 лет.",
    "fileName": "resume_067.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-11T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Попов Никита Сергеевич",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Попов Никита Сергеевич",
    "vacancyTitle": "QA Engineer",
    "tags": [
      "screening",
      "QA Engineer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: screening.",
    "fileName": "screening_067.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-14T09:00:00.000Z"
  },
  {
    "title": "Резюме: Волкова Полина Игоревна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Волкова Полина Игоревна",
    "vacancyTitle": "Business Analyst",
    "tags": [
      "Business Analyst",
      "Екатеринбург",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Волкова Полина Игоревна претендует на Business Analyst. Навыки: BPMN, Requirements Gathering, UML, Stakeholder Management, Teamwork, Presentation. Опыт: 3 лет.",
    "fileName": "resume_068.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-12T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Волкова Полина Игоревна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Волкова Полина Игоревна",
    "vacancyTitle": "Business Analyst",
    "tags": [
      "screening",
      "Business Analyst"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: screening.",
    "fileName": "screening_068.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-15T09:00:00.000Z"
  },
  {
    "title": "Резюме: Лебедев Сергей Олегович",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Лебедев Сергей Олегович",
    "vacancyTitle": "Product Manager",
    "tags": [
      "Product Manager",
      "Ростов-на-Дону",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Лебедев Сергей Олегович претендует на Product Manager. Навыки: Product Management, Roadmap, SQL, A/B Testing, Presentation, Customer Development. Опыт: 2 лет.",
    "fileName": "resume_069.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-13T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Лебедев Сергей Олегович",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Лебедев Сергей Олегович",
    "vacancyTitle": "Product Manager",
    "tags": [
      "screening",
      "Product Manager"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: screening.",
    "fileName": "screening_069.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-16T09:00:00.000Z"
  },
  {
    "title": "Резюме: Козлова Анна Павловна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Козлова Анна Павловна",
    "vacancyTitle": "People Partner",
    "tags": [
      "People Partner",
      "Пермь",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Козлова Анна Павловна претендует на People Partner. Навыки: Employee Relations, HR Processes, Conflict Management, Presentation, Customer Development, Agile. Опыт: 3 лет.",
    "fileName": "resume_070.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-14T09:00:00.000Z"
  },
  {
    "title": "Резюме: Орлов Олег Максимович",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Орлов Олег Максимович",
    "vacancyTitle": "System Analyst",
    "tags": [
      "System Analyst",
      "Санкт-Петербург",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Орлов Олег Максимович претендует на System Analyst. Навыки: UML, SQL, BPMN, Kafka, Agile, Scrum. Опыт: 2 лет.",
    "fileName": "resume_071.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-15T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Орлов Олег Максимович",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Орлов Олег Максимович",
    "vacancyTitle": "System Analyst",
    "tags": [
      "screening",
      "System Analyst"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: screening.",
    "fileName": "screening_071.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-18T09:00:00.000Z"
  },
  {
    "title": "Резюме: Павлова Ксения Романовна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Павлова Ксения Романовна",
    "vacancyTitle": "Support Engineer",
    "tags": [
      "Support Engineer",
      "Новосибирск",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Павлова Ксения Романовна претендует на Support Engineer. Навыки: SQL, Troubleshooting, Linux, Scripting, Monitoring, API Testing, Scrum. Опыт: 2 лет.",
    "fileName": "resume_072.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-16T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Павлова Ксения Романовна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Павлова Ксения Романовна",
    "vacancyTitle": "Support Engineer",
    "tags": [
      "screening",
      "Support Engineer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: interview.",
    "fileName": "screening_072.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-19T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Павлова Ксения Романовна",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Павлова Ксения Романовна",
    "vacancyTitle": "Support Engineer",
    "tags": [
      "evaluation",
      "Support Engineer"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 72. Отмечены сильные стороны и риски по вакансии Support Engineer.",
    "fileName": "evaluation_072.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-23T09:00:00.000Z"
  },
  {
    "title": "Резюме: Морозов Дмитрий Андреевич",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Морозов Дмитрий Андреевич",
    "vacancyTitle": "Backend Developer",
    "tags": [
      "Backend Developer",
      "Самара",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Морозов Дмитрий Андреевич претендует на Backend Developer. Навыки: Node.js, TypeScript, PostgreSQL, MongoDB, Docker, Redis, Linux, Postman. Опыт: 4 лет.",
    "fileName": "resume_073.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-17T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Морозов Дмитрий Андреевич",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Морозов Дмитрий Андреевич",
    "vacancyTitle": "Backend Developer",
    "tags": [
      "screening",
      "Backend Developer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: offer.",
    "fileName": "screening_073.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-20T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Морозов Дмитрий Андреевич",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Морозов Дмитрий Андреевич",
    "vacancyTitle": "Backend Developer",
    "tags": [
      "evaluation",
      "Backend Developer"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 87. Отмечены сильные стороны и риски по вакансии Backend Developer.",
    "fileName": "evaluation_073.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-24T09:00:00.000Z"
  },
  {
    "title": "Оффер: Морозов Дмитрий Андреевич",
    "type": "offer",
    "status": "active",
    "relatedPerson": "Морозов Дмитрий Андреевич",
    "vacancyTitle": "Backend Developer",
    "tags": [
      "offer",
      "Backend Developer"
    ],
    "summary": "Предложение о работе и условия выхода.",
    "content": "Подготовлено предложение для кандидата Морозов Дмитрий Андреевич на позицию Backend Developer.",
    "fileName": "offer_073.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-28T09:00:00.000Z"
  },
  {
    "title": "Резюме: Фёдорова Елизавета Дмитриевна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Фёдорова Елизавета Дмитриевна",
    "vacancyTitle": "Frontend Developer",
    "tags": [
      "Frontend Developer",
      "Краснодар",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Фёдорова Елизавета Дмитриевна претендует на Frontend Developer. Навыки: React, TypeScript, CSS, Redux, Vite, Testing Library, Postman, Figma. Опыт: 3 лет.",
    "fileName": "resume_074.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-18T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Фёдорова Елизавета Дмитриевна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Фёдорова Елизавета Дмитриевна",
    "vacancyTitle": "Frontend Developer",
    "tags": [
      "screening",
      "Frontend Developer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: interview.",
    "fileName": "screening_074.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-21T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Фёдорова Елизавета Дмитриевна",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Фёдорова Елизавета Дмитриевна",
    "vacancyTitle": "Frontend Developer",
    "tags": [
      "evaluation",
      "Frontend Developer"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 71. Отмечены сильные стороны и риски по вакансии Frontend Developer.",
    "fileName": "evaluation_074.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-25T09:00:00.000Z"
  },
  {
    "title": "Резюме: Васильев Михаил Сергеевич",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Васильев Михаил Сергеевич",
    "vacancyTitle": "Data Analyst",
    "tags": [
      "Data Analyst",
      "Казань",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Васильев Михаил Сергеевич претендует на Data Analyst. Навыки: SQL, Python, Power BI, Statistics, A/B Testing, Excel, Figma. Опыт: 3 лет.",
    "fileName": "resume_075.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-19T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Васильев Михаил Сергеевич",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Васильев Михаил Сергеевич",
    "vacancyTitle": "Data Analyst",
    "tags": [
      "screening",
      "Data Analyst"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: offer.",
    "fileName": "screening_075.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-22T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Васильев Михаил Сергеевич",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Васильев Михаил Сергеевич",
    "vacancyTitle": "Data Analyst",
    "tags": [
      "evaluation",
      "Data Analyst"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 86. Отмечены сильные стороны и риски по вакансии Data Analyst.",
    "fileName": "evaluation_075.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-26T09:00:00.000Z"
  },
  {
    "title": "Оффер: Васильев Михаил Сергеевич",
    "type": "offer",
    "status": "active",
    "relatedPerson": "Васильев Михаил Сергеевич",
    "vacancyTitle": "Data Analyst",
    "tags": [
      "offer",
      "Data Analyst"
    ],
    "summary": "Предложение о работе и условия выхода.",
    "content": "Подготовлено предложение для кандидата Васильев Михаил Сергеевич на позицию Data Analyst.",
    "fileName": "offer_075.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-02T09:00:00.000Z"
  },
  {
    "title": "Резюме: Егорова София Игоревна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Егорова София Игоревна",
    "vacancyTitle": "Technical Recruiter",
    "tags": [
      "Technical Recruiter",
      "Нижний Новгород",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Егорова София Игоревна претендует на Technical Recruiter. Навыки: Sourcing, Interviewing, Boolean Search, Employer Branding, Excel, Git. Опыт: 2 лет.",
    "fileName": "resume_076.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-20T09:00:00.000Z"
  },
  {
    "title": "Резюме: Семёнов Артём Олегович",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Семёнов Артём Олегович",
    "vacancyTitle": "HR Analyst",
    "tags": [
      "HR Analyst",
      "Воронеж",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Семёнов Артём Олегович претендует на HR Analyst. Навыки: HR Analytics, Excel, Power BI, SQL, Process Mapping, Data Visualization, Communication, Git. Опыт: 4 лет.",
    "fileName": "resume_077.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-21T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Семёнов Артём Олегович",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Семёнов Артём Олегович",
    "vacancyTitle": "HR Analyst",
    "tags": [
      "screening",
      "HR Analyst"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: hired.",
    "fileName": "screening_077.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-24T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Семёнов Артём Олегович",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Семёнов Артём Олегович",
    "vacancyTitle": "HR Analyst",
    "tags": [
      "evaluation",
      "HR Analyst"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 92. Отмечены сильные стороны и риски по вакансии HR Analyst.",
    "fileName": "evaluation_077.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-28T09:00:00.000Z"
  },
  {
    "title": "Оффер: Семёнов Артём Олегович",
    "type": "offer",
    "status": "active",
    "relatedPerson": "Семёнов Артём Олегович",
    "vacancyTitle": "HR Analyst",
    "tags": [
      "offer",
      "HR Analyst"
    ],
    "summary": "Предложение о работе и условия выхода.",
    "content": "Подготовлено предложение для кандидата Семёнов Артём Олегович на позицию HR Analyst.",
    "fileName": "offer_077.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-04T09:00:00.000Z"
  },
  {
    "title": "Резюме: Комарова Виктория Павловна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Комарова Виктория Павловна",
    "vacancyTitle": "DevOps Engineer",
    "tags": [
      "DevOps Engineer",
      "Москва",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Комарова Виктория Павловна претендует на DevOps Engineer. Навыки: Linux, Docker, Terraform, Monitoring, Communication, Jira. Опыт: 4 лет.",
    "fileName": "resume_078.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-22T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Комарова Виктория Павловна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Комарова Виктория Павловна",
    "vacancyTitle": "DevOps Engineer",
    "tags": [
      "screening",
      "DevOps Engineer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: screening.",
    "fileName": "screening_078.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-25T09:00:00.000Z"
  },
  {
    "title": "Резюме: Николаев Максим Максимович",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Николаев Максим Максимович",
    "vacancyTitle": "QA Engineer",
    "tags": [
      "QA Engineer",
      "Екатеринбург",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Николаев Максим Максимович претендует на QA Engineer. Навыки: Manual Testing, API Testing, Postman, SQL, Automation, Playwright, Jira, Documentation. Опыт: 1 лет.",
    "fileName": "resume_079.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-23T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Николаев Максим Максимович",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Николаев Максим Максимович",
    "vacancyTitle": "QA Engineer",
    "tags": [
      "screening",
      "QA Engineer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: interview.",
    "fileName": "screening_079.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-26T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Николаев Максим Максимович",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Николаев Максим Максимович",
    "vacancyTitle": "QA Engineer",
    "tags": [
      "evaluation",
      "QA Engineer"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 74. Отмечены сильные стороны и риски по вакансии QA Engineer.",
    "fileName": "evaluation_079.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-02T09:00:00.000Z"
  },
  {
    "title": "Резюме: Романова Дарья Романовна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Романова Дарья Романовна",
    "vacancyTitle": "Business Analyst",
    "tags": [
      "Business Analyst",
      "Ростов-на-Дону",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Романова Дарья Романовна претендует на Business Analyst. Навыки: BPMN, Requirements Gathering, UML, Stakeholder Management, Documentation, English B1. Опыт: 3 лет.",
    "fileName": "resume_080.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-24T09:00:00.000Z"
  },
  {
    "title": "Резюме: Захаров Роман Андреевич",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Захаров Роман Андреевич",
    "vacancyTitle": "Product Manager",
    "tags": [
      "Product Manager",
      "Пермь",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Захаров Роман Андреевич претендует на Product Manager. Навыки: Product Management, Roadmap, SQL, A/B Testing, English B1, English B2. Опыт: 2 лет.",
    "fileName": "resume_081.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-25T09:00:00.000Z"
  },
  {
    "title": "Резюме: Алексеева Юлия Дмитриевна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Алексеева Юлия Дмитриевна",
    "vacancyTitle": "People Partner",
    "tags": [
      "People Partner",
      "Санкт-Петербург",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Алексеева Юлия Дмитриевна претендует на People Partner. Навыки: Employee Relations, HR Processes, Communication, Conflict Management, Presentation, Engagement, English B2, Teamwork. Опыт: 5 лет.",
    "fileName": "resume_082.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-26T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Алексеева Юлия Дмитриевна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Алексеева Юлия Дмитриевна",
    "vacancyTitle": "People Partner",
    "tags": [
      "screening",
      "People Partner"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: offer.",
    "fileName": "screening_082.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-01T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Алексеева Юлия Дмитриевна",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Алексеева Юлия Дмитриевна",
    "vacancyTitle": "People Partner",
    "tags": [
      "evaluation",
      "People Partner"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 88. Отмечены сильные стороны и риски по вакансии People Partner.",
    "fileName": "evaluation_082.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-05T09:00:00.000Z"
  },
  {
    "title": "Оффер: Алексеева Юлия Дмитриевна",
    "type": "offer",
    "status": "active",
    "relatedPerson": "Алексеева Юлия Дмитриевна",
    "vacancyTitle": "People Partner",
    "tags": [
      "offer",
      "People Partner"
    ],
    "summary": "Предложение о работе и условия выхода.",
    "content": "Подготовлено предложение для кандидата Алексеева Юлия Дмитриевна на позицию People Partner.",
    "fileName": "offer_082.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-09T09:00:00.000Z"
  },
  {
    "title": "Резюме: Белов Кирилл Сергеевич",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Белов Кирилл Сергеевич",
    "vacancyTitle": "System Analyst",
    "tags": [
      "System Analyst",
      "Новосибирск",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Белов Кирилл Сергеевич претендует на System Analyst. Навыки: UML, SQL, API Design, BPMN, Kafka, Postman, Teamwork, Presentation. Опыт: 3 лет.",
    "fileName": "resume_083.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-27T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Белов Кирилл Сергеевич",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Белов Кирилл Сергеевич",
    "vacancyTitle": "System Analyst",
    "tags": [
      "screening",
      "System Analyst"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: interview.",
    "fileName": "screening_083.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-02T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Белов Кирилл Сергеевич",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Белов Кирилл Сергеевич",
    "vacancyTitle": "System Analyst",
    "tags": [
      "evaluation",
      "System Analyst"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 72. Отмечены сильные стороны и риски по вакансии System Analyst.",
    "fileName": "evaluation_083.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-06T09:00:00.000Z"
  },
  {
    "title": "Резюме: Макарова Валерия Игоревна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Макарова Валерия Игоревна",
    "vacancyTitle": "Support Engineer",
    "tags": [
      "Support Engineer",
      "Самара",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Макарова Валерия Игоревна претендует на Support Engineer. Навыки: SQL, Troubleshooting, Scripting, Monitoring, Presentation, Customer Development. Опыт: 1 лет.",
    "fileName": "resume_084.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-28T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Макарова Валерия Игоревна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Макарова Валерия Игоревна",
    "vacancyTitle": "Support Engineer",
    "tags": [
      "screening",
      "Support Engineer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: screening.",
    "fileName": "screening_084.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-03T09:00:00.000Z"
  },
  {
    "title": "Резюме: Григорьев Павел Олегович",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Григорьев Павел Олегович",
    "vacancyTitle": "Backend Developer",
    "tags": [
      "Backend Developer",
      "Краснодар",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Григорьев Павел Олегович претендует на Backend Developer. Навыки: Node.js, TypeScript, PostgreSQL, MongoDB, Docker, Redis, Customer Development, Agile. Опыт: 4 лет.",
    "fileName": "resume_085.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-01T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Григорьев Павел Олегович",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Григорьев Павел Олегович",
    "vacancyTitle": "Backend Developer",
    "tags": [
      "screening",
      "Backend Developer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: offer.",
    "fileName": "screening_085.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-04T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Григорьев Павел Олегович",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Григорьев Павел Олегович",
    "vacancyTitle": "Backend Developer",
    "tags": [
      "evaluation",
      "Backend Developer"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 81. Отмечены сильные стороны и риски по вакансии Backend Developer.",
    "fileName": "evaluation_085.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-08T09:00:00.000Z"
  },
  {
    "title": "Оффер: Григорьев Павел Олегович",
    "type": "offer",
    "status": "active",
    "relatedPerson": "Григорьев Павел Олегович",
    "vacancyTitle": "Backend Developer",
    "tags": [
      "offer",
      "Backend Developer"
    ],
    "summary": "Предложение о работе и условия выхода.",
    "content": "Подготовлено предложение для кандидата Григорьев Павел Олегович на позицию Backend Developer.",
    "fileName": "offer_085.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-12T09:00:00.000Z"
  },
  {
    "title": "Резюме: Тихонова Анастасия Павловна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Тихонова Анастасия Павловна",
    "vacancyTitle": "Frontend Developer",
    "tags": [
      "Frontend Developer",
      "Казань",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Тихонова Анастасия Павловна претендует на Frontend Developer. Навыки: React, TypeScript, Redux, Vite, Agile, Scrum. Опыт: 2 лет.",
    "fileName": "resume_086.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-02T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Тихонова Анастасия Павловна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Тихонова Анастасия Павловна",
    "vacancyTitle": "Frontend Developer",
    "tags": [
      "screening",
      "Frontend Developer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: screening.",
    "fileName": "screening_086.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-05T09:00:00.000Z"
  },
  {
    "title": "Резюме: Денисов Георгий Максимович",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Денисов Георгий Максимович",
    "vacancyTitle": "Data Analyst",
    "tags": [
      "Data Analyst",
      "Нижний Новгород",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Денисов Георгий Максимович претендует на Data Analyst. Навыки: SQL, Python, Power BI, Statistics, A/B Testing, Excel, Scrum, Linux. Опыт: 2 лет.",
    "fileName": "resume_087.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-03T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Денисов Георгий Максимович",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Денисов Георгий Максимович",
    "vacancyTitle": "Data Analyst",
    "tags": [
      "screening",
      "Data Analyst"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: interview.",
    "fileName": "screening_087.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-06T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Денисов Георгий Максимович",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Денисов Георгий Максимович",
    "vacancyTitle": "Data Analyst",
    "tags": [
      "evaluation",
      "Data Analyst"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 70. Отмечены сильные стороны и риски по вакансии Data Analyst.",
    "fileName": "evaluation_087.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-10T09:00:00.000Z"
  },
  {
    "title": "Резюме: Беляева Милана Романовна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Беляева Милана Романовна",
    "vacancyTitle": "Technical Recruiter",
    "tags": [
      "Technical Recruiter",
      "Воронеж",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Беляева Милана Романовна претендует на Technical Recruiter. Навыки: Sourcing, Boolean Search, Linux, Postman. Опыт: 1 лет.",
    "fileName": "resume_088.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-04T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Беляева Милана Романовна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Беляева Милана Романовна",
    "vacancyTitle": "Technical Recruiter",
    "tags": [
      "screening",
      "Technical Recruiter"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: rejected.",
    "fileName": "screening_088.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-07T09:00:00.000Z"
  },
  {
    "title": "Резюме: Фролов Тимур Андреевич",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Фролов Тимур Андреевич",
    "vacancyTitle": "HR Analyst",
    "tags": [
      "HR Analyst",
      "Москва",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Фролов Тимур Андреевич претендует на HR Analyst. Навыки: HR Analytics, Excel, Process Mapping, Data Visualization, Postman, Figma. Опыт: 1 лет.",
    "fileName": "resume_089.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-05T09:00:00.000Z"
  },
  {
    "title": "Резюме: Зуева Наталья Дмитриевна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Зуева Наталья Дмитриевна",
    "vacancyTitle": "DevOps Engineer",
    "tags": [
      "DevOps Engineer",
      "Екатеринбург",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Зуева Наталья Дмитриевна претендует на DevOps Engineer. Навыки: Linux, Terraform, Figma, Excel. Опыт: 3 лет.",
    "fileName": "resume_090.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-06T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Зуева Наталья Дмитриевна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Зуева Наталья Дмитриевна",
    "vacancyTitle": "DevOps Engineer",
    "tags": [
      "screening",
      "DevOps Engineer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: rejected.",
    "fileName": "screening_090.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-09T09:00:00.000Z"
  },
  {
    "title": "Резюме: Смирнов Алексей Сергеевич",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Смирнов Алексей Сергеевич",
    "vacancyTitle": "QA Engineer",
    "tags": [
      "QA Engineer",
      "Ростов-на-Дону",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Смирнов Алексей Сергеевич претендует на QA Engineer. Навыки: Manual Testing, API Testing, Postman, SQL, Automation, Playwright, Excel, Git. Опыт: 1 лет.",
    "fileName": "resume_091.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-07T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Смирнов Алексей Сергеевич",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Смирнов Алексей Сергеевич",
    "vacancyTitle": "QA Engineer",
    "tags": [
      "screening",
      "QA Engineer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: interview.",
    "fileName": "screening_091.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-10T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Смирнов Алексей Сергеевич",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Смирнов Алексей Сергеевич",
    "vacancyTitle": "QA Engineer",
    "tags": [
      "evaluation",
      "QA Engineer"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 79. Отмечены сильные стороны и риски по вакансии QA Engineer.",
    "fileName": "evaluation_091.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-14T09:00:00.000Z"
  },
  {
    "title": "Резюме: Иванова Мария Игоревна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Иванова Мария Игоревна",
    "vacancyTitle": "Business Analyst",
    "tags": [
      "Business Analyst",
      "Пермь",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Иванова Мария Игоревна претендует на Business Analyst. Навыки: BPMN, UML, Git, Communication. Опыт: 2 лет.",
    "fileName": "resume_092.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-08T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Иванова Мария Игоревна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Иванова Мария Игоревна",
    "vacancyTitle": "Business Analyst",
    "tags": [
      "screening",
      "Business Analyst"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: rejected.",
    "fileName": "screening_092.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-11T09:00:00.000Z"
  },
  {
    "title": "Резюме: Кузнецов Иван Олегович",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Кузнецов Иван Олегович",
    "vacancyTitle": "Product Manager",
    "tags": [
      "Product Manager",
      "Санкт-Петербург",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Кузнецов Иван Олегович претендует на Product Manager. Навыки: Product Management, SQL, Communication, Jira. Опыт: 1 лет.",
    "fileName": "resume_093.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-09T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Кузнецов Иван Олегович",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Кузнецов Иван Олегович",
    "vacancyTitle": "Product Manager",
    "tags": [
      "screening",
      "Product Manager"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: rejected.",
    "fileName": "screening_093.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-12T09:00:00.000Z"
  },
  {
    "title": "Резюме: Петрова Екатерина Павловна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Петрова Екатерина Павловна",
    "vacancyTitle": "People Partner",
    "tags": [
      "People Partner",
      "Новосибирск",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Петрова Екатерина Павловна претендует на People Partner. Навыки: Employee Relations, HR Processes, Conflict Management, Presentation, Jira, Documentation. Опыт: 3 лет.",
    "fileName": "resume_094.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-10T09:00:00.000Z"
  },
  {
    "title": "Резюме: Новиков Даниил Максимович",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Новиков Даниил Максимович",
    "vacancyTitle": "System Analyst",
    "tags": [
      "System Analyst",
      "Самара",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Новиков Даниил Максимович претендует на System Analyst. Навыки: UML, SQL, BPMN, Kafka, Documentation, English B1. Опыт: 2 лет.",
    "fileName": "resume_095.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-11T09:00:00.000Z"
  },
  {
    "title": "Резюме: Соколова Алина Романовна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Соколова Алина Романовна",
    "vacancyTitle": "Support Engineer",
    "tags": [
      "Support Engineer",
      "Краснодар",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Соколова Алина Романовна претендует на Support Engineer. Навыки: SQL, Troubleshooting, Linux, Scripting, Monitoring, API Testing, English B1, English B2. Опыт: 2 лет.",
    "fileName": "resume_096.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-12T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Соколова Алина Романовна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Соколова Алина Романовна",
    "vacancyTitle": "Support Engineer",
    "tags": [
      "screening",
      "Support Engineer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: interview.",
    "fileName": "screening_096.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-15T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Соколова Алина Романовна",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Соколова Алина Романовна",
    "vacancyTitle": "Support Engineer",
    "tags": [
      "evaluation",
      "Support Engineer"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 71. Отмечены сильные стороны и риски по вакансии Support Engineer.",
    "fileName": "evaluation_096.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-19T09:00:00.000Z"
  },
  {
    "title": "Резюме: Попов Никита Андреевич",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Попов Никита Андреевич",
    "vacancyTitle": "Backend Developer",
    "tags": [
      "Backend Developer",
      "Казань",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Попов Никита Андреевич претендует на Backend Developer. Навыки: Node.js, TypeScript, PostgreSQL, REST API, MongoDB, Docker, Redis, English B2, Teamwork. Опыт: 5 лет.",
    "fileName": "resume_097.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-13T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Попов Никита Андреевич",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Попов Никита Андреевич",
    "vacancyTitle": "Backend Developer",
    "tags": [
      "screening",
      "Backend Developer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: hired.",
    "fileName": "screening_097.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-16T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Попов Никита Андреевич",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Попов Никита Андреевич",
    "vacancyTitle": "Backend Developer",
    "tags": [
      "evaluation",
      "Backend Developer"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 93. Отмечены сильные стороны и риски по вакансии Backend Developer.",
    "fileName": "evaluation_097.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-20T09:00:00.000Z"
  },
  {
    "title": "Оффер: Попов Никита Андреевич",
    "type": "offer",
    "status": "active",
    "relatedPerson": "Попов Никита Андреевич",
    "vacancyTitle": "Backend Developer",
    "tags": [
      "offer",
      "Backend Developer"
    ],
    "summary": "Предложение о работе и условия выхода.",
    "content": "Подготовлено предложение для кандидата Попов Никита Андреевич на позицию Backend Developer.",
    "fileName": "offer_097.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-24T09:00:00.000Z"
  },
  {
    "title": "Резюме: Волкова Полина Дмитриевна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Волкова Полина Дмитриевна",
    "vacancyTitle": "Frontend Developer",
    "tags": [
      "Frontend Developer",
      "Нижний Новгород",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Волкова Полина Дмитриевна претендует на Frontend Developer. Навыки: React, TypeScript, Redux, Vite, Teamwork, Presentation. Опыт: 2 лет.",
    "fileName": "resume_098.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-14T09:00:00.000Z"
  },
  {
    "title": "Резюме: Лебедев Сергей Сергеевич",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Лебедев Сергей Сергеевич",
    "vacancyTitle": "Data Analyst",
    "tags": [
      "Data Analyst",
      "Воронеж",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Лебедев Сергей Сергеевич претендует на Data Analyst. Навыки: SQL, Python, Statistics, A/B Testing, Presentation, Customer Development. Опыт: 1 лет.",
    "fileName": "resume_099.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-15T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Лебедев Сергей Сергеевич",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Лебедев Сергей Сергеевич",
    "vacancyTitle": "Data Analyst",
    "tags": [
      "screening",
      "Data Analyst"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: screening.",
    "fileName": "screening_099.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-18T09:00:00.000Z"
  },
  {
    "title": "Резюме: Козлова Анна Игоревна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Козлова Анна Игоревна",
    "vacancyTitle": "Technical Recruiter",
    "tags": [
      "Technical Recruiter",
      "Москва",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Козлова Анна Игоревна претендует на Technical Recruiter. Навыки: Sourcing, Boolean Search, Customer Development, Agile. Опыт: 1 лет.",
    "fileName": "resume_100.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-16T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Козлова Анна Игоревна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Козлова Анна Игоревна",
    "vacancyTitle": "Technical Recruiter",
    "tags": [
      "screening",
      "Technical Recruiter"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: rejected.",
    "fileName": "screening_100.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-19T09:00:00.000Z"
  },
  {
    "title": "Резюме: Орлов Олег Олегович",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Орлов Олег Олегович",
    "vacancyTitle": "HR Analyst",
    "tags": [
      "HR Analyst",
      "Екатеринбург",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Орлов Олег Олегович претендует на HR Analyst. Навыки: HR Analytics, Excel, Process Mapping, Data Visualization, Agile, Scrum. Опыт: 1 лет.",
    "fileName": "resume_101.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-17T09:00:00.000Z"
  },
  {
    "title": "Резюме: Павлова Ксения Павловна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Павлова Ксения Павловна",
    "vacancyTitle": "DevOps Engineer",
    "tags": [
      "DevOps Engineer",
      "Ростов-на-Дону",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Павлова Ксения Павловна претендует на DevOps Engineer. Навыки: Linux, Terraform, Scrum. Опыт: 3 лет.",
    "fileName": "resume_102.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-18T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Павлова Ксения Павловна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Павлова Ксения Павловна",
    "vacancyTitle": "DevOps Engineer",
    "tags": [
      "screening",
      "DevOps Engineer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: rejected.",
    "fileName": "screening_102.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-21T09:00:00.000Z"
  },
  {
    "title": "Резюме: Морозов Дмитрий Максимович",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Морозов Дмитрий Максимович",
    "vacancyTitle": "QA Engineer",
    "tags": [
      "QA Engineer",
      "Пермь",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Морозов Дмитрий Максимович претендует на QA Engineer. Навыки: Manual Testing, API Testing, Postman, SQL, Automation, Playwright, Linux. Опыт: 2 лет.",
    "fileName": "resume_103.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-19T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Морозов Дмитрий Максимович",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Морозов Дмитрий Максимович",
    "vacancyTitle": "QA Engineer",
    "tags": [
      "screening",
      "QA Engineer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: offer.",
    "fileName": "screening_103.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-22T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Морозов Дмитрий Максимович",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Морозов Дмитрий Максимович",
    "vacancyTitle": "QA Engineer",
    "tags": [
      "evaluation",
      "QA Engineer"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 83. Отмечены сильные стороны и риски по вакансии QA Engineer.",
    "fileName": "evaluation_103.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-26T09:00:00.000Z"
  },
  {
    "title": "Оффер: Морозов Дмитрий Максимович",
    "type": "offer",
    "status": "active",
    "relatedPerson": "Морозов Дмитрий Максимович",
    "vacancyTitle": "QA Engineer",
    "tags": [
      "offer",
      "QA Engineer"
    ],
    "summary": "Предложение о работе и условия выхода.",
    "content": "Подготовлено предложение для кандидата Морозов Дмитрий Максимович на позицию QA Engineer.",
    "fileName": "offer_103.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-02T09:00:00.000Z"
  },
  {
    "title": "Резюме: Фёдорова Елизавета Романовна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Фёдорова Елизавета Романовна",
    "vacancyTitle": "Business Analyst",
    "tags": [
      "Business Analyst",
      "Санкт-Петербург",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Фёдорова Елизавета Романовна претендует на Business Analyst. Навыки: BPMN, Requirements Gathering, Documentation, UML, Stakeholder Management, Process Mapping, Postman, Figma. Опыт: 4 лет.",
    "fileName": "resume_104.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-20T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Фёдорова Елизавета Романовна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Фёдорова Елизавета Романовна",
    "vacancyTitle": "Business Analyst",
    "tags": [
      "screening",
      "Business Analyst"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: interview.",
    "fileName": "screening_104.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-23T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Фёдорова Елизавета Романовна",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Фёдорова Елизавета Романовна",
    "vacancyTitle": "Business Analyst",
    "tags": [
      "evaluation",
      "Business Analyst"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 78. Отмечены сильные стороны и риски по вакансии Business Analyst.",
    "fileName": "evaluation_104.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-27T09:00:00.000Z"
  },
  {
    "title": "Резюме: Васильев Михаил Андреевич",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Васильев Михаил Андреевич",
    "vacancyTitle": "Product Manager",
    "tags": [
      "Product Manager",
      "Новосибирск",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Васильев Михаил Андреевич претендует на Product Manager. Навыки: Product Management, Roadmap, SQL, A/B Testing, Figma, Excel. Опыт: 2 лет.",
    "fileName": "resume_105.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-21T09:00:00.000Z"
  },
  {
    "title": "Резюме: Егорова София Дмитриевна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Егорова София Дмитриевна",
    "vacancyTitle": "People Partner",
    "tags": [
      "People Partner",
      "Самара",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Егорова София Дмитриевна претендует на People Partner. Навыки: Employee Relations, HR Processes, Communication, Analytics, Conflict Management, Presentation, Engagement, Excel, Git. Опыт: 6 лет.",
    "fileName": "resume_106.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-22T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Егорова София Дмитриевна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Егорова София Дмитриевна",
    "vacancyTitle": "People Partner",
    "tags": [
      "screening",
      "People Partner"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: hired.",
    "fileName": "screening_106.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-25T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Егорова София Дмитриевна",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Егорова София Дмитриевна",
    "vacancyTitle": "People Partner",
    "tags": [
      "evaluation",
      "People Partner"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 94. Отмечены сильные стороны и риски по вакансии People Partner.",
    "fileName": "evaluation_106.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-01T09:00:00.000Z"
  },
  {
    "title": "Оффер: Егорова София Дмитриевна",
    "type": "offer",
    "status": "active",
    "relatedPerson": "Егорова София Дмитриевна",
    "vacancyTitle": "People Partner",
    "tags": [
      "offer",
      "People Partner"
    ],
    "summary": "Предложение о работе и условия выхода.",
    "content": "Подготовлено предложение для кандидата Егорова София Дмитриевна на позицию People Partner.",
    "fileName": "offer_106.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-05T09:00:00.000Z"
  },
  {
    "title": "Резюме: Семёнов Артём Сергеевич",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Семёнов Артём Сергеевич",
    "vacancyTitle": "System Analyst",
    "tags": [
      "System Analyst",
      "Краснодар",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Семёнов Артём Сергеевич претендует на System Analyst. Навыки: UML, SQL, BPMN, Kafka, Git, Communication. Опыт: 2 лет.",
    "fileName": "resume_107.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-23T09:00:00.000Z"
  },
  {
    "title": "Резюме: Комарова Виктория Игоревна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Комарова Виктория Игоревна",
    "vacancyTitle": "Support Engineer",
    "tags": [
      "Support Engineer",
      "Казань",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Комарова Виктория Игоревна претендует на Support Engineer. Навыки: SQL, Troubleshooting, Scripting, Monitoring, Communication, Jira. Опыт: 1 лет.",
    "fileName": "resume_108.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-24T09:00:00.000Z"
  },
  {
    "title": "Резюме: Николаев Максим Олегович",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Николаев Максим Олегович",
    "vacancyTitle": "Backend Developer",
    "tags": [
      "Backend Developer",
      "Нижний Новгород",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Николаев Максим Олегович претендует на Backend Developer. Навыки: Node.js, TypeScript, MongoDB, Docker, Jira, Documentation. Опыт: 2 лет.",
    "fileName": "resume_109.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-25T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Николаев Максим Олегович",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Николаев Максим Олегович",
    "vacancyTitle": "Backend Developer",
    "tags": [
      "screening",
      "Backend Developer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: screening.",
    "fileName": "screening_109.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-28T09:00:00.000Z"
  },
  {
    "title": "Резюме: Романова Дарья Павловна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Романова Дарья Павловна",
    "vacancyTitle": "Frontend Developer",
    "tags": [
      "Frontend Developer",
      "Воронеж",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Романова Дарья Павловна претендует на Frontend Developer. Навыки: React, TypeScript, Redux, Vite, Documentation, English B1. Опыт: 2 лет.",
    "fileName": "resume_110.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-26T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Романова Дарья Павловна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Романова Дарья Павловна",
    "vacancyTitle": "Frontend Developer",
    "tags": [
      "screening",
      "Frontend Developer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: screening.",
    "fileName": "screening_110.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-01T09:00:00.000Z"
  },
  {
    "title": "Резюме: Захаров Роман Максимович",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Захаров Роман Максимович",
    "vacancyTitle": "Data Analyst",
    "tags": [
      "Data Analyst",
      "Москва",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Захаров Роман Максимович претендует на Data Analyst. Навыки: SQL, Python, Power BI, Statistics, A/B Testing, Excel, English B1, English B2. Опыт: 2 лет.",
    "fileName": "resume_111.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-27T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Захаров Роман Максимович",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Захаров Роман Максимович",
    "vacancyTitle": "Data Analyst",
    "tags": [
      "screening",
      "Data Analyst"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: interview.",
    "fileName": "screening_111.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-02T09:00:00.000Z"
  },
  {
    "title": "Оценочный лист: Захаров Роман Максимович",
    "type": "evaluation",
    "status": "active",
    "relatedPerson": "Захаров Роман Максимович",
    "vacancyTitle": "Data Analyst",
    "tags": [
      "evaluation",
      "Data Analyst"
    ],
    "summary": "Оценка кандидата по профессиональным и организационным критериям.",
    "content": "Оценка кандидата: 69. Отмечены сильные стороны и риски по вакансии Data Analyst.",
    "fileName": "evaluation_111.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-06T09:00:00.000Z"
  },
  {
    "title": "Резюме: Алексеева Юлия Романовна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Алексеева Юлия Романовна",
    "vacancyTitle": "Technical Recruiter",
    "tags": [
      "Technical Recruiter",
      "Екатеринбург",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Алексеева Юлия Романовна претендует на Technical Recruiter. Навыки: Sourcing, Interviewing, Boolean Search, Employer Branding, English B2, Teamwork. Опыт: 2 лет.",
    "fileName": "resume_112.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-28T09:00:00.000Z"
  },
  {
    "title": "Резюме: Белов Кирилл Андреевич",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Белов Кирилл Андреевич",
    "vacancyTitle": "HR Analyst",
    "tags": [
      "HR Analyst",
      "Ростов-на-Дону",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Белов Кирилл Андреевич претендует на HR Analyst. Навыки: HR Analytics, Excel, Process Mapping, Data Visualization, Teamwork, Presentation. Опыт: 1 лет.",
    "fileName": "resume_113.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-01T09:00:00.000Z"
  },
  {
    "title": "Резюме: Макарова Валерия Дмитриевна",
    "type": "resume",
    "status": "active",
    "relatedPerson": "Макарова Валерия Дмитриевна",
    "vacancyTitle": "DevOps Engineer",
    "tags": [
      "DevOps Engineer",
      "Пермь",
      "resume"
    ],
    "summary": "Резюме кандидата с опытом, навыками и карьерными ожиданиями.",
    "content": "Кандидат Макарова Валерия Дмитриевна претендует на DevOps Engineer. Навыки: Linux, Terraform, Presentation, Customer Development. Опыт: 3 лет.",
    "fileName": "resume_114.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-02T09:00:00.000Z"
  },
  {
    "title": "Лист скрининга: Макарова Валерия Дмитриевна",
    "type": "interview_sheet",
    "status": "active",
    "relatedPerson": "Макарова Валерия Дмитриевна",
    "vacancyTitle": "DevOps Engineer",
    "tags": [
      "screening",
      "DevOps Engineer"
    ],
    "summary": "Результаты первичного контакта и проверки базовых требований.",
    "content": "Проверены ожидания по зарплате, опыт и соответствие ключевым требованиям. Статус: rejected.",
    "fileName": "screening_114.json",
    "importedFrom": "seed",
    "createdAt": "2026-03-05T09:00:00.000Z"
  },
  {
    "title": "Профиль вакансии: Backend Developer",
    "type": "vacancy_profile",
    "status": "active",
    "relatedPerson": "",
    "vacancyTitle": "Backend Developer",
    "tags": [
      "Core Platform",
      "middle",
      "vacancy_profile"
    ],
    "summary": "Профиль вакансии с требованиями, бюджетом и условиями работы.",
    "content": "Обязательные навыки: Node.js, TypeScript, PostgreSQL, REST API. Желательные навыки: MongoDB, Docker, Redis, CI/CD. Бюджет: 190000-280000.",
    "fileName": "vacancy_backend_developer.json",
    "importedFrom": "seed",
    "createdAt": "2026-02-10T09:00:00.000Z"
  },
  {
    "title": "Профиль вакансии: Frontend Developer",
    "type": "vacancy_profile",
    "status": "active",
    "relatedPerson": "",
    "vacancyTitle": "Frontend Developer",
    "tags": [
      "Product UI",
      "middle",
      "vacancy_profile"
    ],
    "summary": "Профиль вакансии с требованиями, бюджетом и условиями работы.",
    "content": "Обязательные навыки: React, TypeScript, CSS, REST API. Желательные навыки: Redux, Vite, Testing Library, Figma. Бюджет: 170000-250000.",
    "fileName": "vacancy_frontend_developer.json",
    "importedFrom": "seed",
    "createdAt": "2026-02-10T09:00:00.000Z"
  },
  {
    "title": "Профиль вакансии: Data Analyst",
    "type": "vacancy_profile",
    "status": "active",
    "relatedPerson": "",
    "vacancyTitle": "Data Analyst",
    "tags": [
      "People Analytics",
      "middle",
      "vacancy_profile"
    ],
    "summary": "Профиль вакансии с требованиями, бюджетом и условиями работы.",
    "content": "Обязательные навыки: SQL, Python, Power BI, Pandas. Желательные навыки: Statistics, A/B Testing, Excel, Data Visualization. Бюджет: 160000-240000.",
    "fileName": "vacancy_data_analyst.json",
    "importedFrom": "seed",
    "createdAt": "2026-02-10T09:00:00.000Z"
  },
  {
    "title": "Профиль вакансии: Technical Recruiter",
    "type": "vacancy_profile",
    "status": "active",
    "relatedPerson": "",
    "vacancyTitle": "Technical Recruiter",
    "tags": [
      "Talent Acquisition",
      "middle",
      "vacancy_profile"
    ],
    "summary": "Профиль вакансии с требованиями, бюджетом и условиями работы.",
    "content": "Обязательные навыки: Sourcing, Interviewing, Tech Hiring, ATS. Желательные навыки: Boolean Search, Employer Branding, Communication, Analytics. Бюджет: 130000-190000.",
    "fileName": "vacancy_technical_recruiter.json",
    "importedFrom": "seed",
    "createdAt": "2026-02-10T09:00:00.000Z"
  },
  {
    "title": "Профиль вакансии: HR Analyst",
    "type": "vacancy_profile",
    "status": "active",
    "relatedPerson": "",
    "vacancyTitle": "HR Analyst",
    "tags": [
      "HR Operations",
      "middle",
      "vacancy_profile"
    ],
    "summary": "Профиль вакансии с требованиями, бюджетом и условиями работы.",
    "content": "Обязательные навыки: HR Analytics, Excel, Power BI, SQL. Желательные навыки: Process Mapping, Data Visualization, Communication, Python. Бюджет: 140000-210000.",
    "fileName": "vacancy_hr_analyst.json",
    "importedFrom": "seed",
    "createdAt": "2026-02-10T09:00:00.000Z"
  },
  {
    "title": "Профиль вакансии: DevOps Engineer",
    "type": "vacancy_profile",
    "status": "active",
    "relatedPerson": "",
    "vacancyTitle": "DevOps Engineer",
    "tags": [
      "Infrastructure",
      "senior",
      "vacancy_profile"
    ],
    "summary": "Профиль вакансии с требованиями, бюджетом и условиями работы.",
    "content": "Обязательные навыки: Linux, Docker, Kubernetes, CI/CD. Желательные навыки: Terraform, Monitoring, Nginx, Cloud. Бюджет: 240000-360000.",
    "fileName": "vacancy_devops_engineer.json",
    "importedFrom": "seed",
    "createdAt": "2026-02-10T09:00:00.000Z"
  },
  {
    "title": "Профиль вакансии: QA Engineer",
    "type": "vacancy_profile",
    "status": "active",
    "relatedPerson": "",
    "vacancyTitle": "QA Engineer",
    "tags": [
      "Quality Assurance",
      "junior",
      "vacancy_profile"
    ],
    "summary": "Профиль вакансии с требованиями, бюджетом и условиями работы.",
    "content": "Обязательные навыки: Manual Testing, API Testing, Postman, Test Cases. Желательные навыки: SQL, Automation, Playwright, Bug Tracking. Бюджет: 120000-180000.",
    "fileName": "vacancy_qa_engineer.json",
    "importedFrom": "seed",
    "createdAt": "2026-02-10T09:00:00.000Z"
  },
  {
    "title": "Профиль вакансии: Business Analyst",
    "type": "vacancy_profile",
    "status": "active",
    "relatedPerson": "",
    "vacancyTitle": "Business Analyst",
    "tags": [
      "Business Solutions",
      "middle",
      "vacancy_profile"
    ],
    "summary": "Профиль вакансии с требованиями, бюджетом и условиями работы.",
    "content": "Обязательные навыки: BPMN, Requirements Gathering, Documentation, SQL. Желательные навыки: UML, Stakeholder Management, Process Mapping, Jira. Бюджет: 180000-260000.",
    "fileName": "vacancy_business_analyst.json",
    "importedFrom": "seed",
    "createdAt": "2026-02-10T09:00:00.000Z"
  },
  {
    "title": "Профиль вакансии: Product Manager",
    "type": "vacancy_profile",
    "status": "active",
    "relatedPerson": "",
    "vacancyTitle": "Product Manager",
    "tags": [
      "Product",
      "middle",
      "vacancy_profile"
    ],
    "summary": "Профиль вакансии с требованиями, бюджетом и условиями работы.",
    "content": "Обязательные навыки: Product Management, Roadmap, Analytics, Communication. Желательные навыки: SQL, A/B Testing, UX Research, Jira. Бюджет: 210000-320000.",
    "fileName": "vacancy_product_manager.json",
    "importedFrom": "seed",
    "createdAt": "2026-02-10T09:00:00.000Z"
  },
  {
    "title": "Профиль вакансии: People Partner",
    "type": "vacancy_profile",
    "status": "active",
    "relatedPerson": "",
    "vacancyTitle": "People Partner",
    "tags": [
      "HR BP",
      "middle",
      "vacancy_profile"
    ],
    "summary": "Профиль вакансии с требованиями, бюджетом и условиями работы.",
    "content": "Обязательные навыки: Employee Relations, HR Processes, Communication, Analytics. Желательные навыки: Conflict Management, Presentation, Engagement, Excel. Бюджет: 150000-230000.",
    "fileName": "vacancy_people_partner.json",
    "importedFrom": "seed",
    "createdAt": "2026-02-10T09:00:00.000Z"
  },
  {
    "title": "Профиль вакансии: System Analyst",
    "type": "vacancy_profile",
    "status": "active",
    "relatedPerson": "",
    "vacancyTitle": "System Analyst",
    "tags": [
      "Integration",
      "middle",
      "vacancy_profile"
    ],
    "summary": "Профиль вакансии с требованиями, бюджетом и условиями работы.",
    "content": "Обязательные навыки: UML, SQL, API Design, Documentation. Желательные навыки: BPMN, Kafka, Postman, Microservices. Бюджет: 190000-280000.",
    "fileName": "vacancy_system_analyst.json",
    "importedFrom": "seed",
    "createdAt": "2026-02-10T09:00:00.000Z"
  },
  {
    "title": "Профиль вакансии: Support Engineer",
    "type": "vacancy_profile",
    "status": "active",
    "relatedPerson": "",
    "vacancyTitle": "Support Engineer",
    "tags": [
      "Customer Operations",
      "junior",
      "vacancy_profile"
    ],
    "summary": "Профиль вакансии с требованиями, бюджетом и условиями работы.",
    "content": "Обязательные навыки: SQL, Troubleshooting, Linux, Communication. Желательные навыки: Scripting, Monitoring, API Testing, Documentation. Бюджет: 110000-170000.",
    "fileName": "vacancy_support_engineer.json",
    "importedFrom": "seed",
    "createdAt": "2026-02-10T09:00:00.000Z"
  }
];
