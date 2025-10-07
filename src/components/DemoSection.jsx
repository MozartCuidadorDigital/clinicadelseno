import React, { useEffect } from 'react';
import {
  SparklesIcon,
  ChatBubbleLeftRightIcon,
  ShieldCheckIcon,
  LockClosedIcon,
  CheckBadgeIcon,
  CalendarDaysIcon,
  MicrophoneIcon,
  DocumentCheckIcon,
  IdentificationIcon,
  MapPinIcon,
  HomeIcon,
  GlobeAltIcon,
  UserCircleIcon,
  ClipboardDocumentCheckIcon,
  BellAlertIcon
} from '@heroicons/react/24/outline';

const DemoSection = () => {
  useEffect(() => {
    console.log('DemoSection mounted - Widget Clínica del Seno cargado en HTML');
  }, []);

  return (
    <section id="demo-section" className="py-20 bg-gradient-to-b from-background to-surface relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-primary/10 border border-primary/30 rounded-full text-primary backdrop-blur-sm">
            <ChatBubbleLeftRightIcon className="w-4 h-4" />
            <span className="text-sm font-medium">Agendamiento Clínica del Seno</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Portal de <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Agendamientos</span> Clínica del Seno
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
           Pacientes <span className="font-semibold text-text-primary">Particulares</span> o con <span className="font-semibold text-text-primary">EPS / Medicina Prepagada</span>.
          </p>
        </div>

        {/* Flujo de Agendamiento con Mozart */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl border-2 border-primary/20 p-8">
            <div className="flex items-center justify-center gap-3 mb-6">
              <SparklesIcon className="w-6 h-6 text-primary" />
              <h3 className="text-2xl font-bold text-text-primary">¿Cómo funciona Mozart?</h3>
            </div>
            <p className="text-center text-text-secondary mb-8">
              Mozart es nuestro asistente digital que te guiará paso a paso en tu agendamiento
            </p>

            {/* Pasos del flujo */}
            <div className="space-y-4">
              {/* Paso 1 */}
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                  1
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-text-primary mb-1">Saludo y Presentación</h4>
                  <p className="text-sm text-text-secondary italic">
                    "Hola, soy Mozart, el sistema de agendamiento digital de la Clínica del Seno. ¿Con quién tengo el gusto?"
                  </p>
                </div>
              </div>

              {/* Paso 2 */}
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                  2
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-text-primary mb-1">Servicios</h4>
                  <p className="text-sm text-text-secondary italic mb-2">
                    "Cuéntame, ¿qué servicio deseas agendar?"
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs bg-surface px-3 py-1 rounded-full text-text-secondary border border-primary/20">Mastología</span>
                    <span className="text-xs bg-surface px-3 py-1 rounded-full text-text-secondary border border-primary/20">Oncología</span>
                    <span className="text-xs bg-surface px-3 py-1 rounded-full text-text-secondary border border-primary/20">Ecografía</span>
                    <span className="text-xs bg-surface px-3 py-1 rounded-full text-text-secondary border border-primary/20">Mamografía</span>
                  </div>
                </div>
              </div>

              {/* Paso 3 */}
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                  3
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-text-primary mb-1">Validación de Datos</h4>
                  <p className="text-sm text-text-secondary">
                    Mozart validará si estás afiliado a una EPS (ej: COMPENSAR) y solicitará:
                  </p>
                  <ul className="text-sm text-text-secondary mt-2 space-y-1 ml-4">
                    <li>• Número de documento</li>
                    <li>• Nombre completo</li>
                    <li>• Número de celular</li>
                  </ul>
                </div>
              </div>

              {/* Paso 4 */}
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                  4
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-text-primary mb-1">Consulta de Disponibilidad</h4>
                  <p className="text-sm text-text-secondary mb-2">
                    Mozart consultará disponibilidad con nuestros especialistas:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="bg-white rounded-lg p-3 border border-primary/20">
                      <p className="font-semibold text-sm text-text-primary">Dr. Ramiro Sánchez</p>
                      <p className="text-xs text-text-secondary">Mastología y Oncología</p>
                    </div>
                    <div className="bg-white rounded-lg p-3 border border-primary/20">
                      <p className="font-semibold text-sm text-text-primary">Dr. Gabriel Bernal</p>
                      <p className="text-xs text-text-secondary">Radiología</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Paso 5 */}
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                  5
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-text-primary mb-1">Confirmación y Especialidad</h4>
                  <p className="text-sm text-text-secondary">
                    Confirmas la fecha, hora y especialista seleccionado.
                  </p>
                </div>
              </div>

              {/* Paso 6 */}
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center font-bold">
                  6
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-text-primary mb-1">Recomendaciones y Confirmación</h4>
                  <p className="text-sm text-text-secondary">
                    Recibirás un mensaje de WhatsApp con la confirmación de tu cita o la opción de reasignación si es necesario.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Servicios */}
        <div className="max-w-6xl mx-auto mt-10">
          <h3 className="text-xl font-semibold text-text-primary mb-4">Servicios especializados</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              'Consulta de Mastología',
              'Mamografía Digital',
              'Ecografía Mamaria',
              'Biopsia de Seno',
              'Valoración de Alto Riesgo',
              'Seguimiento Oncológico',
              'Controles Post-Tratamiento',
              'Asesoría Genética',
              'Reconstrucción Mamaria',
              'Cirugía Oncoplástica',
              'Drenaje Linfático',
              'Apoyo Psico-Oncológico'
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 bg-surface border border-primary/20 rounded-xl px-4 py-3">
                {item.includes('Cirugía') || item.includes('Reconstrucción') ? (
                  <ShieldCheckIcon className="w-5 h-5 text-primary" />
                ) : item.includes('Mamografía') || item.includes('Ecografía') || item.includes('Biopsia') ? (
                  <DocumentCheckIcon className="w-5 h-5 text-primary" />
                ) : (
                  <CheckBadgeIcon className="w-5 h-5 text-primary" />
                )}
                <span className="text-sm text-text-secondary">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Notas y canales */}
        <div className="max-w-6xl mx-auto mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-6 bg-primary/5 border border-primary/20 rounded-2xl">
            <h4 className="text-text-primary font-semibold mb-3">Notas importantes</h4>
            <ul className="text-sm text-text-secondary space-y-2">
              <li>• Mozart genera un consecutivo de agendamiento por cada cita.</li>
              <li>• Recibirás confirmación por WhatsApp con los detalles de tu cita.</li>
              <li>• Para pacientes con EPS: presenta tu autorización vigente el día de la consulta.</li>
              <li>• Para estudios de imágenes (mamografía, ecografía), lleva tus estudios previos si los tienes.</li>
              <li>• Si necesitas reasignar tu cita, puedes hacerlo a través del mismo sistema.</li>
            </ul>
          </div>
          <div className="p-6 bg-background border border-primary/20 rounded-2xl">
            <h4 className="text-text-primary font-semibold mb-3">Canales de atención</h4>
            <div className="space-y-3 text-sm text-text-secondary">
              <div className="flex items-center gap-2">
                <ChatBubbleLeftRightIcon className="w-5 h-5 text-primary" />
                <span><strong>Chat con Mozart:</strong> Haz clic en "Agenda tu cita" y chatea con nuestro asistente digital.</span>
              </div>
              <div className="flex items-center gap-2">
                <MicrophoneIcon className="w-5 h-5 text-primary" />
                <span><strong>Voz con Mozart:</strong> Activa el modo Voz en el selector y habla para agendar tu cita.</span>
              </div>
              <div className="flex items-center gap-2">
                <BellAlertIcon className="w-5 h-5 text-primary" />
                <span><strong>Confirmación WhatsApp:</strong> Recibirás un mensaje con los detalles de tu cita programada.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Estado del widget */}
        <div className="mt-10 text-center">
          <div className="inline-flex items-center gap-2 text-green-500">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="font-medium">Mozart está disponible 24/7 — Haz clic en "Agenda tu cita" para empezar</span>
          </div>
        </div>

        {/* Trust badges */}
        <div className="mt-8 flex flex-wrap justify-center gap-6">
          <div className="flex items-center gap-2 text-text-muted">
            <ShieldCheckIcon className="w-5 h-5" />
            <span className="text-sm">Proceso Seguro</span>
          </div>
          <div className="flex items-center gap-2 text-text-muted">
            <LockClosedIcon className="w-5 h-5" />
            <span className="text-sm">Datos Protegidos</span>
          </div>
          <div className="flex items-center gap-2 text-text-muted">
            <CheckBadgeIcon className="w-5 h-5" />
            <span className="text-sm">Atención Profesional</span>
          </div>
        </div>
      </div>

      {/* El widget se carga en index.html */}
    </section>
  );
};

export default DemoSection;
