import React from 'react';
import { Container } from '../../components/ui';
import { CVDownloadButton } from '../../components/domain';
import { siteData } from '../../data/site';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-transparent via-gray-900 to-black relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-10 w-20 h-20 bg-primary-400/10 rotate-45 rounded-lg"></div>
        <div className="absolute bottom-20 left-10 w-16 h-16 bg-primary-500/10 rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-8 h-8 bg-primary-300/20 rotate-12 rounded-lg"></div>
      </div>
      
      <Container>
        <div className="items-start">
        
          
          {/* Right side - Content */}
          <div className="space-y-8">
            {/* Main heading */}
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6">
              About me
            </h2>
            
            {/* Main content */}
            <div className="space-y-">
              <p className="text-gray-300 text-lg leading-relaxed">
                Welcome to my portfolio! I'm {siteData.name}, a software developer with a strong focus on building modern 
                applications using technologies like Flutter, React, and Golang. My 
                expertise extends to database management with SQL, Firebase, Supabase 
                and other backend services. While software development is my primary 
                focus, my background in multimedia including content creation, graphic 
                design, and video editing enhances my ability to create visually engaging 
                and user-friendly applications. I am
                committed to continuous learning and actively seek new challenges to 
                expand my skills and stay up to date with emerging technologies in the field.
              </p>
              
              <p className="text-gray-300 text-lg leading-relaxed">
                My skills include wireframing, prototyping, and user research, ensuring that 
                each design is both aesthetically pleasing and functionally efficient. I have 
                worked on diverse projects, including mobile apps, web platforms, and 
                interactive dashboards, always focusing on user-centered solutions that drive engagement.
              </p>
              
              {/* Highlighted quote section */}
              <div className="flex items-start space-x-4 p-6 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl border border-blue-500/30 mt-8">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
                <p className="text-blue-200 font-medium text-lg leading-relaxed">
                  I am deeply committed to my work, investing creativity and precision in 
                  every project to ensure a unique and effective user experience.
                </p>
              </div>
              
              {/* CV Download button */}
              <div className="pt-6">
                <CVDownloadButton
                  cvPath={siteData.cvPath}
                  variant="primary"
                  size="lg"
                  showFileSize={true}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium rounded-full transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40"
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
