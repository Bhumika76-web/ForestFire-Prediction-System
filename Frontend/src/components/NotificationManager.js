
import React, { useState } from 'react';
import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:5000';

const NotificationManager = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [isSubscribing, setIsSubscribing] = useState(false);

    const handleSubscribe = async (e) => {
        e.preventDefault();
        if (!email) {
            setMessage('Please enter a valid email address.');
            return;
        }
        setIsSubscribing(true);
        setMessage('');

        try {
            const response = await axios.post(`${API_BASE_URL}/subscribe`, { email });
            setMessage(response.data.message);
            setEmail(''); // Clear input on success
        } catch (error) {
            setMessage('Subscription failed. Please try again.');
            console.error('Subscription error:', error);
        } finally {
            setIsSubscribing(false);
            // Message disappears after 5 seconds
            setTimeout(() => setMessage(''), 5000);
        }
    };

    return (
        <div className="mt-6 bg-slate-800/50 p-4 rounded-lg">
            <h3 className="font-semibold text-cyan-400 mb-3">Get High-Risk Alerts</h3>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-grow bg-slate-700 text-white placeholder-slate-400 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    required
                />
                <button
                    type="submit"
                    disabled={isSubscribing}
                    className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-md text-sm transition-colors disabled:bg-orange-800 disabled:cursor-not-allowed flex items-center justify-center"
                >
                    {isSubscribing ? (
                        <i className="fa-solid fa-spinner fa-spin"></i>
                    ) : (
                        <><i className="fa-solid fa-bell mr-2"></i>Subscribe</>
                    )}
                </button>
            </form>
            {message && <p className="text-xs text-slate-300 mt-2 text-center">{message}</p>}
        </div>
    );
};

export default NotificationManager;