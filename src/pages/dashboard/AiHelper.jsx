import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';

const AiHelper = () => {
    const { user, userData } = useAuth();
    const firstName = user?.displayName ? user.displayName.split(' ')[0] : 'Student';
    const avatarSeed = user?.displayName?.replace(/\s/g, '') || 'StudentName';
    const course = userData?.onboarding?.course || '';

    const [messageInput, setMessageInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);
    
    // Initial greeting message
    const [messages, setMessages] = useState([
        {
            role: 'ai',
            content: `I've analyzed your profile, ${firstName}. ${course ? `As a ${course} student, ` : ''}What career goals or technical skills would you like to focus on today?`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
    ]);

    // Auto-scroll to bottom of messages
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    const handleSendMessage = async (customMessage = null) => {
        const textToSend = customMessage || messageInput;
        if (!textToSend.trim()) return;

        // Add user message to UI immediately
        const userMsg = {
            role: 'user',
            content: textToSend,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        
        setMessages(prev => [...prev, userMsg]);
        if (!customMessage) setMessageInput('');
        setIsTyping(true);

        // Mock AI delay to simulate typing
        setTimeout(() => {
            let responseText = `That's an interesting point, ${firstName}! Since I'm currently running in demo mode without API keys, I can only provide this generic response. But normally, I'd give you tailored career advice!`;
            
            const lowerText = textToSend.toLowerCase();
            if (lowerText.includes('resume')) {
                responseText = "For your resume, I'd highly recommend quantifying your impact (e.g., 'increased performance by 20%'). Also, ensure you feature your strongest projects and keep it strictly to one page if you have less than 10 years of experience.";
            } else if (lowerText.includes('roadmap')) {
                responseText = `Based on your goal, I suggest focusing on advanced concepts in your primary language, mastering Git, and building at least one full-stack project using a modern framework like React or Next.js.`;
            } else if (lowerText.includes('interview')) {
                responseText = "Sure, let's practice! Tell me about a time you had to overcome a significant technical challenge in a project. How did you approach it?";
            }

            // Add AI response to UI
            setMessages(prev => [...prev, {
                role: 'ai',
                content: responseText,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }]);
            
            setIsTyping(false);
        }, 1500);
    };

    const handleActionChip = (action) => {
        const prompts = {
            'Fix Resume': "Can you give me 3 quick tips to improve my resume for software engineering roles?",
            'Update Roadmap': "I want to update my learning roadmap. What are the most important skills right now?",
            'Mock Interview': "Let's do a quick mock interview. Ask me one behavioral question."
        };
        handleSendMessage(prompts[action]);
    };

    return (
        <div className="flex flex-col xl:flex-row h-[calc(100vh-140px)] gap-6 overflow-hidden">
            {/* Left Panel: Recent Mentorship */}
            <div className="w-full xl:w-[280px] shrink-0 flex flex-col gap-6 bg-white rounded-3xl p-6 border border-gray-100 shadow-sm overflow-y-auto hidden lg:flex">
                <button className="h-12 w-full rounded-xl border border-gray-200 hover:border-primary/50 text-gray-700 font-bold flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors shadow-sm">
                    <span className="material-symbols-outlined text-[20px]">add</span>
                    New Mentorship
                </button>

                <div>
                    <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-4 px-2">Recent Mentorship</h3>
                    <div className="space-y-2">
                        <button className="w-full flex items-center gap-3 px-4 py-3 bg-white border border-primary/20 text-primary rounded-2xl shadow-sm transition-all shadow-primary/5 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors"></div>
                            <span className="material-symbols-outlined text-[20px] relative z-10">route</span>
                            <span className="text-sm font-bold relative z-10">Career Path Update</span>
                        </button>
                        <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 rounded-2xl hover:bg-gray-50 transition-all font-medium">
                            <span className="material-symbols-outlined text-[20px] text-gray-400">description</span>
                            <span className="text-sm">Resume Feedback</span>
                        </button>
                        <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 rounded-2xl hover:bg-gray-50 transition-all font-medium">
                            <span className="material-symbols-outlined text-[20px] text-gray-400">work</span>
                            <span className="text-sm">Internship Search</span>
                        </button>
                    </div>
                </div>

                <div className="mt-auto">
                    <button className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:text-gray-900 w-full rounded-2xl transition-colors font-medium">
                        <span className="material-symbols-outlined text-[20px]">help</span>
                        <span className="text-sm">Help Center</span>
                    </button>
                </div>
            </div>

            {/* Middle Panel: Chat Interface */}
            <div className="flex-1 flex flex-col bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden relative">
                {/* Chat Header */}
                <div className="h-16 border-b border-gray-100 flex items-center px-6 justify-between shrink-0 bg-white/80 backdrop-blur-sm z-10">
                    <div className="flex items-center gap-3">
                        <div className="size-8 rounded-full bg-gray-100 border border-gray-200 overflow-hidden shrink-0">
                            <img src={`https://api.dicebear.com/7.x/bottts/svg?seed=CareerAI`} alt="AI" className="w-full h-full object-cover scale-110" />
                        </div>
                        <h2 className="font-bold text-gray-900">Ready to level up, {firstName}?</h2>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                        <button className="p-2 hover:bg-gray-50 hover:text-gray-600 rounded-lg transition-colors">
                            <span className="material-symbols-outlined text-[20px]">search</span>
                        </button>
                        <button className="p-2 hover:bg-gray-50 hover:text-gray-600 rounded-lg transition-colors">
                            <span className="material-symbols-outlined text-[20px]">notifications</span>
                        </button>
                    </div>
                </div>

                {/* Chat Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-8 scroll-smooth">
                    {messages.map((msg, idx) => (
                        <div key={idx} className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}>
                            {/* Avatar */}
                            {msg.role === 'ai' ? (
                                <div className="size-8 rounded-full bg-primary flex items-center justify-center shrink-0 shadow-sm shadow-primary/20 text-white font-bold text-xs">
                                    AH
                                </div>
                            ) : (
                                <div className="size-8 rounded-full border border-gray-200 shrink-0 overflow-hidden ring-2 ring-white">
                                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${avatarSeed}&backgroundColor=ffdfbf`} alt="You" className="w-full h-full object-cover" />
                                </div>
                            )}
                            
                            {/* Message Bubble */}
                            <div className={`space-y-1 ${msg.role === 'user' ? 'min-w-[50%]' : ''}`}>
                                <div className={`p-4 rounded-2xl leading-relaxed max-w-prose whitespace-pre-wrap ${
                                    msg.role === 'ai' 
                                        ? 'bg-gray-50 text-gray-700 rounded-tl-sm border border-gray-100' 
                                        : 'bg-primary text-white rounded-tr-sm shadow-md shadow-primary/20'
                                }`}>
                                    {msg.content}
                                </div>
                                <p className={`text-[10px] text-gray-400 font-medium uppercase tracking-wide pt-1 ${
                                    msg.role === 'user' ? 'text-right pr-1' : 'pl-1'
                                }`}>
                                    {msg.timestamp}
                                </p>
                            </div>
                        </div>
                    ))}

                    {/* AI Typing Indicator */}
                    {isTyping && (
                        <div className="flex gap-4 max-w-[85%]">
                            <div className="size-8 rounded-full bg-primary flex items-center justify-center shrink-0 shadow-sm shadow-primary/20 text-white font-bold text-xs">
                                AH
                            </div>
                            <div className="bg-gray-50 p-4 rounded-2xl rounded-tl-sm border border-gray-100 flex items-center gap-1.5 w-fit">
                                <div className="size-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                <div className="size-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                <div className="size-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 border-t border-gray-100 bg-white">
                    <div className="flex gap-2 mb-3 px-2 overflow-x-auto pb-1 no-scrollbar shrink-0">
                        <button onClick={() => handleActionChip('Fix Resume')} className="whitespace-nowrap flex items-center gap-2 px-3 py-1.5 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-lg text-xs font-semibold border border-gray-200 transition-colors">
                            <span className="material-symbols-outlined text-[14px]">edit_document</span>
                            Fix Resume
                        </button>
                        <button onClick={() => handleActionChip('Update Roadmap')} className="whitespace-nowrap flex items-center gap-2 px-3 py-1.5 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-lg text-xs font-semibold border border-gray-200 transition-colors">
                            <span className="material-symbols-outlined text-[14px]">alt_route</span>
                            Update Roadmap
                        </button>
                        <button onClick={() => handleActionChip('Mock Interview')} className="whitespace-nowrap flex items-center gap-2 px-3 py-1.5 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-lg text-xs font-semibold border border-gray-200 transition-colors">
                            <span className="material-symbols-outlined text-[14px]">computer</span>
                            Mock Interview
                        </button>
                    </div>
                    <div className="relative flex items-center">
                        <button className="absolute left-3 p-1.5 text-gray-400 hover:text-gray-600 transition-colors rounded-lg bg-gray-50 border border-gray-200 hover:bg-gray-100">
                            <span className="material-symbols-outlined text-[18px]">attachment</span>
                        </button>
                        <input
                            type="text"
                            value={messageInput}
                            onChange={(e) => setMessageInput(e.target.value)}
                            placeholder={`Ask anything to your career mentor, ${firstName}...`}
                            className="w-full h-14 bg-gray-50 border border-gray-200 rounded-2xl pl-12 pr-16 text-gray-900 text-sm font-medium placeholder:text-gray-400 outline-none focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all disabled:opacity-50"
                            disabled={isTyping}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && messageInput.trim() && !isTyping) {
                                    handleSendMessage(null);
                                }
                            }}
                        />
                        <button 
                            className={`absolute right-2 p-2 rounded-xl transition-all flex items-center justify-center ${
                                messageInput.trim() && !isTyping
                                    ? 'bg-primary text-white shadow-md shadow-primary/20 hover:scale-[1.05] hover:bg-indigo-600 hover:shadow-primary/30' 
                                    : 'bg-primary/50 text-white cursor-not-allowed'
                            }`}
                            disabled={isTyping || !messageInput.trim()}
                            onClick={() => handleSendMessage(null)}
                        >
                            <span className="material-symbols-outlined text-[20px]">send</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Right Panel: Insights & Progress */}
            <div className="w-full xl:w-[320px] shrink-0 flex flex-col gap-6 overflow-y-auto hidden lg:flex rounded-3xl pb-4">
                <div className="flex items-center justify-between pb-2 h-8">
                    <h2 className="font-bold tracking-tight text-gray-900 text-lg relative z-10 bg-white/50 backdrop-blur-md px-1 rounded-sm w-fit inline-block leading-none -ml-1">Insights & Progress</h2>
                </div>

                {/* Daily Goals */}
                <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/30 to-indigo-400/30"></div>
                    <div className="flex items-center justify-between mb-4 mt-2">
                        <h3 className="font-bold text-gray-900 text-sm">Daily Goals</h3>
                        <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">2/3 Done</span>
                    </div>
                    <div className="space-y-3">
                        <div className="flex items-start gap-3 opacity-50">
                            <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">check_circle</span>
                            <span className="text-sm font-medium text-gray-600 line-through">Complete 1 LeetCode challenge</span>
                        </div>
                        <div className="flex items-start gap-3 opacity-50">
                            <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">check_circle</span>
                            <span className="text-sm font-medium text-gray-600 line-through">Review AWS Lambda Docs</span>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="size-4.5 rounded-full border-2 border-gray-300 mt-0.5 relative shrink-0"></div>
                            <span className="text-sm font-medium text-gray-900">Update LinkedIn Experience</span>
                        </div>
                    </div>
                </div>

                {/* Weekly Activity */}
                <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-gray-900 text-sm">Weekly Activity</h3>
                        <span className="text-green-500 font-bold text-xs flex items-center gap-1">
                            <span className="material-symbols-outlined text-[14px]">trending_up</span>
                            15% more
                        </span>
                    </div>
                    <div className="h-28 flex items-end justify-between gap-2 px-2">
                        {/* Mock Chart Bars */}
                        <div className="w-full bg-gray-100 rounded-t-sm h-[30%]"></div>
                        <div className="w-full bg-gray-100 rounded-t-sm h-[45%] hover:bg-primary/20 hover:-translate-y-1 transition-all"></div>
                        <div className="w-full bg-primary rounded-t-sm h-[80%] shadow-[0_0_15px_rgba(37,19,236,0.3)] hover:-translate-y-1 transition-transform relative group">
                            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] font-bold py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Study 4h</div>
                        </div>
                        <div className="w-full bg-gray-100 rounded-t-sm h-[30%]"></div>
                        <div className="w-full bg-indigo-400 rounded-t-sm h-[60%] hover:-translate-y-1 transition-all"></div>
                        <div className="w-full bg-gray-100 rounded-t-sm h-[25%]"></div>
                        <div className="w-full bg-gray-100 rounded-t-sm h-[40%] hover:bg-primary/20 hover:-translate-y-1 transition-all"></div>
                    </div>
                </div>

                {/* WhatsApp Sync */}
                <div className="bg-gradient-to-br from-primary to-indigo-600 p-1 rounded-3xl shadow-lg shadow-primary/20 overflow-hidden relative">
                    <div className="absolute top-0 right-0 p-4 opacity-20">
                        <span className="material-symbols-outlined text-white text-[100px] absolute -top-8 -right-8 rotate-12">forum</span>
                    </div>
                    
                    <div className="bg-primary/10 backdrop-blur-md rounded-[20px] p-5 h-full relative z-10 border border-white/10">
                        <div className="flex items-center gap-2 text-white mb-6">
                            <span className="material-symbols-outlined">sync</span>
                            <h3 className="font-bold">WhatsApp Sync</h3>
                        </div>
                        
                        <div className="bg-white/10 rounded-xl p-3 mb-6 border border-white/10 backdrop-blur-sm">
                            <p className="text-[10px] text-white/70 font-bold uppercase tracking-wider mb-1">Preview: Morning Briefing</p>
                            <p className="text-white text-xs italic font-medium leading-relaxed">
                                "Good morning {firstName}! Today's goal: Review React Native Performance tips. Ready?"
                            </p>
                        </div>
                        
                        <button className="w-full py-3 bg-white text-primary font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all text-sm">
                            Sync WhatsApp
                        </button>
                    </div>
                </div>

                {/* Quote */}
                <div className="mt-auto pt-4 flex flex-col items-center justify-center text-center pb-2">
                    <p className="text-gray-400 text-xs italic opacity-80 max-w-[200px]">
                        "The best way to predict the future is to create it."
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AiHelper;
