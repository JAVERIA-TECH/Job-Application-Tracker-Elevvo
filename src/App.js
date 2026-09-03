import React from 'react';
import { useState, useEffect, useRef, createContext, useContext } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
const AppContext = createContext();
const Modal = ({ children }) => {
    const { setView, setSelectedJob } = useContext(AppContext);
    const modalBg = 'bg-zinc-800';
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 p-4"
            onClick={() => { setView('dashboard'); setSelectedJob(null); }}
        >
            <motion.div
                initial={{ scale: 0.9, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 50 }}
                className={`${modalBg} p-8 rounded-2xl shadow-2xl max-w-2xl w-full relative`}
                onClick={e => e.stopPropagation()}
            >
                <button
                    onClick={() => { setView('dashboard'); setSelectedJob(null); }}
                    className="absolute top-4 right-4 text-white hover:text-red-500 transition-colors"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                </button>
                {children}
            </motion.div>
        </motion.div>
    );
};

const Sidebar = () => {
    const { setView, exportData, importData, view, theme, setTheme } = useContext(AppContext);
    const fileInputRef = useRef(null);

    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };
    const setIndependenceTheme = () => {
        setTheme('independence');
    };
    const getThemeIcon = () => {
        switch (theme) {
            case 'light':
                return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M4.93 4.93l1.41 1.41"/><path d="M17.66 17.66l1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="M4.93 19.07l1.41-1.41"/><path d="M17.66 6.34l1.41-1.41"/></svg>;
            case 'dark':
                return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-moon"><path d="M12 3a6.364 6.364 0 0 0 9 9 3.5 3.5 0 1 1-3.5 3.5M19 19V5a7 7 0 1 0 0 14"/></svg>;
            case 'independence':
                return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-flag-triangle-right"><path d="M7 22V2L18 7l-11 5"/></svg>;
            default:
                return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sun-moon"><path d="M12 8a2.5 2.5 0 0 0 2.5 2.5a2.5 2.5 0 0 0 0-5a2.5 2.5 0 0 0-2.5 2.5z"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="m4.93 19.07 1.41-1.41"/><path d="m17.66 6.34 1.41-1.41"/><path d="M19 12a7 7 0 0 1-7 7"/></svg>;
        }
    };   
    const sidebarBg = theme === 'light' ? 'bg-amber-50' : theme === 'dark' ? 'bg-zinc-900' : 'bg-gradient-to-t from-green-600 to-green-800';
    const textColor = theme === 'light' ? 'text-zinc-800' : theme === 'dark' ? 'text-gray-100' : 'text-white';
    const buttonHoverBg = theme === 'light' ? 'hover:bg-amber-100' : theme === 'dark' ? 'hover:bg-zinc-800' : 'hover:bg-green-700';
    const buttonActiveBg = theme === 'light' ? 'bg-amber-200' : theme === 'dark' ? 'bg-yellow-400' : 'bg-white';
    const buttonActiveText = theme === 'light' ? 'text-zinc-900' : theme === 'dark' ? 'text-zinc-900' : 'text-green-800';
    const h1Color = theme === 'light' ? 'text-zinc-900' : 'text-white';
    const logoColor = theme === 'light' ? 'text-amber-500' : theme === 'dark' ? 'text-yellow-400' : 'text-white';
    const logoBorder = theme === 'light' ? 'border-amber-500' : theme === 'dark' ? 'border-yellow-400' : 'border-white';
    const activeIconColor = theme === 'light' ? 'text-zinc-900' : theme === 'dark' ? 'text-zinc-900' : 'text-green-800';
    const renderLink = (linkView, icon, text) => (
        <button
            onClick={() => setView(linkView)}
            className={`flex items-center gap-4 px-4 py-3 rounded-lg text-lg font-semibold transition-all duration-300 transform ${buttonHoverBg} ${view === linkView ? buttonActiveBg : ''} ${view === linkView ? buttonActiveText : textColor}
            ${theme === 'light' && view === linkView ? 'shadow-md shadow-amber-300' : ''}
            ${theme === 'independence' && view === linkView ? 'bg-white text-green-800 shadow-md' : ''} `}
        >
            {React.cloneElement(icon, { className: `${view === linkView ? activeIconColor : textColor} transition-colors` })}
            {text}
        </button>
    );
    return (
        <aside className={`${sidebarBg} p-6 md:p-8 flex flex-col gap-4 shadow-xl md:w-64 flex-shrink-0 transition-colors duration-500`}>
            <div className="flex items-center gap-4 mb-6">
                <div className={`p-2 rounded-xl border-4 ${logoBorder}`}>
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${logoColor}`}>
                        <path d="M5 5C5 3.89543 5.89543 3 7 3H17C18.1046 3 19 3.89543 19 5V19C19 20.1046 18.1046 21 17 21H7C5.89543 21 5 20.1046 5 19V5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M10 13H14V17H10V13Z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M7 8H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                </div>
                <h1 className={`text-3xl font-extrabold ${h1Color}`}>Job Tracker</h1>
            </div>
            {renderLink('dashboard', <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-layout-dashboard"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>, 'Dashboard')}
            {renderLink('add', <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus"><path d="M5 12h14"/><path d="M12 5v14"/></svg>, 'Add Job')}
            <div className="flex-1"></div>
            <button
                onClick={exportData}
                className={`flex items-center gap-4 px-4 py-3 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:bg-fuchsia-500 hover:text-white focus:outline-none focus:ring-2 focus:ring-fuchsia-500 ${textColor}`}
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-file-down"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.414A2 2 0 0 0 18.414 6H16a2 2 0 0 1-2-2V2Z"/><path d="M12 18V12"/><path d="m9 15 3 3 3-3"/></svg>
                Export Data
            </button>
            <div className={`flex items-center gap-4 px-4 py-3 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:bg-yellow-300 hover:text-zinc-800 focus:outline-none focus:ring-2 focus:ring-yellow-300 cursor-pointer ${textColor}`}>
                <label htmlFor="file-upload" className="flex items-center gap-4 cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-file-up"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.414A2 2 0 0 0 18.414 6H16a2 2 0 0 1-2-2V2Z"/><path d="M12 12V8"/><path d="m9 11 3-3 3 3"/></svg>
                    Import Data
                </label>
                <input
                    id="file-upload"
                    type="file"
                    accept=".json"
                    ref={fileInputRef}
                    onChange={importData}
                    className="hidden"
                />
            </div>
            <div className="flex justify-between items-center mt-4 p-2 rounded-full border border-gray-700">
                <button
                    onClick={toggleTheme}
                    className={`p-2 rounded-full ${theme === 'dark' ? 'bg-zinc-700' : theme === 'light' ? 'bg-amber-300' : 'bg-transparent'} ${theme === 'independence' ? 'text-white' : ''} transition-all duration-300`}
                >
                    {getThemeIcon()}
                </button>
                <button
                    onClick={setIndependenceTheme}
                    className={`p-2 rounded-full ${theme === 'independence' ? 'bg-white text-green-800' : 'bg-transparent text-gray-400 hover:bg-zinc-700'} transition-all duration-300`}
                >
                    <span className="font-bold text-sm">PK</span>
                </button>
            </div>
        </aside>
    );
};
const Dashboard = () => {
    const { paginatedJobs, setSelectedJob, setView, page, setPage, totalPages, searchTerm, setSearchTerm, theme } = useContext(AppContext);
    const getStatusColor = (status) => {
        if (theme === 'light') {
            switch (status) {
                case 'Applied': return 'bg-amber-500 text-white';
                case 'Interviewing': return 'bg-yellow-300 text-zinc-900';
                case 'Offer': return 'bg-green-300 text-zinc-900';
                case 'Rejected': return 'bg-fuchsia-500 text-white';
                default: return 'bg-gray-400 text-white';
            }
        }
        switch (status) {
            case 'Applied': return theme === 'independence' ? 'bg-white text-green-700' : 'bg-amber-500 text-white';
            case 'Interviewing': return theme === 'independence' ? 'bg-gray-200 text-green-700' : 'bg-yellow-300 text-zinc-800';
            case 'Offer': return theme === 'independence' ? 'bg-green-300 text-green-800' : 'bg-green-300 text-zinc-800';
            case 'Rejected': return theme === 'independence' ? 'bg-red-400 text-white' : 'bg-fuchsia-500 text-white';
            default: return 'bg-gray-400 text-white';
        }
    };
    const handleRowClick = (job) => {
        setSelectedJob(job);
        setView('details');
    };
    const cardBg = theme === 'light' ? 'bg-white' : theme === 'dark' ? 'bg-zinc-800' : 'bg-green-900 bg-opacity-70';
    const cardText = theme === 'light' ? 'text-zinc-900' : theme === 'dark' ? 'text-white' : 'text-white';
    const inputBg = theme === 'light' ? 'bg-white' : theme === 'dark' ? 'bg-zinc-800' : 'bg-green-800';
    const inputBorder = theme === 'light' ? 'border-gray-200' : theme === 'dark' ? 'border-zinc-700' : 'border-green-600';
    const inputFocus = theme === 'light' ? 'focus:border-amber-500' : theme === 'dark' ? 'focus:border-yellow-300' : 'focus:border-white';
    const cardHover = theme === 'independence' ? 'hover:scale-105 hover:shadow-green-900' : 'hover:scale-105 hover:shadow-2xl';
    const secondaryText = theme === 'light' ? 'text-gray-500' : 'text-gray-400';
    const cardShadow = theme === 'light' ? 'shadow-lg' : 'shadow-none';
    const headingColor = theme === 'light' ? 'text-zinc-900' : 'text-white';
    return (
        <div className="flex flex-col gap-6">
            <h2 className={`text-4xl font-extrabold mb-8 ${headingColor}`}>Your Applications</h2>
            <div className="flex items-center gap-4 mb-4">
                <div className="relative flex-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`lucide lucide-search absolute left-4 top-1/2 -translate-y-1/2 ${theme === 'light' ? 'text-gray-400' : 'text-gray-400'}`}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                    <input
                        type="text"
                        placeholder="Search by company or job title..."
                        value={searchTerm}
                        onChange={(e) => {
                            setSearchTerm(e.target.value);
                            setPage(1);
                        }}
                        className={`w-full p-4 pl-12 rounded-lg ${inputBg} ${cardText} ${inputBorder} ${inputFocus} transition-colors`}
                    />
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence>
                    {paginatedJobs.length > 0 ? (
                        paginatedJobs.map(job => (
                            <motion.div
                                key={job.id}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                onClick={() => handleRowClick(job)}
                                className={`relative p-6 ${cardBg} rounded-xl ${cardShadow} cursor-pointer transform transition-all duration-300 ${cardHover}
                                    ${theme === 'independence' && 'shimmer-effect-white border-4 border-white'}`}
                            >
                                <div className={`absolute top-4 right-4 text-xs font-semibold px-3 py-1 rounded-full ${getStatusColor(job.status)} shadow-md`}>
                                    {job.status}
                                </div>
                                <h3 className={`text-2xl font-bold mb-2 ${cardText}`}>{job.company}</h3>
                                <p className={`text-lg mb-1 ${secondaryText}`}>{job.title}</p>
                                <p className={`text-sm ${secondaryText}`}>Applied on: {job.date}</p>
                            </motion.div>
                        ))
                    ) : (
                        <p className="text-xl text-gray-400 col-span-full">No applications found. Add a new one!</p>
                    )}
                </AnimatePresence>
            </div>
            {totalPages > 1 && (
                <div className="flex justify-center items-center gap-4 mt-8">
                    <button
                        onClick={() => setPage(page - 1)}
                        disabled={page === 1}
                        className={`px-4 py-2 rounded-lg ${inputBg} ${cardText} font-semibold disabled:opacity-50 transition duration-300 hover:bg-yellow-300 hover:text-zinc-900`}
                    >
                        Previous
                    </button>
                    <span className={`${cardText} font-bold`}>
                        Page {page} of {totalPages}
                    </span>
                    <button
                        onClick={() => setPage(page + 1)}
                        disabled={page === totalPages}
                        className={`px-4 py-2 rounded-lg ${inputBg} ${cardText} font-semibold disabled:opacity-50 transition duration-300 hover:bg-yellow-300 hover:text-zinc-900`}
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    );
};

const JobForm = ({ isEdit = false }) => {
    const { addJob, updateJob, setView, selectedJob, theme } = useContext(AppContext);
    const initialFormState = isEdit && selectedJob ? selectedJob : { company: '', title: '', status: 'Applied', date: '', notes: '' };
    const [formState, setFormState] = useState(initialFormState);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormState({ ...formState, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isEdit) {
            updateJob(formState);
            setView('dashboard');
        } else {
            addJob(formState);
            setView('dashboard');
        }
    };

    const formBg = theme === 'light' ? 'bg-white' : theme === 'dark' ? 'bg-zinc-800' : 'bg-green-800';
    const formText = theme === 'light' ? 'text-zinc-900' : theme === 'dark' ? 'text-white' : 'text-white';
    const labelText = theme === 'light' ? 'text-gray-600' : theme === 'dark' ? 'text-gray-300' : 'text-green-200';
    const inputBg = theme === 'light' ? 'bg-gray-100' : theme === 'dark' ? 'bg-zinc-700' : 'bg-green-900';
    const inputBorderFocus = theme === 'light' ? 'focus:border-amber-500' : theme === 'dark' ? 'focus:border-yellow-300' : 'focus:border-white';
    const saveButtonClass = theme === 'light' ? 'bg-green-500 text-white hover:bg-green-600' : 'bg-green-300 text-zinc-900';
    const cancelButtonClass = theme === 'light' ? 'bg-fuchsia-600 text-white hover:bg-fuchsia-700' : 'bg-fuchsia-500 text-white';

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className={`${formBg} p-8 rounded-2xl shadow-2xl max-w-2xl mx-auto transition-all duration-300`}
        >
            <h2 className={`text-3xl font-extrabold mb-8 ${formText}`}>
                {isEdit ? 'Edit Application' : 'Add New Application'}
            </h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div>
                    <label className={`block text-lg font-semibold mb-2 ${labelText}`}>Company Name</label>
                    <input
                        type="text"
                        name="company"
                        value={formState.company}
                        onChange={handleChange}
                        required
                        className={`w-full p-4 rounded-lg ${inputBg} ${formText} border border-transparent ${inputBorderFocus} focus:ring-1 focus:ring-yellow-300 transition-colors`}
                    />
                </div>
                <div>
                    <label className={`block text-lg font-semibold mb-2 ${labelText}`}>Job Title</label>
                    <input
                        type="text"
                        name="title"
                        value={formState.title}
                        onChange={handleChange}
                        required
                        className={`w-full p-4 rounded-lg ${inputBg} ${formText} border border-transparent ${inputBorderFocus} focus:ring-1 focus:ring-yellow-300 transition-colors`}
                    />
                </div>
                <div>
                    <label className={`block text-lg font-semibold mb-2 ${labelText}`}>Status</label>
                    <select
                        name="status"
                        value={formState.status}
                        onChange={handleChange}
                        className={`w-full p-4 rounded-lg ${inputBg} ${formText} border border-transparent ${inputBorderFocus} focus:ring-1 focus:ring-yellow-300 transition-colors appearance-none`}
                    >
                        <option value="Applied">Applied</option>
                        <option value="Interviewing">Interviewing</option>
                        <option value="Offer">Offer</option>
                        <option value="Rejected">Rejected</option>
                    </select>
                </div>
                <div>
                    <label className={`block text-lg font-semibold mb-2 ${labelText}`}>Application Date</label>
                    <input
                        type="date"
                        name="date"
                        value={formState.date}
                        onChange={handleChange}
                        required
                        className={`w-full p-4 rounded-lg ${inputBg} ${formText} border border-transparent ${inputBorderFocus} focus:ring-1 focus:ring-yellow-300 transition-colors`}
                    />
                </div>
                <div>
                    <label className={`block text-lg font-semibold mb-2 ${labelText}`}>Notes</label>
                    <textarea
                        name="notes"
                        value={formState.notes}
                        onChange={handleChange}
                        className={`w-full p-4 rounded-lg ${inputBg} ${formText} border border-transparent ${inputBorderFocus} focus:ring-1 focus:ring-yellow-300 transition-colors h-32 resize-none`}
                    ></textarea>
                </div>
                <div className="flex gap-4">
                    <button
                        type="submit"
                        className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-lg ${saveButtonClass} font-bold text-lg transition-all duration-300 hover:scale-105`}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-save"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
                        {isEdit ? 'Save Changes' : 'Add Application'}
                    </button>
                    <button
                        type="button"
                        onClick={() => setView('dashboard')}
                        className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-lg ${cancelButtonClass} font-bold text-lg transition-all duration-300 hover:scale-105`}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                        Cancel
                    </button>
                </div>
            </form>
        </motion.div>
    );
};

const JobDetails = () => {
    const { selectedJob, setView, deleteJob, setSelectedJob, theme } = useContext(AppContext);
    const [isEditing, setIsEditing] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);

    if (!selectedJob) {
        return <p className="text-xl text-gray-400">Job not found.</p>;
    }

    const handleDelete = () => {
        deleteJob(selectedJob.id);
        setView('dashboard');
        setSelectedJob(null);
    };

    if (isEditing) {
        return <JobForm isEdit={true} />;
    }

    const getStatusColors = (status) => {
        if (theme === 'light') {
            switch (status) {
                case 'Applied': return 'bg-amber-500 text-white';
                case 'Interviewing': return 'bg-yellow-300 text-zinc-900';
                case 'Offer': return 'bg-green-300 text-zinc-900';
                case 'Rejected': return 'bg-fuchsia-500 text-white';
                default: return 'bg-gray-400 text-white';
            }
        }

        switch (status) {
            case 'Applied': return theme === 'independence' ? 'bg-white text-green-700' : 'bg-amber-500 text-white';
            case 'Interviewing': return theme === 'independence' ? 'bg-gray-200 text-green-700' : 'bg-yellow-300 text-zinc-800';
            case 'Offer': return theme === 'independence' ? 'bg-green-300 text-green-800' : 'bg-green-300 text-zinc-800';
            case 'Rejected': return theme === 'independence' ? 'bg-red-400 text-white' : 'bg-fuchsia-500 text-white';
            default: return 'bg-gray-400 text-white';
        }
    };
    
    const detailsBg = theme === 'light' ? 'bg-white' : theme === 'dark' ? 'bg-zinc-800' : 'bg-green-800';
    const titleText = theme === 'light' ? 'text-zinc-900' : theme === 'dark' ? 'text-white' : 'text-white';
    const subtitleText = theme === 'light' ? 'text-gray-700' : theme === 'dark' ? 'text-gray-300' : 'text-green-100';
    const labelText = theme === 'light' ? 'text-zinc-900' : theme === 'dark' ? 'text-gray-200' : 'text-green-200';
    const contentBg = theme === 'light' ? 'bg-gray-100' : theme === 'dark' ? 'bg-zinc-700' : 'bg-green-900';
    const contentText = theme === 'light' ? 'text-zinc-800' : theme === 'dark' ? 'text-gray-200' : 'text-white';
    const detailsShadow = theme === 'light' ? 'shadow-lg' : 'shadow-none';

    return (
        <React.Fragment>
            <div className={`p-8 rounded-2xl ${detailsShadow} transition-all duration-300 ${detailsBg}`}>
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h2 className={`text-4xl font-extrabold mb-2 ${titleText}`}>{selectedJob.company}</h2>
                        <p className={`text-2xl ${subtitleText}`}>{selectedJob.title}</p>
                    </div>
                    <div className={`px-4 py-2 rounded-full text-lg font-bold shadow-md ${getStatusColors(selectedJob.status)}`}>
                        {selectedJob.status}
                    </div>
                </div>
                <div className="flex flex-col gap-4 text-lg">
                    <p className={subtitleText}><span className={`font-semibold ${labelText}`}>Date Applied:</span> {selectedJob.date}</p>
                    <p className={subtitleText}>
                        <span className={`font-semibold ${labelText}`}>Notes:</span> <br />
                        <span className={`block mt-2 p-4 rounded-lg ${contentBg} ${contentText}`}>{selectedJob.notes}</span>
                    </p>
                </div>
                <div className="flex gap-4 mt-8">
                    <button
                        onClick={() => setIsEditing(true)}
                        className="flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-yellow-300 text-zinc-900 font-bold text-lg transition-all duration-300 hover:scale-105"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-edit"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                        Edit
                    </button>
                    <button
                        onClick={() => setShowConfirmModal(true)}
                        className="flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-fuchsia-500 text-white font-bold text-lg transition-all duration-300 hover:scale-105"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trash-2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
                        Delete
                    </button>
                </div>
            </div>
            {showConfirmModal && (
                <ConfirmModal
                    onConfirm={handleDelete}
                    onCancel={() => setShowConfirmModal(false)}
                    message={`Are you sure you want to delete the application for ${selectedJob.company}? This cannot be undone.`}
                />
            )}
        </React.Fragment>
    );
};
const ConfirmModal = ({ onConfirm, onCancel, message }) => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 p-4">
            <div className="bg-zinc-800 p-8 rounded-2xl shadow-2xl max-w-sm w-full">
                <h3 className="text-2xl font-bold text-white mb-4">Confirm Deletion</h3>
                <p className="text-gray-300 mb-6">{message}</p>
                <div className="flex gap-4 justify-end">
                    <button
                        onClick={onCancel}
                        className="px-6 py-3 rounded-lg bg-yellow-300 text-zinc-900 font-bold transition-all duration-300 hover:scale-105"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        className="px-6 py-3 rounded-lg bg-fuchsia-500 text-white font-bold transition-all duration-300 hover:scale-105"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};
const App = () => {
    const [jobs, setJobs] = useState([]);
    const [view, setView] = useState('dashboard');
    const [selectedJob, setSelectedJob] = useState(null);
    const [page, setPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const [toasts, setToasts] = useState([]);
    const [theme, setTheme] = useState('light');
    const jobsPerPage = 10;
    useEffect(() => {
        const initialJobs = [
            { id: '1', company: 'Appverse Technologies', title: 'Frontend Web Development Intern', status: 'Applied', date: '2023-08-10', notes: 'Current internship, learning React and JavaScript frameworks.' },
            { id: '2', company: 'Elevvotech', title: 'Front End Web Developer Intern', status: 'Applied', date: '2023-07-20', notes: 'Current internship, working on responsive designs with CSS and HTML.' },
            { id: '3', company: 'TechInnovate', title: 'Full Stack Developer', status: 'Interviewing', date: '2023-11-25', notes: 'Applied through LinkedIn. First interview scheduled for next week.' },
            { id: '4', company: 'Cloud Solutions', title: 'Database Administrator', status: 'Applied', date: '2024-01-15', notes: 'Found on company website. Position requires knowledge of SQL and database management.' },
            { id: '5', company: 'React Universe', title: 'React Developer', status: 'Offer', date: '2023-12-05', notes: 'Received a great offer after a successful final round interview.' },
            { id: '6', company: 'WebSolutions', title: 'Frontend Developer', status: 'Rejected', date: '2024-02-01', notes: 'Received an automated rejection email. No specific feedback.' },
            { id: '7', company: 'DataEntryPro', title: 'Data Entry Specialist', status: 'Applied', date: '2024-03-10', notes: 'Position requires proficiency in Microsoft Excel and Word.' },
            { id: '8', company: 'CreativeWeb', title: 'Frontend Developer', status: 'Applied', date: '2024-03-20', notes: 'Sent a custom cover letter and portfolio showcasing HTML/CSS/JS projects.' },
            { id: '9', company: 'CodeCraft', title: 'PHP Developer', status: 'Interviewing', date: '2024-04-05', notes: 'Recruiter reached out for a phone screening.' },
            { id: '10', company: 'InnovateTech', title: 'Front End Development', status: 'Applied', date: '2024-04-12', notes: 'Applied to a junior role focusing on JavaScript frameworks.' },
            { id: '11', company: 'IT Solutions', title: 'UX/UI Designer', status: 'Applied', date: '2024-05-01', notes: 'Job posting specifically mentioned design skills and CSS proficiency.' },
        ];
        const savedJobs = JSON.parse(localStorage.getItem('jobApplications'));
        if (!savedJobs || savedJobs.length === 0) {
            setJobs(initialJobs);
            localStorage.setItem('jobApplications', JSON.stringify(initialJobs));
        } else {

            setJobs(savedJobs);
        }
    }, []);
    const showToast = (message, type = 'success') => {
        const id = Date.now();
        setToasts(prevToasts => [...prevToasts, { id, message, type }]);
        setTimeout(() => {
            setToasts(prevToasts => prevToasts.filter(toast => toast.id !== id));
        }, 3000);
    };
    const saveJobs = (updatedJobs) => {
        setJobs(updatedJobs);
        localStorage.setItem('jobApplications', JSON.stringify(updatedJobs));
    };
    const addJob = (newJob) => {
        const updatedJobs = [...jobs, { ...newJob, id: Date.now().toString() }];
        saveJobs(updatedJobs);
        showToast('Job application added successfully!');
    };
    const updateJob = (updatedJob) => {
        const updatedJobs = jobs.map(job => (job.id === updatedJob.id ? updatedJob : job));
        saveJobs(updatedJobs);
        showToast('Job application updated successfully!');
    };
    const deleteJob = (jobId) => {
        const updatedJobs = jobs.filter(job => job.id !== jobId);
        saveJobs(updatedJobs);
        showToast('Job application deleted successfully!');
    };
    const exportData = () => {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(jobs, null, 2));
        const downloadAnchorNode = document.createElement('a');
        downloadAnchorNode.setAttribute("href", dataStr);
        downloadAnchorNode.setAttribute("download", "job-applications.json");
        document.body.appendChild(downloadAnchorNode);
        downloadAnchorNode.click();
        downloadAnchorNode.remove();
        showToast('Data exported successfully!');
    };
    const importData = (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const importedJobs = JSON.parse(e.target.result);
                    if (Array.isArray(importedJobs)) {
                        saveJobs(importedJobs.map(job => ({ ...job, id: job.id || Date.now().toString() })));
                        showToast('Data imported successfully!');
                    } else {
                        showToast('Invalid JSON file format. Please import a file containing an array of job objects.', 'error');
                    }
                } catch (error) {
                    showToast('Failed to parse JSON file.', 'error');
                }
            };
            reader.readAsText(file);
        }
    };
    const filteredJobs = jobs.filter(job =>
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    const paginatedJobs = filteredJobs.slice((page - 1) * jobsPerPage, page * jobsPerPage);
    const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);
    const contextValue = {
        jobs: filteredJobs,
        addJob,
        updateJob,
        deleteJob,
        setView,
        setSelectedJob,
        selectedJob,
        exportData,
        importData,
        paginatedJobs,
        page,
        setPage,
        totalPages,
        jobsPerPage,
        searchTerm,
        setSearchTerm,
        showToast,
        theme,
        setTheme,
        view
    };
    const mainBg = theme === 'light' ? 'bg-white' : theme === 'dark' ? 'bg-zinc-900' : 'bg-gradient-to-r from-green-500 to-green-800';
    const mainText = theme === 'light' ? 'text-zinc-900' : theme === 'dark' ? 'text-gray-100' : 'text-white';

    const style = `
        @keyframes shimmer {
            0% { background-position: -200% 0; }
            100% { background-position: 200% 0; }
        }
        .shimmer-effect-white {
            background: linear-gradient(100deg, transparent 20%, rgba(255, 255, 255, 0.4) 40%, transparent 60%);
            background-size: 200% 100%;
            animation: shimmer 2s infinite;
        }
    `;
    return (
        <AppContext.Provider value={contextValue}>
            <style>{style}</style>
            <div className={`min-h-screen ${mainBg} ${mainText} font-sans flex flex-col md:flex-row transition-colors duration-500`}>
                <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
                    {toasts.map(t => (
                        <motion.div
                            key={t.id}
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className={`p-4 rounded-lg shadow-md text-sm font-semibold transition-all duration-300 transform ${t.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'} toast`}
                        >
                            {t.message}
                        </motion.div>
                    ))}
                </div>
                <Sidebar />
                <main className="flex-1 p-8 md:p-12 overflow-hidden">
                    <AnimatePresence mode="wait">
                        {view === 'dashboard' && <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><Dashboard /></motion.div>}
                        {view === 'add' && <motion.div key="add" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><JobForm isEdit={false} /></motion.div>}
                        {view === 'details' && <Modal><JobDetails /></Modal>}
                        {view === 'edit' && <motion.div key="edit" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><JobForm isEdit={true} /></motion.div>}
                    </AnimatePresence>
                </main>
            </div>
        </AppContext.Provider>
    );
};
export default App;
