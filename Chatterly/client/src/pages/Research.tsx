import React, { useState, useEffect } from 'react';
import { ResearchDashboard } from '../components/research/ResearchDashboard';
import { OnboardingWizard } from '../components/research/OnboardingWizard';
import { getResearcherProfile } from '../api/research';
import { useToast } from '../hooks/useToast';

export function Research() {
  const [hasProfile, setHasProfile] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    checkProfile();
  }, []);

  const checkProfile = async () => {
    try {
      await getResearcherProfile();
      setHasProfile(true);
    } catch (error) {
      setHasProfile(false);
    } finally {
      setLoading(false);
    }
  };

  const handleOnboardingComplete = () => {
    setHasProfile(true);
    toast({
      title: 'Добро пожаловать!',
      description: 'Ваш профиль успешно создан. Начинайте исследовать!',
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!hasProfile) {
    return <OnboardingWizard onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <div className="container mx-auto px-4 py-8">
        <ResearchDashboard />
      </div>
    </div>
  );
}