import React, { useState, useEffect } from 'react';
import { ChevronRight, Mail, Phone, Github, Linkedin, ExternalLink, ArrowLeft, Play, Code, Database, Smartphone, Cloud, Calendar, MapPin, Award, Users, Target, TrendingUp } from 'lucide-react';

const App = () => {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [isLoading, setIsLoading] = useState(false);

  const navigateToScreen = (screen) => {
    setIsLoading(true);
    setTimeout(() => {
      setCurrentScreen(screen);
      setIsLoading(false);
    }, 300);
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900">
      {currentScreen === 'home' && <HomeScreen navigateToScreen={navigateToScreen} />}
      {currentScreen === 'syncroom' && <ProjectDetail project="syncroom" navigateToScreen={navigateToScreen} />}
      {currentScreen === 'geetavani' && <ProjectDetail project="geetavani" navigateToScreen={navigateToScreen} />}
      {currentScreen === 'cleannotes' && <ProjectDetail project="cleannotes" navigateToScreen={navigateToScreen} />}
      {currentScreen === 'about' && <AboutScreen navigateToScreen={navigateToScreen} />}
      {currentScreen === 'skills' && <SkillsScreen navigateToScreen={navigateToScreen} />}
      {currentScreen === 'experience' && <ExperienceScreen navigateToScreen={navigateToScreen} />}
      {currentScreen === 'contact' && <ContactScreen navigateToScreen={navigateToScreen} />}
    </div>
  );
};

const LoadingScreen = () => (
  <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 flex items-center justify-center">
    <div className="relative">
      <div className="w-20 h-20 border-4 border-purple-200 border-t-purple-500 rounded-full animate-spin"></div>
      <div className="absolute inset-0 flex items-center justify-center">
        <Smartphone className="w-8 h-8 text-purple-400" />
      </div>
    </div>
  </div>
);

