const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

dotenv.config();

const User = require('./models/User');
const Company = require('./models/Company');
const Job = require('./models/Job');
const Application = require('./models/Application');

const seedData = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/campus_connect';
    await mongoose.connect(mongoUri);
    console.log('[Seeder]: Connected to MongoDB');

    // Clear existing collections
    await User.deleteMany({});
    await Company.deleteMany({});
    await Job.deleteMany({});
    await Application.deleteMany({});
    console.log('[Seeder]: Existing data cleared');

    // Password Hashing
    const salt = await bcrypt.genSalt(10);
    const adminPassword = await bcrypt.hash('admin123', salt);
    const studentPassword = await bcrypt.hash('student123', salt);

    // Create Admin User
    const admin = await User.create({
      name: 'Placement Officer Admin',
      email: 'admin@campusconnect.com',
      password: adminPassword,
      role: 'admin',
      phone: '+91 9876543210',
      college: 'National Institute of Technology',
      branch: 'Placement Cell Headquarters'
    });

    // Create Sample Students
    const student1 = await User.create({
      name: 'Rahul Sharma',
      email: 'student@example.com',
      password: studentPassword,
      role: 'student',
      phone: '+91 9812345678',
      college: 'National Institute of Technology',
      branch: 'Computer Science & Engineering',
      graduationYear: '2026',
      cgpa: '8.8',
      skills: ['React.js', 'JavaScript', 'Node.js', 'MongoDB', 'Python', 'Tailwind CSS'],
      resume: 'https://drive.google.com/file/d/sample-rahul-resume/view'
    });

    const student2 = await User.create({
      name: 'Priya Patel',
      email: 'priya@example.com',
      password: studentPassword,
      role: 'student',
      phone: '+91 9765432109',
      college: 'National Institute of Technology',
      branch: 'Information Technology',
      graduationYear: '2026',
      cgpa: '9.2',
      skills: ['Java', 'Spring Boot', 'SQL', 'Docker', 'AWS', 'Data Structures'],
      resume: 'https://drive.google.com/file/d/sample-priya-resume/view'
    });

    const student3 = await User.create({
      name: 'Alex Mercer',
      email: 'alex@example.com',
      password: studentPassword,
      role: 'student',
      phone: '+91 9123456789',
      college: 'National Institute of Technology',
      branch: 'Electronics & Communication',
      graduationYear: '2026',
      cgpa: '8.1',
      skills: ['C++', 'Embedded Systems', 'IoT', 'Python', 'Linux'],
      resume: 'https://drive.google.com/file/d/sample-alex-resume/view'
    });

    console.log('[Seeder]: Users created');

    // Create Companies
    const companies = await Company.create([
      {
        name: 'TechNova Systems',
        description: 'Global cloud solutions and enterprise software product development company.',
        location: 'Bangalore, India',
        website: 'https://technova.example.com',
        logo: 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=150&auto=format&fit=crop&q=80'
      },
      {
        name: 'CloudPulse Solutions',
        description: 'Next-generation cloud infrastructure management and DevOps automation startup.',
        location: 'Hyderabad, India',
        website: 'https://cloudpulse.example.com',
        logo: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=150&auto=format&fit=crop&q=80'
      },
      {
        name: 'Apexware Technologies',
        description: 'Leading digital transformation and AI-powered mobile application provider.',
        location: 'Pune, India',
        website: 'https://apexware.example.com',
        logo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=150&auto=format&fit=crop&q=80'
      },
      {
        name: 'DataMetrics Inc',
        description: 'Advanced data analytics, machine learning, and business intelligence platform.',
        location: 'Gurugram, India',
        website: 'https://datametrics.example.com',
        logo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=150&auto=format&fit=crop&q=80'
      },
      {
        name: 'CyberShield Security',
        description: 'Enterprise cybersecurity solutions and threat analysis consultancy.',
        location: 'Noida, India',
        website: 'https://cybershield.example.com',
        logo: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=150&auto=format&fit=crop&q=80'
      },
      {
        name: 'NextGen Robotics',
        description: 'Industrial automation, IoT platforms, and smart robotics engineering.',
        location: 'Chennai, India',
        website: 'https://nextgenrobotics.example.com',
        logo: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=150&auto=format&fit=crop&q=80'
      }
    ]);

    console.log('[Seeder]: Companies created');

    // Create Jobs
    const jobs = await Job.create([
      {
        company: companies[0]._id, // TechNova
        title: 'Full Stack Engineer',
        description: 'Looking for a passionate Full Stack Developer with hands-on experience in React.js, Node.js, Express, and MongoDB. You will work on scalable enterprise applications.',
        location: 'Bangalore, India',
        package: '$14,500 / yr (12 LPA)',
        requiredSkills: ['React.js', 'Node.js', 'Express', 'MongoDB', 'REST API'],
        eligibilityCriteria: 'Minimum 7.5 CGPA, CSE / IT Branch, No active backlogs',
        deadline: '2026-10-15',
        jobType: 'Full-time'
      },
      {
        company: companies[0]._id, // TechNova
        title: 'Frontend Developer Intern',
        description: 'Join our UI team to build modern responsive web dashboards using React, Tailwind CSS, and Redux toolkit.',
        location: 'Bangalore, India',
        package: '$6,000 / yr (5 LPA)',
        requiredSkills: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
        eligibilityCriteria: 'Minimum 6.5 CGPA, any B.Tech branch',
        deadline: '2026-10-20',
        jobType: 'Internship'
      },
      {
        company: companies[1]._id, // CloudPulse
        title: 'Cloud DevOps Specialist',
        description: 'Responsible for building CI/CD pipelines, Docker containerization, Kubernetes cluster management, and AWS deployment automation.',
        location: 'Hyderabad, India',
        package: '$16,000 / yr (13.5 LPA)',
        requiredSkills: ['AWS', 'Docker', 'Kubernetes', 'Linux', 'CI/CD', 'Python'],
        eligibilityCriteria: 'Minimum 7.0 CGPA, B.Tech CSE/ECE/IT',
        deadline: '2026-10-30',
        jobType: 'Full-time'
      },
      {
        company: companies[2]._id, // Apexware
        title: 'Backend Systems Engineer',
        description: 'Design microservices architecture, implement high-throughput REST APIs, optimize Database queries, and manage Redis caching.',
        location: 'Pune, India',
        package: '$13,000 / yr (11 LPA)',
        requiredSkills: ['Java', 'Spring Boot', 'Node.js', 'PostgreSQL', 'Redis'],
        eligibilityCriteria: 'Minimum 7.0 CGPA, Computer Science or Electrical',
        deadline: '2026-11-05',
        jobType: 'Full-time'
      },
      {
        company: companies[3]._id, // DataMetrics
        title: 'Associate Data Analyst',
        description: 'Transform raw enterprise data into meaningful visual dashboards. Analyze customer engagement metrics using Python, SQL, and PowerBI.',
        location: 'Gurugram, India',
        package: '$10,500 / yr (9 LPA)',
        requiredSkills: ['Python', 'SQL', 'Pandas', 'PowerBI', 'Statistics'],
        eligibilityCriteria: 'Minimum 6.5 CGPA, all engineering streams eligible',
        deadline: '2026-11-10',
        jobType: 'Full-time'
      },
      {
        company: companies[4]._id, // CyberShield
        title: 'Cybersecurity Associate Analyst',
        description: 'Conduct security vulnerability assessments, penetration testing, log monitoring, and incident response operations for high-security clients.',
        location: 'Noida, India',
        package: '$12,000 / yr (10 LPA)',
        requiredSkills: ['Cybersecurity', 'Ethical Hacking', 'Linux', 'Network Security'],
        eligibilityCriteria: 'Minimum 7.0 CGPA, CSE / IT / ECE',
        deadline: '2026-11-15',
        jobType: 'Full-time'
      },
      {
        company: companies[5]._id, // NextGen Robotics
        title: 'Embedded Systems Engineer',
        description: 'Develop firmware and low-level C++ drivers for robotic sensor controllers and IoT gateway devices.',
        location: 'Chennai, India',
        package: '$11,000 / yr (9.5 LPA)',
        requiredSkills: ['C++', 'Embedded C', 'RTOS', 'Microcontrollers', 'IoT'],
        eligibilityCriteria: 'Minimum 7.0 CGPA, ECE / EEE / Mechatronics',
        deadline: '2026-11-25',
        jobType: 'Full-time'
      },
      {
        company: companies[1]._id, // CloudPulse
        title: 'Site Reliability Engineering Intern',
        description: 'Monitor cloud cluster health, write automated health check scripts in Bash/Python, and assist SRE leads with infrastructure provisioning.',
        location: 'Hyderabad, India',
        package: '$4,800 / yr (4 LPA)',
        requiredSkills: ['Linux', 'Python', 'Shell Scripting', 'Git'],
        eligibilityCriteria: 'Minimum 6.0 CGPA, B.Tech 2026 batch',
        deadline: '2026-12-01',
        jobType: 'Internship'
      }
    ]);

    console.log('[Seeder]: Jobs created');

    // Create Applications
    await Application.create([
      {
        student: student1._id,
        job: jobs[0]._id, // Full Stack Engineer TechNova
        status: 'Shortlisted',
        appliedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
      },
      {
        student: student1._id,
        job: jobs[1]._id, // Frontend Developer Intern TechNova
        status: 'Applied',
        appliedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
      },
      {
        student: student1._id,
        job: jobs[3]._id, // Backend Systems Engineer Apexware
        status: 'Selected',
        appliedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000)
      },
      {
        student: student2._id,
        job: jobs[2]._id, // Cloud DevOps CloudPulse
        status: 'Shortlisted',
        appliedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000)
      },
      {
        student: student2._id,
        job: jobs[3]._id, // Backend Systems Engineer Apexware
        status: 'Selected',
        appliedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000)
      },
      {
        student: student3._id,
        job: jobs[6]._id, // Embedded Systems NextGen
        status: 'Applied',
        appliedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
      },
      {
        student: student3._id,
        job: jobs[5]._id, // Cybersecurity CyberShield
        status: 'Rejected',
        appliedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000)
      }
    ]);

    console.log('[Seeder]: Applications created successfully!');
    console.log('\n======================================================');
    console.log('DEMO CREDENTIALS:');
    console.log('Admin Account  : admin@campusconnect.com | Password: admin123');
    console.log('Student Account: student@example.com     | Password: student123');
    console.log('======================================================\n');

    process.exit();
  } catch (error) {
    console.error(`[Seeder Error]: ${error.message}`);
    process.exit(1);
  }
};

seedData();
