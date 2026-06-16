import LoadingScreen from '../components/LoadingScreen';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProjectList from '../components/ProjectList';
import AboutStrip from '../components/AboutStrip';
import Footer from '../components/Footer';
import { profile as defaultProfile, projects as defaultProjects, skills as defaultSkills } from '../data/placeholder';
import { supabase } from '../lib/supabase';
import { useState, useEffect } from 'react';

export default function HomePage() {
  const [profile, setProfile] = useState(defaultProfile);
  const [projects, setProjects] = useState(defaultProjects);
  const [skills, setSkills] = useState(defaultSkills);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const { data: profileData } = await supabase.from('profile').select('*').limit(1).maybeSingle();
        const { data: projectsData } = await supabase.from('projects').select('*').eq('published', true).order('order', { ascending: true });
        const { data: skillsData } = await supabase.from('skills').select('*').order('order', { ascending: true });

        if (profileData) {
          setProfile(prev => {
            const merged = { ...prev };
            for (const key in profileData) {
              if (profileData[key] !== null && profileData[key] !== undefined) {
                merged[key] = profileData[key];
              }
            }
            return merged;
          });
        }
        if (projectsData !== null) setProjects(projectsData);
        if (skillsData !== null) setSkills(skillsData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return <LoadingScreen logo={profile?.logo || 'YRDN'} />;
  }

  return (
    <>
      <LoadingScreen logo={profile.logo || 'YRDN'} />

      <Navbar logo={profile.logo} available={profile.available} />

      <Hero
        name={profile.name}
        headline={profile.headline}
        headlineAccent={profile.headlineAccent}
        tagline={profile.tagline}
        portrait={profile.portrait}
      />

      <ProjectList projects={projects} />

      <AboutStrip bio={profile.bio} skills={skills} email={profile.email} cvLink={profile.cvLink} socials={profile.socials} />

      <Footer
        name={profile.name}
        location={profile.location}
        email={profile.email}
      />
    </>
  );
}
