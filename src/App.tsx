import React, { useState, useEffect } from 'react';

// Main App component
const App = () => {
  const [demoStep, setDemoStep] = useState('hero');
  const [projectName, setProjectName] = useState('');
  const [clientName, setClientName] = useState('');
  const [loadingText, setLoadingText] = useState('');
  const [selectedFunnel, setSelectedFunnel] = useState(null);
  const [tasksCreated, setTasksCreated] = useState(false);
  const [showClientPanel, setShowClientPanel] = useState(false);
  const [onboardingComplete, setOnboardingComplete] = useState(false);
  const [portfolioUrl, setPortfolioUrl] = useState('https://example.com/ibtisam-portfolio');
  const [targetCompany, setTargetCompany] = useState('Rep Zone Activewear');
  const [showEmailConnectModal, setShowEmailConnectModal] = useState(false);

  // Simulates loading with a timer
  const simulateLoading = (nextStep, text) => {
    setLoadingText(text);
    setDemoStep('loading'); // Use a generic loading state for all transitions
    setTimeout(() => {
      setDemoStep(nextStep);
    }, 2500);
  };

  const handleCreateTasks = () => {
    setLoadingText('Creating project tasks & populating boards...');
    simulateLoading('dashboard', 'Creating project tasks & populating boards...');
    setTimeout(() => {
      setTasksCreated(true);
    }, 2500);
  };
  
  const handleOnboard = () => {
    setLoadingText('Generating client portal, welcome kit, & invoice...');
    simulateLoading('onboarding', 'Generating client portal, welcome kit, & invoice...');
    setTimeout(() => {
      setOnboardingComplete(true);
    }, 2500);
  };

  // State machine for the demo's different "scenes"
  const renderDemo = () => {
    switch (demoStep) {
      case 'hero':
        return <HeroScreen setDemoStep={setDemoStep} />;
      case 'funnel_choice':
        return <FunnelChoice setDemoStep={setDemoStep} setSelectedFunnel={setSelectedFunnel} simulateLoading={simulateLoading} />;
      case 'intake_form':
        return <IntakeForm setDemoStep={setDemoStep} setProjectName={setProjectName} setClientName={setClientName} simulateLoading={simulateLoading} />;
      case 'loading':
        return <LoadingScreen loadingText={loadingText} />;
      case 'proposal':
        return <ProposalScreen setDemoStep={setDemoStep} projectName={projectName} clientName={clientName} simulateLoading={simulateLoading} />;
      case 'dashboard':
        return <ProjectDashboard 
          setDemoStep={setDemoStep} 
          projectName={projectName} 
          clientName={clientName} 
          tasksCreated={tasksCreated}
          handleCreateTasks={handleCreateTasks}
          onboardingComplete={onboardingComplete}
          handleOnboard={handleOnboard}
        />;
      case 'onboarding':
        return <OnboardingScreen setDemoStep={setDemoStep} projectName={projectName} clientName={clientName} onboardingComplete={onboardingComplete} />;
      case 'assets_collection':
        return <AssetsCollectionScreen setDemoStep={setDemoStep} simulateLoading={simulateLoading} />;
      case 'drafting_email':
        return <EmailDraftingScreen setDemoStep={setDemoStep} projectName={projectName} clientName={clientName} />;
      case 'upwork_outreach':
        return <UpworkOutreachScreen setDemoStep={setDemoStep} projectName={projectName} clientName={clientName} />;
      case 'contract_view':
        return <ContractScreen setDemoStep={setDemoStep} projectName={projectName} clientName={clientName} />;
      case 'outreach':
        return <OutreachScreen 
          setDemoStep={setDemoStep} 
          portfolioUrl={portfolioUrl} 
          setPortfolioUrl={setPortfolioUrl} 
          targetCompany={targetCompany} 
          setTargetCompany={setTargetCompany} 
          setShowEmailConnectModal={setShowEmailConnectModal}
        />;
      case 'complete':
        return <CompleteScreen projectName={projectName} clientName={clientName} />;
      default:
        return <HeroScreen setDemoStep={setDemoStep} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gray-100 p-4 overflow-y-auto font-sans">
      {/* Client Message Icon */}
      {demoStep !== 'hero' && demoStep !== 'funnel_choice' && demoStep !== 'intake_form' && demoStep !== 'outreach' && (
        <button
          onClick={() => setShowClientPanel(!showClientPanel)}
          className="fixed top-4 right-4 bg-white p-3 rounded-full shadow-lg z-50 text-gray-700 hover:text-blue-600 transition-all transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
          </svg>
        </button>
      )}

      {/* Main demo content container */}
      <div className="w-full max-w-4xl bg-white shadow-xl rounded-2xl p-8 transition-all duration-500 my-8">
        {renderDemo()}
      </div>

      {/* Client Panel */}
      <ClientPanel 
        showClientPanel={showClientPanel}
        setShowClientPanel={setShowClientPanel}
        clientName={clientName}
        setDemoStep={setDemoStep}
        projectName={projectName}
      />
      
      {/* Email Connection Modal */}
      {showEmailConnectModal && (
        <EmailConnectModal setShowEmailConnectModal={setShowEmailConnectModal} />
      )}
    </div>
  );
};

// New Client Panel Component
const ClientPanel = ({ showClientPanel, setShowClientPanel, clientName, setDemoStep, projectName }) => {
  const [panelView, setPanelView] = useState('list'); // 'list' or 'details'

  useEffect(() => {
    if (!showClientPanel) {
      setTimeout(() => setPanelView('list'), 300);
    }
  }, [showClientPanel]);

  const handleNavigate = (step) => {
    setDemoStep(step);
    setShowClientPanel(false);
  };

  const statusUpdates = [
    { time: '11:02 AM', message: `Proposal for ${projectName} sent to ${clientName}.` },
    { time: '11:15 AM', message: `Client accepted proposal. Project started!` },
    { time: '11:16 AM', message: `All project assets (drive folder, Trello board, boilerplate) have been created.` },
    { time: '11:20 AM', message: `Automated onboarding kit and first invoice sent to ${clientName}.`},
    { time: '11:25 AM', message: `Client portal for asset collection has been activated.` },
    { time: '11:30 AM', message: `Automated email reminder sent to ${clientName} for asset submission.` },
  ];

  if (!showClientPanel && panelView === 'list') {
    return null; // Don't render if not visible and in list view
  }

  return (
    <div className={`fixed top-4 right-4 w-80 bg-white rounded-2xl shadow-xl z-40 transition-all duration-300 ${showClientPanel ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full pointer-events-none'}`}>
      <div className="p-6">
        <div className="flex justify-between items-center mb-4 border-b pb-4">
          <h3 className="text-xl font-bold text-gray-800">
            {panelView === 'list' ? 'Clients' : 'Client Details'}
          </h3>
          <button onClick={() => setShowClientPanel(false)} className="text-gray-500 hover:text-gray-900 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto max-h-[70vh]">
          {panelView === 'list' && (
            <ul className="space-y-4">
              <li>
                <button
                  onClick={() => setPanelView('details')}
                  className="w-full text-left py-3 px-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  <div className="font-semibold text-gray-800">{clientName}</div>
                  <div className="text-sm text-gray-500">Active Project: {projectName}</div>
                </button>
              </li>
            </ul>
          )}

          {panelView === 'details' && (
            <div>
              <div className="mb-6 space-y-3">
                <h4 className="font-bold text-lg">{clientName} Project</h4>
                <button onClick={() => handleNavigate('proposal')} className="w-full text-left py-2 px-4 bg-blue-50 hover:bg-blue-100 rounded-lg text-blue-600 font-medium transition-colors">
                  View Proposal Sent
                </button>
                <button onClick={() => handleNavigate('assets_collection')} className="w-full text-left py-2 px-4 bg-orange-50 hover:bg-orange-100 rounded-lg text-orange-600 font-medium transition-colors">
                  View Assets Collected
                </button>
                <button onClick={() => handleNavigate('contract_view')} className="w-full text-left py-2 px-4 bg-purple-50 hover:bg-purple-100 rounded-lg text-purple-600 font-medium transition-colors">
                  View Boilerplate Contract
                </button>
              </div>
              
              <div className="mb-4">
                <h4 className="font-bold text-lg text-green-600 mb-2">Automated Status Updates</h4>
                <ul className="space-y-3 text-sm text-gray-700 max-h-56 overflow-y-auto pr-2">
                  {statusUpdates.map((update, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-gray-400 mr-2 text-xs pt-1">{update.time}</span>
                      <span className="bg-gray-100 p-3 rounded-xl flex-grow shadow-sm">{update.message}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <button
                onClick={() => setPanelView('list')}
                className="mt-4 w-full text-center text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors"
              >
                ← Back to Client List
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Scene 1: Hero Screen ---
const HeroScreen = ({ setDemoStep }) => (
  <div className="text-center py-16">
    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
        Agency-in-a-Box
      </span>
    </h1>
    <p className="text-lg text-gray-500 mb-8 max-w-md mx-auto">
      The platform that allows you to scale from a single project to a repeatable, profitable agency—without hiring a team.
    </p>
    <button
      onClick={() => setDemoStep('funnel_choice')}
      className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all transform hover:scale-105"
    >
      Start Your Paid Pilot Demo
    </button>
  </div>
);

// --- Scene 2: Funnel Choice Screen ---
const FunnelChoice = ({ setDemoStep, setSelectedFunnel }) => {
  const handleSelect = (funnel) => {
    setSelectedFunnel(funnel);
    if (funnel === 'Outreach Funnel') {
        setDemoStep('outreach');
    } else {
        setDemoStep('intake_form');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={() => setDemoStep('hero')}
          className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-all"
        >
          ← Back to Home
        </button>
        <div></div>
      </div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Step 1: Choose Your Path</h2>
      <p className="text-gray-500 mb-8 text-center max-w-xl mx-auto">
        Escape the "time for money" trap by turning your expertise into a repeatable, profitable service.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="bg-gray-50 p-6 rounded-2xl shadow-lg border-2 border-transparent hover:border-blue-500 transition-all cursor-pointer transform hover:scale-105" onClick={() => handleSelect('Outreach Funnel')}>
            <h3 className="text-xl font-bold text-blue-600 mb-2">Automated Outreach</h3>
            <p className="text-gray-700 mb-4 text-sm">
                Bypass marketplaces and algorithms by sending a personalized pitch directly to a potential client's inbox.
            </p>
            <ul className="text-gray-500 text-xs list-disc list-inside space-y-1">
                <li>Automates cold-reach</li>
                <li>Targets ideal clients</li>
                <li>Gives you control of the pipeline</li>
            </ul>
        </div>
        <div className="bg-gray-50 p-6 rounded-2xl shadow-lg border-2 border-transparent hover:border-blue-500 transition-all cursor-pointer transform hover:scale-105" onClick={() => handleSelect('Productized Funnel')}>
          <h3 className="text-xl font-bold text-blue-600 mb-2">Productized Funnel</h3>
          <p className="text-gray-700 mb-4 text-sm">
            Sell a "Lawyer's Website in 14 Days" or a "Restaurant SEO Funnel." Deliver faster with pre-built templates.
          </p>
          <ul className="text-gray-500 text-xs list-disc list-inside space-y-1">
            <li>Reduces development time by 70%</li>
            <li>Eliminates scope creep</li>
            <li>Enables high-volume sales</li>
          </ul>
        </div>
        <div className="bg-gray-50 p-6 rounded-2xl shadow-lg border-2 border-transparent hover:border-purple-500 transition-all cursor-pointer transform hover:scale-105" onClick={() => handleSelect('Custom Build')}>
          <h3 className="text-xl font-bold text-purple-600 mb-2">Custom Build</h3>
          <p className="text-gray-700 mb-4 text-sm">
            Manage your high-ticket custom projects with unparalleled efficiency and elegance.
          </p>
          <ul className="text-gray-500 text-xs list-disc list-inside space-y-1">
            <li>Automates proposal generation</li>
            <li>Streamlines client communication</li>
            <li>Organizes all project assets</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

// --- New Scene 3: Outreach Screen ---
const OutreachScreen = ({ setDemoStep, portfolioUrl, setPortfolioUrl, targetCompany, setTargetCompany, setShowEmailConnectModal }) => {
    const [draftedPitch, setDraftedPitch] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [showButton, setShowButton] = useState(false);
    const [showPitch, setShowPitch] = useState(false);
    const [copyMessage, setCopyMessage] = useState('');

    useEffect(() => {
      if (portfolioUrl && targetCompany) {
        setShowButton(true);
      } else {
        setShowButton(false);
      }
    }, [portfolioUrl, targetCompany]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === 'portfolioUrl') {
            setPortfolioUrl(value);
        } else if (name === 'targetCompany') {
            setTargetCompany(value);
        }
        setIsTyping(true);
        setTimeout(() => setIsTyping(false), 500);
    };

    const generatePitch = async () => {
        setIsTyping(true);
        setShowPitch(false);
        const clientName = targetCompany.split(' ')[0];
        const pitchText = `
Subject: Quick question for a fellow founder | Your [Website Name]

Hi ${clientName},

Hope you're having a great week.

I noticed you're looking for assistance with a new project. My team has developed a specialized platform that streamlines this exact process, saving you time and money. We've successfully completed over 50 similar projects with a 5-star client satisfaction rating.

You can learn more and see our work here: ${portfolioUrl}

We can set up a brief call to discuss your needs and how we can deliver a high-quality solution for you.

Best,
[Your Name]`;
        
        let index = 0;
        const interval = setInterval(() => {
          if (index <= pitchText.length) {
            setDraftedPitch(pitchText.substring(0, index));
            index++;
          } else {
            clearInterval(interval);
            setIsTyping(false);
            setShowPitch(true);
          }
        }, 15);
        return () => clearInterval(interval);
    };
    
    const handleCopyToClipboard = () => {
      const textArea = document.createElement('textarea');
      textArea.value = draftedPitch;
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand('copy');
        setCopyMessage('Copied to clipboard!');
        setTimeout(() => setCopyMessage(''), 3000);
      } catch (err) {
        console.error('Failed to copy text: ', err);
      }
      document.body.removeChild(textArea);
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <button
                    onClick={() => setDemoStep('funnel_choice')}
                    className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-all"
                >
                    ← Back to Funnel Choice
                </button>
                <div></div>
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Automate Your Outreach</h2>
            <p className="text-gray-500 mb-8 text-center max-w-xl mx-auto">
                Turn hours of manual outreach into seconds of targeted, personalized pitches.
            </p>
            <div className="space-y-6">
                <div>
                    <label htmlFor="portfolioUrl" className="block text-sm font-medium text-gray-700 mb-2">Your Portfolio URL</label>
                    <input type="url" id="portfolioUrl" name="portfolioUrl" value={portfolioUrl} onChange={handleChange} className="w-full p-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200" placeholder="e.g., https://your-website.com" />
                </div>
                <div>
                    <label htmlFor="targetCompany" className="block text-sm font-medium text-gray-700 mb-2">Target Client Company Name</label>
                    <input type="text" id="targetCompany" name="targetCompany" value={targetCompany} onChange={handleChange} className="w-full p-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200" placeholder="e.g., Awesome Brand Co." />
                </div>
                <div className="flex justify-center mt-8">
                    <button
                        onClick={generatePitch}
                        className={`inline-flex justify-center py-3 px-6 border border-transparent rounded-full shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all transform ${showButton ? 'opacity-100 scale-105' : 'opacity-0 scale-95'}`}
                        disabled={!showButton}
                    >
                        Generate Pitch
                    </button>
                </div>
            </div>
            
            {showPitch && (
                <div className="mt-8">
                    <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">Your Automated Pitch is Ready!</h3>
                    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 mb-4">
                        <pre className="whitespace-pre-wrap font-sans text-sm text-gray-700 bg-gray-100 p-4 rounded-xl border border-gray-300 min-h-[200px] overflow-auto">
                            {draftedPitch}
                        </pre>
                    </div>
                    {copyMessage && (
                        <div className="text-center text-sm text-green-600 font-medium mb-4">{copyMessage}</div>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                        <button
                            onClick={handleCopyToClipboard}
                            className="w-full px-6 py-3 bg-green-600 text-white rounded-md font-semibold hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition duration-200"
                        >
                            Copy to Clipboard
                        </button>
                        <div className="p-4 bg-gray-50 rounded-lg text-center border border-gray-200">
                          <p className="text-sm text-gray-700 mb-2">Want to automate this?</p>
                          <button
                              onClick={() => setShowEmailConnectModal(true)}
                              className="w-full px-6 py-3 bg-purple-600 text-white rounded-md font-semibold hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition duration-200"
                          >
                            Connect your email
                          </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

// --- New Component for Email Connection Modal ---
const EmailConnectModal = ({ setShowEmailConnectModal }) => {
    const [formSubmitted, setFormSubmitted] = useState(false);
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email) {
            setFormSubmitted(true);
        } else {
            setMessage('Please enter a valid email address.');
        }
    };

    const handleClose = () => {
        setShowEmailConnectModal(false);
        setFormSubmitted(false);
        setEmail('');
        setMessage('');
    };

    return (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center transition-opacity duration-300 z-50">
            <div className="bg-white p-8 rounded-xl shadow-xl max-w-md w-full mx-4 transition-transform duration-300 scale-100">
                {!formSubmitted ? (
                    <div>
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-gray-800">Enter Your Email</h2>
                            <button onClick={handleClose} className="text-gray-500 hover:text-gray-700 transition-colors duration-200 focus:outline-none">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">Please provide your email address to continue.</p>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-4">
                                <label htmlFor="emailInput" className="block text-gray-700 text-sm font-medium mb-2">Email Address</label>
                                <input
                                    type="email"
                                    id="emailInput"
                                    name="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="you@example.com"
                                    required
                                />
                            </div>
                            <div className="flex justify-end">
                                <button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-blue-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50">
                                    Submit
                                </button>
                            </div>
                            {message && <div className="mt-4 p-4 text-sm text-center bg-red-100 text-red-800 rounded-lg">{message}</div>}
                        </form>
                    </div>
                ) : (
                    <div className="text-center py-8">
                        <div className="flex items-center justify-center mb-6">
                            <svg className="h-16 w-16 text-green-500 animate-spin" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 4.75V6.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M17.1266 6.87343L16.0659 7.93414" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M19.25 12H17.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M17.1266 17.1266L16.0659 16.0659" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M12 19.25V17.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M7.93414 16.0659L6.87343 17.1266" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M6.25 12H4.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M7.93414 7.93414L6.87343 6.87343" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Congratulations!</h2>
                        <p className="text-sm text-gray-600 font-semibold mb-4">
                            Now you are on autopilot. You can now get clients on the fly, you just need to open your email's inbox! 👍
                        </p>
                        <button onClick={handleClose} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-blue-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 mt-4">
                            Done
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

// --- Scene 3: Client Intake Form (Updated) ---
const IntakeForm = ({ setProjectName, setClientName, simulateLoading }) => {
  const [formData, setFormData] = useState({ client: '', project: '' });
  const [isTyping, setIsTyping] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    if (formData.client && formData.project) {
      setShowButton(true);
    } else {
      setShowButton(false);
    }
  }, [formData]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setIsTyping(true);
    setTimeout(() => setIsTyping(false), 500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setClientName(formData.client);
    setProjectName(formData.project);
    simulateLoading('proposal', 'Analyzing needs & generating proposal...');
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={() => setDemoStep('funnel_choice')}
          className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-all"
        >
          ← Back to Funnel Choice
        </button>
        <div></div>
      </div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Step 2: Client Intake</h2>
      <p className="text-gray-500 mb-8 text-center max-w-xl mx-auto">
        No more back-and-forth emails. Just a simple form that becomes a beautiful, branded proposal.
      </p>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="client" className="block text-sm font-medium text-gray-700">Client Name</label>
          <input type="text" id="client" name="client" value={formData.client} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500" placeholder="e.g., Acme Corporation" required />
        </div>
        <div>
          <label htmlFor="project" className="block text-sm font-medium text-gray-700">Project Description</label>
          <textarea id="project" name="project" value={formData.project} onChange={handleChange} rows="4" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500" placeholder="e.g., A 5-page e-commerce website with custom animations and Stripe integration." required></textarea>
        </div>
        <div className="flex justify-center mt-8">
          <button
            type="submit"
            className={`inline-flex justify-center py-3 px-6 border border-transparent rounded-full shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all transform ${showButton ? 'opacity-100 scale-105' : 'opacity-0 scale-95'}`}
            disabled={!showButton}
          >
            Generate Proposal Instantly
          </button>
        </div>
      </form>
    </div>
  );
};

// --- Scene 4: Proposal Screen (Updated) ---
const ProposalScreen = ({ setDemoStep, projectName, clientName, simulateLoading }) => {
  const handleAccept = () => {
    simulateLoading('dashboard', 'Scaffolding project & creating all assets...');
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={() => setDemoStep('intake_form')}
          className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-all"
        >
          ← Back to Intake Form
        </button>
        <div></div>
      </div>
      <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">Proposal Generated!</h2>
      <p className="text-gray-500 mb-8 text-center max-w-xl mx-auto">
        No more manually drafting proposals. Here is a polished, professional document, 90% complete in seconds.
      </p>
      <ProgressTracker activeStep="proposal" />
      <div className="bg-gray-50 p-6 rounded-2xl shadow-lg border border-gray-200 mb-8">
        <h3 className="text-2xl font-bold text-blue-600 mb-2">{projectName}</h3>
        <p className="text-sm font-medium text-gray-500">Proposal for {clientName}</p>
        <div className="h-4 bg-gray-200 rounded-full my-4"></div>
        <div className="space-y-6 text-gray-700">
          <div>
            <h4 className="font-bold text-lg mb-2">Executive Summary</h4>
            <p className="text-sm leading-relaxed">
              This proposal outlines the strategy, scope, and timeline for creating a custom {projectName} for {clientName}. Our solution is designed to not only meet your immediate needs but also to provide a scalable foundation for future growth and success.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-2">Project Scope & Timeline</h4>
            <ul className="space-y-2 text-sm">
              <li className="p-3 bg-white rounded-lg shadow-sm">
                <span className="font-semibold">Phase 1: Discovery & Strategy (1 week)</span><br/>
                We'll conduct a detailed analysis of your business goals and target audience.
              </li>
              <li className="p-3 bg-white rounded-lg shadow-sm">
                <span className="font-semibold">Phase 2: Design & Prototyping (2 weeks)</span><br/>
                We'll deliver a high-fidelity Figma prototype for your review and feedback.
              </li>
              <li className="p-3 bg-white rounded-lg shadow-sm">
                <span className="font-semibold">Phase 3: Development & Integration (3 weeks)</span><br/>
                Our team will build a fully responsive, pixel-perfect website.
              </li>
              <li className="p-3 bg-white rounded-lg shadow-sm">
                <span className="font-semibold">Phase 4: Client Review & Revisions (1 week)</span><br/>
                A dedicated review period to ensure every detail is perfect before launch.
              </li>
              <li className="p-3 bg-white rounded-lg shadow-sm">
                <span className="font-semibold">Phase 5: Launch & Handover (1 week)</span><br/>
                We handle the final deployment and provide a comprehensive handover package.
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-2">Pricing Breakdown</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                <span className="text-gray-700">Discovery & Design</span>
                <span className="font-semibold text-purple-600">$3,500</span>
              </li>
              <li className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                <span className="text-gray-700">Development & Integration</span>
                <span className="font-semibold text-purple-600">$5,000</span>
              </li>
              <li className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                <span className="text-gray-700">Launch & Support</span>
                <span className="font-semibold text-purple-600">$1,000</span>
              </li>
              <li className="flex justify-between items-center p-3 bg-blue-100 rounded-lg shadow-sm font-bold mt-4">
                <span>Total Project Cost</span>
                <span className="text-blue-700 text-lg">$9,500</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="flex justify-center">
        <button
          onClick={handleAccept}
          className="inline-flex justify-center py-3 px-6 border border-transparent rounded-full shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all transform hover:scale-105"
        >
          Simulate Client Accepting Proposal
        </button>
      </div>
    </div>
  );
};

// --- Scene 5: Project Dashboard (Updated) ---
const ProjectDashboard = ({ setDemoStep, projectName, clientName, tasksCreated, handleCreateTasks, onboardingComplete, handleOnboard }) => {
  const handleAssets = () => {
    setDemoStep('assets_collection');
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">Project Scaffolding Complete!</h2>
      <p className="text-gray-500 mb-8 text-center max-w-xl mx-auto">
        In just one click, a new project dashboard has been created and populated with all the assets you need to get started.
      </p>
      <ProgressTracker activeStep="dashboard" onboardingComplete={onboardingComplete} />
      <div className="bg-gray-50 p-6 rounded-xl shadow-inner border border-gray-200 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-bold text-blue-600">{projectName}</h3>
          <span className="text-sm font-medium text-gray-500">Client: {clientName}</span>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-md mb-4">
          <h4 className="font-bold mb-2">Project Checklist & Folders</h4>
          {!tasksCreated ? (
            <div className="flex flex-col items-center justify-center p-8">
              <p className="text-gray-500 text-sm mb-4">Click below to instantly create and populate your project tasks based on the proposal scope.</p>
              <button
                onClick={handleCreateTasks}
                className="inline-flex justify-center py-2 px-4 border border-transparent rounded-full shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all transform hover:scale-105"
              >
                Instantly Create Project Tasks
              </button>
            </div>
          ) : (
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 transition-colors">
                <span className="flex items-center">
                  <span className="text-green-500 mr-2">&#10003;</span>
                  <span className="font-semibold">Google Drive folder created.</span>
                </span>
                <a href="#" className="text-blue-500 text-xs font-semibold hover:underline">Go to folder &#8594;</a>
              </li>
              <li className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 transition-colors">
                <span className="flex items-center">
                  <span className="text-green-500 mr-2">&#10003;</span>
                  <span className="font-semibold">Trello/Asana board populated with tasks.</span>
                </span>
                <a href="#" className="text-blue-500 text-xs font-semibold hover:underline">View board &#8594;</a>
              </li>
              <li className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 transition-colors">
                <span className="flex items-center">
                  <span className="text-green-500 mr-2">&#10003;</span>
                  <span className="font-semibold">Boilerplate contract and legal docs generated.</span>
                </span>
                <button onClick={() => setDemoStep('contract_view')} className="text-blue-500 text-xs font-semibold hover:underline">View contract &#8594;</button>
              </li>
            </ul>
          )}
        </div>
        {tasksCreated && (
          <div className="bg-white rounded-xl p-4 shadow-md">
            <h4 className="font-bold mb-2">Automated Client Communication</h4>
            {!onboardingComplete ? (
              <div className="flex flex-col items-center justify-center p-8">
                <p className="text-gray-500 text-sm mb-4">Onboard your client in one click, sending a welcome kit, project portal link, and the first invoice automatically.</p>
                <button
                  onClick={handleOnboard}
                  className="inline-flex justify-center py-2 px-4 border border-transparent rounded-full shadow-sm text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-all transform hover:scale-105"
                >
                  Automate Client Onboarding
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center p-8">
                <p className="text-sm text-gray-700 mb-4">
                  The client onboarding kit has been sent! You're ready to start collecting project assets.
                </p>
                <button
                  onClick={handleAssets}
                  className="w-full inline-flex justify-center py-2 px-4 border border-transparent rounded-full shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all transform hover:scale-105"
                >
                  Next Step: Collect Client Assets
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// --- Scene 6: Onboarding Screen ---
const OnboardingScreen = ({ setDemoStep, projectName, clientName, onboardingComplete }) => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">Onboarding Complete!</h2>
      <p className="text-gray-500 mb-8 text-center max-w-xl mx-auto">
        Your client onboarding and project kickoff kit have been automatically created and delivered. No manual work needed.
      </p>
      <ProgressTracker activeStep="onboarding" onboardingComplete={onboardingComplete} />
      <div className="bg-gray-50 p-6 rounded-2xl shadow-lg border border-gray-200 mb-8">
        <h3 className="text-2xl font-bold text-blue-600 mb-4">Client Kick-off Kit</h3>
        <ul className="space-y-4 text-gray-700">
          <li className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="text-green-500 mr-4">&#10003;</span>
            <span className="font-semibold">Personalized Project Portal Created</span>
          </li>
          <li className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="text-green-500 mr-4">&#10003;</span>
            <span className="font-semibold">Welcome Packet & Agenda Sent</span>
          </li>
          <li className="flex items-center p-4 bg-white rounded-xl shadow-sm">
            <span className="text-green-500 mr-4">&#10003;</span>
            <span className="font-semibold">First Invoice Drafted and Sent</span>
          </li>
        </ul>
      </div>
      <div className="flex justify-center mt-8">
        <button
          onClick={() => setDemoStep('assets_collection')}
          className="inline-flex justify-center py-3 px-6 border border-transparent rounded-full shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all transform hover:scale-105"
        >
          Proceed to Asset Collection
        </button>
      </div>
    </div>
  );
};

// --- Scene 7: Templated Asset & Content Collection ---
const AssetsCollectionScreen = ({ setDemoStep, simulateLoading }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (progress < 100) {
      const timer = setInterval(() => {
        setProgress(prev => Math.min(prev + 25, 100));
      }, 500);
      return () => clearInterval(timer);
    }
  }, [progress]);

  const handleComplete = () => {
    simulateLoading('drafting_email', 'Drafting professional email with ✨Gemini API...');
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={() => setDemoStep('dashboard')}
          className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-all"
        >
          ← Back to Dashboard
        </button>
        <div></div>
      </div>
      <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">Stop Chasing Content. Start Collecting.</h2>
      <p className="text-gray-500 mb-8 text-center max-w-xl mx-auto">
        Your client is automatically guided through the process of providing all the assets you need, with automated reminders.
      </p>
      <ProgressTracker activeStep="assets" />
      <div className="bg-gray-50 p-6 rounded-2xl shadow-lg border border-gray-200 mb-8">
        <h3 className="text-2xl font-bold text-orange-600 mb-4">Client Asset Checklist</h3>
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-300">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-gray-700">Website Copy (Home, About, Services)</span>
              <span className="text-sm text-gray-500">{progress >= 50 ? 'Complete' : 'Pending'}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div className={`bg-green-500 h-2.5 rounded-full`} style={{ width: `${Math.min(progress, 50) * 2}%` }}></div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-300">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-gray-700">High-Resolution Photos & Logos</span>
              <span className="text-sm text-gray-500">{progress >= 75 ? 'Complete' : 'Pending'}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div className={`bg-green-500 h-2.5 rounded-full`} style={{ width: `${Math.min(progress, 75) * 4/3}%` }}></div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-300">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-gray-700">E-commerce Product Details & Images</span>
              <span className="text-sm text-gray-500">{progress >= 100 ? 'Complete' : 'Pending'}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div className={`bg-green-500 h-2.5 rounded-full`} style={{ width: `${progress}%` }}></div>
            </div>
          </div>
        </div>
      </div>
      {progress === 100 && (
        <div className="flex justify-center mt-8">
          <button
            onClick={handleComplete}
            className="inline-flex justify-center py-3 px-6 border border-transparent rounded-full shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all transform hover:scale-105"
          >
            Mark Milestone Complete & Draft Email
          </button>
        </div>
      )}
    </div>
  );
};

// --- Scene 8: Email Drafting Screen with Gemini API ---
const EmailDraftingScreen = ({ setDemoStep, projectName, clientName }) => {
  const [draftedEmail, setDraftedEmail] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [copyMessage, setCopyMessage] = useState('');

  // Simulates a streaming response from the Gemini API
  useEffect(() => {
    const fullText = `
Subject: Project Update: Design Phase Complete

Hi ${clientName},

Just a quick update on the ${projectName} project. We've officially completed the design phase and the work is now in development.

Our team has been working hard to create a stunning visual experience that is both beautiful and highly functional. We're excited for you to see the progress. You can view all work and leave comments on our shared project portal.

We'll be in touch soon with the next major update, and please don't hesitate to reach out with any questions.

Best,
Your team at [Your Agency Name]
`;
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setDraftedEmail(fullText.substring(0, index));
        index++;
      } else {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 15);
    return () => clearInterval(interval);
  }, [projectName, clientName]);

  const handleCopyToClipboard = () => {
      // Use document.execCommand('copy') for better compatibility in iframes
      const textArea = document.createElement('textarea');
      textArea.value = draftedEmail;
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand('copy');
        setCopyMessage('Copied to clipboard!');
        setTimeout(() => setCopyMessage(''), 3000);
      } catch (err) {
        console.error('Failed to copy text: ', err);
      }
      document.body.removeChild(textArea);
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">✨ Drafting your email...</h2>
      <p className="text-gray-500 mb-8 text-center max-w-xl mx-auto">
        The Gemini API is generating a professional, context-aware email for your client based on the project status.
      </p>
      <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 mb-8">
        <h3 className="text-xl font-semibold mb-2">Generated Draft</h3>
        <pre className="whitespace-pre-wrap font-sans text-sm text-gray-700 bg-gray-100 p-4 rounded-xl border border-gray-300 min-h-[200px] overflow-auto">
          {draftedEmail}
          {isTyping && <span className="animate-pulse">_</span>}
        </pre>
      </div>
      {copyMessage && (
          <div className="text-center text-sm text-green-600 font-medium mb-4">{copyMessage}</div>
      )}
      <div className="flex justify-center space-x-4">
        <button
          onClick={handleCopyToClipboard}
          className="inline-flex justify-center py-3 px-6 border border-transparent rounded-full shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all transform hover:scale-105"
        >
          Copy to Clipboard
        </button>
        <button
          onClick={() => setDemoStep('upwork_outreach')}
          className="inline-flex justify-center py-3 px-6 border border-transparent rounded-full shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all transform hover:scale-105"
        >
          Draft Upwork Outreach
        </button>
      </div>
    </div>
  );
};

// --- New Scene 9: Upwork Outreach Drafting Screen ---
const UpworkOutreachScreen = ({ setDemoStep, projectName, clientName }) => {
  const [draftedMessage, setDraftedMessage] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [copyMessage, setCopyMessage] = useState('');

  // Simulates a streaming response from the Gemini API
  useEffect(() => {
    const fullText = `
Hello ${clientName},

Hope you're having a great week.

I noticed you're looking for assistance with a **${projectName}** project. My team has developed a specialized platform that streamlines this exact process, saving you time and money. We've successfully completed over 50 similar projects with a 5-star client satisfaction rating.

You can learn more and see our work here: [Your Agency Portfolio Link]

We can set up a brief call to discuss your needs and how we can deliver a high-quality solution for you.

Best,
[Your Name]
`;
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setDraftedMessage(fullText.substring(0, index));
        index++;
      } else {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 15);
    return () => clearInterval(interval);
  }, [projectName, clientName]);

  const handleCopyToClipboard = () => {
      const textArea = document.createElement('textarea');
      textArea.value = draftedMessage;
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand('copy');
        setCopyMessage('Copied to clipboard!');
        setTimeout(() => setCopyMessage(''), 3000);
      } catch (err) {
        console.error('Failed to copy text: ', err);
      }
      document.body.removeChild(textArea);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={() => setDemoStep('drafting_email')}
          className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-all"
        >
          ← Back to Email Drafting
        </button>
        <div></div>
      </div>
      <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">✨ Drafting your Upwork message...</h2>
      <p className="text-gray-500 mb-8 text-center max-w-xl mx-auto">
        The Gemini API is generating a tailored Upwork message, allowing you to quickly respond to new leads on freelancing platforms.
      </p>
      <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 mb-8">
        <h3 className="text-xl font-semibold mb-2">Generated Draft</h3>
        <pre className="whitespace-pre-wrap font-sans text-sm text-gray-700 bg-gray-100 p-4 rounded-xl border border-gray-300 min-h-[200px] overflow-auto">
          {draftedMessage}
          {isTyping && <span className="animate-pulse">_</span>}
        </pre>
      </div>
      {copyMessage && (
          <div className="text-center text-sm text-green-600 font-medium mb-4">{copyMessage}</div>
      )}
      <div className="flex justify-center space-x-4">
        <button
          onClick={handleCopyToClipboard}
          className="inline-flex justify-center py-3 px-6 border border-transparent rounded-full shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all transform hover:scale-105"
        >
          Copy to Clipboard
        </button>
        <button
          onClick={() => setDemoStep('dashboard')}
          className="inline-flex justify-center py-3 px-6 border border-transparent rounded-full shadow-sm text-blue-600 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all transform hover:scale-105"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

// --- Contract Screen ---
const ContractScreen = ({ setDemoStep, projectName, clientName }) => (
  <div>
    <div className="flex justify-between items-center mb-6">
      <button
        onClick={() => setDemoStep('dashboard')}
        className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-all"
      >
        ← Back to Dashboard
      </button>
      <div></div>
    </div>
    <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">Boilerplate Contract Generated!</h2>
    <p className="text-gray-500 mb-8 text-center max-w-xl mx-auto">
      Instantly generate and populate a legal-grade boilerplate contract based on your project details. This is fully customizable and ready for e-signature.
    </p>
    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200 mb-8 max-h-[500px] overflow-auto">
      <h3 className="text-2xl font-bold text-blue-600 mb-4">Service Agreement for {projectName}</h3>
      <p className="text-sm text-gray-500 italic mb-4">
        This Agreement is entered into by and between [Your Agency Name] ("Agency") and {clientName} ("Client") on this day, [Date].
      </p>
      <div className="space-y-4 text-gray-800 text-sm">
        <p>
          1. **Services.** The Agency agrees to provide the following services: development of a comprehensive **{projectName}** website, including the scope detailed in the proposal.
        </p>
        <p>
          2. **Payment.** The Client agrees to pay the Agency a total fee of $9,500, to be paid in installments according to the schedule below:
          <br /> - 50% due upon signing of this Agreement.
          <br /> - 50% due upon project completion and before launch.
        </p>
        <p>
          3. **Term.** This Agreement shall commence on [Start Date] and remain in effect until the completion of the project, unless terminated earlier as provided herein.
        </p>
        <p>
          4. **Confidentiality.** Both parties agree to maintain the confidentiality of all proprietary information shared during the course of this project.
        </p>
        <p>
          5. **Governing Law.** This Agreement shall be governed by and construed in accordance with the laws of [Your State/Country].
        </p>
      </div>
    </div>
    <div className="flex justify-center">
      <button
        onClick={() => setDemoStep('dashboard')}
        className="inline-flex justify-center py-3 px-6 border border-transparent rounded-full shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all transform hover:scale-105"
      >
        Back to Dashboard
      </button>
    </div>
  </div>
);

// --- Reusable Progress Tracker Component ---
const ProgressTracker = ({ activeStep, onboardingComplete }) => {
  const steps = ['proposal', 'dashboard', 'onboarding', 'assets', 'complete'];
  const stepLabels = {
    'proposal': 'Proposal Sent',
    'dashboard': 'Project Started',
    'onboarding': 'Onboarding Complete',
    'assets': 'Assets Collected',
    'complete': 'Launch & Handoff'
  };
  const activeIndex = steps.indexOf(activeStep);

  return (
    <div className="flex items-center justify-between mb-10 w-full relative">
      <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-300 transform -translate-y-1/2 rounded-full mx-6 md:mx-12"></div>
      {steps.map((step, index) => (
        <div key={step} className={`flex flex-col items-center z-10 transition-transform duration-300 ${index <= activeIndex ? 'scale-110' : 'scale-100'}`}>
          <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 ${index <= activeIndex ? 'bg-blue-600 text-white shadow-lg' : 'bg-gray-200'}`}>
            {index < activeIndex && (
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
            )}
            {index === activeIndex && (
              <div className="w-3 h-3 bg-white rounded-full"></div>
            )}
          </div>
          <span className={`mt-2 text-xs md:text-sm text-center transition-colors duration-300 ${index <= activeIndex ? 'font-semibold text-gray-800' : 'text-gray-500'}`}>
            {stepLabels[step]}
          </span>
        </div>
      ))}
    </div>
  );
};

// --- Reusable Loading Screen ---
const LoadingScreen = ({ loadingText }) => (
  <div className="flex flex-col items-center justify-center py-16">
    <div className="w-16 h-16 border-4 border-blue-500 border-dashed rounded-full animate-spin mb-6"></div>
    <p className="text-lg font-medium text-gray-600">
      {loadingText}
    </p>
  </div>
);

const CompleteScreen = ({ projectName, clientName }) => (
  <div className="text-center py-16">
    <h2 className="text-3xl font-bold text-gray-800 mb-4">Milestone Complete & Client Notified!</h2>
    <p className="text-gray-500 mb-8 max-w-xl mx-auto">
      You've completed a major project milestone. The system has automatically sent a branded, professional update to your client, freeing up your time and building trust.
    </p>
    <ProgressTracker activeStep="complete" />
    <div className="bg-gray-50 p-6 rounded-2xl shadow-inner border border-gray-200">
      <h3 className="text-xl font-semibold mb-2">Your automated email template:</h3>
      <div className="text-left bg-white p-4 rounded-lg shadow-sm text-sm italic text-gray-600 border border-gray-300">
        <p>Subject: Project Update: Design Phase Complete</p>
        <p>Hi {clientName},</p>
        <p>Just a quick update on the {projectName} project. We've officially completed the design phase and the work is now in development. You can view all progress and leave comments on our shared project portal. We'll be in touch soon with the next major update.</p>
        <p>Best,</p>
        <p>Your team at [Your Agency Name]</p>
      </div>
    </div>
  </div>
);

export default App;
