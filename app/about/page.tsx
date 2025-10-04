// app/about/page.tsx
export default function AboutPage() {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-purple-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-5xl font-bold gradient-text mb-6">About LearnPlatform</h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Revolutionizing how people learn to code through interactive, engaging, and effective education.
              </p>
            </div>
  
            <div className="grid md:grid-cols-2 gap-12 mb-16">
              <div className="card p-8">
                <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mb-6">
                  <span className="text-2xl">🎯</span>
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed">
                  To make coding education accessible, engaging, and effective for everyone. 
                  We believe that learning should be interactive, practical, and fun.
                </p>
              </div>
  
              <div className="card p-8">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6">
                  <span className="text-2xl">🚀</span>
                </div>
                <h3 className="text-2xl font-bold mb-4">What We Offer</h3>
                <p className="text-gray-600 leading-relaxed">
                  Interactive coding exercises, real-time feedback, AI-powered assistance, 
                  and a supportive community to help you master programming.
                </p>
              </div>
            </div>
  
            <div className="card p-12 text-center">
              <h2 className="text-3xl font-bold mb-6">Join Thousands of Learners</h2>
              <p className="text-gray-600 mb-8 text-lg">
                Start your coding journey today and become part of our growing community.
              </p>
              <div className="flex gap-4 justify-center">
                <a href="/signup" className="btn-primary">
                  Get Started Free
                </a>
                <a href="/courses" className="btn-secondary">
                  Browse Courses
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }