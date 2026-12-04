import React from 'react';
import Skills from '../components/Skills';

export const SkillsPage = ({ skills, loading, onRetry }) => {
  return (
    <div className="pt-16 min-h-screen bg-[#050508] text-[#F8FAFC]">
      <Skills skills={skills} loading={loading} onRetry={onRetry} />
    </div>
  );
};

export default SkillsPage;
