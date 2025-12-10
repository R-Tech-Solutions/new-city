import React, { useState, useEffect } from 'react';
import { Linkedin, Facebook, Instagram, Users, Loader2 } from 'lucide-react';
import { BackendUrl } from "../constants/Variables.ts";

// Type definition for team member
interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string | null;
  bio: string;
  social: {
    linkedin: string;
    facebook: string;
    instagram: string;
  };
}

// Type definition for backend team member response
interface BackendTeamMember {
  id: number;
  name: string;
  role: string;
  photo: string | null;
  description: string;
  linkedin: string;
  facebook: string;
  instagram: string;
}

// API Base URL - adjust based on your Django server
const API_BASE_URL = BackendUrl; // Change this to your actual API URL

export default function Team() {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchTeamMembers();
  }, []);

  // Fetch team members from Django API
  const fetchTeamMembers = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/team/all/`);

      if (!response.ok) {
        throw new Error('Failed to fetch team members');
      }

      const data: BackendTeamMember[] = await response.json();

      // Transform backend data to match frontend structure
      const transformedData = data.map((member: BackendTeamMember) => ({
        id: member.id,
        name: member.name,
        role: member.role,
        image: member.photo ? `${API_BASE_URL.replace('/api', '')}${member.photo}` : null,
        bio: member.description,
        social: {
          linkedin: member.linkedin || '',
          facebook: member.facebook || '',
          instagram: member.instagram || ''
        }
      }));

      setTeam(transformedData);
    } catch (err) {
      console.error('Error fetching team members:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
      // Use fallback data on error
      setTeam(getFallbackTeam());
    } finally {
      setLoading(false);
    }
  };

  // Fallback team data (used when API fails)
  const getFallbackTeam = (): TeamMember[] => {
    return [
      {
        id: 1,
        name: 'Rajesh Fernando',
        role: 'Founder & CEO',
        image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
        bio: '15+ years in tourism industry. Passionate about sustainable travel and cultural preservation.',
        social: {
          linkedin: '#',
          facebook: '#',
          instagram: '#'
        }
      },
      {
        id: 2,
        name: 'Priya Wickramasinghe',
        role: 'Head of Operations',
        image: 'https://images.pexels.com/photos/3765146/pexels-photo-3765146.jpeg?auto=compress&cs=tinysrgb&w=400',
        bio: 'Expert trip planner with deep knowledge of every corner of Sri Lanka.',
        social: {
          linkedin: '#',
          facebook: '#',
          instagram: '#'
        }
      },
      {
        id: 3,
        name: 'Chaminda Silva',
        role: 'Senior Tour Guide',
        image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=400',
        bio: 'Certified guide specializing in cultural heritage and wildlife tours.',
        social: {
          linkedin: '#',
          facebook: '#',
          instagram: '#'
        }
      }
    ];
  };

  // Loading state
  if (loading) {
    return (
      <section id="team" className="py-20 px-4 bg-primary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-heading font-bold text-white mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              The passionate people behind your perfect Sri Lankan adventure
            </p>
          </div>
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-12 h-12 text-accent animate-spin" />
            <span className="ml-3 text-lg text-gray-400">Loading team members...</span>
          </div>
        </div>
      </section>
    );
  }

  // Empty state
  if (team.length === 0) {
    return (
      <section id="team" className="py-20 px-4 bg-primary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-heading font-bold text-white mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              The passionate people behind your perfect Sri Lankan adventure
            </p>
          </div>
          <div className="text-center py-12">
            <Users className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-lg text-gray-400">No team members available at the moment</p>
            <button
              onClick={fetchTeamMembers}
              className="mt-4 px-6 py-2 bg-accent text-primary font-bold rounded-lg hover:bg-accent-dark transition-colors"
            >
              Retry
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="team" className="py-20 px-4 bg-primary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-5xl font-heading font-bold text-white mb-4">
            Meet Our Team
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            The passionate people behind your perfect Sri Lankan adventure
          </p>
          {error && (
            <p className="text-sm text-orange-500 mt-2">
              (Showing cached data - {error})
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div
              key={member.id}
              className="group glass-card rounded-3xl overflow-hidden shadow-lg hover:shadow-[0_0_30px_rgba(251,191,36,0.15)] transition-all duration-500 transform hover:-translate-y-2 animate-slide-up border border-white/5"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={member.image || `https://via.placeholder.com/400x400/00A6A6/ffffff?text=${encodeURIComponent(member.name.charAt(0))}`}
                  alt={member.name}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.onerror = null;
                    target.src = `https://via.placeholder.com/400x400/cccccc/666666?text=${encodeURIComponent(member.name)}`;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold font-heading text-white mb-1">
                  {member.name}
                </h3>
                <p className="text-accent font-semibold mb-4">
                  {member.role}
                </p>
                {member.bio && (
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {member.bio}
                  </p>
                )}

                <div className="flex gap-3 pt-4 border-t border-white/10">
                  {/* LinkedIn */}
                  {member.social.linkedin && member.social.linkedin !== '#' && member.social.linkedin !== '' ? (
                    <a
                      href={member.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 text-gray-400 hover:bg-accent hover:text-primary transition-all duration-300"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                  ) : (
                    <span className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 text-gray-600 cursor-not-allowed">
                      <Linkedin className="w-5 h-5" />
                    </span>
                  )}

                  {/* Facebook */}
                  {member.social.facebook && member.social.facebook !== '#' && member.social.facebook !== '' ? (
                    <a
                      href={member.social.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 text-gray-400 hover:bg-accent hover:text-primary transition-all duration-300"
                    >
                      <Facebook className="w-5 h-5" />
                    </a>
                  ) : (
                    <span className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 text-gray-600 cursor-not-allowed">
                      <Facebook className="w-5 h-5" />
                    </span>
                  )}

                  {/* Instagram */}
                  {member.social.instagram && member.social.instagram !== '#' && member.social.instagram !== '' ? (
                    <a
                      href={member.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 text-gray-400 hover:bg-accent hover:text-primary transition-all duration-300"
                    >
                      <Instagram className="w-5 h-5" />
                    </a>
                  ) : (
                    <span className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 text-gray-600 cursor-not-allowed">
                      <Instagram className="w-5 h-5" />
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}