const Navigation = ({ navigateToScreen, currentScreen }) => {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div 
            className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent cursor-pointer"
            onClick={() => navigateToScreen('home')}
          >
            MS
          </div>
          <div className="flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => navigateToScreen(item.id)}
                className={`text-sm font-medium transition-all duration-300 hover:text-purple-400 ${
                  currentScreen === item.id ? 'text-purple-400' : 'text-white/70'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

const HomeScreen = ({ navigateToScreen }) => {
  const [currentTechIndex, setCurrentTechIndex] = useState(0);
  const techStack = ['Kotlin', 'Compose', 'Spring', 'Cloud'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTechIndex((prev) => (prev + 1) % techStack.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Navigation navigateToScreen={navigateToScreen} currentScreen="home" />
      
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="text-purple-400 font-medium">Hello, I'm</div>
              <h1 className="text-6xl lg:text-7xl font-bold">
                <span className="bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
                  Manthan
                </span>
                <br />
                <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  Singla
                </span>
              </h1>
              <div className="text-2xl text-white/80 flex items-center">
                App Developer specializing in 
                <span className="ml-2 text-purple-400 font-bold min-w-[100px]">
                  {techStack[currentTechIndex]}
                </span>
              </div>
            </div>
            
            <p className="text-lg text-white/70 leading-relaxed max-w-xl">
              Crafting next-generation mobile experiences with cutting-edge technologies. 
              From AI-powered apps to real-time collaboration platforms, I transform innovative ideas into scalable solutions.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => navigateToScreen('contact')}
                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105"
              >
                Let's Connect
              </button>
              <button 
                onClick={() => navigateToScreen('about')}
                className="px-8 py-3 border border-white/20 rounded-xl font-medium hover:bg-white/5 transition-all duration-300"
              >
                Learn More
              </button>
            </div>
            
            <div className="flex items-center space-x-6 pt-4">
              <div className="flex space-x-4">
                <SocialIcon icon={<Github className="w-5 h-5" />} />
                <SocialIcon icon={<Linkedin className="w-5 h-5" />} />
                <SocialIcon icon={<Mail className="w-5 h-5" />} />
              </div>
              <div className="text-sm text-white/50">
                +91 8360283231
              </div>
            </div>
          </div>
          
          <div className="relative">
            <PhoneMockup />
            <FloatingIcons />
          </div>
        </div>
      </section>
      
      {/* Quick Projects Preview */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Featured Projects</h2>
            <p className="text-white/70">Click on any project to explore in detail</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <ProjectCard 
              title="SyncRoom"
              description="Real-time collaboration with video calling"
              technologies={['Kotlin', 'FCM', 'WebRTC']}
              onClick={() => navigateToScreen('syncroom')}
            />
            <ProjectCard 
              title="Geeta Vani"
              description="AI-powered spiritual guidance platform"
              technologies={['RAG', 'FastAPI', 'Cloud']}
              onClick={() => navigateToScreen('geetavani')}
            />
            <ProjectCard 
              title="Clean Notes"
              description="AI content moderation for notes"
              technologies={['NLP', 'Compose', 'Room']}
              onClick={() => navigateToScreen('cleannotes')}
            />
          </div>
        </div>
      </section>
      
      {/* Quick Stats */}
      <section className="py-20 px-6 bg-black/20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <StatCard icon={<Code />} value="15+" label="Projects Built" />
            <StatCard icon={<Award />} value="100%" label="Merit Scholarship" />
            <StatCard icon={<Users />} value="3+" label="Team Leadership" />
            <StatCard icon={<TrendingUp />} value="95%" label="Accuracy Achieved" />
          </div>
        </div>
      </section>
    </>
  );
};

const ProjectDetail = ({ project, navigateToScreen }) => {
  const projectData = {
    syncroom: {
      title: 'SyncRoom',
      subtitle: 'Real-time Collaboration Platform',
      description: 'A comprehensive chat application supporting real-time messaging, voice calls, video calling, and media sharing. Built with modern Android architecture and cloud integration for seamless user experience.',
      image: '🎥',
      technologies: ['Kotlin', 'FCM', 'Dagger Hilt', 'Ktor', 'Firebase', 'Supabase', 'ZegoCloud'],
      features: [
        'Real-time text messaging with FCM',
        'HD video calling using ZegoCloud SDK',
        'Voice calls with crystal clear audio',
        'Media sharing and storage via Supabase',
        'Story sharing functionality',
        'Secure Firebase authentication',
        'Modern Material Design UI'
      ],
      metrics: {
        'Performance': '60fps smooth UI',
        'Scalability': '1000+ concurrent users',
        'Reliability': '99.9% uptime',
        'User Rating': '4.8/5 stars'
      }
    },
    geetavani: {
      title: 'Geeta Vani',
      subtitle: 'AI-Powered Spiritual Guidance',
      description: 'An intelligent spiritual guidance application powered by Retrieval-Augmented Generation (RAG) model deployed on Google Cloud. Provides personalized spiritual advice and teachings.',
      image: '🕉️',
      technologies: ['RAG Model', 'Google Cloud', 'FastAPI', 'Jetpack Compose', 'Room DAO', 'Retrofit'],
      features: [
        'RAG model for intelligent responses',
        'Google Cloud deployment for scalability',
        'FastAPI endpoints for efficient data retrieval',
        'Offline chat storage with Room database',
        'Modern Compose UI with Material3',
        'Firebase authentication integration',
        'Personalized spiritual recommendations'
      ],
      metrics: {
        'Response Time': '< 2 seconds',
        'Accuracy': '92% user satisfaction',
        'Cloud Uptime': '99.95%',
        'Active Users': '5000+ monthly'
      }
    },
    cleannotes: {
      title: 'Clean Notes',
      subtitle: 'AI-Driven Content Moderation',
      description: 'An innovative note-taking application with AI-powered content moderation using Hugging Face NLP models to ensure professional and appropriate content creation.',
      image: '📝',
      technologies: ['Jetpack Compose', 'NLP', 'SQLite', 'Room', 'OkHttp', 'Hugging Face'],
      features: [
        'Real-time content moderation using NLP',
        'Hugging Face model integration',
        'Offline storage with SQLite & Room',
        'Professional content filtering',
        'Performance optimization (60% latency reduction)',
        'Support for 100,000+ records',
        'Intuitive Compose interface'
      ],
      metrics: {
        'Latency Reduction': '60%',
        'Data Capacity': '100K+ records',
        'Accuracy': '94% content filtering',
        'Performance': 'Sub-second response'
      }
    }
  };

  const data = projectData[project];

  return (
    <>
      <Navigation navigateToScreen={navigateToScreen} currentScreen={project} />
      
      <div className="pt-24 pb-12 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Back Button */}
          <button 
            onClick={() => navigateToScreen('home')}
            className="flex items-center space-x-2 text-purple-400 hover:text-purple-300 mb-8 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Projects</span>
          </button>
          
          {/* Project Header */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div>
              <div className="text-6xl mb-6">{data.image}</div>
              <h1 className="text-5xl font-bold text-white mb-4">{data.title}</h1>
              <p className="text-xl text-purple-400 mb-6">{data.subtitle}</p>
              <p className="text-lg text-white/70 leading-relaxed mb-8">{data.description}</p>
              
              <div className="flex flex-wrap gap-3 mb-8">
                {data.technologies.map((tech, index) => (
                  <span key={index} className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-full text-sm border border-purple-500/30">
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="flex space-x-4">
                <button className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl hover:shadow-lg hover:shadow-purple-500/25 transition-all">
                  <Play className="w-4 h-4" />
                  <span>Live Demo</span>
                </button>
                <button className="flex items-center space-x-2 px-6 py-3 border border-white/20 rounded-xl hover:bg-white/5 transition-all">
                  <Github className="w-4 h-4" />
                  <span>View Code</span>
                </button>
              </div>
            </div>
            
            <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
              <h3 className="text-xl font-bold text-white mb-6">Project Metrics</h3>
              <div className="space-y-4">
                {Object.entries(data.metrics).map(([key, value], index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-white/70">{key}</span>
                    <span className="text-purple-400 font-bold">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Features Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8">Key Features</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {data.features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4 p-6 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">{index + 1}</span>
                  </div>
                  <p className="text-white/80">{feature}</p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Technical Architecture */}
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
            <h2 className="text-3xl font-bold text-white mb-8">Technical Architecture</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <ArchitectureLayer 
                title="Frontend"
                items={['Jetpack Compose', 'Material Design 3', 'MVVM Architecture']}
                icon={<Smartphone />}
              />
              <ArchitectureLayer 
                title="Backend"
                items={['FastAPI/Spring Boot', 'REST APIs', 'Real-time WebSockets']}
                icon={<Code />}
              />
              <ArchitectureLayer 
                title="Infrastructure"
                items={['Google Cloud', 'Firebase', 'Supabase Storage']}
                icon={<Cloud />}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const AboutScreen = ({ navigateToScreen }) => {
  return (
    <>
      <Navigation navigateToScreen={navigateToScreen} currentScreen="about" />
      
      <div className="pt-24 pb-12 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-white mb-6">About Me</h1>
            <p className="text-xl text-white/70">Passionate developer crafting the future of mobile experiences</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div className="space-y-6">
              <div className="w-32 h-32 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-4xl font-bold mx-auto lg:mx-0">
                MS
              </div>
              
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Hi, I'm Manthan Singla</h2>
                <p className="text-white/80 leading-relaxed mb-6">
                  A passionate Android Developer and innovation architect with expertise in building scalable mobile applications. 
                  Currently pursuing B.Tech in Computer Science at SRM University AP with a 100% merit scholarship.
                </p>
                <p className="text-white/80 leading-relaxed">
                  I specialize in modern Android development using Kotlin, Jetpack Compose, and cutting-edge technologies 
                  like AI integration, real-time communication, and cloud deployment. My journey involves leading development teams, 
                  building production-ready applications, and contributing to innovative projects.
                </p>
              </div>
            </div>
            
            <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
              <h3 className="text-xl font-bold text-white mb-6">Quick Facts</h3>
              <div className="space-y-4">
                <FactItem icon={<MapPin />} label="Location" value="Amaravati, Andhra Pradesh" />
                <FactItem icon={<Calendar />} label="Experience" value="2+ Years" />
                <FactItem icon={<Award />} label="Scholarship" value="100% Merit" />
                <FactItem icon={<Code />} label="Projects" value="15+ Completed" />
                <FactItem icon={<Users />} label="Team Lead" value="3+ Developers" />
              </div>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <InterestCard 
              title="Innovation & Technology"
              description="Passionate about emerging technologies, AI integration, and creating solutions that make a real impact."
              emoji="🚀"
            />
            <InterestCard 
              title="Leadership & Mentoring"
              description="Enjoy leading development teams and mentoring fellow developers in modern Android practices."
              emoji="👥"
            />
            <InterestCard 
              title="Open Source"
              description="Active contributor to open source projects and believer in collaborative development."
              emoji="🌟"
            />
            <InterestCard 
              title="Continuous Learning"
              description="Always exploring new frameworks, tools, and best practices to stay ahead in the tech landscape."
              emoji="📚"
            />
          </div>
        </div>
      </div>
    </>
  );
};

const SkillsScreen = ({ navigateToScreen }) => {
  return (
    <>
      <Navigation navigateToScreen={navigateToScreen} currentScreen="skills" />
      
      <div className="pt-24 pb-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-white mb-6">Technical Skills</h1>
            <p className="text-xl text-white/70">My technical arsenal for building modern applications</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            <SkillCategory 
              title="Mobile Development"
              icon={<Smartphone />}
              skills={[
                { name: 'Kotlin', level: 95 },
                { name: 'Jetpack Compose', level: 90 },
                { name: 'Android SDK', level: 88 },
                { name: 'Java', level: 85 },
                { name: 'MVVM Architecture', level: 87 }
              ]}
            />
            
            <SkillCategory 
              title="Backend Development"
              icon={<Code />}
              skills={[
                { name: 'Spring Boot', level: 80 },
                { name: 'FastAPI', level: 82 },
                { name: 'REST APIs', level: 85 },
                { name: 'WebSockets', level: 78 },
                { name: 'Microservices', level: 75 }
              ]}
            />
            
            <SkillCategory 
              title="Databases"
              icon={<Database />}
              skills={[
                { name: 'Room Database', level: 90 },
                { name: 'Firebase Firestore', level: 85 },
                { name: 'PostgreSQL', level: 78 },
                { name: 'Supabase', level: 80 },
                { name: 'SQLite', level: 88 }
              ]}
            />
            
            <SkillCategory 
              title="Cloud & DevOps"
              icon={<Cloud />}
              skills={[
                { name: 'Google Cloud Platform', level: 75 },
                { name: 'Firebase Services', level: 85 },
                { name: 'Docker', level: 70 },
                { name: 'CI/CD Pipelines', level: 72 },
                { name: 'Git & Version Control', level: 90 }
              ]}
            />
          </div>
          
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Certifications & Achievements</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <CertificationCard 
                title="Android Development Masterclass"
                provider="Udemy"
                year="2024"
                verified={true}
              />
              <CertificationCard 
                title="Generative AI Certification"
                provider="Google"
                year="2024"
                verified={true}
              />
              <CertificationCard 
                title="9 Hacks Hackathon Winner"
                provider="Competition"
                year="2024"
                verified={true}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const ExperienceScreen = ({ navigateToScreen }) => {
  const experiences = [
    {
      title: 'Project Lead – Android App Development',
      company: 'IGurus Consultancy Services LLP',
      period: 'May 2025 - Present',
      type: 'Internship',
      description: 'Leading a team of 3 developers to build production Android apps targeting digital wellness with planned Play Store launch.',
      highlights: [
        'Led development of digital wellness app with 40% improvement in user focus',
        'Developed custom Accessibility Services with 95% accuracy in content interception',
        'Implemented real-time content blocking for social media platforms',
        'Managed project timeline and team coordination for production release'
      ],
      technologies: ['Kotlin', 'Accessibility Services', 'MVVM', 'Material Design']
    },
    {
      title: 'Collaborative Research Project',
      company: 'SRM University AP',
      period: 'Feb 2025 - June 2025',
      type: 'Research',
      description: 'Worked with college professor to develop educational materials on listening skills and grammar for corporate clients.',
      highlights: [
        'Researched and developed detailed educational notes ensuring accuracy',
        'Created visually appealing presentation slides and video content',
        'Managed multiple academic sources for content verification',
        'Met strict project deadlines while maintaining quality standards'
      ],
      technologies: ['Content Creation', 'Research', 'Presentation Design', 'Video Production']
    }
  ];

  return (
    <>
      <Navigation navigateToScreen={navigateToScreen} currentScreen="experience" />
      
      <div className="pt-24 pb-12 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-white mb-6">Experience</h1>
            <p className="text-xl text-white/70">My professional journey and key contributions</p>
          </div>
          
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <ExperienceCard key={index} experience={exp} />
            ))}
          </div>
          
          <div className="mt-16 bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
            <h2 className="text-2xl font-bold text-white mb-6">Education</h2>
            <div className="border-l-2 border-purple-500 pl-6">
              <div className="mb-4">
                <h3 className="text-xl font-bold text-white">B.Tech in Computer Science and Engineering</h3>
                <p className="text-purple-400 font-medium">SRM University, Andhra Pradesh</p>
                <p className="text-white/70">Aug 2023 - Jul 2027</p>
              </div>
              <div className="bg-purple-500/20 rounded-lg p-4 mb-4">
                <p className="text-purple-300 font-bold">🏆 100% Merit Scholarship Recipient</p>
              </div>
              <div>
                <p className="text-white/80 mb-2"><strong>Relevant Coursework:</strong></p>
                <p className="text-white/70">Data Structures and Algorithms, Object-Oriented Programming, Database Management, Software Engineering</p>
              </div>
              <div className="mt-4">
                <p className="text-white/80 mb-2"><strong>Extracurricular:</strong></p>
                <p className="text-white/70">Active member of Next Tech Lab (QS-awarded student-led innovation lab), focusing on AI/ML, app development, and IoT projects</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const ContactScreen = ({ navigateToScreen }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thanks for reaching out! I\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
      <Navigation navigateToScreen={navigateToScreen} currentScreen="contact" />
      
      <div className="pt-24 pb-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-white mb-6">Let's Connect</h1>
            <p className="text-xl text-white/70">Ready to build something amazing together?</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-white mb-8">Get in Touch</h2>
              <div className="space-y-6 mb-8">
                <ContactInfo 
                  icon={<Mail />}
                  label="Email"
                  value="manthan@gmail.com"
                  link="mailto:manthan@gmail.com"
                />
                <ContactInfo 
                  icon={<Phone />}
                  label="Phone"
                  value="+91 8360283231"
                  link="tel:+918360283231"
                />
                <ContactInfo 
                  icon={<MapPin />}
                  label="Location"
                  value="Amaravati, Andhra Pradesh, India"
                />
                <ContactInfo 
                  icon={<Github />}
                  label="GitHub"
                  value="@Manthan0304"
                  link="https://github.com/Manthan0304"
                />
              </div>
              
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
                <h3 className="text-xl font-bold text-white mb-4">What I Can Help With</h3>
                <div className="space-y-3">
                  <ServiceItem text="Mobile App Development (Android)" />
                  <ServiceItem text="AI Integration & RAG Models" />
                  <ServiceItem text="Real-time Communication Apps" />
                  <ServiceItem text="Backend API Development" />
                  <ServiceItem text="Cloud Deployment & DevOps" />
                  <ServiceItem text="Technical Consulting & Architecture" />
                </div>
              </div>
            </div>
            
            <form onSubmit={handleSubmit} className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
              <h2 className="text-2xl font-bold text-white mb-6">Send Message</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-white/80 mb-2 font-medium">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all"
                    placeholder="Your name"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-white/80 mb-2 font-medium">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all"
                    placeholder="your.email@example.com"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-white/80 mb-2 font-medium">Subject</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all"
                    required
                  >
                    <option value="" className="bg-gray-800">Select a subject</option>
                    <option value="project" className="bg-gray-800">Project Collaboration</option>
                    <option value="consultation" className="bg-gray-800">Technical Consultation</option>
                    <option value="job" className="bg-gray-800">Job Opportunity</option>
                    <option value="other" className="bg-gray-800">Other</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-white/80 mb-2 font-medium">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all resize-none"
                    placeholder="Tell me about your project or inquiry..."
                    required
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl text-white font-bold text-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 hover:scale-[1.02]"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
          
          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold text-white mb-8">Follow My Journey</h3>
            <div className="flex justify-center space-x-6">
              <SocialLink icon={<Github />} label="GitHub" />
              <SocialLink icon={<Linkedin />} label="LinkedIn" />
              <SocialLink icon={<Mail />} label="Email" />
              <SocialLink icon={<Phone />} label="Phone" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

// Utility Components
const SocialIcon = ({ icon }) => (
  <div className="w-12 h-12 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl flex items-center justify-center hover:bg-purple-500/20 hover:border-purple-400/50 transition-all duration-300 cursor-pointer">
    {icon}
  </div>
);

const PhoneMockup = () => {
  const [currentApp, setCurrentApp] = useState(0);
  
  const apps = [
    { name: "SyncRoom", subtitle: "Video Calls", icon: "🎥", gradient: "from-purple-600 to-blue-600" },
    { name: "Geeta Vani", subtitle: "AI Guidance", icon: "🕉️", gradient: "from-orange-500 to-pink-600" },
    { name: "Clean Notes", subtitle: "Smart Writing", icon: "📝", gradient: "from-green-500 to-teal-600" },
    { name: "Next Project", subtitle: "Coming Soon", icon: "🚀", gradient: "from-cyan-500 to-purple-600" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentApp((prev) => (prev + 1) % apps.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const currentAppData = apps[currentApp];

  return (
    <div className="relative">
      <div className="w-64 h-[500px] bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-[40px] p-4 animate-float">
        <div className={`w-full h-full bg-gradient-to-br ${currentAppData.gradient} rounded-[30px] flex flex-col items-center justify-center text-white transition-all duration-500`}>
          <div className="text-5xl mb-4 animate-bounce">{currentAppData.icon}</div>
          <p className="font-bold text-xl mb-2">{currentAppData.name}</p>
          <p className="text-sm opacity-80 mb-6">{currentAppData.subtitle}</p>
          
          {/* App UI Elements */}
          <div className="w-40 space-y-2">
            <div className="h-8 bg-white/20 rounded-lg flex items-center px-3">
              <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
              <div className="text-xs opacity-75">Active Now</div>
            </div>
            <div className="h-6 bg-white/15 rounded-md"></div>
            <div className="h-6 bg-white/15 rounded-md w-3/4"></div>
          </div>
          
          {/* App Indicator Dots */}
          <div className="flex space-x-1 mt-8">
            {apps.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentApp ? 'bg-white' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
      
      {/* Floating notification */}
      <div className="absolute -top-4 -right-4 bg-red-500 text-white text-xs px-2 py-1 rounded-full animate-pulse">
        New!
      </div>
    </div>
  );
};

const FloatingIcons = () => {
  const icons = [
    { icon: 'K', delay: '0s', top: '20%', left: '80%' },
    { icon: '⚡', delay: '1s', top: '40%', left: '85%' },
    { icon: '🍃', delay: '2s', top: '60%', left: '90%' },
    { icon: '🐘', delay: '0.5s', top: '80%', left: '85%' }
  ];

  return (
    <div className="absolute inset-0 pointer-events-none">
      {icons.map((item, index) => (
        <div
          key={index}
          className="absolute w-12 h-12 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl flex items-center justify-center animate-bounce"
          style={{
            top: item.top,
            left: item.left,
            animationDelay: item.delay,
            animationDuration: '3s'
          }}
        >
          <span className="text-lg">{item.icon}</span>
        </div>
      ))}
    </div>
  );
};

const ProjectCard = ({ title, description, technologies, onClick }) => (
  <div 
    onClick={onClick}
    className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:bg-white/10 hover:border-purple-400/50 transition-all duration-300 cursor-pointer group hover:scale-105"
  >
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-2xl font-bold text-white group-hover:text-purple-400 transition-colors">{title}</h3>
      <ChevronRight className="w-6 h-6 text-purple-400 group-hover:translate-x-2 transition-transform" />
    </div>
    <p className="text-white/70 mb-6 leading-relaxed">{description}</p>
    <div className="flex flex-wrap gap-2">
      {technologies.map((tech, index) => (
        <span key={index} className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm border border-purple-500/30">
          {tech}
        </span>
      ))}
    </div>
  </div>
);

const StatCard = ({ icon, value, label }) => (
  <div className="text-center">
    <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
      {React.cloneElement(icon, { className: 'w-8 h-8 text-white' })}
    </div>
    <div className="text-3xl font-bold text-white mb-2">{value}</div>
    <div className="text-white/70">{label}</div>
  </div>
);

const ArchitectureLayer = ({ title, items, icon }) => (
  <div className="text-center">
    <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
      {React.cloneElement(icon, { className: 'w-8 h-8 text-white' })}
    </div>
    <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
    <div className="space-y-2">
      {items.map((item, index) => (
        <div key={index} className="text-white/70 text-sm">{item}</div>
      ))}
    </div>
  </div>
);

const FactItem = ({ icon, label, value }) => (
  <div className="flex items-center space-x-3">
    <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
      {React.cloneElement(icon, { className: 'w-5 h-5 text-purple-400' })}
    </div>
    <div>
      <div className="text-white/70 text-sm">{label}</div>
      <div className="text-white font-medium">{value}</div>
    </div>
  </div>
);

const InterestCard = ({ title, description, emoji }) => (
  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all">
    <div className="text-3xl mb-4">{emoji}</div>
    <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
    <p className="text-white/70 leading-relaxed">{description}</p>
  </div>
);

const SkillCategory = ({ title, icon, skills }) => (
  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
    <div className="flex items-center space-x-3 mb-6">
      <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
        {React.cloneElement(icon, { className: 'w-6 h-6 text-white' })}
      </div>
      <h3 className="text-2xl font-bold text-white">{title}</h3>
    </div>
    
    <div className="space-y-4">
      {skills.map((skill, index) => (
        <div key={index}>
          <div className="flex justify-between items-center mb-2">
            <span className="text-white/80">{skill.name}</span>
            <span className="text-purple-400 font-bold">{skill.level}%</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full transition-all duration-1000"
              style={{ width: `${skill.level}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const CertificationCard = ({ title, provider, year, verified }) => (
  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
    <div className="flex items-start justify-between mb-3">
      <Award className="w-8 h-8 text-purple-400" />
      {verified && <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
        <span className="text-white text-xs">✓</span>
      </div>}
    </div>
    <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
    <p className="text-purple-400 mb-1">{provider}</p>
    <p className="text-white/70 text-sm">{year}</p>
  </div>
);

const ExperienceCard = ({ experience }) => (
  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
      <div>
        <h3 className="text-2xl font-bold text-white mb-2">{experience.title}</h3>
        <h4 className="text-xl text-purple-400 mb-2">{experience.company}</h4>
        <p className="text-white/70">{experience.description}</p>
      </div>
      <div className="mt-4 lg:mt-0 lg:text-right">
        <div className="inline-block bg-purple-500/20 text-purple-300 px-4 py-2 rounded-full text-sm border border-purple-500/30 mb-2">
          {experience.type}
        </div>
        <p className="text-white/70 font-medium">{experience.period}</p>
      </div>
    </div>
    
    <div className="mb-6">
      <h5 className="text-lg font-bold text-white mb-3">Key Achievements:</h5>
      <div className="grid md:grid-cols-2 gap-3">
        {experience.highlights.map((highlight, index) => (
          <div key={index} className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
            <p className="text-white/80 text-sm">{highlight}</p>
          </div>
        ))}
      </div>
    </div>
    
    <div>
      <h5 className="text-lg font-bold text-white mb-3">Technologies Used:</h5>
      <div className="flex flex-wrap gap-2">
        {experience.technologies.map((tech, index) => (
          <span key={index} className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30">
            {tech}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const ContactInfo = ({ icon, label, value, link }) => (
  <div className="flex items-center space-x-4">
    <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
      {React.cloneElement(icon, { className: 'w-6 h-6 text-purple-400' })}
    </div>
    <div>
      <div className="text-white/70 text-sm">{label}</div>
      {link ? (
        <a href={link} className="text-white hover:text-purple-400 transition-colors font-medium">
          {value}
        </a>
      ) : (
        <div className="text-white font-medium">{value}</div>
      )}
    </div>
  </div>
);

const ServiceItem = ({ text }) => (
  <div className="flex items-center space-x-3">
    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
    <span className="text-white/80">{text}</span>
  </div>
);

const SocialLink = ({ icon, label }) => (
  <div className="flex flex-col items-center space-y-2 group cursor-pointer">
    <div className="w-14 h-14 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl flex items-center justify-center group-hover:bg-purple-500/20 group-hover:border-purple-400/50 transition-all duration-300">
      {React.cloneElement(icon, { className: 'w-6 h-6 text-white group-hover:text-purple-400 transition-colors' })}
    </div>
    <span className="text-white/70 text-sm group-hover:text-purple-400 transition-colors">{label}</span>
  </div>
);

// Custom CSS for animations
const style = document.createElement('style');
style.textContent = `
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-20px); }
  }
  
  .animate-float {
    animation: float 6s ease-in-out infinite;
  }
`;
document.head.appendChild(style);

export default App;