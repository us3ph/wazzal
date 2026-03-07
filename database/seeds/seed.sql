-- ══════════════════════════════════════
-- ATLASS Database — Seed Data
-- ══════════════════════════════════════
-- Password for all seed users: "password123" (bcrypt hash with saltRounds: 12)
-- Hash: $2b$12$FikWi5Y8TEehLI0aNNUuBepb9nwHXpC29lEe/C3U/Jf1.ZrB/yiUu
-- Safe to re-run — all inserts use ON CONFLICT DO NOTHING

-- ─── Recruiter / Company Users ───
INSERT INTO users (id, email, password, full_name, role) VALUES
  ('a1000000-0000-0000-0000-000000000001', 'hiring@techglobal.com',   '$2b$12$FikWi5Y8TEehLI0aNNUuBepb9nwHXpC29lEe/C3U/Jf1.ZrB/yiUu', 'TechGlobal Inc.',       'company'),
  ('a1000000-0000-0000-0000-000000000002', 'jobs@remotefirst.io',     '$2b$12$FikWi5Y8TEehLI0aNNUuBepb9nwHXpC29lEe/C3U/Jf1.ZrB/yiUu', 'RemoteFirst',           'company'),
  ('a1000000-0000-0000-0000-000000000003', 'talent@africadev.org',    '$2b$12$FikWi5Y8TEehLI0aNNUuBepb9nwHXpC29lEe/C3U/Jf1.ZrB/yiUu', 'AfricaDev Foundation',  'company'),
  ('a1000000-0000-0000-0000-000000000004', 'recruit@opensourcehub.io','$2b$12$FikWi5Y8TEehLI0aNNUuBepb9nwHXpC29lEe/C3U/Jf1.ZrB/yiUu', 'OpenSourceHub',         'company'),
  ('a1000000-0000-0000-0000-000000000005', 'hr@cloudstack.dev',       '$2b$12$FikWi5Y8TEehLI0aNNUuBepb9nwHXpC29lEe/C3U/Jf1.ZrB/yiUu', 'CloudStack Labs',       'company')
ON CONFLICT (id) DO NOTHING;

-- ─── Developer Users (job seekers + open-source contributors) ───
INSERT INTO users (id, email, password, full_name, role) VALUES
  ('b1000000-0000-0000-0000-000000000001', 'youssef@example.com',  '$2b$12$FikWi5Y8TEehLI0aNNUuBepb9nwHXpC29lEe/C3U/Jf1.ZrB/yiUu', 'Youssef El Amrani', 'developer'),
  ('b1000000-0000-0000-0000-000000000002', 'amina@example.com',    '$2b$12$FikWi5Y8TEehLI0aNNUuBepb9nwHXpC29lEe/C3U/Jf1.ZrB/yiUu', 'Amina Diallo',      'developer'),
  ('b1000000-0000-0000-0000-000000000003', 'karim@example.com',    '$2b$12$FikWi5Y8TEehLI0aNNUuBepb9nwHXpC29lEe/C3U/Jf1.ZrB/yiUu', 'Karim Benali',      'developer'),
  ('b1000000-0000-0000-0000-000000000004', 'fatima@example.com',   '$2b$12$FikWi5Y8TEehLI0aNNUuBepb9nwHXpC29lEe/C3U/Jf1.ZrB/yiUu', 'Fatima Zahra Idrissi', 'developer'),
  ('b1000000-0000-0000-0000-000000000005', 'omar@example.com',     '$2b$12$FikWi5Y8TEehLI0aNNUuBepb9nwHXpC29lEe/C3U/Jf1.ZrB/yiUu', 'Omar Ndoye',        'developer'),
  ('b1000000-0000-0000-0000-000000000006', 'ines@example.com',     '$2b$12$FikWi5Y8TEehLI0aNNUuBepb9nwHXpC29lEe/C3U/Jf1.ZrB/yiUu', 'Inès Konaté',       'developer')
ON CONFLICT (id) DO NOTHING;

