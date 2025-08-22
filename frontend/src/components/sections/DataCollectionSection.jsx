import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { Camera, MapPin, Trash2, UploadCloud, Send, Navigation, Loader2, User } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useResidues } from '@/hooks/useResidues';

const DataCollectionSection = () => {
  const { t } = useTranslation();
  const { toast } = useToast();
  const { createResidue, loading: apiLoading } = useResidues();
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [locationType, setLocationType] = useState('');
  const [description, setDescription] = useState('');
  const [locationDetails, setLocationDetails] = useState('');
  const [gpsCoordinates, setGpsCoordinates] = useState('');
  const [reporterName, setReporterName] = useState('');
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const fileInputRef = useRef(null);

  const locationTypes = [
    { value: 'praia', label: t('dataCollectionSection.location_types.praia') },
    { value: 'area_urbana', label: t('dataCollectionSection.location_types.area_urbana') },
    { value: 'parque', label: t('dataCollectionSection.location_types.parque') },
    { value: 'trilha', label: t('dataCollectionSection.location_types.trilha') },
    { value: 'rio_lago', label: t('dataCollectionSection.location_types.rio_lago') },
    { value: 'outro', label: t('dataCollectionSection.location_types.outro') },
  ];

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    } else {
      setSelectedFile(null);
      setPreviewUrl(null);
      toast({
        title: t('dataCollectionSection.toast.invalid_file_title'),
        description: t('dataCollectionSection.toast.invalid_file_description'),
        variant: "destructive",
      });
    }
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      toast({
        title: t('dataCollectionSection.toast.unsupported_geolocation_title'),
        description: t('dataCollectionSection.toast.unsupported_geolocation_description'),
        variant: "destructive",
      });
      return;
    }

    setIsGettingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const coordinates = `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
        setGpsCoordinates(coordinates);
        setIsGettingLocation(false);
        toast({
          title: t('dataCollectionSection.toast.location_captured_title'),
          description: t('dataCollectionSection.toast.location_captured_description', { coordinates }),
        });
      },
      (error) => {
        setIsGettingLocation(false);
        let errorMessageKey = "generic_error";
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessageKey = "permission_denied";
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessageKey = "position_unavailable";
            break;
          case error.TIMEOUT:
            errorMessageKey = "timeout";
            break;
        }
        toast({
          title: t('dataCollectionSection.toast.geolocation_error_title'),
          description: t(`dataCollectionSection.toast.${errorMessageKey}`),
          variant: "destructive",
        });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
      }
    );
  };

  const validateGPSCoordinates = (coords) => {
    if (!coords.trim()) return true;
    const gpsRegex = /^-?([1-8]?\d(?:\.\d+)?|90(?:\.0+)?),\s*-?(180(?:\.0+)?|1[0-7]\d(?:\.\d+)?|\d{1,2}(?:\.\d+)?)$/;
    return gpsRegex.test(coords.trim());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validações existentes
    if (!selectedFile) {
      toast({ 
        title: t('dataCollectionSection.toast.missing_photo_title'), 
        description: t('dataCollectionSection.toast.missing_photo_description'), 
        variant: "destructive" 
      });
      return;
    }
    if (!locationType) {
      toast({ 
        title: t('dataCollectionSection.toast.missing_location_type_title'), 
        description: t('dataCollectionSection.toast.missing_location_type_description'), 
        variant: "destructive" 
      });
      return;
    }
    if (!reporterName.trim()) {
      toast({ 
        title: t('dataCollectionSection.toast.missing_reporter_name_title'), 
        description: t('dataCollectionSection.toast.missing_reporter_name_description'), 
        variant: "destructive" 
      });
      return;
    }
    if (gpsCoordinates && !validateGPSCoordinates(gpsCoordinates)) {
      toast({ 
        title: t('dataCollectionSection.toast.invalid_gps_title'), 
        description: t('dataCollectionSection.toast.invalid_gps_description'), 
        variant: "destructive" 
      });
      return;
    }

    try {
      const formData = {
        photo: selectedFile.name,
        reporterName: reporterName.trim(),
        locationType,
        locationDetails: locationDetails.trim(),
        gpsCoordinates: gpsCoordinates.trim(),
        description: description.trim(),
        timestamp: new Date().toISOString(),
      };

      console.log("Dados do Resíduo Registrado:", formData);

      // Salvar no backend através da API
      await createResidue(formData);

      // Salvar também no localStorage como backup (opcional)
      const existingResidues = JSON.parse(localStorage.getItem('cLixo_Residues')) || [];
      existingResidues.push(formData);
      localStorage.setItem('cLixo_Residues', JSON.stringify(existingResidues));

      // Toast de sucesso customizado (o hook já mostra um, mas podemos sobrescrever)
      toast({
        title: t('dataCollectionSection.toast.success_title'),
        description: t('dataCollectionSection.toast.success_description', { reporterName: reporterName }),
      });

      // Limpar o formulário
      setSelectedFile(null);
      setPreviewUrl(null);
      setLocationType('');
      setDescription('');
      setLocationDetails('');
      setGpsCoordinates('');
      setReporterName('');
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

    } catch (error) {
      // O erro já é tratado no hook useResidues, mas podemos adicionar log adicional
      console.error('Erro ao salvar resíduo:', error);
      
      // Fallback: salvar apenas no localStorage se a API falhar
      const formData = {
        photo: selectedFile.name,
        reporterName: reporterName.trim(),
        locationType,
        locationDetails: locationDetails.trim(),
        gpsCoordinates: gpsCoordinates.trim(),
        description: description.trim(),
        timestamp: new Date().toISOString(),
      };
      
      const existingResidues = JSON.parse(localStorage.getItem('cLixo_Residues')) || [];
      existingResidues.push(formData);
      localStorage.setItem('cLixo_Residues', JSON.stringify(existingResidues));
      
      toast({
        title: "Resíduo salvo localmente",
        description: "Não foi possível conectar com o servidor, mas seus dados foram salvos localmente.",
        variant: "default",
      });
    }
  };

  return (
    <section id="data-collection" className="section-padding bg-slate-50 dark:bg-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true, amount: 0.3 }} 
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            {t('dataCollectionSection.title')} <span className="gradient-text-green-yellow">{t('dataCollectionSection.subtitle')}</span>
          </h2>
          <p className="text-lg text-foreground/80 dark:text-slate-300 max-w-3xl mx-auto">
            {t('dataCollectionSection.description')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true, amount: 0.1 }} 
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto bg-background dark:bg-slate-800/50 p-6 sm:p-8 rounded-xl card-shadow"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="reporterName" className="block text-sm font-medium text-foreground dark:text-slate-200 mb-1">
                <User className="inline-block h-5 w-5 mr-2 align-text-bottom" />
                {t('dataCollectionSection.reporter_name_label')}
              </label>
              <Input 
                id="reporterName" 
                value={reporterName}
                onChange={(e) => setReporterName(e.target.value)}
                placeholder={t('dataCollectionSection.reporter_name_placeholder')}
                className="bg-white dark:bg-slate-700"
                disabled={apiLoading}
                required
              />
            </div>

            <div>
              <label htmlFor="photo" className="block text-sm font-medium text-foreground dark:text-slate-200 mb-2">
                <Camera className="inline-block h-5 w-5 mr-2 align-text-bottom" />
                {t('dataCollectionSection.photo_label')}
              </label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed rounded-md border-gray-300 dark:border-gray-600 hover:border-primary dark:hover:border-secondary transition-colors">
                <div className="space-y-1 text-center">
                  {previewUrl ? (
                    <img src={previewUrl} alt="Pré-visualização do resíduo" className="mx-auto h-48 w-auto rounded-md object-contain" />
                  ) : (
                    <UploadCloud className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" />
                  )}
                  <div className="flex text-sm text-gray-600 dark:text-gray-400">
                    <label
                      htmlFor="file-upload"
                      className="relative cursor-pointer rounded-md font-medium text-primary hover:text-primary/80 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary"
                    >
                      <span>{t('dataCollectionSection.upload_instruction')}</span>
                      <input 
                        id="file-upload" 
                        name="file-upload" 
                        type="file" 
                        className="sr-only" 
                        accept="image/*" 
                        onChange={handleFileChange} 
                        ref={fileInputRef}
                        disabled={apiLoading}
                      />
                    </label>
                    <p className="pl-1">{t('dataCollectionSection.drag_drop_instruction')}</p>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{t('dataCollectionSection.file_types')}</p>
                </div>
              </div>
              {selectedFile && <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">{t('dataCollectionSection.file_selected', { fileName: selectedFile.name })}</p>}
            </div>

            <div>
              <label htmlFor="locationType" className="block text-sm font-medium text-foreground dark:text-slate-200 mb-1">
                <MapPin className="inline-block h-5 w-5 mr-2 align-text-bottom" />
                {t('dataCollectionSection.location_type_label')}
              </label>
              <Select onValueChange={setLocationType} value={locationType} disabled={apiLoading}>
                <SelectTrigger className="w-full bg-white dark:bg-slate-700">
                  <SelectValue placeholder={t('dataCollectionSection.location_type_placeholder')} />
                </SelectTrigger>
                <SelectContent>
                  {locationTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label htmlFor="gpsCoordinates" className="block text-sm font-medium text-foreground dark:text-slate-200 mb-1">
                <Navigation className="inline-block h-5 w-5 mr-2 align-text-bottom" />
                {t('dataCollectionSection.gps_coordinates_label')}
              </label>
              <div className="flex gap-2">
                <Input 
                  id="gpsCoordinates" 
                  value={gpsCoordinates}
                  onChange={(e) => setGpsCoordinates(e.target.value)}
                  placeholder={t('dataCollectionSection.gps_coordinates_placeholder')}
                  className="bg-white dark:bg-slate-700 flex-1"
                  disabled={apiLoading}
                />
                <Button 
                  type="button" 
                  onClick={getCurrentLocation}
                  disabled={isGettingLocation || apiLoading}
                  variant="outline"
                  className="px-3"
                >
                  {isGettingLocation ? ( 
                    <Loader2 className="h-4 w-4 animate-spin" /> 
                  ) : ( 
                    <Navigation className="h-4 w-4" /> 
                  )}
                </Button>
              </div>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                {t('dataCollectionSection.get_location_tip')}
              </p>
            </div>
            
            <div>
              <label htmlFor="locationDetails" className="block text-sm font-medium text-foreground dark:text-slate-200 mb-1">
                {t('dataCollectionSection.location_details_label')}
              </label>
              <Input 
                id="locationDetails" 
                value={locationDetails}
                onChange={(e) => setLocationDetails(e.target.value)}
                placeholder={t('dataCollectionSection.location_details_placeholder')}
                className="bg-white dark:bg-slate-700"
                disabled={apiLoading}
              />
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-foreground dark:text-slate-200 mb-1">
                <Trash2 className="inline-block h-5 w-5 mr-2 align-text-bottom" />
                {t('dataCollectionSection.waste_description_label')}
              </label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                placeholder={t('dataCollectionSection.waste_description_placeholder')}
                className="bg-white dark:bg-slate-700"
                disabled={apiLoading}
              />
            </div>

            <div>
              <Button 
                type="submit" 
                size="lg" 
                className="w-full bg-gradient-to-r from-primary to-green-600 hover:opacity-90 transition-opacity text-primary-foreground shadow-lg hover-lift"
                disabled={apiLoading}
              >
                {apiLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Salvando...
                  </>
                ) : (
                  <>
                    {t('dataCollectionSection.submit_button')} <Send className="ml-2 h-5 w-5" />
                  </>
                )}
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default DataCollectionSection;