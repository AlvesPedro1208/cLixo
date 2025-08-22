import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { AlertCircle, Loader2, MapPin, User, Tag, Calendar, MessageSquare, Share2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useToast } from '@/components/ui/use-toast';
import L from 'leaflet';
import {
  FacebookShareButton,
  TwitterShareButton,
  WhatsappShareButton,
  FacebookIcon,
  TwitterIcon,
  WhatsappIcon,
} from 'react-share';
import { useTranslation } from 'react-i18next';

const markerIcon = new L.Icon({
    iconUrl: '/marker-icon.png',
    iconRetinaUrl: '/marker-icon-2x.png',
    shadowUrl: '/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

const ImpactMapSection = () => {
  const [points, setPoints] = useState([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const { t } = useTranslation();

  useEffect(() => {
    const fetchResidues = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('residues')
        .select(`
          *,
          profiles (
            username,
            avatar_url
          )
        `)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching residues:', error);
        toast({
          title: t('impactMapSection.toast_error_title'),
          description: t('impactMapSection.toast_error_description'),
          variant: 'destructive',
        });
      } else {
        setPoints(data);
      }
      setLoading(false);
    };

    fetchResidues();
  }, [toast, t]);

  const mapCenter = [-14.235004, -51.92528]; // Center of Brazil
  const shareUrl = typeof window !== 'undefined' ? window.location.origin : 'https://clixo.com.br';

  return (
    <section id="impact-map" className="section-padding bg-gradient-to-b from-slate-100 to-white dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            {t('impactMapSection.title')} <span className="gradient-text-green-yellow">{t('impactMapSection.subtitle')}</span>
          </h2>
          <p className="text-lg text-foreground/80 dark:text-slate-300 max-w-3xl mx-auto">
            {t('impactMapSection.description')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7 }}
          className="relative w-full max-w-5xl mx-auto h-[600px] rounded-lg shadow-2xl overflow-hidden card-shadow bg-slate-200 dark:bg-slate-700"
        >
          {loading ? (
            <div className="flex items-center justify-center h-full">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
          ) : (
            <MapContainer center={mapCenter} zoom={4} scrollWheelZoom={true} className="h-full w-full z-0">
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {points.map((point) => {
                const profile = point.profiles;
                const shareMessage = t('impactMapSection.popup.share_message', { wasteType: (point.residue_type || '').replace(/\s+/g, '') });
                const avatarUrl = profile?.avatar_url || `https://api.dicebear.com/7.x/initials/svg?seed=${profile?.username || 'Agente'}&backgroundColor=00897b,00acc1,f57c00,43a047&backgroundType=gradientLinear`;

                return (
                  <Marker key={point.id} position={[point.latitude, point.longitude]} icon={markerIcon}>
                    <Popup>
                      <div className="p-1 space-y-2 text-sm w-64">
                        {profile ? (
                          <div className="flex items-center mb-3">
                            <img src={avatarUrl} alt={profile.username} className="h-10 w-10 rounded-full mr-3 border-2 border-primary" />
                            <div>
                              <p className="font-bold text-base">{profile.username}</p>
                              <p className="text-xs text-muted-foreground">{t('impactMapSection.popup.agent_of_change')}</p>
                            </div>
                          </div>
                        ) : (
                          <h3 className="font-bold text-base flex items-center mb-2"><MapPin className="h-4 w-4 mr-2 text-primary" />{t('impactMapSection.popup.collection_point')}</h3>
                        )}
                        
                        <p className="flex items-center"><Tag className="h-4 w-4 mr-2 text-secondary" /> <strong>{t('impactMapSection.popup.type')}:</strong>&nbsp;{point.residue_type}</p>
                        <p className="flex items-center"><Calendar className="h-4 w-4 mr-2 text-secondary" /> <strong>{t('impactMapSection.popup.date')}:</strong>&nbsp;{new Date(point.created_at).toLocaleDateString()}</p>
                        {point.notes && <p className="flex items-start"><MessageSquare className="h-4 w-4 mr-2 mt-0.5 text-secondary" /> <strong>{t('impactMapSection.popup.notes')}:</strong>&nbsp;{point.notes}</p>}
                        
                        <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-600">
                          <p className="font-semibold text-xs mb-2 flex items-center"><Share2 className="h-3 w-3 mr-1.5" /> {t('impactMapSection.popup.share_action')}</p>
                          <div className="flex space-x-2">
                            <FacebookShareButton url={shareUrl} quote={shareMessage}>
                              <FacebookIcon size={32} round />
                            </FacebookShareButton>
                            <TwitterShareButton url={shareUrl} title={shareMessage}>
                              <TwitterIcon size={32} round />
                            </TwitterShareButton>
                            <WhatsappShareButton url={shareUrl} title={shareMessage} separator=" ">
                              <WhatsappIcon size={32} round />
                            </WhatsappShareButton>
                          </div>
                        </div>
                      </div>
                    </Popup>
                  </Marker>
                );
              })}
            </MapContainer>
          )}
           {points.length === 0 && !loading && (
             <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 text-sm text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/30 p-3 rounded-md inline-flex items-center shadow-lg">
                <AlertCircle className="h-5 w-5 mr-2" />
                <span>{t('impactMapSection.no_points_message')}</span>
            </div>
           )}
        </motion.div>
      </div>
    </section>
  );
};

export default ImpactMapSection;