-- ─── Developer Profiles ───
INSERT INTO developer_profiles (id, user_id, bio, skills, experience_years, location, available_for_remote, github_url) VALUES
  -- Youssef: job seeker, full-stack
  ('c1000000-0000-0000-0000-000000000001', 'b1000000-0000-0000-0000-000000000001',
   'Full-stack developer from Casablanca. 5 years building web products with React and Node.js. Actively looking for remote opportunities at global tech companies.',
   ARRAY['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Docker', 'AWS'],
   5, 'Casablanca, Morocco', true, 'https://github.com/youssef-elamrani'),

  -- Amina: job seeker, backend/data
  ('c1000000-0000-0000-0000-000000000002', 'b1000000-0000-0000-0000-000000000002',
   'Backend engineer from Dakar specialising in Python and data pipelines. 4 years of experience building APIs and data infrastructure. Open to remote roles.',
   ARRAY['Python', 'Django', 'PostgreSQL', 'Redis', 'Apache Kafka', 'Kubernetes'],
   4, 'Dakar, Senegal', true, 'https://github.com/amina-diallo'),

  -- Karim: open-source contributor, DevOps
  ('c1000000-0000-0000-0000-000000000003', 'b1000000-0000-0000-0000-000000000003',
   'DevOps engineer and open-source enthusiast from Algiers. Maintainer of two OSS cloud tools. Passionate about Kubernetes, Terraform and contributing to the Linux ecosystem.',
   ARRAY['Kubernetes', 'Terraform', 'AWS', 'Docker', 'Go', 'Linux', 'CI/CD'],
   6, 'Algiers, Algeria', true, 'https://github.com/karim-benali'),

  -- Fatima: job seeker, mobile/frontend
  ('c1000000-0000-0000-0000-000000000004', 'b1000000-0000-0000-0000-000000000004',
   'Mobile and frontend developer from Rabat. Strong experience with React Native and Flutter. Looking for product roles in fast-growing startups globally.',
   ARRAY['React Native', 'Flutter', 'TypeScript', 'Firebase', 'GraphQL', 'React'],
   3, 'Rabat, Morocco', true, 'https://github.com/fatima-idrissi'),

  -- Omar: open-source contributor, data science / ML
  ('c1000000-0000-0000-0000-000000000005', 'b1000000-0000-0000-0000-000000000005',
   'Data scientist and ML engineer from Abidjan. Contributor to HuggingFace and scikit-learn. Looking to collaborate on AI/ML open-source projects and research roles.',
   ARRAY['Python', 'TensorFlow', 'PyTorch', 'scikit-learn', 'SQL', 'Spark', 'NLP'],
   4, 'Abidjan, Côte d''Ivoire', true, 'https://github.com/omar-ndoye'),

  -- Inès: full-stack, open-source + jobs
  ('c1000000-0000-0000-0000-000000000006', 'b1000000-0000-0000-0000-000000000006',
   'Full-stack engineer and open-source advocate from Tunis. Active in the JavaScript community, speaker at AfricaJS. Open to both jobs and open-source collaboration.',
   ARRAY['JavaScript', 'Vue.js', 'Node.js', 'MongoDB', 'GraphQL', 'Git', 'Technical Writing'],
   5, 'Tunis, Tunisia', true, 'https://github.com/ines-konate')
ON CONFLICT (id) DO NOTHING;

