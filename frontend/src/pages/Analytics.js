import React, { useState, useEffect } from 'react';
import { getUserExpenses } from '../utils/renders';
import { CategoryPieChart } from '../components/dashboard/CategoryPieChart';
import TrendChart from '../components/analytics/TrendChart';
import WeeklySpendingChart from '../components/analytics/WeeklySpendingChart';
import { MdTrendingUp, MdLightbulbOutline, MdSavings } from 'react-icons/md';

const Analytics = () => {
  const [userexp, setUserexp] = useState([]);
  const [userdata] = useState(() => JSON.parse(localStorage.getItem('User')));

  useEffect(() => {
    if (userdata?._id) {
      getUserExpenses(userdata._id).then(data => setUserexp(data || []));
    }
  }, [userdata?._id]);

  // Insights computations
  const totalSpent = userexp.reduce((acc, curr) => acc + curr.amount, 0);
  const highestCategory = userexp.reduce((acc, curr) => {
     acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
     return acc;
  }, {});
  const topCategoryStr = Object.keys(highestCategory).length ? Object.keys(highestCategory).reduce((a, b) => highestCategory[a] > highestCategory[b] ? a : b) : 'N/A';

  const mockWeeklyData = [450, 800, 320, 950, 1200, 400, 600];
  const mockWeeklyLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const mockTrendData = [12000, 15000, 11000, 18000, 13500, parseInt(totalSpent)];
  const mockTrendLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

  return (
    <div className="w-full space-y-8 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold font-mont text-white tracking-tight flex items-center gap-3">
            <span className="text-brand-primary">Deep</span> Analytics
          </h2>
          <p className="text-slate-400 text-sm mt-1">Visualize your spending patterns and financial health.</p>
        </div>
        <div className="bg-brand-800/80 border border-white/10 rounded-xl p-1 flex">
          <button className="px-4 py-1.5 rounded-lg bg-white/10 text-white text-sm font-medium">Monthly</button>
          <button className="px-4 py-1.5 rounded-lg text-slate-400 hover:text-white text-sm font-medium transition-colors">Yearly</button>
        </div>
      </div>

      {/* Smart Insights Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 flex flex-col justify-between hover:border-amber-500/30 transition-colors group">
          <div className="p-3 bg-amber-500/10 text-amber-500 w-fit rounded-xl mb-4 group-hover:scale-110 transition-transform">
            <MdLightbulbOutline size={24} />
          </div>
          <p className="text-slate-300 text-sm leading-relaxed">
            Your highest spending is on <strong className="text-white">{topCategoryStr}</strong>. Try setting a specific budget to constrain this category.
          </p>
        </div>

        <div className="glass-panel p-6 flex flex-col justify-between hover:border-emerald-500/30 transition-colors group">
          <div className="p-3 bg-emerald-500/10 text-emerald-500 w-fit rounded-xl mb-4 group-hover:scale-110 transition-transform">
             <MdSavings size={24} />
          </div>
          <p className="text-slate-300 text-sm leading-relaxed">
            You are on track to save <strong className="text-white">15%</strong> more than last month. Keep up the good work!
          </p>
        </div>
        
        <div className="glass-panel p-6 flex flex-col justify-between hover:border-brand-primary/30 transition-colors group">
          <div className="p-3 bg-brand-primary/10 text-brand-primary w-fit rounded-xl mb-4 group-hover:scale-110 transition-transform">
             <MdTrendingUp size={24} />
          </div>
          <p className="text-slate-300 text-sm leading-relaxed">
            Weekly spending peaked on <strong className="text-white">Friday</strong>. Plan your weekend expenses carefully.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trend Chart (Line) */}
        <div className="glass-panel p-6 min-h-[350px] flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-white">Monthly Trend</h3>
          </div>
          <div className="flex-1 w-full relative">
             <TrendChart data={mockTrendData} labels={mockTrendLabels} />
          </div>
        </div>

        {/* Weekly Chart (Bar) */}
        <div className="glass-panel p-6 min-h-[350px] flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-white">Weekly Spend Comparison</h3>
          </div>
          <div className="flex-1 w-full relative">
             <WeeklySpendingChart data={mockWeeklyData} labels={mockWeeklyLabels} />
          </div>
        </div>
      </div>

      {/* Category Breakdown (Extends to full width or split if needed) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
           <CategoryPieChart exdata={userexp} />
        </div>
        <div className="lg:col-span-2 glass-panel p-6 flex flex-col justify-center items-center text-center">
           <div className="w-24 h-24 bg-gradient-to-tr from-brand-primary to-purple-600 rounded-full flex items-center justify-center shadow-lg shadow-purple-600/20 mb-6">
             <MdSavings size={40} className="text-white" />
           </div>
           <h3 className="text-2xl font-bold text-white mb-2">Upgrade to Pro Analytics</h3>
           <p className="text-slate-400 max-w-md mx-auto mb-6">
             Unlock predictive AI models, complete CSV exports, custom category tracking, and multi-user financial planning tools.
           </p>
           <button className="px-8 py-3 rounded-xl bg-white text-black font-bold hover:bg-slate-200 transition-colors">
             Upgrade Now
           </button>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