-- ─── Jobs (remote tech roles + open-source positions) ───
INSERT INTO jobs (id, company_id, title, description, required_skills, location, is_remote, salary_min, salary_max, currency, status) VALUES

  -- TechGlobal
  ('d1000000-0000-0000-0000-000000000001', 'a1000000-0000-0000-0000-000000000001',
   'Senior Full-Stack Engineer',
   'Join our core platform team serving millions of users worldwide. You will lead feature development across React frontend and Node.js backend, write clean tested code, and help shape our architecture. We value autonomy and async communication.',
   ARRAY['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'Docker'],
   'Remote (Worldwide)', true, 80000, 120000, 'USD', 'open'),

  ('d1000000-0000-0000-0000-000000000002', 'a1000000-0000-0000-0000-000000000001',
   'DevOps / Platform Engineer',
   'Own our cloud infrastructure on AWS. Design and maintain CI/CD pipelines, manage Kubernetes clusters, and ensure 99.9% uptime. Strong Terraform and observability skills required.',
   ARRAY['AWS', 'Kubernetes', 'Terraform', 'Docker', 'CI/CD', 'Linux'],
   'Remote (EMEA)', true, 90000, 130000, 'USD', 'open'),

  -- RemoteFirst
  ('d1000000-0000-0000-0000-000000000003', 'a1000000-0000-0000-0000-000000000002',
   'Backend Python Developer',
   'Build and scale our backend services and data pipelines. Design REST APIs, work with PostgreSQL and Redis, optimise query performance. Africa-based candidates strongly preferred.',
   ARRAY['Python', 'Django', 'PostgreSQL', 'Redis', 'REST API'],
   'Remote (Africa Preferred)', true, 60000, 90000, 'USD', 'open'),

  ('d1000000-0000-0000-0000-000000000004', 'a1000000-0000-0000-0000-000000000002',
   'Frontend React Developer',
   'Build modern, accessible user interfaces for our SaaS products. You will work closely with product and design to ship great UX. Experience with TypeScript and testing frameworks is essential.',
   ARRAY['React', 'TypeScript', 'TailwindCSS', 'Jest', 'GraphQL'],
   'Remote (Worldwide)', true, 55000, 80000, 'USD', 'open'),

  -- AfricaDev Foundation (open-source oriented)
  ('d1000000-0000-0000-0000-000000000005', 'a1000000-0000-0000-0000-000000000003',
   'Open Source Developer Advocate',
   'Grow open-source communities across Africa. Create tutorials and documentation, contribute to OSS projects, mentor junior developers, and represent us at conferences.',
   ARRAY['JavaScript', 'TypeScript', 'Git', 'Technical Writing', 'Public Speaking'],
   'Nairobi, Kenya', false, 50000, 70000, 'USD', 'open'),

  ('d1000000-0000-0000-0000-000000000006', 'a1000000-0000-0000-0000-000000000003',
   'OSS Contributor — Data Tools',
   'Part-time paid contribution to our open-source data toolkit used by 10k+ developers. Work on Python libraries, write tests, improve documentation, and review PRs.',
   ARRAY['Python', 'Git', 'Open Source', 'Testing', 'Documentation'],
   'Remote (Worldwide)', true, 20000, 35000, 'USD', 'open'),

  -- OpenSourceHub
  ('d1000000-0000-0000-0000-000000000007', 'a1000000-0000-0000-0000-000000000004',
   'OSS Maintainer — JavaScript Ecosystem',
   'Maintain and grow our suite of open-source JavaScript/TypeScript libraries (300k+ weekly downloads). Triage issues, review contributor PRs, publish releases, and engage with the community.',
   ARRAY['JavaScript', 'TypeScript', 'Node.js', 'Git', 'Open Source', 'npm'],
   'Remote (Worldwide)', true, 45000, 65000, 'USD', 'open'),

  ('d1000000-0000-0000-0000-000000000008', 'a1000000-0000-0000-0000-000000000004',
   'ML / AI Open Source Contributor',
   'Contribute to our open-source ML inference library. Implement new model adapters, write benchmarks, improve documentation, and help onboard community contributors.',
   ARRAY['Python', 'PyTorch', 'TensorFlow', 'NLP', 'Git', 'Open Source'],
   'Remote (Worldwide)', true, 50000, 75000, 'USD', 'open'),

  -- CloudStack Labs
  ('d1000000-0000-0000-0000-000000000009', 'a1000000-0000-0000-0000-000000000005',
   'Cloud Infrastructure Engineer',
   'Design multi-cloud infrastructure for our enterprise clients. Hands-on with AWS, GCP and Azure. Build reusable Terraform modules, implement security best practises, and mentor juniors.',
   ARRAY['AWS', 'GCP', 'Azure', 'Terraform', 'Kubernetes', 'Security'],
   'Remote (EMEA)', true, 85000, 125000, 'USD', 'open'),

  ('d1000000-0000-0000-0000-000000000010', 'a1000000-0000-0000-0000-000000000005',
   'Mobile Developer (React Native)',
   'Build cross-platform mobile apps for our B2B client portfolio. Strong React Native skills required. You will own features end-to-end from design handoff to App Store release.',
   ARRAY['React Native', 'TypeScript', 'Firebase', 'REST API', 'iOS', 'Android'],
   'Remote (Africa Preferred)', true, 55000, 85000, 'USD', 'open')

ON CONFLICT (id) DO NOTHING;

